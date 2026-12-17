/**
 * Wizard do formulário de orçamento (progressive enhancement).
 */
import { track } from './analytics';

const STEP_FIELDS: Record<number, string[]> = {
  1: ['service'],
  2: ['property'],
  3: ['urgency'],
  4: ['name', 'phone', 'email', 'consent'],
};

const MESSAGES: Record<string, string> = {
  service: 'Escolha um serviço para continuar.',
  property: 'Escolha o tipo de imóvel.',
  urgency: 'Quando você precisa?',
  name: 'Digite seu nome.',
  phone: 'Digite um WhatsApp válido com DDD.',
  email: 'Confira o e-mail (ou deixe em branco).',
  consent: 'Precisamos do seu aceite para retornar o contato.',
};

function maskPhone(v: string) {
  const d = v.replace(/\D/g, '').replace(/^55(?=\d{10,11}$)/, '').slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : '';
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

const validPhone = (v: string) => {
  const d = v.replace(/\D/g, '');
  return (d.length === 10 || (d.length === 11 && d[2] === '9')) && Number(d.slice(0, 2)) >= 11;
};

/** Monta a mensagem do pedido para o modo WhatsApp (prévias e sites sem backend). */
function buildWhatsappMessage(form: HTMLFormElement, brand: string) {
  const fd = new FormData(form);
  const labelOf = (name: string) => {
    const el = form.querySelector<HTMLInputElement>(`input[name="${name}"]:checked`);
    return el?.closest('label')?.querySelector('.t')?.firstChild?.textContent?.trim() ?? el?.closest('label')?.textContent?.trim() ?? '';
  };
  const get = (k: string) => String(fd.get(k) ?? '').trim();
  const units = Number(get('units') || 1);
  const lines = [
    `Olá, ${brand}! Vim pelo site e quero um orçamento.`,
    '',
    `• Serviço: ${labelOf('service')}`,
    `• Local: ${labelOf('property')} · ${units} ${units === 1 ? 'aparelho' : 'aparelhos'}`,
    get('district') && `• Bairro/cidade: ${get('district')}`,
    `• Para quando: ${labelOf('urgency')}`,
    get('btu') && `• Capacidade calculada no site: ${Number(get('btu')).toLocaleString('pt-BR')} BTUs`,
    get('message') && `• Detalhes: ${get('message')}`,
    '',
    `Meu nome é ${get('name')}.`,
  ];
  return lines
    .filter((l): l is string => typeof l === 'string')
    .join('\n')
    .replace(/\n{3,}/g, '\n\n');
}

export function initQuoteForm(form: HTMLFormElement) {
  const waMode = form.dataset.mode === 'whatsapp';
  const steps = Array.from(form.querySelectorAll<HTMLFieldSetElement>('[data-step]'));
  const total = steps.length;
  const label = form.querySelector<HTMLElement>('[data-step-label]')!;
  const bar = form.querySelector<HTMLElement>('[data-bar]')!;
  const back = form.querySelector<HTMLButtonElement>('[data-back]')!;
  const next = form.querySelector<HTMLButtonElement>('[data-next]')!;
  const submit = form.querySelector<HTMLButtonElement>('[data-submit]')!;
  const alertBox = form.querySelector<HTMLElement>('[data-alert]')!;
  const idemKey = crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;
  let current = 1;
  let started = false;
  let sending = false;

  form.dataset.wizard = '';
  const field = (name: string) => form.elements.namedItem(name) as HTMLInputElement | RadioNodeList | null;
  const value = (name: string) => {
    const el = field(name);
    if (!el) return '';
    if (el instanceof RadioNodeList) return el.value;
    if ((el as HTMLInputElement).type === 'checkbox') return (el as HTMLInputElement).checked ? 'on' : '';
    return (el as HTMLInputElement).value.trim();
  };

  const setError = (name: string, msg = '') => {
    const p = form.querySelector<HTMLElement>(`[data-err="${name}"]`);
    if (p) p.textContent = msg;
    const el = field(name);
    if (el && !(el instanceof RadioNodeList)) el.setAttribute('aria-invalid', msg ? 'true' : 'false');
  };

  const validate = (step: number) => {
    let firstBad: string | null = null;
    for (const name of STEP_FIELDS[step] ?? []) {
      if (!field(name)) continue; // campo que não existe neste modo
      const v = value(name);
      let ok = true;
      if (name === 'phone') ok = validPhone(v);
      else if (name === 'email') ok = !v || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
      else if (name === 'name') ok = v.length >= 2;
      else ok = !!v;
      setError(name, ok ? '' : MESSAGES[name]);
      if (!ok && !firstBad) firstBad = name;
    }
    if (firstBad) {
      const el = field(firstBad);
      const focusable = el instanceof RadioNodeList ? (el[0] as HTMLInputElement) : el;
      focusable?.focus({ preventScroll: false });
    }
    return !firstBad;
  };

  const show = (n: number, focus = true) => {
    current = Math.max(1, Math.min(total, n));
    steps.forEach((s) => s.classList.toggle('active', Number(s.dataset.step) === current));
    label.textContent = `Etapa ${current} de ${total}`;
    bar.style.width = `${(current / total) * 100}%`;
    back.hidden = current === 1;
    next.hidden = current === total;
    submit.hidden = current !== total;
    if (focus) {
      const active = steps[current - 1]!;
      const target = active.querySelector<HTMLElement>('input:not([type=hidden]), textarea');
      // no celular, mantém o topo do formulário à vista
      if (form.getBoundingClientRect().top < 0) form.scrollIntoView({ behavior: 'smooth', block: 'start' });
      target?.focus({ preventScroll: true });
    }
    track('quote_step', { step: current });
  };

  const go = (dir: 1 | -1) => {
    if (dir === 1 && !validate(current)) return;
    show(current + dir);
  };

  next.addEventListener('click', () => go(1));
  back.addEventListener('click', () => go(-1));

  // Enter avança em vez de enviar antes da hora
  form.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && current < total && (e.target as HTMLElement).tagName !== 'TEXTAREA') {
      e.preventDefault();
      go(1);
    }
  });

  // Auto-avanço nas escolhas de um toque (passos 1 e 3)
  form.querySelectorAll<HTMLInputElement>('input[data-auto]').forEach((r) =>
    r.addEventListener('change', () => {
      setError(r.name);
      window.setTimeout(() => go(1), 260);
    }),
  );

  // Erro some assim que a pessoa corrige o campo
  const clearOnFix = (e: Event) => {
    const el = e.target as HTMLInputElement;
    if (el.name && form.querySelector(`[data-err="${el.name}"]`)?.textContent) setError(el.name);
  };
  form.addEventListener('input', clearOnFix);
  form.addEventListener('change', clearOnFix);

  // Stepper de aparelhos
  const units = field('units') as HTMLInputElement;
  form.querySelectorAll<HTMLButtonElement>('[data-units]').forEach((b) =>
    b.addEventListener('click', () => {
      units.value = String(Math.min(200, Math.max(1, Number(units.value || 1) + Number(b.dataset.units))));
    }),
  );

  // Máscara de telefone
  const phone = form.querySelector<HTMLInputElement>('[data-phone]');
  phone?.addEventListener('input', () => {
    phone!.value = maskPhone(phone!.value);
    if (phone!.getAttribute('aria-invalid') === 'true' && validPhone(phone!.value)) setError('phone');
  });

  // Token anti-bot: pedido na primeira interação (não pesa no carregamento)
  const tokenInput = field('token') as HTMLInputElement | null;
  const fetchToken = async () => {
    if (!tokenInput) return;
    try {
      const r = await fetch('/api/form-token', { credentials: 'same-origin' });
      if (r.ok) tokenInput.value = ((await r.json()) as { token: string }).token;
    } catch {
      /* sem token o lead ainda entra, marcado para revisão */
    }
  };
  const begin = () => {
    if (started) return;
    started = true;
    if (!waMode) fetchToken();
    track('quote_start');
  };
  form.addEventListener('pointerdown', begin, { once: true });
  form.addEventListener('focusin', begin, { once: true });

  // Pré-preenchimento vindo da calculadora, das páginas de serviço ou de anúncios
  const params = new URLSearchParams(location.search);
  const pre = params.get('servico');
  const btu = params.get('btu');
  if (btu) (field('btu') as HTMLInputElement).value = btu.replace(/\D/g, '');
  if (pre) {
    const radio = form.querySelector<HTMLInputElement>(`input[name="service"][value="${CSS.escape(pre)}"]`);
    if (radio) {
      radio.checked = true;
      show(2, false);
    } else show(1, false);
  } else show(1, false);
  if (params.get('erro')) {
    alertBox.hidden = false;
    alertBox.textContent = 'Confira os campos e tente de novo — ou chame a gente no WhatsApp.';
  }

  const utm: Record<string, string> = {};
  params.forEach((v, k) => {
    if (/^(utm_|gclid|fbclid)/.test(k)) utm[k] = v.slice(0, 120);
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (sending) return;
    for (let s = 1; s <= total; s++) {
      if (!validate(s)) {
        show(s);
        validate(s);
        return;
      }
    }
    if (waMode) {
      const text = buildWhatsappMessage(form, form.dataset.brand ?? '');
      track('generate_lead', { service: value('service'), urgency: value('urgency'), mode: 'whatsapp' });
      location.href = `https://wa.me/${form.dataset.wa}?text=${encodeURIComponent(text)}`;
      return;
    }
    sending = true;
    submit.setAttribute('aria-busy', 'true');
    submit.disabled = true;
    alertBox.hidden = true;

    if (!tokenInput?.value) await fetchToken();

    const fd = new FormData(form);
    const body: Record<string, unknown> = Object.fromEntries(fd.entries());
    body.consent = fd.get('consent') === 'on';
    if (!body.btu) delete body.btu;
    if (Object.keys(utm).length) body.utm = utm;
    body.source = location.pathname;

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'idempotency-key': idemKey },
        body: JSON.stringify(body),
      });
      const data = (await res.json().catch(() => ({}))) as { next?: string; protocol?: string; whatsapp?: string; errors?: Record<string, string>; title?: string };
      if (res.ok && data.next) {
        track('generate_lead', { service: body.service, urgency: body.urgency });
        try {
          sessionStorage.setItem('zf:lead', JSON.stringify({ protocol: data.protocol, whatsapp: data.whatsapp, name: String(body.name).split(' ')[0] }));
        } catch { /* modo privado */ }
        location.assign(data.next);
        return;
      }
      if (res.status === 422 && data.errors) {
        let firstStep = total;
        for (const [k, msg] of Object.entries(data.errors)) {
          setError(k, msg);
          const st = Number(Object.entries(STEP_FIELDS).find(([, f]) => f.includes(k))?.[0] ?? total);
          firstStep = Math.min(firstStep, st);
        }
        show(firstStep);
      } else {
        throw new Error(data.title ?? 'Falha ao enviar');
      }
    } catch (err) {
      alertBox.hidden = false;
      alertBox.innerHTML = '';
      alertBox.append(
        `${err instanceof Error && err.message !== 'Failed to fetch' ? err.message : 'Sem conexão agora.'} `,
        Object.assign(document.createElement('a'), {
          href: (document.querySelector('a[href*="wa.me"]') as HTMLAnchorElement | null)?.href ?? '#',
          textContent: 'Chame no WhatsApp',
          target: '_blank',
          rel: 'noopener',
        }),
        ' que atendemos na hora.',
      );
    } finally {
      sending = false;
      submit.removeAttribute('aria-busy');
      submit.disabled = false;
    }
  });
}
