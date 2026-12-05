import { useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ShoppingCart, Gift, Tag, Sparkles, BookOpen, Video, CalendarDays } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { BOOKS } from '@/data/books';
import { NATAL, besouroLink, isNatalBook } from '@/data/natal';
import { useEbooks } from '@/hooks/useSupabaseData';
import Marquee from '@/components/public/Marquee';
import ExpandableSynopsis from '@/components/public/ExpandableSynopsis';
import BookReviews from '@/components/public/BookReviews';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

const PUTIN_EBOOK_ID = '6c60c3e2-087e-437c-899e-cbb2fae624a4';

const youtubeEmbed = (url?: string) => {
  if (!url) return null;
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([\w-]{11})/);
  return m ? `https://www.youtube.com/embed/${m[1]}` : null;
};


const LivroDetalhe = () => {
  const { t } = useTranslation();
  const { tipo, id } = useParams<{ tipo: string; id: string }>();
  const { ebooks } = useEbooks();
  const [feiraOpen, setFeiraOpen] = useState(false);
  const isFeira = tipo === 'ebook' && id === PUTIN_EBOOK_ID;

  if (tipo !== 'fisico' && tipo !== 'ebook') return <Navigate to="/livros-e-ebooks" replace />;


  let titulo = '';
  let autor = 'Dr. Mauro Kwitko';
  let cover = '';
  let synopsis = '';
  let videoUrl: string | undefined;
  let preco = '';
  let comprarLink = '#';
  let coverScale: number | undefined;
  let dataReady = true;

  if (tipo === 'fisico') {
    const book = BOOKS.find((b) => b.slug === id);
    if (!book) return <Navigate to="/livros-e-ebooks" replace />;
    titulo = t(`books.${book.slug}.title`, { defaultValue: book.title });
    cover = book.cover;
    synopsis = t(`books.${book.slug}.synopsis`, { defaultValue: book.synopsis || '' });
    videoUrl = book.videoUrl;
    preco = book.price;
    comprarLink = isNatalBook(book.slug) ? besouroLink(book) : book.link;
    coverScale = book.coverScale;
  } else {
    const ebook = ebooks.find((e) => e.id === id);
    if (ebooks.length === 0) {
      dataReady = false;
    } else if (!ebook) {
      return <Navigate to="/livros-e-ebooks" replace />;
    } else {
      titulo = ebook.title;
      autor = ebook.author;
      cover = ebook.cover_url || '';
      synopsis = ebook.description || '';
      videoUrl = (ebook as any).video_url || undefined;
      comprarLink = 'https://www.amazon.com.br/s?k=Dr.+Mauro+Kwitko';
    }
  }

  const embed = youtubeEmbed(videoUrl);

  const sugestoes = [
    ...BOOKS.filter((b) => !(tipo === 'fisico' && b.slug === id)).map((b) => ({
      key: 'f-' + b.slug,
      cover: b.cover,
      title: b.title,
      to: `/livros-e-ebooks/fisico/${b.slug}`,
      coverScale: b.coverScale,
    })),
    ...ebooks
      .filter((e) => !(tipo === 'ebook' && e.id === id))
      .map((e) => ({ key: 'e-' + e.id, cover: e.cover_url || '', title: e.title, to: `/livros-e-ebooks/ebook/${e.id}`, coverScale: undefined as number | undefined })),
  ].filter((i) => i.cover);

  if (!dataReady) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="bg-background">
      <section className="pt-28 md:pt-36 pb-16 md:pb-24 px-5 md:px-6">
        <div className="max-w-6xl mx-auto">
          <Link
            to="/livros-e-ebooks"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" /> {t('livroDetalhe.back')}
          </Link>

          <div className="grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-8 md:gap-12">
            {/* Capa */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="md:sticky md:top-32 self-start"
            >
              <div className="relative aspect-[2/3] rounded-2xl overflow-hidden bg-muted shadow-2xl max-w-sm mx-auto">
                {cover ? (
                  <img
                    src={cover}
                    alt={titulo}
                    style={coverScale ? { transform: `scale(${coverScale})` } : undefined}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                    <BookOpen className="w-16 h-16" />
                  </div>
                )}
              </div>
            </motion.div>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="flex flex-col gap-6"
            >
              <div>
                <span className="inline-block text-xs font-semibold tracking-[0.2em] text-primary uppercase mb-3">
                  {tipo === 'fisico' ? t('livroDetalhe.fisico') : t('livroDetalhe.ebook')}
                </span>
                <h1 className="text-3xl md:text-5xl font-bold tracking-tight leading-[1.1] mb-2">{titulo}</h1>
                <p className="text-base text-muted-foreground">{t('livroDetalhe.by')} {autor}</p>
              </div>

              {tipo === 'fisico' && (
                <p className="text-3xl md:text-4xl font-bold text-primary">{preco}</p>
              )}

              <div>
                <h2 className="text-sm font-semibold tracking-[0.18em] text-foreground/60 uppercase mb-2">
                  {t('livroDetalhe.synopsis')}
                </h2>
                <ExpandableSynopsis text={synopsis} />
              </div>

              {isFeira ? (
                /* Feira do Livro de Porto Alegre */
                <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5 md:p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <CalendarDays className="w-4 h-4 text-amber-700" />
                    <h3 className="text-sm font-semibold tracking-[0.18em] text-amber-800 uppercase">
                      Dr. Mauro na Feira do Livro
                    </h3>
                  </div>
                  <p className="text-sm md:text-base text-amber-900/85 leading-relaxed">
                    Dr. Mauro estará com um estande na <strong>72ª Feira do Livro de Porto Alegre</strong>,
                    de <strong>30 de outubro a 15 de novembro de 2026</strong>, na Praça da Alfândega, no Centro Histórico.
                  </p>
                  <p className="text-sm md:text-base text-amber-900/85 leading-relaxed mt-3">
                    <strong>2 de novembro, às 14h</strong> — palestra na Sala dos Jacarandás, Clube do Comércio
                    (Rua dos Andradas, 1085 — 2º andar), com sessão de autógrafos logo após.
                  </p>
                </div>
              ) : (
                /* Comentário do Autor */
                <div className="rounded-2xl border border-border/60 bg-secondary/40 p-5 md:p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Video className="w-4 h-4 text-primary" />
                    <h3 className="text-sm font-semibold tracking-[0.18em] text-foreground/70 uppercase">
                      {t('livroDetalhe.authorComment')}
                    </h3>
                  </div>
                  {embed ? (
                    <div className="aspect-video rounded-xl overflow-hidden bg-black">
                      <iframe
                        src={embed}
                        title={titulo}
                        className="w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  ) : (
                    <div className="aspect-video rounded-xl bg-background/60 border border-dashed border-border flex items-center justify-center text-sm text-muted-foreground">
                      {t('livroDetalhe.videoSoon')}
                    </div>
                  )}
                </div>
              )}


              {/* CTAs */}
              {tipo === 'fisico' ? (
                <div className="flex flex-col gap-3">
                  <a
                    href={comprarLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition-all shadow-lg hover:shadow-xl"
                  >
                    <ShoppingCart className="w-5 h-5" /> {t('livroDetalhe.buy')}
                  </a>
                  {id && isNatalBook(id) && (
                    <p className="text-center text-sm font-semibold text-amber-800 bg-amber-50 border border-amber-300 rounded-xl px-4 py-2">
                      🎄 {t('natal.detailNotice', { defaultValue: 'Campanha de Natal: use o cupom' })}{' '}
                      <span className="font-mono tracking-wider">{NATAL.coupon}</span>{' '}
                      {t('natal.detailNotice2', { defaultValue: 'e ganhe 20% de desconto na BesouroBox' })}
                    </p>
                  )}
                  <motion.div
                    animate={{ scale: [1, 1.03, 1] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <Link
                      to="/clube-de-estudos"
                      className="inline-flex w-full items-center justify-center gap-2 px-6 py-4 rounded-full bg-emerald-50 text-emerald-800 font-semibold border-2 border-emerald-300 hover:border-emerald-500 hover:bg-emerald-100 transition-colors"
                    >
                      <Tag className="w-5 h-5" /> {t('livroDetalhe.buyDiscount')}
                    </Link>
                  </motion.div>
                  <Link
                    to="/clube-de-estudos"
                    className="block rounded-2xl border border-emerald-200 bg-emerald-50 p-5 hover:bg-emerald-100 transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-700 flex items-center justify-center shrink-0">
                        <Sparkles className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-emerald-800 mb-1">
                          {t('livroDetalhe.discountTitle')}
                        </p>
                        <p className="text-sm text-emerald-900/75 leading-relaxed">
                          {t('livroDetalhe.discountDesc')}{' '}
                          <span className="font-semibold text-emerald-700 hover:text-emerald-800 hover:underline">
                            {t('livroDetalhe.knowClub')}
                          </span>
                        </p>
                      </div>
                    </div>
                  </Link>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {isFeira ? (
                    <button
                      type="button"
                      onClick={() => setFeiraOpen(true)}
                      className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-amber-400 text-amber-950 font-bold hover:bg-amber-300 transition-all shadow-lg shadow-amber-400/40 hover:shadow-xl ring-2 ring-amber-500/40 text-center"
                    >
                      <ShoppingCart className="w-5 h-5 shrink-0" /> Comprar na Feira do Livro de Porto Alegre
                    </button>
                  ) : (
                    <a
                      href={comprarLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition-all shadow-lg hover:shadow-xl"
                    >
                      <ShoppingCart className="w-5 h-5" /> {t('livroDetalhe.buy')}
                    </a>
                  )}

                  <motion.div
                    animate={{ scale: [1, 1.03, 1] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <Link
                      to="/clube-de-estudos"
                      className="inline-flex w-full items-center justify-center gap-2 px-6 py-4 rounded-full bg-emerald-50 text-emerald-800 font-semibold border-2 border-emerald-300 hover:border-emerald-500 hover:bg-emerald-100 transition-colors"
                    >
                      <Gift className="w-5 h-5" /> {t('livroDetalhe.getFree')}
                    </Link>
                  </motion.div>
                  <Link
                    to="/clube-de-estudos"
                    className="block rounded-2xl border border-emerald-200 bg-emerald-50 p-5 hover:bg-emerald-100 transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-700 flex items-center justify-center shrink-0">
                        <Sparkles className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-emerald-800 mb-1">
                          {t('livroDetalhe.freeTitle')}
                        </p>
                        <p className="text-sm text-emerald-900/75 leading-relaxed">
                          {t('livroDetalhe.freeDesc')}{' '}
                          <span className="font-semibold text-emerald-700 hover:text-emerald-800 hover:underline">
                            {t('livroDetalhe.knowClub')}
                          </span>
                        </p>
                      </div>
                    </div>
                  </Link>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="px-5 md:px-6 pb-16">
        <div className="max-w-6xl mx-auto">
          <BookReviews bookType={tipo as 'fisico' | 'ebook'} bookId={id!} />
        </div>
      </section>

      {sugestoes.length > 0 && (
        <section className="py-16 md:py-20 px-5 md:px-6 bg-secondary/30">
          <div className="max-w-7xl mx-auto mb-8 md:mb-10 text-center">
            <span className="inline-block text-xs font-semibold tracking-[0.2em] text-primary uppercase mb-2">
              {t('livroDetalhe.alsoLikeEyebrow')}
            </span>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{t('livroDetalhe.alsoLikeTitle')}</h2>
          </div>
          <Marquee
            items={sugestoes}
            duration={55}
            renderItem={(item) => (
              <Link
                to={item.to}
                className="block w-[160px] h-[240px] md:w-[200px] md:h-[300px] rounded-xl overflow-hidden bg-muted shadow-md hover:shadow-xl transition-shadow relative"
              >
                <img
                  src={item.cover}
                  alt={item.title}
                  style={item.coverScale ? { transform: `scale(${item.coverScale})` } : undefined}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </Link>
            )}
          />
        </section>
      )}

      <Dialog open={feiraOpen} onOpenChange={setFeiraOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl">Venha para a Feira do Livro prestigiar esse momento!</DialogTitle>
            <DialogDescription className="text-base leading-relaxed pt-2 text-left">
              72ª Feira do Livro de Porto Alegre — de 30 de outubro a 15 de novembro de 2026, na Praça da Alfândega,
              Centro Histórico. Dr. Mauro estará com um estande e o livro estará à venda lá.
              <br />
              <br />
              <strong>2 de novembro, às 14h:</strong> palestra na Sala dos Jacarandás, Clube do Comércio
              (Rua dos Andradas, 1085 — 2º andar), com sessão de autógrafos logo após.
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>

  );
};

export default LivroDetalhe;
