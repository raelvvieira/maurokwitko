import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Copy, Gift, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { NATAL, NATAL_BOOKS, besouroLink } from '@/data/natal';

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
      className="relative px-4 md:px-6 pt-24 md:pt-32"
    >
      <div className="max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0d3b2e] via-[#14503d] to-[#7a1426] text-white shadow-2xl ring-1 ring-amber-300/40">
          {/* brilho dourado */}
          <div className="pointer-events-none absolute -top-24 -left-16 h-72 w-72 rounded-full bg-amber-300/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 right-0 h-80 w-80 rounded-full bg-rose-400/20 blur-3xl" />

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

          <div className="relative grid lg:grid-cols-[1.05fr_1fr] gap-8 lg:gap-10 items-center p-6 sm:p-9 md:p-12 lg:p-14">
            {/* Texto */}
            <div className="space-y-5 md:space-y-6 text-center lg:text-left">
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-300/15 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-amber-200 ring-1 ring-amber-300/40">
                <Gift className="h-3.5 w-3.5" />
                {t('natal.eyebrow', { defaultValue: 'Campanha de Natal' })}
              </span>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.02] tracking-tight [overflow-wrap:normal] [word-break:normal] [hyphens:none]">
                <span className="block text-amber-300 italic font-serif text-6xl sm:text-7xl md:text-8xl leading-none">
                  {NATAL.discount}% OFF
                </span>
                <span className="block mt-2">
                  {t('natal.title', { defaultValue: 'nos livros do Dr. Mauro' })}
                </span>
              </h1>

              <p className="text-base md:text-lg text-white/85 leading-relaxed max-w-xl mx-auto lg:mx-0">
                {t('natal.subtitle', {
                  defaultValue:
                    'Presenteie quem você ama (ou a si mesmo) neste Natal. Clique no livro, vá para a BesouroBox e use o cupom no carrinho.',
                })}
              </p>

              {/* Cupom */}
              <div className="flex flex-col sm:flex-row items-center gap-3 justify-center lg:justify-start">
                <button
                  type="button"
                  onClick={copyCoupon}
                  aria-label={t('natal.copyAria', { defaultValue: 'Copiar cupom de desconto' })}
                  className="group inline-flex items-center gap-3 rounded-2xl border-2 border-dashed border-amber-300 bg-black/20 px-5 py-3 text-left transition-colors hover:bg-black/30"
                >
                  <span>
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-200/90">
                      {t('natal.couponLabel', { defaultValue: 'Cupom' })}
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
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-3.5 text-sm font-semibold ring-1 ring-white/30 transition-colors hover:bg-white/20"
                >
                  {t('natal.cta', { defaultValue: 'Ver todos os livros' })} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <p className="flex items-center justify-center lg:justify-start gap-1.5 text-xs md:text-sm text-white/70">
                <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                {t('natal.howTo', {
                  defaultValue: 'Cole o cupom no carrinho da BesouroBox para receber o desconto.',
                })}
              </p>
            </div>

            {/* Capas */}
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
                  <span className="absolute left-1.5 top-1.5 rounded-full bg-amber-300 px-2 py-0.5 text-[10px] md:text-xs font-extrabold text-amber-950 shadow">
                    -{NATAL.discount}%
                  </span>
                  <span className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/85 to-black/0 px-2 pb-2 pt-6 text-center text-[10px] md:text-xs font-semibold text-white transition-transform duration-300 group-hover:translate-y-0">
                    {t('natal.buy', { defaultValue: 'Comprar na BesouroBox' })}
                  </span>
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NatalBanner;
