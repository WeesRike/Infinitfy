import type { APIRoute } from 'astro';
import { createLead } from '@/server/leads/service';
import { env, formSecret, leadLimiter, leadRepository, notifier } from '@/server/container';
import { clientIp, json, problem, readBody } from '@/server/http';
import { newProtocol } from '@/server/leads/protocol';
import { whatsappLink } from '@/lib/format';
import { log } from '@/server/logger';

export const prerender = false;

const thanksUrl = (protocol: string) => `/obrigado?p=${encodeURIComponent(protocol)}`;
const continueOnWhatsapp = (protocol: string, name: string) =>
  whatsappLink(`Olá! Sou ${name.split(' ')[0]} e acabei de pedir um orçamento pelo site. Meu protocolo é ${protocol}.`);

export const POST: APIRoute = async ({ request, clientAddress, redirect }) => {
  const e = env();
  const ip = clientIp(request, clientAddress, e.TRUST_PROXY);

  const rl = leadLimiter().check(`lead:${ip}`);
  if (!rl.ok) {
    return problem(429, 'Muitas tentativas. Tente novamente em alguns minutos ou fale com a gente no WhatsApp.', {}, {
      'retry-after': String(rl.retryAfterSec),
    });
  }

  let body: Awaited<ReturnType<typeof readBody>>;
  try {
    body = await readBody(request);
  } catch {
    return problem(400, 'Requisição inválida.');
  }

  try {
    const result = await createLead(
      { ...body.data, source: body.data.source ?? request.headers.get('referer') ?? undefined },
      { repo: leadRepository(), secret: formSecret(), notify: notifier() },
      request.headers.get('idempotency-key'),
    );

    switch (result.kind) {
      case 'invalid':
        if (body.isForm) return redirect('/orcamento?erro=1#formulario', 303);
        return problem(422, 'Confira os campos destacados.', { errors: result.errors });

      case 'spam': {
        // Resposta indistinguível de sucesso: o robô não aprende nada.
        const fake = newProtocol();
        if (body.isForm) return redirect(thanksUrl(fake), 303);
        return json({ protocol: fake, next: thanksUrl(fake) }, { status: 201 });
      }

      case 'created':
      case 'replayed':
      case 'duplicate': {
        const { lead } = result;
        if (body.isForm) return redirect(thanksUrl(lead.protocol), 303);
        return json(
          {
            protocol: lead.protocol,
            duplicate: result.kind === 'duplicate',
            whatsapp: continueOnWhatsapp(lead.protocol, lead.name),
            next: thanksUrl(lead.protocol),
          },
          { status: result.kind === 'created' ? 201 : 200 },
        );
      }
    }
  } catch (err) {
    log.error('lead.error', { err });
    return problem(500, 'Não conseguimos registrar agora. Chame no WhatsApp que atendemos na hora.');
  }
};

export const ALL: APIRoute = () => problem(405, 'Método não permitido', {}, { allow: 'POST' });
