import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Copy, Gift, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { NATAL, NATAL_BOOKS, besouroLink } from '@/data/natal';
import fundo from '@/assets/natal/fundo.jpg';

// Flocos de neve decorativos (posições fixas para não mudar a cada render).
const FLAKES = Array.from({ length: 22 }, (_, i) => ({
  left: (i * 47) % 100,
  size: 3 + ((i * 5) % 5),
  delay: (i * 0.7) % 9,
  duration: 9 + ((i * 3) % 8),
  opacity: 0.35 + ((i * 7) % 5) / 10,
}));

const NatalBanner = () => {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  if (!NATAL.active) return null;

  const copyCoupon = async () => {
    try {
      await navigator.clipboard.writeText(NATAL.coupon);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      /* sem permissão de área de transferência: o cupom continua visível na tela */
    }
  };

  return (
    <section
      aria-label={t('natal.aria', { defaultValue: 'Campanha de Natal' })}
      className="relative px-4 md:px-6 pt-24 md:pt-32 pb-8 md:pb-12"
    >
      <div className="max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#0b2a1f] text-white shadow-2xl ring-1 ring-amber-300/30">
          {/* fundo natalino: ramos de pinheiro, luzinhas e fita */}
          <img src={fundo} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover object-top" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071c14]/80 via-[#071c14]/35 to-transparent" />

          {/* neve */}
          <div className="pointer-events-none absolute inset-0 motion-reduce:hidden" aria-hidden="true">
            {FLAKES.map((f, i) => (
              <motion.span
                key={i}
                className="absolute -top-3 rounded-full bg-white"
                style={{ left: `${f.left}%`, width: f.size, height: f.size, opacity: f.opacity }}
                animate={{ y: ['0%', '1400%'], x: [0, i % 2 ? 14 : -14, 0] }}
                transition={{ duration: f.duration, delay: f.delay, repeat: Infinity, ease: 'linear' }}
              />
            ))}
          </div>

          <div className="relative grid lg:grid-cols-[1.1fr_1fr] gap-8 lg:gap-12 items-center px-6 pb-8 pt-24 sm:px-9 sm:pt-28 md:px-12 md:pb-12 md:pt-32 lg:px-14">
            {/* Texto */}
            <div className="space-y-5 md:space-y-6 text-center lg:text-left">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#b3202c] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white shadow-lg">
                <Gift className="h-3.5 w-3.5" />
                {t('natal.eyebrow', { defaultValue: 'Especial de Natal' })}
              </span>

              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.08] tracking-tight [overflow-wrap:normal] [word-break:normal] [hyphens:none] [text-wrap:balance]">
                {t('natal.title', { defaultValue: 'Neste Natal, dê de presente um livro que toca a alma' })}
              </h1>

              <p className="text-base md:text-lg text-white/90 leading-relaxed max-w-xl mx-auto lg:mx-0">
                {t('natal.subtitle', {
                  defaultValue:
                    'Tem presente que fica na estante, e tem presente que acompanha a pessoa pela vida. Escolha um livro do Dr. Mauro para quem você ama, ou para você.',
                })}
              </p>

              <p className="flex items-baseline justify-center lg:justify-start gap-2 text-amber-300">
                <span className="font-serif italic text-5xl md:text-6xl font-bold leading-none">{NATAL.discount}% OFF</span>
                <span className="text-sm md:text-base font-semibold text-amber-100">
                  {t('natal.discountNote', { defaultValue: 'em 6 livros selecionados' })}
                </span>
              </p>

              {/* Cupom */}
              <div className="flex flex-col sm:flex-row items-center gap-3 justify-center lg:justify-start">
                <button
                  type="button"
                  onClick={copyCoupon}
                  aria-label={t('natal.copyAria', { defaultValue: 'Copiar cupom de desconto' })}
                  className="group inline-flex items-center gap-3 rounded-2xl border-2 border-dashed border-amber-300 bg-black/35 backdrop-blur-sm px-5 py-3 text-left transition-colors hover:bg-black/50"
                >
                  <span>
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-200/90">
                      {t('natal.couponLabel', { defaultValue: 'Seu cupom' })}
                    </span>
                    <span className="block font-mono text-2xl md:text-3xl font-extrabold tracking-widest text-white">
                      {NATAL.coupon}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-300 px-3 py-1.5 text-xs font-bold text-amber-950 transition-colors group-hover:bg-amber-200">
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? t('natal.copied', { defaultValue: 'Copiado!' }) : t('natal.copy', { defaultValue: 'Copiar' })}
                  </span>
                </button>

                <Link
                  to="/livros-e-ebooks"
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm px-6 py-3.5 text-sm font-semibold ring-1 ring-white/30 transition-colors hover:bg-white/20"
                >
                  {t('natal.cta', { defaultValue: 'Ver todos os livros' })} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <p className="flex items-start justify-center lg:justify-start gap-1.5 text-xs md:text-sm text-white/80 max-w-xl mx-auto lg:mx-0 text-left">
                <Sparkles className="h-3.5 w-3.5 text-amber-300 shrink-0 mt-0.5" />
                {t('natal.howTo', {
                  defaultValue:
                    'É simples: toque no livro que você escolheu, ele abre na loja da BesouroBox, e na hora de pagar é só digitar o cupom.',
                })}
              </p>
            </div>

            {/* Capas */}
            <div>
            <div className="grid grid-cols-3 gap-3 sm:gap-4 md:gap-5">
              {NATAL_BOOKS.map((book, i) => (
                <motion.a
                  key={book.slug}
                  href={besouroLink(book)}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={book.title}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.07 }}
                  whileHover={{ y: -6, rotate: i % 2 ? 1.5 : -1.5 }}
                  className="group relative block aspect-[2/3] overflow-hidden rounded-xl bg-white/10 shadow-xl ring-1 ring-white/25"
                >
                  <img
                    src={book.cover}
                    alt={book.title}
                    style={book.coverScale ? { transform: `scale(${book.coverScale})` } : undefined}
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="eager"
                  />
                  <span className="absolute left-1.5 top-1.5 rounded-full bg-[#b3202c] px-2 py-0.5 text-[10px] md:text-xs font-extrabold text-white shadow">
                    -{NATAL.discount}%
                  </span>
                  <span className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/85 to-black/0 px-2 pb-2 pt-6 text-center text-[10px] md:text-xs font-semibold text-white transition-transform duration-300 group-hover:translate-y-0">
                    {t('natal.buy', { defaultValue: 'Comprar na BesouroBox' })}
                  </span>
                </motion.a>
              ))}
            </div>
            <p className="mt-5 text-center font-serif italic text-base md:text-lg text-amber-100/90">
              {t('natal.wish', { defaultValue: 'Boas festas e boas leituras!' })}
            </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NatalBanner;
