import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowLeft, Check, Quote, Mail, MessageCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { BOOKS } from '@/data/books';
import { ARTICLES } from '@/data/articles';
import { getArticleImage } from '@/data/articleImages';
import { supabase } from '@/integrations/supabase/client';
import { Marquee } from '@/components/public/Marquee';
import NatalBanner from '@/components/public/NatalBanner';
import { getArrayTranslation } from '@/i18n';
import putinCoverFeira from '@/assets/feira/putin-cover-feira.jpg.asset.json';
import { isHiddenEbook } from '@/data/hiddenBooks';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
};

const RECENT_ARTICLES = ARTICLES.slice(0, 3);

const GALLERY = [
  { src: 'https://i.ibb.co/MDJBY2J0/AULAS-TE-RICAS.jpg', label: 'Aulas Teóricas' },
  { src: 'https://i.ibb.co/HDQbPzRX/AULAS-PR-TICAS.jpg', label: 'Aulas Práticas' },
  { src: 'https://i.ibb.co/bjyq508N/DR-MAURO-CURSO-DE-FORMA-O.jpg', label: 'Curso de Formação' },
  { src: 'https://i.ibb.co/ksCJ5Jbw/ENCONTRO-NACIONAL-DA-ABPR.jpg', label: 'Encontro Nacional ABPR' },
  { src: 'https://i.ibb.co/hJ0mBLYW/TURMA-DO-CURSO-DE-FORMA-O.jpg', label: 'Turma do Curso' },
  { src: 'https://i.ibb.co/6JTKCKpx/EVOLU-O-CONSCIENCIAL.jpg', label: 'Evolução Consciencial' },
];

type Ebook = { id: string; title: string; cover_url: string | null };

// Identidade da home: azul-noite com dourado suave (o roxo fica só na página da Formação/ABPR).
const SERIF = "font-['Fraunces',Georgia,serif]";
const EYEBROW = 'text-[11px] font-bold tracking-[0.22em] uppercase';
const GOLD_BTN =
  'inline-flex items-center gap-2 rounded-full bg-[#d9b872] text-[#0c1a33] font-semibold shadow-[0_10px_30px_-10px_rgba(217,184,114,0.7)] transition-all hover:bg-[#e6cb8f] hover:-translate-y-0.5';
const NAVY_BTN =
  'inline-flex items-center gap-2 rounded-full bg-[#14274a] text-white font-semibold shadow-[0_10px_30px_-12px_rgba(12,26,51,0.7)] transition-all hover:bg-[#1c3563] hover:-translate-y-0.5';

type Slide = {
  eyebrow: string;
  titleStart: string;
  titleAccent: string;
  titleEnd?: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
  caption: string;
  isFeira?: boolean;
};

const PUTIN_EBOOK_ID = '6c60c3e2-087e-437c-899e-cbb2fae624a4';

// Slide da Feira do Livro (livro do Putin) — tirado do ar por enquanto,
// mas continua guardado aqui. Para voltar a exibi-lo, mude para true.
const SHOW_FEIRA_SLIDE = false;

const FEIRA_SLIDE = {
  ctaHref: `/livros-e-ebooks/ebook/${PUTIN_EBOOK_ID}`,
  image: putinCoverFeira.url,
  imageAlt: 'Capa do e-book E Putin Reencarnou Ucraniano',
  isFeira: true,
};

const SLIDE_IMAGES: { ctaHref: string; image: string; imageAlt: string; isFeira?: boolean; tKey?: number }[] = [
  ...(SHOW_FEIRA_SLIDE ? [FEIRA_SLIDE] : []),
  { ctaHref: '/formacao', tKey: 1, image: 'https://i.ibb.co/mCWzv6QL/39854-adfff7a290f852480e5d85a937447885.jpg', imageAlt: 'Dr. Mauro Kwitko' },
  { ctaHref: '/clube-de-estudos', tKey: 2, image: 'https://i.ibb.co/HDQbPzRX/AULAS-PR-TICAS.jpg', imageAlt: 'Clube de Estudos' },
  { ctaHref: '/curso-online', tKey: 3, image: 'https://i.ibb.co/MDJBY2J0/AULAS-TE-RICAS.jpg', imageAlt: 'Curso Online' },
];

