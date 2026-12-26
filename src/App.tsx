import React, { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Calendar,
  ChevronDown,
  Clock,
  HeartHandshake,
  Home,
  Instagram,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UserRound,
} from "lucide-react";

import { SterlingKineticNav } from "@/components/ui/sterling-kinetic-nav";
import { NavBar, type NavItem } from "@/components/ui/tubelight-navbar";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { LiquidButton } from "@/components/ui/liquid-glass-button";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { ExpandableTabs, type TabEntry } from "@/components/ui/expandable-tabs";
import {
  CopiedIcon,
  HeartIcon,
  NotificationIcon,
  SendIcon,
  SuccessIcon,
} from "@/components/ui/animated-state-icons";
import { MotionFooter } from "@/components/ui/motion-footer";

const WHATSAPP_NUMBER = "5599984731371";
const WHATSAPP_BASE = `https://wa.me/${WHATSAPP_NUMBER}?text=`;
const DEFAULT_WHATSAPP_MSG =
  "Olá, Dra. Heloísa! Vim pelo site e gostaria de agendar uma consulta.";
const WHATSAPP_URL = `${WHATSAPP_BASE}${encodeURIComponent(DEFAULT_WHATSAPP_MSG)}`;
const INSTAGRAM_URL = "https://www.instagram.com/draheloisamontalvo/";
const ADDRESS_FULL =
  "Av. Dorgival Pinheiro de Sousa, 920 — Centro, Imperatriz – MA, Brasil";
const MAPS_EMBED_URL =
  "https://www.google.com/maps?q=Av.+Dorgival+Pinheiro+de+Sousa,+920,+Centro,+Imperatriz+-+MA,+Brasil&output=embed";
const MAPS_DIRECTIONS_URL =
  "https://www.google.com/maps/search/?api=1&query=Av.+Dorgival+Pinheiro+de+Sousa,+920,+Centro,+Imperatriz+-+MA";

const TUBELIGHT_ITEMS: NavItem[] = [
  { name: "Início", url: "#inicio", icon: Home },
  { name: "Sobre", url: "#sobre", icon: UserRound },
  { name: "Facetas", url: "#facetas", icon: Sparkles },
  { name: "Procedimentos", url: "#procedimentos", icon: Stethoscope },
  { name: "Agendar", url: "#agendar", icon: Calendar },
];

interface ProcedureDetail {
  id: string;
  title: string;
  tag: string;
  headline: string;
  description: string;
  highlights: string[];
  duration: string;
  idealFor: string;
  whatsappMsg: string;
}

const PROCEDURES: ProcedureDetail[] = [
  {
    id: "facetas",
    title: "Facetas em Resina",
    tag: "Especialidade em Destaque",
    headline: "Escultura estratificada dente a dente, com brilho e textura naturais.",
    description:
      "Planejamento estético individualizado para harmonizar formato, cor e proporção do sorriso preservando ao máximo a estrutura dental saudável.",
    highlights: [
      "Resinas compostas de alta estética e polimento espelhado",
      "Desenho personalizado ao formato do rosto e dos lábios",
      "Resultado previsível com manutenção simples e conservadora",
    ],
    duration: "Avaliação + execução planejada",
    idealFor: "Dentes escurecidos, desgastados, desalinhamentos leves ou diastemas",
    whatsappMsg:
      "Olá, Dra. Heloísa! Gostaria de agendar uma avaliação para Facetas em Resina.",
  },
  {
    id: "cirurgia",
    title: "Cirurgia Oral Menor",
    tag: "Precisão & Conforto",
    headline: "Procedimentos cirúrgicos seguros com foco em recuperação tranquila.",
    description:
      "Extrações de sisos, cirurgias pré-protéticas e pequenas intervenções realizadas com anestesia confortável, protocolo delicado e acompanhamento pós-operatório.",
    highlights: [
      "Extração de dentes inclusos e terceiros molares (sisos)",
      "Técnicas minimamente traumáticas para menor inchaço",
      "Orientações detalhadas e suporte no pós-operatório",
    ],
    duration: "Sessão com hora marcada",
    idealFor: "Remoção de sisos, raízes residuais e pequenas cirurgias bucais",
    whatsappMsg:
      "Olá, Dra. Heloísa! Gostaria de agendar uma avaliação de Cirurgia Oral Menor.",
  },
  {
    id: "canal",
    title: "Endodontia (Canal)",
    tag: "Preservação Dental",
    headline: "Tratamento de canal focado em alívio da dor e manutenção do dente.",
    description:
      "Desinfecção criteriosa dos canais radiculares para eliminar inflamações ou infecções, devolvendo conforto mastigatório e preservando o elemento natural.",
    highlights: [
      "Diagnóstico preciso para sensibilidade aguda ou dor persistente",
      "Anestesia eficaz e atendimento calmo sem pressa",
      "Restauração planejada para proteger a estrutura tratada",
    ],
    duration: "Conforme avaliação clínica",
    idealFor: "Dor de dente, cáries profundas, fraturas ou sensibilidade intensa",
    whatsappMsg:
      "Olá, Dra. Heloísa! Preciso agendar uma avaliação de Tratamento de Canal (Endodontia).",
  },
  {
    id: "geral",
    title: "Odontologia Geral",
    tag: "Prevenção & Saúde",
    headline: "Cuidado contínuo para manter gengivas saudáveis e sorriso protegido.",
    description:
      "Consultas preventivas, profilaxia completa, clareamento supervisionado e restaurações estéticas para acompanhar sua saúde bucal em todas as fases.",
    highlights: [
      "Limpeza profunda (profilaxia) e remoção de tártaro",
      "Restaurações em resina com acabamento imperceptível",
      "Plano preventivo individualizado para rotina de cuidados",
    ],
    duration: "Consulta de rotina",
    idealFor: "Check-up semestral, limpeza, clareamento e restaurações",
    whatsappMsg:
      "Olá, Dra. Heloísa! Gostaria de agendar uma consulta de Odontologia Geral / check-up.",
  },
];

