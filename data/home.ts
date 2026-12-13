export type Testimonial = {
  name: string;
  role?: string; // ex.: "Empresária · Paris"
  quote: string;
  photo?: string; // caminho em /public, ex.: "/images/depoimentos/ana.jpg"
};

// Coloque aqui apenas depoimentos REAIS, com o texto aprovado pela pessoa.
// Enquanto a lista estiver vazia, a seção de depoimentos não aparece no site.
export const testimonials: Testimonial[] = [];

// Imagem da Dépy em /public (PNG sem fundo), ex.: "/images/depy.png".
// Enquanto for null, o site mostra o monograma "dp." no lugar da mascote.
export const DEPY_IMAGE: string | null = null;

// Vídeo do Dépy no Hero (toca uma vez, sem som, e para no último quadro).
// Para voltar à imagem/monograma, troque por null.
export const DEPY_VIDEO: { mp4: string; webm: string; poster: string } | null = {
  mp4: "/videos/depy-hero.mp4",
  webm: "/videos/depy-hero.webm",
  poster: "/images/depy-hero-poster.jpg",
};