const useHeroSlides = (): Slide[] => {
  const { t } = useTranslation();
  return SLIDE_IMAGES.map((s, i) => {
    if (s.isFeira) {
      return {
        eyebrow: 'Feira do Livro de Porto Alegre',
        titleStart: 'Dr. Mauro na ',
        titleAccent: '72ª Feira do Livro',
        titleEnd: '',
        description:
          'De 30 de outubro a 15 de novembro de 2026, na Praça da Alfândega, Centro Histórico. Dia 2/11, às 14h, palestra na Sala dos Jacarandás do Clube do Comércio (Andradas, 1085 — 2º andar), com sessão de autógrafos logo após.',
        ctaLabel: 'Comprar na Feira do Livro',
        ctaHref: s.ctaHref,
        image: s.image,
        imageAlt: s.imageAlt,
        caption: 'E Putin Reencarnou Ucraniano',
        isFeira: true,
      };
    }
    const k = `home.slides.${s.tKey ?? i}`;
    return {
      eyebrow: t(`${k}.eyebrow`),
      titleStart: t(`${k}.titleStart`),
      titleAccent: t(`${k}.titleAccent`),
      description: t(`${k}.description`),
      ctaLabel: t(`${k}.cta`),
      ctaHref: s.ctaHref,
      image: s.image,
      imageAlt: s.imageAlt,
      caption: t(`${k}.caption`),
    };
  });
};