const PROCEDURE_TABS: TabEntry[] = [
  { title: "Facetas em Resina", icon: Sparkles },
  { title: "Cirurgia Oral", icon: ShieldCheck },
  { type: "separator" },
  { title: "Canal", icon: HeartHandshake },
  { title: "Odontologia Geral", icon: Stethoscope },
];

// Map tab index (which includes separator at index 2) to PROCEDURES index
const TAB_TO_PROC_INDEX: Record<number, number> = {
  0: 0,
  1: 1,
  3: 2,
  4: 3,
};

const FAQS = [
  {
    q: "As facetas em resina precisam desgastar muito o dente?",
    a: "Na maioria dos casos, a técnica em resina composta é extremamente conservadora e preserva a estrutura natural do dente. A necessidade de qualquer ajuste mínimo é definida somente após avaliação clínica presencial.",
  },
  {
    q: "Quanto tempo duram as facetas em resina e como é a manutenção?",
    a: "Com higienização adequada e retornos periódicos para polimento e revisão em consultório, as facetas em resina mantêm brilho, cor e integridade por vários anos.",
  },
  {
    q: "O tratamento de canal ou a extração de siso doem?",
    a: "Os procedimentos são realizados sob anestesia local adequada ao seu caso, com condução calma e delicada para priorizar o conforto durante o atendimento e orientações claras para a recuperação.",
  },
  {
    q: "Como funciona a primeira consulta de avaliação?",
    a: "Na consulta inicial, a Dra. Heloísa escuta suas queixas e objetivos, realiza o exame clínico completo e apresenta um plano de tratamento transparente com etapas e orientações personalizadas.",
  },
  {
    q: "Onde fica o consultório em Imperatriz – MA?",
    a: "Atendemos na Av. Dorgival Pinheiro de Sousa, 920 — Centro, Imperatriz – MA, em localização central de fácil acesso. O agendamento é feito diretamente pelo WhatsApp (99) 98473-1371.",
  },
];

const TRIAGE_INTERESTS = [
  "Facetas em Resina",
  "Cirurgia Oral Menor",
  "Tratamento de Canal",
  "Limpeza / Avaliação Geral",
];

const TRIAGE_PERIODS = ["Manhã", "Tarde", "Mais breve possível"];

