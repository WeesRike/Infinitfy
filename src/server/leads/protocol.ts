/**
 * Protocolo legível para o cliente: ZF-2612-7K4Q
 * (prefixo · AAMM · 4 caracteres sem ambiguidade — sem 0/O, 1/I/L).
 */
const ALPHABET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';

export function newProtocol(now = new Date(), prefix = 'ZF'): string {
  const yymm = `${String(now.getUTCFullYear()).slice(2)}${String(now.getUTCMonth() + 1).padStart(2, '0')}`;
  const bytes = crypto.getRandomValues(new Uint8Array(4));
  const code = Array.from(bytes, (b) => ALPHABET[b % ALPHABET.length]).join('');
  return `${prefix}-${yymm}-${code}`;
}
