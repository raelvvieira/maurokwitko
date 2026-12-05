import { BOOKS, type Book } from '@/data/books';

// Campanha de Natal — 20% de desconto nos livros físicos da BesouroBox.
// Para encerrar a campanha, basta trocar `active` para false (o banner e os
// selos de desconto somem do site).
export const NATAL = {
  active: true,
  discount: 20,
  coupon: 'MAURO20',
} as const;

// Na ordem em que a BesouroBox informou.
const NATAL_SLUGS = [
  'terapia-de-regressao-perguntas-e-respostas',
  'tratando-fobia-panico-depressao',
  'jovens-guerreiros-guerreiras-da-luz',
  'evoluir-espiritualmente-mundo-de-drogas',
  'fascinante-vida-de-mirta-kassov',
  '20-casos-de-regressao',
] as const;

// No cadastro do site este livro aponta para a Amazon; na campanha o link
// precisa ir para a página dele na BesouroBox, onde vale o cupom.
const BESOUROBOX_OVERRIDES: Record<string, string> = {
  'jovens-guerreiros-guerreiras-da-luz': 'https://www.besourobox.com.br/espiritismo/jovens-guerreiros-e-guerreiras',
};

export const isNatalBook = (slug: string) => NATAL.active && (NATAL_SLUGS as readonly string[]).includes(slug);

export const besouroLink = (book: Book) => BESOUROBOX_OVERRIDES[book.slug] ?? book.link;

export const NATAL_BOOKS: Book[] = NATAL_SLUGS.map((slug) => BOOKS.find((b) => b.slug === slug)).filter(
  (b): b is Book => Boolean(b),
);
