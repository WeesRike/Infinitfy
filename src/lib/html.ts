/** Textos do cliente usam <em> para o destaque; o layout o desenha como .serif-em. */
export const em = (s: string) => s.replace(/<em>/g, '<span class="serif-em">').replace(/<\/em>/g, '</span>');