const HeroCarousel = ({ navigate }: { navigate: (path: string) => void }) => {
  const HERO_SLIDES = useHeroSlides();
  const total = HERO_SLIDES.length;
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const go = (n: number) => setSelected(((n % total) + total) % total);

  useEffect(() => {
    if (paused || prefersReducedMotion || total < 2) return;
    const id = window.setTimeout(() => setSelected((s) => (s + 1) % total), 7000);
    return () => window.clearTimeout(id);
  }, [selected, paused, prefersReducedMotion, total]);

  return (
    <section
      className="relative overflow-hidden bg-[#0c1a33] text-white"
      aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(selected + (dx < 0 ? 1 : -1));
        touchX.current = null;
      }}
    >
      {/* brilho de fundo */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_85%_10%,rgba(217,184,114,0.20),transparent_60%),radial-gradient(ellipse_60%_70%_at_0%_100%,rgba(64,110,190,0.35),transparent_60%)]" />
      <div className="pointer-events-none absolute -right-40 top-1/2 h-[720px] w-[720px] -translate-y-1/2 rounded-full border border-[#d9b872]/15" />
      <div className="pointer-events-none absolute -right-20 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full border border-[#d9b872]/10" />

      <div className="relative max-w-7xl mx-auto px-5 md:px-8 py-14 md:py-24">
        <div className="grid [&>*]:col-start-1 [&>*]:row-start-1">
          {HERO_SLIDES.map((slide, idx) => {
            const active = idx === selected;
            const Title = idx === 0 ? 'h1' : 'h2';
            return (
              <div
                key={slide.titleAccent}
                role="group"
                aria-roledescription="slide"
                aria-label={`Slide ${idx + 1} de ${total}`}
                aria-hidden={!active}
                className={`grid md:grid-cols-[1.1fr_0.9fr] gap-10 md:gap-16 items-center transition-all ease-out ${
                  active
                    ? 'opacity-100 translate-y-0 duration-700 delay-300'
                    : 'opacity-0 translate-y-3 duration-300 pointer-events-none'
                }`}
              >
                <div className="space-y-6 md:space-y-7">
                  <span className={`inline-flex items-center gap-3 ${EYEBROW} text-[#e2c88a]`}>
                    <span className="h-px w-8 bg-[#d9b872]" />
                    {slide.eyebrow}
                  </span>
                  <Title className={`${SERIF} font-medium tracking-tight text-[2.6rem] sm:text-6xl lg:text-7xl leading-[1.04] [overflow-wrap:normal] [word-break:normal] [hyphens:none]`}>
                    {slide.titleStart}
                    <span className="italic text-[#e2c88a]">{slide.titleAccent}</span>
                    {slide.titleEnd}
                  </Title>
                  <p className="text-lg md:text-xl text-white/75 leading-relaxed max-w-xl">
                    {slide.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      tabIndex={active ? 0 : -1}
                      onClick={() => navigate(slide.ctaHref)}
                      className={`${GOLD_BTN} px-8 py-4 text-base`}
                    >
                      {slide.ctaLabel} <ArrowRight className="w-4 h-4" />
                    </button>
                    <span className="text-sm text-white/55 tracking-wide">{slide.caption}</span>
                  </div>
                </div>

                <div className="relative mx-auto w-full max-w-[300px] md:max-w-[420px]">
                  <div className="absolute -inset-3 md:-inset-4 rounded-t-[999px] rounded-b-[2rem] border border-[#d9b872]/50" />
                  <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[1.5rem] bg-[#14274a] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]">
                    <img
                      src={slide.image}
                      alt={slide.imageAlt}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      className={slide.isFeira ? 'w-full h-full object-contain' : 'w-full h-full object-cover'}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c1a33]/55 via-transparent to-transparent" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Controles */}
        {total > 1 && (
          <div className="mt-10 md:mt-14 flex items-center gap-5">
            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => go(idx)}
                  aria-label={`Ir para slide ${idx + 1}`}
                  aria-current={selected === idx}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    selected === idx ? 'w-12 bg-[#d9b872]' : 'w-5 bg-white/25 hover:bg-white/45'
                  }`}
                />
              ))}
            </div>
            <div className="ml-auto flex items-center gap-2">
              <button onClick={() => go(selected - 1)} aria-label="Slide anterior" className="h-11 w-11 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:bg-white/10 transition-colors">
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button onClick={() => go(selected + 1)} aria-label="Próximo slide" className="h-11 w-11 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:bg-white/10 transition-colors">
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

const CoverCard = ({ to, cover, title, dark, more }: { to: string; cover: string | null; title: string; dark?: boolean; more: string }) => (
  <Link to={to} className="group block w-[140px] md:w-[210px] pt-3 pb-2">
    <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-[#14274a] shadow-[0_22px_40px_-20px_rgba(12,26,51,0.65)] ring-1 ring-black/5 transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_34px_60px_-22px_rgba(12,26,51,0.8)]">
      {cover && <img src={cover} alt={title} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />}
      <div className="absolute inset-x-0 bottom-0 flex justify-center bg-gradient-to-t from-[#0c1a33]/90 via-[#0c1a33]/40 to-transparent pt-12 pb-4 opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#d9b872] px-4 py-2 text-xs font-bold text-[#0c1a33]">
          {more} <ArrowRight className="w-3 h-3" />
        </span>
      </div>
    </div>
    <h3 className={`mt-4 text-sm md:text-base font-semibold leading-snug line-clamp-2 ${dark ? 'text-white/90' : 'text-[#0c1a33]'}`}>{title}</h3>
  </Link>
);

const Home = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [ebooks, setEbooks] = useState<Ebook[]>([]);
  const formacaoItems = getArrayTranslation<string>(t('home.formacao.items', { returnObjects: true }));
  const aboutItems = getArrayTranslation<string>(t('home.about.items', { returnObjects: true }));

  useEffect(() => {
    supabase
      .from('ebooks')
      .select('id,title,cover_url')
      .not('cover_url', 'is', null)
      .limit(20)
      .then(({ data }) => {
        if (data) setEbooks((data as Ebook[]).filter((eb) => !isHiddenEbook(eb.id)));
      });
  }, []);

  const stats = [
    { n: '10k+', label: t('home.about.stats.atendimentos') },
    { n: '25', label: t('home.about.stats.livros') },
    { n: '70+', label: t('home.about.stats.turmas') },
  ];

  return (
    <div id="home" className="overflow-hidden bg-[#fbf8f1] text-[#0c1a33]">
      {/* CAMPANHA DE NATAL (primeira coisa da página) */}
      <NatalBanner />

      {/* HERO */}
      <HeroCarousel navigate={navigate} />

      {/* LIVROS */}
      <section id="livros" className="relative py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-5 md:px-6 mb-10 md:mb-12">
          <motion.div {...fadeUp} className="flex items-end justify-between flex-wrap gap-6">
            <div>
              <span className={`${EYEBROW} text-[#a5823a]`}>{t('home.books.eyebrow')}</span>
              <h2 className={`${SERIF} text-4xl md:text-5xl font-medium tracking-tight mt-3`}>{t('home.books.title')}</h2>
              <p className="text-[#0c1a33]/65 mt-4 max-w-xl text-base md:text-lg leading-relaxed">{t('home.books.desc')}</p>
            </div>
            <Link to="/livros-e-ebooks" className={`${NAVY_BTN} px-6 py-3 text-sm`}>
              {t('common.viewAll')} <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        <Marquee
          items={BOOKS}
          duration={70}
          gap={28}
          fadeFrom="from-[#fbf8f1]"
          renderItem={(book) => (
            <CoverCard to={`/livros-e-ebooks/fisico/${book.slug}`} cover={book.cover} title={book.title} more={t('common.readMore')} />
          )}
        />
      </section>

      {/* FORMAÇÃO */}
      <section id="formacao" className="px-4 md:px-6">
        <motion.div
          {...fadeUp}
          className="relative max-w-6xl mx-auto overflow-hidden rounded-[2rem] md:rounded-[2.5rem] bg-[#0c1a33] text-white shadow-[0_40px_90px_-40px_rgba(12,26,51,0.9)]"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_0%_0%,rgba(64,110,190,0.35),transparent_60%)]" />
          <div className="relative grid md:grid-cols-2 items-stretch">
            <div className="p-8 md:p-14 lg:p-16 space-y-6 self-center">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#d9b872]/15 text-[#e2c88a] text-[11px] font-bold tracking-[0.16em] uppercase ring-1 ring-[#d9b872]/30">
                <span className="h-1.5 w-1.5 rounded-full bg-[#d9b872] animate-pulse" />
                {t('home.formacao.badge')}
              </span>
              <h2 className={`${SERIF} text-4xl md:text-5xl font-medium tracking-tight leading-[1.08]`}>
                {t('home.formacao.titleStart')}<span className="italic text-[#e2c88a]">{t('home.formacao.titleAccent')}</span>
              </h2>
              <p className="text-white/70 leading-relaxed text-base md:text-lg max-w-md">{t('home.formacao.desc')}</p>
              <ul className="space-y-3 pt-1">
                {formacaoItems.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base text-white/85">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-[#d9b872]/20 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-[#e2c88a]" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <button onClick={() => navigate('/formacao')} className={`${GOLD_BTN} mt-2 px-7 py-3.5 text-sm`}>
                {t('home.formacao.cta')} <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="relative min-h-[280px] md:min-h-[520px]">
              <img
                src="https://i.ibb.co/bjyq508N/DR-MAURO-CURSO-DE-FORMA-O.jpg"
                alt="Curso de Formação"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r from-[#0c1a33] via-[#0c1a33]/30 to-transparent" />
            </div>
          </div>
        </motion.div>
      </section>

      {/* QUEM SOU EU */}
      <section id="quem-sou-eu" className="py-16 md:py-28">
        <div className="max-w-6xl mx-auto px-5 md:px-6 grid md:grid-cols-[0.9fr_1.1fr] gap-12 md:gap-20 items-center">
          <motion.div {...fadeUp} className="relative order-2 md:order-1 mx-auto w-full max-w-md">
            <div className="absolute -left-4 -top-4 md:-left-6 md:-top-6 h-full w-full rounded-[2rem] border-2 border-[#d9b872]/60" />
            <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-[0_40px_80px_-35px_rgba(12,26,51,0.75)]">
              <img src="https://i.ibb.co/358FCytk/DR-MAURO-2.jpg" alt="Dr. Mauro Kwitko" loading="lazy" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-5 right-4 md:-right-6 rounded-2xl bg-[#0c1a33] text-white px-5 py-4 shadow-xl">
              <p className={`${SERIF} text-3xl text-[#e2c88a] leading-none`}>30+</p>
              <p className="text-[11px] tracking-[0.14em] uppercase text-white/70 mt-1.5">{t('home.about.yearsBadge', { defaultValue: 'anos de prática' })}</p>
            </div>
          </motion.div>

          <motion.div {...fadeUp} className="space-y-6 order-1 md:order-2">
            <span className={`${EYEBROW} text-[#a5823a]`}>{t('home.about.eyebrow')}</span>
            <h2 className={`${SERIF} text-4xl md:text-6xl font-medium tracking-tight leading-[1.05]`}>
              {t('home.about.titleStart')}<span className="italic text-[#a5823a]">{t('home.about.titleAccent')}</span>
            </h2>
            <p className="text-[#0c1a33]/70 leading-relaxed text-lg">{t('home.about.desc')}</p>
            <ul className="space-y-3">
              {aboutItems.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base text-[#0c1a33]/85">
                  <span className="mt-1 w-5 h-5 rounded-full bg-[#d9b872]/30 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-[#7d5f1f]" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="grid grid-cols-3 gap-3 md:gap-4 pt-4">
              {stats.map((s) => (
                <div key={s.label} className="rounded-2xl bg-white px-4 py-5 md:px-6 md:py-6 shadow-[0_18px_40px_-28px_rgba(12,26,51,0.5)] ring-1 ring-[#0c1a33]/5">
                  <p className={`${SERIF} text-4xl md:text-5xl font-medium text-[#14274a] leading-none`}>{s.n}</p>
                  <p className="text-xs md:text-sm text-[#0c1a33]/60 mt-2">{s.label}</p>
                </div>
              ))}
            </div>
            <Link to="/quem-sou-eu" className="inline-flex items-center gap-2 text-sm font-semibold text-[#14274a] hover:gap-3 transition-all">
              {t('common.readMore')} <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* E-BOOKS */}
      {ebooks.length > 0 && (
        <section className="relative py-16 md:py-24 bg-[#0c1a33] text-white">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_100%_0%,rgba(217,184,114,0.14),transparent_60%)]" />
          <div className="relative max-w-6xl mx-auto px-5 md:px-6 mb-10 md:mb-12">
            <motion.div {...fadeUp} className="flex items-end justify-between flex-wrap gap-6">
              <div>
                <span className={`${EYEBROW} text-[#e2c88a]`}>{t('home.ebooks.eyebrow')}</span>
                <h2 className={`${SERIF} text-4xl md:text-5xl font-medium tracking-tight mt-3 max-w-2xl leading-[1.1]`}>{t('home.ebooks.title')}</h2>
                <p className="text-white/65 mt-4 max-w-xl text-base md:text-lg">{t('home.ebooks.desc')}</p>
              </div>
              <Link to="/clube-de-estudos" className={`${GOLD_BTN} px-6 py-3 text-sm`}>
                {t('home.slides.2.cta')} <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>

          <div className="relative">
            <Marquee
              items={ebooks}
              duration={Math.max(60, Math.round(ebooks.length * 8.5))}
              gap={28}
              fadeFrom="from-[#0c1a33]"
              renderItem={(eb) => (
                <CoverCard dark to={`/livros-e-ebooks/ebook/${eb.id}`} cover={eb.cover_url} title={eb.title} more={t('common.readMore')} />
              )}
            />
          </div>
        </section>
      )}

      {/* GALERIA */}
      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-5 md:px-6">
          <motion.div {...fadeUp} className="max-w-2xl mb-10 md:mb-12">
            <span className={`${EYEBROW} text-[#a5823a]`}>{t('home.gallery.eyebrow')}</span>
            <h2 className={`${SERIF} text-4xl md:text-5xl font-medium tracking-tight mt-3`}>{t('home.gallery.title')}</h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[150px] md:auto-rows-[210px] gap-3 md:gap-4">
            {GALLERY.map((g, i) => (
              <motion.div
                key={g.src}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className={`group relative rounded-2xl md:rounded-3xl overflow-hidden bg-[#14274a] shadow-[0_22px_45px_-28px_rgba(12,26,51,0.7)] ${
                  i === 0 || i === 3 ? 'col-span-2 row-span-2' : ''
                }`}
              >
                <img
                  src={g.src}
                  alt={g.label}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c1a33]/85 via-[#0c1a33]/10 to-transparent flex items-end p-4 md:p-5">
                  <span className="text-white text-sm md:text-base font-semibold tracking-wide">{g.label}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* QUOTE */}
      <section className="relative py-20 md:py-28 bg-[#14274a] text-white overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_0%,rgba(217,184,114,0.16),transparent_65%)]" />
        <motion.div {...fadeUp} className="relative max-w-4xl mx-auto px-5 md:px-6 text-center">
          <Quote className="w-12 h-12 text-[#d9b872] mx-auto mb-8" />
          <p className={`${SERIF} italic text-3xl md:text-5xl leading-[1.25] text-white`}>
            “{t('home.quote.text')}”
          </p>
          <p className={`mt-10 ${EYEBROW} text-[#e2c88a]`}>{t('home.quote.author')}</p>
        </motion.div>
      </section>

      {/* ARTIGOS */}
      <section id="artigos" className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-5 md:px-6">
          <motion.div {...fadeUp} className="flex items-end justify-between flex-wrap gap-4 mb-10 md:mb-12">
            <div>
              <span className={`${EYEBROW} text-[#a5823a]`}>{t('home.articles.eyebrow')}</span>
              <h2 className={`${SERIF} text-4xl md:text-5xl font-medium tracking-tight mt-3`}>{t('home.articles.title')}</h2>
            </div>
            <Link to="/artigos" className="text-sm font-semibold text-[#14274a] inline-flex items-center gap-2 hover:gap-3 transition-all">
              {t('common.viewAll')} <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {RECENT_ARTICLES.map((art, i) => (
              <motion.article
                key={art.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group rounded-3xl overflow-hidden bg-white ring-1 ring-[#0c1a33]/5 shadow-[0_24px_50px_-32px_rgba(12,26,51,0.55)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_34px_70px_-30px_rgba(12,26,51,0.7)]"
              >
                <Link to={`/artigos/${art.slug}`} className="block">
                  <div className="relative aspect-[16/11] overflow-hidden bg-[#14274a]">
                    <img
                      src={getArticleImage(art.slug)}
                      alt={art.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c1a33]/35 to-transparent" />
                  </div>
                  <div className="p-6 md:p-7">
                    <h3 className={`${SERIF} text-2xl font-medium tracking-tight leading-snug`}>
                      {t(`articleTitles.${art.slug}`, { defaultValue: art.title })}
                    </h3>
                    <p className="mt-3 text-base text-[#0c1a33]/65 leading-relaxed line-clamp-3">{t(`articleExcerpts.${art.slug}`, { defaultValue: art.excerpt })}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#a5823a] group-hover:gap-3 transition-all">
                      {t('common.readArticle')} <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTATO */}
      <section id="contato" className="px-4 md:px-6 pb-16 md:pb-24">
        <motion.div
          {...fadeUp}
          className="relative max-w-6xl mx-auto overflow-hidden rounded-[2rem] md:rounded-[2.5rem] bg-[#0c1a33] text-white text-center px-6 py-14 md:py-20"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_90%_at_50%_100%,rgba(217,184,114,0.22),transparent_65%)]" />
          <div className="relative max-w-2xl mx-auto">
            <span className={`${EYEBROW} text-[#e2c88a]`}>{t('home.contact.eyebrow')}</span>
            <h2 className={`${SERIF} text-5xl md:text-6xl font-medium tracking-tight mt-4 leading-tight`}>
              {t('home.contact.titleStart')}<span className="italic text-[#e2c88a]">{t('home.contact.titleAccent')}</span>
            </h2>
            <p className="text-white/70 mt-5 leading-relaxed text-lg">{t('home.contact.desc')}</p>
            <div className="flex flex-wrap items-center justify-center gap-3 mt-9">
              <a
                href="https://wa.me/5551926345354?text=Ol%C3%A1%21%20Vim%20pelo%20site%20e%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es..."
                target="_blank"
                rel="noopener noreferrer"
                className={`${GOLD_BTN} px-7 py-3.5 text-sm`}
              >
                <MessageCircle className="w-4 h-4" /> {t('home.contact.whatsapp')}
              </a>
              <a
                href="mailto:contato@maurokwitko.com.br"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/25 text-white text-sm font-semibold hover:bg-white/10 transition-colors"
              >
                <Mail className="w-4 h-4" /> {t('home.contact.email')}
              </a>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
