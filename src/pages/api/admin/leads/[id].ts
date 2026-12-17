import type { APIRoute } from 'astro';
import { z } from 'zod';
import { leadRepository } from '@/server/container';
import { STATUS } from '@/server/leads/schema';
import { json, problem, readBody } from '@/server/http';

export const prerender = false;

const body = z.object({ status: z.enum(STATUS), note: z.string().trim().max(500).optional() });

/** Atualiza o status do lead (pipeline do mini-CRM). Protegido por Basic Auth no middleware. */
export const POST: APIRoute = async ({ params, request, redirect }) => {
  const id = Number(params.id);
  if (!Number.isInteger(id) || id < 1) return problem(400, 'ID inválido');
  let parsed;
  let isForm = false;
  try {
    const b = await readBody(request);
    isForm = b.isForm;
    parsed = body.safeParse(b.data);
  } catch {
    return problem(400, 'Requisição inválida');
  }
  if (!parsed.success) return problem(422, 'Status inválido');
  const lead = leadRepository().updateStatus(id, parsed.data.status, parsed.data.note);
  if (!lead) return problem(404, 'Lead não encontrado');
  if (isForm) return redirect(request.headers.get('referer') ?? '/admin', 303);
  return json({ lead });
};