function BeforeAfterClinicalSlider() {
  const [pos, setPos] = useState(50);
  const frameRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(4, Math.min(96, pct)));
  };

  return (
    <div className="flex flex-col">
      <div
        ref={frameRef}
        onPointerDown={(e) => {
          draggingRef.current = true;
          (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (!draggingRef.current) return;
          updateFromClientX(e.clientX);
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        onPointerCancel={() => {
          draggingRef.current = false;
        }}
        className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden rounded-[22px] select-none touch-none cursor-ew-resize bg-[#1E1218]"
        role="slider"
        aria-label="Comparativo Antes e Depois de Facetas em Resina"
        aria-valuemin={4}
        aria-valuemax={96}
        aria-valuenow={Math.round(pos)}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") setPos((p) => Math.max(4, p - 5));
          if (e.key === "ArrowRight") setPos((p) => Math.min(96, p + 5));
        }}
      >
        {/* After (Base) */}
        <img
          src="/assets/ba-after.webp"
          alt="Sorriso harmonizado após facetas em resina composta"
          className="h-full w-full object-cover pointer-events-none"
          draggable={false}
        />

        {/* Before (Clipped) */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          <img
            src="/assets/ba-before.webp"
            alt="Sorriso antes da harmonização com facetas em resina"
            className="h-full w-full object-cover"
            draggable={false}
          />
        </div>

        {/* Labels */}
        <span className="pointer-events-none absolute top-3.5 left-3.5 rounded-full border border-[#FBF7F3]/25 bg-[#1E1218]/75 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FBF7F3] backdrop-blur-md">
          Antes
        </span>
        <span className="pointer-events-none absolute top-3.5 right-3.5 rounded-full border border-[#D7B67C]/45 bg-[#3A1A2B]/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D7B67C] backdrop-blur-md">
          Depois
        </span>

        {/* Divider Line & Handle */}
        <div
          className="pointer-events-none absolute top-0 bottom-0 w-[2px] bg-[#D7B67C] shadow-[0_0_16px_rgba(215,182,124,0.8)]"
          style={{ left: `${pos}%` }}
        >
          <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#D7B67C] bg-[#1E1218]/90 text-[#D7B67C] shadow-[0_8px_24px_rgba(0,0,0,0.65)] backdrop-blur-md">
            <span className="text-xs font-bold tracking-tighter">◄ ►</span>
          </div>
        </div>
      </div>

      {/* Bottom Caption & CFO Note */}
      <div className="mt-4 flex flex-col gap-2 px-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs sm:text-sm font-medium text-[#FBF7F3]/90">
          Arraste o controle lateral para comparar naturalidade, alinhamento e brilho.
        </p>
        <p className="text-[11px] text-[#D8C7C0]/70">
          * Imagens ilustrativas de casos clínicos. Resultados variam conforme avaliação individual.
        </p>
      </div>
    </div>
  );
}

export default function App() {
  const [activeTabIdx, setActiveTabIdx] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedInterest, setSelectedInterest] = useState<string>(TRIAGE_INTERESTS[0]);
  const [selectedPeriod, setSelectedPeriod] = useState<string>(TRIAGE_PERIODS[0]);
  const [patientName, setPatientName] = useState<string>("");
  const [copiedAddress, setCopiedAddress] = useState<boolean>(false);

  const activeProcedure = PROCEDURES[TAB_TO_PROC_INDEX[activeTabIdx] ?? 0];

  const customWhatsappUrl = useMemo(() => {
    const greeting = patientName.trim()
      ? `Olá, Dra. Heloísa! Meu nome é ${patientName.trim()}.`
      : "Olá, Dra. Heloísa!";
    const body = `${greeting} Vim pelo site e gostaria de agendar uma avaliação para ${selectedInterest} (preferência de horário: ${selectedPeriod}).`;
    return `${WHATSAPP_BASE}${encodeURIComponent(body)}`;
  }, [patientName, selectedInterest, selectedPeriod]);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(ADDRESS_FULL);
    } catch {
      // Fallback ignored on restricted clipboard
    }
    setCopiedAddress(true);
    window.setTimeout(() => setCopiedAddress(false), 2600);
  };

  return (
    <div className="min-h-screen bg-[#FBF7F3] text-[#1E1218] selection:bg-[#D7B67C]/35 selection:text-[#1E1218]">
      {/* #20 Sterling Gate Kinetic Navigation (Fixed Header + Fullscreen 3-Layer GSAP Menu) */}
      <SterlingKineticNav whatsappUrl={WHATSAPP_URL} instagramUrl={INSTAGRAM_URL} />

      {/* #18 Tubelight Navbar (Desktop Centered Top Pill with Champagne Lamp Glow) */}
      <NavBar items={TUBELIGHT_ITEMS} className="hidden lg:block" />

      {/* HERO SECTION with #07 Aurora Background + #05 Liquid Glass Buttons + Framer Motion */}
      <section id="inicio" className="relative">
        <AuroraBackground className="min-h-[92vh] pt-[96px] pb-16 sm:pt-[112px] lg:pt-[124px] lg:pb-24">
          <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 text-left"
            >
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#D7B67C]/35 bg-[#3A1A2B]/65 px-4 py-1.5 backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#D7B67C] shadow-[0_0_10px_#D7B67C]" />
                <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.2em] text-[#E4C994] whitespace-nowrap">
                  Cirurgiã-Dentista · Imperatriz – MA
                </span>
              </div>

              <h1 className="mt-6 font-serif text-[2.65rem] leading-[1.03] tracking-tight text-[#FBF7F3] sm:text-6xl lg:text-[4.35rem]">
                Seu sorriso,{" "}
                <span className="italic text-[#D7B67C]">lapidado</span> com
                delicadeza.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#E9DDD7]/85 sm:text-lg">
                Dra. Heloísa Montalvo une estética conservadora, precisão clínica e
                atendimento acolhedor em{" "}
                <strong className="font-semibold text-[#FBF7F3]">
                  Facetas em Resina
                </strong>
                , cirurgia oral menor, tratamento de canal e odontologia geral.
              </p>

              {/* #05 Liquid Glass Buttons (Champagne & Glass — Zero Metallic Buttons) */}
              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <LiquidButton
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="champagne"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Agendar Avaliação</span>
                  <ArrowRight className="h-4 w-4" />
                </LiquidButton>

                <LiquidButton
                  href="#facetas"
                  variant="glass"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <Sparkles className="h-4 w-4 text-[#D7B67C]" />
                  <span>Ver Antes &amp; Depois</span>
                </LiquidButton>
              </div>

              {/* #19 Animated State Icons Trust Strip */}
              <div className="mt-10 grid grid-cols-1 gap-3 border-t border-[#D7B67C]/20 pt-6 sm:grid-cols-3">
                <div className="flex items-center gap-3 rounded-2xl border border-[#D7B67C]/15 bg-[#2B1521]/55 px-3.5 py-3 backdrop-blur-md">
                  <SuccessIcon size={22} color="#D7B67C" />
                  <div>
                    <p className="text-xs font-bold text-[#FBF7F3]">Facetas em Resina</p>
                    <p className="text-[11px] text-[#D8C7C0]/75">Estética natural</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-[#D7B67C]/15 bg-[#2B1521]/55 px-3.5 py-3 backdrop-blur-md">
                  <HeartIcon size={22} color="#E8B9B4" />
                  <div>
                    <p className="text-xs font-bold text-[#FBF7F3]">Cuidado Humano</p>
                    <p className="text-[11px] text-[#D8C7C0]/75">Sem pressa</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-[#D7B67C]/15 bg-[#2B1521]/55 px-3.5 py-3 backdrop-blur-md">
                  <NotificationIcon size={22} color="#D7B67C" />
                  <div>
                    <p className="text-xs font-bold text-[#FBF7F3]">Centro de ITZ</p>
                    <p className="text-[11px] text-[#D8C7C0]/75">Hora marcada</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Arched Portrait */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 flex justify-center"
            >
              <div className="relative w-full max-w-[390px] sm:max-w-[430px]">
                {/* Champagne Aura Ring */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 rounded-t-[240px] rounded-b-[34px] border border-[#D7B67C]/30"
                />
                <div className="relative overflow-hidden rounded-t-[230px] rounded-b-[28px] border border-[#D7B67C]/45 bg-[#2A1420] shadow-[0_32px_70px_-24px_rgba(0,0,0,0.85)]">
                  <picture>
                    <source srcSet="/assets/hero-dra-heloisa.webp" type="image/webp" />
                    <img
                      src="/assets/hero-dra-heloisa.jpg"
                      alt="Dra. Heloísa Montalvo, cirurgiã-dentista em Imperatriz – MA"
                      className="aspect-[4/5] w-full object-cover object-top"
                    />
                  </picture>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1E1218] via-[#1E1218]/65 to-transparent p-5 pt-14">
                    <p className="font-serif text-xl text-[#FBF7F3]">
                      Dra. Heloísa Montalvo
                    </p>
                    <p className="text-xs text-[#D7B67C]">
                      Av. Dorgival Pinheiro de Sousa, 920 · Centro
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </AuroraBackground>
      </section>

      {/* SOBRE SECTION (Editorial Light Pearl + Animated State Icons) */}
      <section id="sobre" className="relative bg-[#FBF7F3] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-[28px] border border-[#B98F55]/25 bg-[#F2E7E1] p-2.5 shadow-[0_24px_60px_-28px_rgba(30,18,24,0.28)]">
              <img
                src="/assets/sobre-retrato.webp"
                alt="Retrato clínico da Dra. Heloísa Montalvo"
                className="aspect-[4/5] w-full rounded-[20px] object-cover object-top"
                loading="lazy"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B98F55]">
              Sobre a Dra. Heloísa
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-[1.08] text-[#1E1218] sm:text-5xl">
              Odontologia feita com{" "}
              <span className="italic text-[#5B2742]">escuta, rigor técnico</span> e
              sensibilidade estética.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#4C3942]">
              Cada sorriso carrega uma história única. No consultório da Dra. Heloísa
              Montalvo, em Imperatriz, o atendimento foge do padrão apressado: cada
              etapa — da avaliação inicial ao polimento final — é planejada para unir
              saúde funcional, harmonia facial e naturalidade.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#B98F55]/25 bg-white/80 p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#3A1A2B] text-[#D7B67C]">
                    <Award className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif text-xl text-[#1E1218]">
                    Acabamento Artesanal
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#5C4852]">
                  Facetas em resina esculpidas individualmente, respeitando textura,
                  translucidez e proporção natural.
                </p>
              </div>

              <div className="rounded-2xl border border-[#B98F55]/25 bg-white/80 p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#3A1A2B] text-[#E8B9B4]">
                    <HeartHandshake className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif text-xl text-[#1E1218]">
                    Atendimento Acolhedor
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#5C4852]">
                  Ambiente calmo no Centro de Imperatriz, pensado para quem busca
                  conforto, explicações claras e transparência.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* #14 CONTAINER SCROLL 3D — BEFORE & AFTER CLINICAL SHOWCASE */}
      <section
        id="facetas"
        className="relative overflow-hidden bg-gradient-to-b from-[#1E1218] via-[#2A1420] to-[#1E1218] text-[#FBF7F3]"
      >
        <ContainerScroll
          titleComponent={
            <>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D7B67C]">
                Facetas em Resina · Estética Conservadora
              </p>
              <h2 className="mt-3 font-serif text-4xl leading-[1.06] text-[#FBF7F3] sm:text-5xl lg:text-6xl">
                A transformação que{" "}
                <span className="italic text-[#D7B67C]">preserva</span> sua
                identidade.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-[#D8C7C0]/80">
                Role a página para ver o enquadramento 3D se abrir e deslize o
                comparativo abaixo para observar detalhes de contorno e luminosidade.
              </p>
            </>
          }
        >
          <BeforeAfterClinicalSlider />
        </ContainerScroll>
      </section>

      {/* #12 EXPANDABLE TABS — PROCEDIMENTOS CLÍNICOS */}
      <section id="procedimentos" className="bg-[#F2E7E1] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B98F55]">
              Áreas de Atuação
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-[1.08] text-[#1E1218] sm:text-5xl">
              Cuidado completo, da{" "}
              <span className="italic text-[#5B2742]">estética</span> à saúde bucal.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#5C4852]">
              Selecione um procedimento nas abas interativas abaixo para conhecer o
              protocolo de atendimento.
            </p>

            {/* #12 ExpandableTabs */}
            <div className="mt-8 flex justify-center">
              <ExpandableTabs
                tabs={PROCEDURE_TABS}
                activeIndex={activeTabIdx}
                onChange={(idx) => setActiveTabIdx(idx)}
              />
            </div>
          </div>

          {/* Animated Procedure Card */}
          <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="relative h-full overflow-hidden rounded-[26px] border border-[#B98F55]/25 bg-[#1E1218] shadow-[0_24px_60px_-28px_rgba(30,18,24,0.3)]">
                <img
                  src="/assets/procedimentos-clinica.webp"
                  alt="Consultório odontológico Dra. Heloísa Montalvo em Imperatriz"
                  className="h-full min-h-[290px] w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1E1218]/90 via-[#1E1218]/50 to-transparent p-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#D7B67C]">
                    Consultório em Imperatriz – MA
                  </p>
                  <p className="mt-1 font-serif text-2xl text-[#FBF7F3]">
                    Biossegurança &amp; delicadeza em cada etapa
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProcedure.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="flex h-full flex-col justify-between rounded-[26px] border border-[#B98F55]/30 bg-[#FBF7F3] p-6 sm:p-8 lg:p-10 shadow-[0_20px_50px_-28px_rgba(30,18,24,0.22)]"
                >
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#3A1A2B] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D7B67C]">
                      {activeProcedure.tag}
                    </span>

                    <h3 className="mt-4 font-serif text-3xl text-[#1E1218] sm:text-4xl">
                      {activeProcedure.title}
                    </h3>
                    <p className="mt-2 font-serif text-xl italic text-[#5B2742]">
                      {activeProcedure.headline}
                    </p>
                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4C3942]">
                      {activeProcedure.description}
                    </p>

                    <ul className="mt-6 space-y-3">
                      {activeProcedure.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm text-[#1E1218]"
                        >
                          <span className="mt-0.5 shrink-0">
                            <SuccessIcon size={18} color="#5B2742" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 grid grid-cols-1 gap-3 rounded-2xl bg-[#F2E7E1] p-4 sm:grid-cols-2">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#B98F55]">
                          Indicado para
                        </p>
                        <p className="mt-1 text-xs sm:text-sm font-medium text-[#1E1218]">
                          {activeProcedure.idealFor}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#B98F55]">
                          Atendimento
                        </p>
                        <p className="mt-1 text-xs sm:text-sm font-medium text-[#1E1218]">
                          {activeProcedure.duration}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <LiquidButton
                      href={`${WHATSAPP_BASE}${encodeURIComponent(
                        activeProcedure.whatsappMsg
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="champagne"
                      size="md"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Quero saber sobre {activeProcedure.title}</span>
                    </LiquidButton>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION (Framer Motion Smooth Accordion) */}
      <section id="duvidas" className="bg-[#FBF7F3] py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B98F55]">
              Dúvidas Frequentes
            </p>
            <h2 className="mt-3 font-serif text-4xl text-[#1E1218] sm:text-5xl">
              Respostas claras antes da sua{" "}
              <span className="italic text-[#5B2742]">primeira visita</span>.
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-[#B98F55]/25 bg-white shadow-sm transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                  >
                    <span className="font-serif text-lg sm:text-xl text-[#1E1218]">
                      {item.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="shrink-0 text-[#5B2742]"
                    >
                      <ChevronDown className="h-5 w-5" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className="border-t border-[#F2E7E1] px-5 pb-5 pt-3 text-sm sm:text-base leading-relaxed text-[#4C3942] sm:px-6">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* AGENDAMENTO INTELIGENTE + LOCALIZAÇÃO REAL (GOOGLE MAPS) */}
      <section
        id="agendar"
        className="bg-gradient-to-b from-[#F2E7E1] to-[#FBF7F3] py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Interactive WhatsApp Triage Card */}
            <div className="lg:col-span-7 rounded-[28px] border border-[#D7B67C]/30 bg-[#1E1218] p-6 sm:p-8 lg:p-10 text-[#FBF7F3] shadow-[0_28px_70px_-30px_rgba(30,18,24,0.55)]">
              <div className="flex items-center gap-4">
                <img
                  src="/assets/agendar-retrato.webp"
                  alt="Dra. Heloísa Montalvo"
                  className="h-16 w-16 rounded-2xl border border-[#D7B67C]/45 object-cover object-top"
                  loading="lazy"
                />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D7B67C]">
                    Agendamento Rápido
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#FBF7F3]">
                    Prepare sua mensagem no WhatsApp
                  </h2>
                </div>
              </div>

              <div className="mt-7 space-y-5">
                <div>
                  <label
                    htmlFor="patient-name"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#D7B67C]"
                  >
                    Seu nome (opcional)
                  </label>
                  <input
                    id="patient-name"
                    type="text"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="Como gostaria de ser chamado(a)?"
                    className="mt-2 w-full rounded-xl border border-[#D7B67C]/25 bg-[#2B1622] px-4 py-3 text-sm text-[#FBF7F3] placeholder:text-[#D8C7C0]/45 focus:border-[#D7B67C] focus:outline-none"
                  />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D7B67C]">
                    1. Qual procedimento você busca?
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {TRIAGE_INTERESTS.map((opt) => {
                      const active = selectedInterest === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setSelectedInterest(opt)}
                          className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                            active
                              ? "bg-[#D7B67C] text-[#1E1218] shadow-[0_6px_18px_-6px_rgba(215,182,124,0.7)]"
                              : "border border-[#D7B67C]/25 bg-[#2B1622]/80 text-[#FBF7F3]/85 hover:border-[#D7B67C]/60"
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D7B67C]">
                    2. Preferência de turno
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {TRIAGE_PERIODS.map((period) => {
                      const active = selectedPeriod === period;
                      return (
                        <button
                          key={period}
                          type="button"
                          onClick={() => setSelectedPeriod(period)}
                          className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                            active
                              ? "bg-[#E8B9B4] text-[#1E1218]"
                              : "border border-[#D7B67C]/25 bg-[#2B1622]/80 text-[#FBF7F3]/85 hover:border-[#D7B67C]/60"
                          }`}
                        >
                          {period}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-2">
                  <LiquidButton
                    href={customWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="champagne"
                    size="lg"
                    className="w-full"
                  >
                    <SendIcon size={18} color="#1E1218" />
                    <span>Enviar pelo WhatsApp · (99) 98473-1371</span>
                  </LiquidButton>
                </div>
              </div>
            </div>

            {/* Real Interactive Google Maps + Address Copy Card */}
            <div
              id="contato"
              className="lg:col-span-5 flex flex-col justify-between overflow-hidden rounded-[28px] border border-[#B98F55]/30 bg-white shadow-[0_24px_60px_-28px_rgba(30,18,24,0.2)]"
            >
              <div className="p-6 sm:p-7">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B98F55]">
                  Localização &amp; Contato
                </p>
                <h3 className="mt-2 font-serif text-3xl text-[#1E1218]">
                  Centro de Imperatriz – MA
                </h3>
                <p className="mt-3 flex items-start gap-2.5 text-sm text-[#4C3942]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#5B2742]" />
                  <span>{ADDRESS_FULL}</span>
                </p>
                <p className="mt-2 flex items-center gap-2.5 text-sm text-[#4C3942]">
                  <Clock className="h-4 w-4 shrink-0 text-[#5B2742]" />
                  <span>Atendimento com horário previamente agendado</span>
                </p>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex items-center gap-2 rounded-full border border-[#B98F55]/40 bg-[#FBF7F3] px-4 py-2 text-xs font-semibold text-[#1E1218] transition hover:bg-[#F2E7E1]"
                  >
                    <CopiedIcon size={16} color="#5B2742" />
                    <span>{copiedAddress ? "Endereço copiado" : "Copiar endereço"}</span>
                  </button>

                  <a
                    href={MAPS_DIRECTIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#3A1A2B] px-4 py-2 text-xs font-semibold text-[#FBF7F3] transition hover:bg-[#5B2742]"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#D7B67C]" />
                    <span>Abrir no Maps</span>
                  </a>

                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#B98F55]/40 bg-[#FBF7F3] px-4 py-2 text-xs font-semibold text-[#1E1218] transition hover:bg-[#F2E7E1]"
                  >
                    <Instagram className="h-3.5 w-3.5 text-[#5B2742]" />
                    <span>@draheloisamontalvo</span>
                  </a>
                </div>
              </div>

              <div className="h-[260px] w-full border-t border-[#F2E7E1] lg:h-full lg:min-h-[280px]">
                <iframe
                  title="Mapa do consultório Dra. Heloísa Montalvo em Imperatriz – MA"
                  src={MAPS_EMBED_URL}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* #06 MOTION FOOTER (GSAP ScrollTrigger Parallax + Marquee + Magnetic Glass Pills) */}
      <MotionFooter
        whatsappUrl={WHATSAPP_URL}
        instagramUrl={INSTAGRAM_URL}
        mapsUrl={MAPS_DIRECTIONS_URL}
      />
    </div>
  );
}
