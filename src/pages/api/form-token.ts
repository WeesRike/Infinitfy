import type { APIRoute } from 'astro';
import { issueFormToken } from '@/server/security/form-token';
import { env, formSecret, formTokenLimiter } from '@/server/container';
import { clientIp, json, problem } from '@/server/http';

export const prerender = false;

export const GET: APIRoute = ({ request, clientAddress }) => {
  const ip = clientIp(request, clientAddress, env().TRUST_PROXY);
  if (!formTokenLimiter().check(`tok:${ip}`).ok) return problem(429, 'Muitas requisições.');
  return json({ token: issueFormToken(formSecret()) });
};
