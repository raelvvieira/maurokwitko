import { motion } from 'framer-motion';
import {
  BookOpen,
  Users,
  Sparkles,
  Download,
  Check,
  Stethoscope,
  Leaf,
  GraduationCap,
  HeartHandshake,
  School,
  ArrowRight,
  ArrowUpRight,
  MapPin,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import abprLogo from '@/assets/formacao/abpr-logo.png';
import lotusImg from '@/assets/formacao/lotus.jpg';
import salaImg from '@/assets/formacao/sala.jpg';

// Cores da ABPR (as mesmas do portalabpr.org)
const ABPR_SITE = 'https://portalabpr.org';
const PROGRAMA_PDF = 'https://maurokwitko.com.br/wp-content/uploads/2022/09/PROGRAMA-DO-CURSO.pdf';

const ABPR_FATOS = [
  { valor: '2004', label: 'ano de fundação da ABPR' },
  { valor: '18 ou 24', label: 'meses de duração do Curso' },
  { valor: '17', label: 'estados com ministrantes' },
];

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-block text-[11px] font-semibold tracking-[0.24em] text-[#7a5796] uppercase mb-4">
    {children}
  </span>
);

const WhatsAppIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.768.967-.941 1.164-.173.198-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.626.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12.05 21.785h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.892 6.994c-.003 5.45-4.437 9.884-9.884 9.884zm8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const NOVAS_TURMAS = [
  { cidade: 'Salvador/BA', url: 'https://chat.whatsapp.com/DPnvhog8cfz5fwnzjsiucu' },
  { cidade: 'Belo Horizonte/MG', url: 'https://chat.whatsapp.com/HgFWrXebFeb1XTIWVNj72V' },
  { cidade: 'Teresina/PI', url: 'https://chat.whatsapp.com/Ip2QzsjSCC68Rvi4Dl9pRH' },
  { cidade: 'Vitória/ES', url: 'https://chat.whatsapp.com/EaqYefZWs9xG2Oc0TubzG8' },
  { cidade: 'Campo Grande/MS', url: 'https://chat.whatsapp.com/HCsR6XVAnyM1cjjzE008mH' },
  { cidade: 'Cuiabá/MT', url: 'https://chat.whatsapp.com/FCdVYDY47kPLPpvtLbgCrU' },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
};

const PILARES = [
  'Infância, continuação da vida passada',
  'A finalidade e o aproveitamento da encarnação',
  'As armadilhas e os gatilhos terrenos como ferramentas de evolução',
  'Como promover a nossa Reforma Íntima',
  'O que é o Livre Arbítrio',
];

const MODULOS = [
  {
    icon: BookOpen,
    img: 'https://i.ibb.co/MDJBY2J0/AULAS-TE-RICAS.jpg',
    label: 'Aulas Teóricas',
    items: [
      'O que é a Psicoterapia Reencarnacionista',
      'A Investigação do Inconsciente (“Regressões”)',
      'Os níveis do ego',
      'A Ilusão dos Rótulos das Cascas (Maya)',
      'Somos o Todo e suas micro-manifestações',
    ],
  },
  {
    icon: Users,
    img: 'https://i.ibb.co/HDQbPzRX/AULAS-PR-TICAS.jpg',
    label: 'Aulas Práticas',
    items: [
      'Grupos de Prática de Investigação do Inconsciente',
      'Simulação de Plano Astral',
      'As gotinhas do Mar',
      'O Encontro consigo mesmo',
      'Rodadas de inferioridades e de virtudes',
    ],
  },
  {
    icon: Sparkles,
    img: 'https://i.ibb.co/6JTKCKpx/EVOLU-O-CONSCIENCIAL.jpg',
    label: 'Evolução Consciencial',
    items: [
      'A Personalidade Congênita',
      'A Programação para a atual encarnação',
      'O Livre-Arbítrio pré-reencarnatório',
      'O Livre-Arbítrio durante a encarnação',
      'Como libertar-se de si mesmo e alcançar o ego ancião',
    ],
  },
];

const CRITERIOS = [
  { icon: Stethoscope, titulo: 'Profissional da Saúde Oficial', desc: 'Médicos, psiquiatras, psicólogos, nutricionistas, fisioterapeutas, enfermeiros etc.' },
  { icon: Leaf, titulo: 'Profissional da Saúde Alternativa', desc: 'Terapeutas florais, reikianos, astrólogos, numerólogos, massoterapeutas etc.' },
  { icon: GraduationCap, titulo: 'Estudante na área da saúde', desc: 'Cursando áreas oficiais ou alternativas com objetivo de tornar-se profissional.' },
  { icon: HeartHandshake, titulo: 'Trabalhadores de Instituições Religiosas', desc: 'Médiuns atuantes em Centro Espírita ou Espiritualista.' },
  { icon: School, titulo: 'Profissional da Educação', desc: 'Professores, pedagogos, psicopedagogos etc.' },
];


const Formacao = () => {
  const { t } = useTranslation();
  return (
    <div className="bg-white text-[#11212d]">
      {/* Hero */}
      <section className="relative overflow-hidden pt-28 md:pt-36 pb-16 md:pb-24 px-5 md:px-6">
        <img src={lotusImg} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-white/30" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-white" />

        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center">
          <motion.div {...fadeUp}>
            {/* Assinatura: ABPR + Dr. Mauro */}
            <div className="inline-flex items-center gap-3 rounded-full bg-white/90 backdrop-blur pl-2 pr-5 py-2 ring-1 ring-[#a27fb9]/40 shadow-sm mb-8">
              <img src={abprLogo} alt="ABPR — Associação Brasileira de Psicoterapia Reencarnacionista" className="w-12 h-12" />
              <span className="text-left leading-tight">
                <span className="block text-[10px] font-semibold tracking-[0.2em] uppercase text-[#7a5796]">Realização ABPR</span>
                <span className="block text-sm font-medium text-[#11212d]/80">com Dr. Mauro Kwitko, fundador</span>
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.05] mb-6 [overflow-wrap:normal] [word-break:normal] [hyphens:none]">
              {t('formacao.titleStart')}
              <span className="text-[#7a5796]">{t('formacao.titleAccent')}</span>
            </h1>
            <p className="text-lg text-[#11212d]/70 leading-relaxed max-w-xl mb-9">{t('formacao.desc')}</p>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#turmas"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#7a5796] text-white font-semibold hover:bg-[#684a81] transition-colors shadow-lg shadow-[#7a5796]/25"
              >
                Ver novas turmas <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={PROGRAMA_PDF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white/90 text-[#11212d] font-semibold ring-1 ring-[#11212d]/15 hover:ring-[#7a5796] transition-all"
              >
                <Download className="w-4 h-4" /> Programa do Curso
              </a>
            </div>
          </motion.div>

          <motion.div {...fadeUp} className="relative max-w-sm mx-auto lg:max-w-none w-full">
            <div className="rounded-[2rem] overflow-hidden shadow-2xl aspect-[4/5] bg-[#f4f0f7] ring-1 ring-white">
              <img
                src="https://i.ibb.co/bjyq508N/DR-MAURO-CURSO-DE-FORMA-O.jpg"
                alt="Dr. Mauro Kwitko ministrando o Curso de Formação"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <img
              src={abprLogo}
              alt=""
              aria-hidden="true"
              className="absolute -bottom-6 -left-6 w-28 h-28 md:w-36 md:h-36 drop-shadow-xl"
            />
          </motion.div>
        </div>
      </section>

      {/* A ABPR */}
      <section className="py-16 md:py-24 px-5 md:px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div {...fadeUp} className="rounded-[2rem] overflow-hidden aspect-[4/3] bg-[#f4f0f7] shadow-xl">
            <img
              src="https://i.ibb.co/ksCJ5Jbw/ENCONTRO-NACIONAL-DA-ABPR.jpg"
              alt="Encontro Nacional da ABPR"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </motion.div>
          <motion.div {...fadeUp}>
            <Eyebrow>Quem realiza o Curso</Eyebrow>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">{t('quemSouEu.abprTitle')}</h2>
            <div className="space-y-4 text-base md:text-lg text-[#11212d]/75 leading-relaxed">
              <p>{t('quemSouEu.abprP1')}</p>
              <p>{t('quemSouEu.abprP2')}</p>
              <p>
                O Dr. Mauro Kwitko é Fundador, Patrono e Diretor de Ensino da ABPR. As turmas do Curso de Formação são
                da ABPR e conduzidas pelos seus Ministrantes.
              </p>
            </div>
            <dl className="grid grid-cols-3 gap-4 mt-9 pt-8 border-t border-[#11212d]/10">
              {ABPR_FATOS.map((f) => (
                <div key={f.label}>
                  <dt className="sr-only">{f.label}</dt>
                  <dd className="text-2xl md:text-3xl font-bold text-[#7a5796]">{f.valor}</dd>
                  <dd className="text-xs md:text-sm text-[#11212d]/60 mt-1 leading-snug">{f.label}</dd>
                </div>
              ))}
            </dl>
            <a
              href={ABPR_SITE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 mt-8 text-sm font-semibold text-[#7a5796] hover:text-[#684a81]"
            >
              Conhecer a ABPR <ArrowUpRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* O que é / objetivo */}
      <section className="py-16 md:py-24 px-5 md:px-6 bg-[#f7f4fa]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div {...fadeUp}>
            <Eyebrow>{t('formacao.whatEyebrow')}</Eyebrow>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">{t('formacao.whatTitle')}</h2>
            <p className="text-base md:text-lg text-[#11212d]/75 leading-relaxed mb-8">{t('formacao.whatDesc')}</p>
            <ul className="divide-y divide-[#11212d]/10 border-y border-[#11212d]/10">
              {PILARES.map((p, i) => (
                <li key={p} className="flex gap-4 items-baseline py-3.5">
                  <span className="text-xs font-semibold text-[#a27fb9] tabular-nums">0{i + 1}</span>
                  <span className="text-base text-[#11212d]/85">{p}</span>
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div {...fadeUp} className="rounded-[2rem] overflow-hidden aspect-[4/3] lg:aspect-[4/5] shadow-xl bg-white">
            <img src={salaImg} alt="Sala preparada para uma aula em grupo" className="w-full h-full object-cover" loading="lazy" />
          </motion.div>
        </div>
      </section>

      {/* Conteúdo do Curso */}
      <section className="py-16 md:py-24 px-5 md:px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeUp} className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <Eyebrow>{t('formacao.contentEyebrow')}</Eyebrow>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{t('formacao.contentTitle')}</h2>
            </div>
            <a
              href={PROGRAMA_PDF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#11212d] text-white text-sm font-semibold hover:bg-[#1c3345] transition-colors self-start md:self-auto"
            >
              <Download className="w-4 h-4" /> {t('formacao.downloadProgram')}
            </a>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {MODULOS.map((m, i) => (
              <motion.div
                key={m.label}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: i * 0.1 }}
                className="group rounded-3xl bg-white ring-1 ring-[#11212d]/10 overflow-hidden hover:ring-[#a27fb9] hover:shadow-xl transition-all"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#f4f0f7]">
                  <img
                    src={m.img}
                    alt={m.label}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
                <div className="p-7">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-full bg-[#a27fb9]/15 text-[#7a5796] flex items-center justify-center">
                      <m.icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold">{m.label}</h3>
                  </div>
                  <ul className="space-y-2.5">
                    {m.items.map((it) => (
                      <li key={it} className="flex gap-2.5 items-start text-sm text-[#11212d]/75">
                        <Check className="w-4 h-4 text-[#a27fb9] shrink-0 mt-0.5" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Critérios */}
      <section className="py-16 md:py-24 px-5 md:px-6 bg-[#11212d] text-white">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeUp} className="max-w-3xl mb-12">
            <span className="inline-block text-[11px] font-semibold tracking-[0.24em] text-[#c9b3d9] uppercase mb-4">
              {t('formacao.criteriaEyebrow')}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">{t('formacao.criteriaTitle')}</h2>
            <p className="text-base text-white/70 leading-relaxed">{t('formacao.criteriaDesc')}</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 rounded-3xl overflow-hidden">
            {CRITERIOS.map((c, i) => (
              <motion.div
                key={c.titulo}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: i * 0.06 }}
                className="bg-[#11212d] p-7 hover:bg-[#172b3a] transition-colors"
              >
                <c.icon className="w-6 h-6 text-[#c9b3d9] mb-5" />
                <h3 className="font-semibold text-base mb-2">{c.titulo}</h3>
                <p className="text-sm text-white/65 leading-relaxed">{c.desc}</p>
              </motion.div>
            ))}
            <div className="bg-[#11212d] p-7 hidden lg:flex items-center justify-center">
              <img src={abprLogo} alt="" aria-hidden="true" className="w-24 h-24 opacity-90" />
            </div>
          </div>
        </div>
      </section>

      {/* Novas Turmas por cidade */}
      <section id="turmas" className="py-16 md:py-24 px-5 md:px-6 scroll-mt-24">
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeUp} className="text-center mb-12">
            <img src={abprLogo} alt="ABPR" className="w-20 h-20 mx-auto mb-6" />
            <Eyebrow>Novas Turmas da ABPR</Eyebrow>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Curso de Formação em {NOVAS_TURMAS.length} cidades
            </h2>
            <p className="text-base text-[#11212d]/65 leading-relaxed max-w-2xl mx-auto">
              Novas turmas serão ministradas por Ministrantes da ABPR. Entre no grupo de WhatsApp da sua cidade para
              receber as informações, sem compromisso.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {NOVAS_TURMAS.map((t2, i) => (
              <motion.a
                key={t2.cidade}
                href={t2.url}
                target="_blank"
                rel="noopener noreferrer"
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: i * 0.05 }}
                className="group flex items-center justify-between gap-3 rounded-2xl bg-white ring-1 ring-[#11212d]/10 px-6 py-5 hover:ring-[#a27fb9] hover:shadow-lg transition-all"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <MapPin className="w-4 h-4 text-[#a27fb9] shrink-0" />
                  <span className="min-w-0">
                    <span className="block font-semibold text-lg truncate">{t2.cidade}</span>
                    <span className="block text-xs text-[#11212d]/55">{t('formacao.joinWhats')}</span>
                  </span>
                </span>
                <span className="w-11 h-11 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <WhatsAppIcon className="w-5 h-5" />
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Formacao;
