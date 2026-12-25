"use client";

import React, { useRef, useState, type FormEvent } from "react";
import {
  Instrument_Serif,
  La_Belle_Aurore,
  Plus_Jakarta_Sans,
} from "next/font/google";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import {
  Code2,
  Cloud,
  LayoutGrid,
  Network,
  ArrowLeftRight,
  Target,
  ChevronDown,
  Menu,
  X,
  Mail,
  Phone,
  MessageSquare,
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const signature = La_Belle_Aurore({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-signature",
  display: "swap",
});

const COLORS = {
  bg: "#FCFCFB",
  surface: "#F4F4F1",
  ink: "#121316",
  muted: "#5A5D66",
  line: "#E4E4DF",
  accent: "#1F42B8",
  accentHover: "#173392",
  dark: "#121316",
  darkMuted: "#A1A4AD",
  darkLine: "rgba(255,255,255,0.12)",
} as const;

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 44 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, delay, ease: EASE_OUT },
  }),
};

const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    transition: { duration: 0.65, delay, ease: EASE_OUT },
  }),
};

const scaleReveal: Variants = {
  hidden: { opacity: 0, scale: 0.93, y: 36 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.78, delay, ease: EASE_OUT },
  }),
};

const lineExpand: Variants = {
  hidden: { scaleX: 0, originX: 0 },
  visible: (delay: number = 0) => ({
    scaleX: 1,
    transition: { duration: 0.85, delay, ease: EASE_OUT },
  }),
};

const SERVICES = [
  {
    title: "Software Development",
    description:
      "Custom web applications and digital platforms shaped around your customers, your workflows, and your business goals.",
    tags: "Web applications · Custom platforms",
    icon: Code2,
  },
  {
    title: "SaaS Development",
    description:
      "Turn a product idea into a subscription platform, with thoughtful user journeys and a practical roadmap from MVP to growth.",
    tags: "MVP planning · Subscription products",
    icon: Cloud,
  },
  {
    title: "Enterprise Systems",
    description:
      "Bring everyday operations together with internal tools, business dashboards, and systems built around the way your team works.",
    tags: "Internal tools · Workflow management",
    icon: LayoutGrid,
  },
  {
    title: "System Design & Architecture",
    description:
      "Give your product a clear technical foundation. Map components, data flows, and integration decisions before complexity grows.",
    tags: "Technical planning · Architecture reviews",
    icon: Network,
  },
  {
    title: "CRM Integrations",
    description:
      "Connect your customer tools and reduce repetitive work, with integrations that support lead capture, follow-up, and team visibility.",
    tags: "Connected tools · Workflow automation",
    icon: ArrowLeftRight,
  },
  {
    title: "Business Development",
    description:
      "Find clarity on your offering, your customers, and your next move. Align your product decisions with a practical business direction.",
    tags: "Business models · Growth planning",
    icon: Target,
  },
];

const PILLARS = [
  {
    badge: "Business first",
    headline: "Start with the problem",
    detail:
      "Ground every build in real users, unit economics, and measurable outcomes.",
    icon: Target,
  },
  {
    badge: "Built with purpose",
    headline: "Clear technical roadmap",
    detail:
      "Choose practical architecture and milestones from MVP through scale.",
    icon: ShieldCheck,
  },
  {
    badge: "Direct collaboration",
    headline: "Visible progress",
    detail:
      "Keep decisions, trade-offs, and handover documentation transparent.",
    icon: Sparkles,
  },
];

const STEPS = [
  {
    step: "01",
    title: "Discover",
    copy: "Talk through your goals, users, existing tools, and the challenge you want to solve.",
  },
  {
    step: "02",
    title: "Define",
    copy: "Agree on the scope, priorities, deliverables, and a realistic plan for the work.",
  },
  {
    step: "03",
    title: "Build",
    copy: "Develop and review the solution together, with feedback at meaningful milestones.",
  },
  {
    step: "04",
    title: "Launch & refine",
    copy: "Prepare for handover and identify the next improvements as the business evolves.",
  },
];

const FAQS = [
  {
    q: "Can we start with an idea?",
    a: "Yes. We can begin by clarifying the problem, the intended users, and the smallest useful version of your product before deciding what to build.",
  },
  {
    q: "Can you work with an existing system?",
    a: "Yes. Share what you use today and what isn’t working. We can discuss a review, an integration, or a focused improvement to the current setup.",
  },
  {
    q: "How are pricing and timelines decided?",
    a: "They depend on scope, complexity, and the support you need. After an initial discussion, we agree on the deliverables, fees, and schedule before work begins.",
  },
  {
    q: "What should I share before a consultation?",
    a: "A short description of your business, the challenge or idea, any existing tools, and your preferred timeframe. A detailed technical document isn’t required.",
  },
];

const currentYear = new Date().getFullYear();
const copyrightYears = currentYear > 2026 ? `2026–${currentYear}` : `${currentYear}`;

export default function HomePage() {
  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [name, setName] = useState("");
  const [service, setService] = useState("Not sure yet — let’s talk");
  const [message, setMessage] = useState("");

  const { scrollYProgress } = useScroll();
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroImageY = useTransform(heroProgress, [0, 1], [0, 68]);
  const heroImageScale = useTransform(heroProgress, [0, 1], [1, 1.06]);
  const heroImageOpacity = useTransform(heroProgress, [0, 0.85, 1], [1, 0.85, 0.45]);

  const viewProps = {
    initial: prefersReducedMotion ? false : ("hidden" as const),
    whileInView: "visible" as const,
    viewport: { once: true, amount: 0.12 as const },
  };

  const selectServiceAndScroll = (serviceName: string) => {
    setService(serviceName);
    setMenuOpen(false);
    const el = document.getElementById("contact");
    el?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanMessage = message.trim();
    if (!cleanName || !cleanMessage) return;

    const text = `Hello Godfred, my name is ${cleanName}.\n\nI’m interested in: ${service}.\n\nAbout my project: ${cleanMessage}`;
    window.open(
      `https://wa.me/2348169230330?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div
      id="home"
      className={`${sans.variable} ${serif.variable} ${signature.variable} min-h-screen overflow-x-clip font-[family-name:var(--font-sans)] antialiased selection:bg-[#1F42B8]/15 selection:text-[#121316]`}
      style={{ backgroundColor: COLORS.bg, color: COLORS.ink }}
    >
      {/* Scroll progress hairline */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          className="fixed top-0 right-0 left-0 z-50 h-[2px] origin-left"
          style={{ scaleX: scrollYProgress, backgroundColor: COLORS.accent }}
        />
      )}

      {/* Skip link */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#121316] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>

      {/* Minimalist Top Bar */}
      <motion.header
        initial={prefersReducedMotion ? false : { opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: EASE_OUT }}
        className="sticky top-0 z-40 border-b backdrop-blur-md"
        style={{
          backgroundColor: "rgba(252, 252, 251, 0.88)",
          borderColor: COLORS.line,
        }}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:h-20">
          <a href="#home" className="flex items-center gap-3">
            <img
              src="/logo.jpeg"
              alt="Godfred Godwin Consults logo"
              className="h-9 w-9 rounded-full object-cover sm:h-10 sm:w-10"
            />
            <span
              className="text-[11px] font-medium tracking-[0.18em] uppercase"
              style={{ color: COLORS.muted }}
            >
              Godfred Godwin Consults
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-[13px] font-medium md:flex">
            <a
              href="#services"
              className="transition-opacity hover:opacity-60"
              style={{ color: COLORS.ink }}
            >
              Expertise
            </a>
            <a
              href="#about"
              className="transition-opacity hover:opacity-60"
              style={{ color: COLORS.ink }}
            >
              About
            </a>
            <a
              href="#approach"
              className="transition-opacity hover:opacity-60"
              style={{ color: COLORS.ink }}
            >
              Approach
            </a>
            <a
              href="#faq"
              className="transition-opacity hover:opacity-60"
              style={{ color: COLORS.ink }}
            >
              FAQ
            </a>
            <motion.a
              href="#contact"
              whileHover={prefersReducedMotion ? undefined : { y: -1 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              className="rounded-full px-5 py-2 text-white transition-colors hover:bg-[#173392]"
              style={{ backgroundColor: COLORS.ink }}
            >
              Let’s talk
            </motion.a>
          </nav>

          <button
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium md:hidden"
            style={{ borderColor: COLORS.line, color: COLORS.ink }}
          >
            {menuOpen ? (
              <X className="h-3.5 w-3.5" />
            ) : (
              <Menu className="h-3.5 w-3.5" />
            )}
            Menu
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: EASE_OUT }}
              className="overflow-hidden border-t px-6 py-6 md:hidden"
              style={{ borderColor: COLORS.line, backgroundColor: COLORS.bg }}
            >
              <div className="flex flex-col gap-5 text-sm font-medium">
                <a href="#services" onClick={() => setMenuOpen(false)}>
                  Expertise
                </a>
                <a href="#about" onClick={() => setMenuOpen(false)}>
                  About
                </a>
                <a href="#approach" onClick={() => setMenuOpen(false)}>
                  Approach
                </a>
                <a href="#faq" onClick={() => setMenuOpen(false)}>
                  FAQ
                </a>
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="mt-1 rounded-full px-5 py-2.5 text-center text-white"
                  style={{ backgroundColor: COLORS.ink }}
                >
                  Discuss your project
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <main id="main">
        {/* 1. Hero Section — White on Mobile, Matched Grey on Desktop */}
        <section
          ref={heroRef}
          className="relative min-h-[82vh] overflow-hidden border-b bg-[#FCFCFB] sm:bg-[#A5A6A8] md:min-h-[88vh]"
          style={{
            borderColor: "rgba(18,19,22,0.12)",
          }}
        >
          {/* Desktop background portrait container anchored strictly to the right half */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.15, ease: EASE_OUT }}
            style={
              prefersReducedMotion
                ? undefined
                : { y: heroImageY, scale: heroImageScale, opacity: heroImageOpacity }
            }
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 hidden sm:block sm:w-[58%] lg:w-[50%]"
          >
            <img
              src="/image0.jpeg"
              alt=""
              className="h-full w-full object-cover object-[50%_16%] sm:opacity-90 lg:opacity-100"
            />
            {/* Soft left edge fade matching the studio grey backdrop */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, #A5A6A8 0%, rgba(165,166,168,0.65) 18%, rgba(165,166,168,0) 42%)",
              }}
            />
            {/* Subtle bottom fade into the same grey */}
            <div
              className="absolute inset-x-0 bottom-0 h-28"
              style={{
                background:
                  "linear-gradient(180deg, rgba(165,166,168,0) 0%, #A5A6A8 100%)",
              }}
            />
          </motion.div>

          <div className="relative mx-auto flex min-h-[82vh] max-w-6xl flex-col justify-between px-6 pt-16 pb-12 md:min-h-[88vh] md:pt-24 md:pb-14">
            {/* Left-constrained typography column so it never touches the right-half portrait */}
            <div className="max-w-xl lg:max-w-[48%]">
              <motion.h1
                initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.06, ease: EASE_OUT }}
                className="font-[family-name:var(--font-serif)] text-5xl leading-[1.01] font-normal tracking-[-0.02em] sm:text-6xl lg:text-[78px]"
                style={{ color: COLORS.ink }}
              >
                Your vision. Built to{" "}
                <em className="italic" style={{ color: "#152E8A" }}>
                  work.
                </em>{" "}
                Ready to grow.
              </motion.h1>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.16, ease: EASE_OUT }}
                className="mt-7 max-w-md text-base leading-relaxed text-[#5A5D66] sm:text-lg sm:text-[#22242A]"
              >
                I help founders and growing businesses build software, automate
                workflows, and turn business ideas into practical digital
                products.
              </motion.p>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.24, ease: EASE_OUT }}
                className="mt-8 flex flex-wrap items-center gap-5"
              >
                <motion.a
                  href="#contact"
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#173392]"
                  style={{ backgroundColor: COLORS.accent }}
                >
                  Discuss your project
                  <ArrowUpRight className="h-4 w-4" />
                </motion.a>
                <a
                  href="#services"
                  className="text-sm font-medium underline underline-offset-4 transition-opacity hover:opacity-70"
                  style={{ color: COLORS.ink }}
                >
                  Explore expertise
                </a>
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.34, ease: EASE_OUT }}
                className="mt-12 inline-flex flex-col gap-0.5 border-l-2 pl-4"
                style={{ borderColor: "#152E8A" }}
              >
                <strong
                  className="font-[family-name:var(--font-serif)] text-2xl font-normal"
                  style={{ color: COLORS.ink }}
                >
                  Godfred Godwin
                </strong>
                <span className="text-xs tracking-wide text-[#5A5D66] sm:text-[#22242A]">
                  Building technology. Growing businesses.
                </span>
              </motion.div>
            </div>

            {/* Mobile-only portrait rendered clearly after the text */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.72, delay: 0.36, ease: EASE_OUT }}
              className="relative mt-10 overflow-hidden rounded-2xl bg-[#FCFCFB] sm:hidden"
            >
              <img
                src="/image0.jpeg"
                alt="Godfred Godwin — Technology and Business Consultant"
                className="aspect-[4/5] w-full object-cover object-[50%_18%]"
              />
            </motion.div>

            {/* Hairline Value Strip with clearer desktop background */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.42, ease: EASE_OUT }}
              className="mt-10 grid grid-cols-1 gap-8 border-t border-[#E4E4DF] pt-7 sm:mt-14 sm:grid-cols-3 sm:rounded-2xl sm:border sm:border-white/30 sm:bg-[#FCFCFB]/90 sm:px-7 sm:py-6 sm:shadow-sm sm:backdrop-blur-md"
            >
              <div>
                <p className="text-sm font-semibold" style={{ color: COLORS.ink }}>
                  Strategy & Discovery
                </p>
                <p className="mt-1 text-xs text-[#5A5D66]">
                  Scope, MVP roadmaps, and business alignment
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold" style={{ color: COLORS.ink }}>
                  Purpose-Built Engineering
                </p>
                <p className="mt-1 text-xs text-[#5A5D66]">
                  Web apps, SaaS platforms, and enterprise tools
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold" style={{ color: COLORS.ink }}>
                  Connected Operations
                </p>
                <p className="mt-1 text-xs text-[#5A5D66]">
                  CRM automations and clean handover
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 2. Minimal Dark Statement Band */}
        <motion.section
          {...viewProps}
          variants={fadeIn}
          className="px-6 py-7"
          style={{ backgroundColor: COLORS.dark, color: "#FFFFFF" }}
        >
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
            <motion.p
              variants={fadeUp}
              custom={0.05}
              className="font-[family-name:var(--font-serif)] text-xl tracking-tight sm:text-3xl"
            >
              Software · SaaS · Architecture · CRM · Growth
            </motion.p>
            <motion.span
              variants={fadeUp}
              custom={0.14}
              className="text-[11px] font-medium tracking-[0.18em] text-white/60 uppercase"
            >
              One partner. A connected perspective.
            </motion.span>
          </div>
        </motion.section>

        {/* 3. About & Pillars + Portrait (image1.jpeg) */}
        <section id="about" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <motion.div {...viewProps} variants={fadeUp} className="lg:col-span-5">
              <h2
                className="font-[family-name:var(--font-serif)] text-4xl leading-[1.08] font-normal tracking-[-0.015em] sm:text-5xl"
                style={{ color: COLORS.ink }}
              >
                A business mind. A builder’s perspective.
              </h2>
            </motion.div>

            <motion.div
              {...viewProps}
              variants={fadeUp}
              custom={0.12}
              className="lg:col-span-7 lg:pt-2"
            >
              <p
                className="max-w-xl text-base leading-relaxed sm:text-lg"
                style={{ color: COLORS.muted }}
              >
                I’m Godfred Godwin — bridging product strategy, computer science,
                and project delivery so every technical decision supports revenue
                and clarity.
              </p>
            </motion.div>
          </div>

          {/* Flat 3-column hairline grid for pillars */}
          <div className="relative mt-16 grid grid-cols-1 gap-10 pt-10 md:grid-cols-3">
            <motion.div
              {...viewProps}
              variants={lineExpand}
              aria-hidden="true"
              className="absolute top-0 right-0 left-0 h-px"
              style={{ backgroundColor: COLORS.line }}
            />
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.badge}
                  {...viewProps}
                  variants={fadeUp}
                  custom={idx * 0.12}
                  whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                  transition={{ duration: 0.25, ease: EASE_OUT }}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="text-[11px] font-medium tracking-[0.18em] uppercase"
                      style={{ color: COLORS.accent }}
                    >
                      {pillar.badge}
                    </span>
                    <Icon className="h-4 w-4" style={{ color: COLORS.muted }} />
                  </div>
                  <h3
                    className="mt-4 font-[family-name:var(--font-serif)] text-2xl font-normal"
                    style={{ color: COLORS.ink }}
                  >
                    {pillar.headline}
                  </h3>
                  <p
                    className="mt-2.5 text-sm leading-relaxed"
                    style={{ color: COLORS.muted }}
                  >
                    {pillar.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Editorial Split with image1.jpeg */}
          <motion.div
            {...viewProps}
            variants={scaleReveal}
            className="mt-20 grid grid-cols-1 items-center gap-12 rounded-2xl p-6 sm:p-10 lg:grid-cols-12 lg:p-12"
            style={{ backgroundColor: COLORS.surface }}
          >
            <motion.div
              whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className="overflow-hidden rounded-xl lg:col-span-5"
            >
              <img
                src="/image1.jpeg"
                alt="Godfred Godwin advisory and systems consultation"
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </motion.div>

            <div className="lg:col-span-7 lg:pl-4">
              <motion.h3
                {...viewProps}
                variants={fadeUp}
                custom={0.12}
                className="font-[family-name:var(--font-serif)] text-3xl leading-[1.12] font-normal sm:text-5xl"
                style={{ color: COLORS.ink }}
              >
                I connect the business idea to the technology behind it.
              </motion.h3>
              <motion.p
                {...viewProps}
                variants={fadeUp}
                custom={0.2}
                className="mt-5 max-w-lg text-[15px] leading-relaxed"
                style={{ color: COLORS.muted }}
              >
                Whether you’re validating an MVP, untangling legacy workflows, or
                integrating customer acquisition pipelines, we keep scope focused
                on what ships and scales.
              </motion.p>
              <motion.div
                {...viewProps}
                variants={fadeUp}
                custom={0.28}
                className="mt-8"
              >
                <motion.a
                  href="#contact"
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#173392]"
                  style={{ backgroundColor: COLORS.ink }}
                >
                  Book a discovery chat
                  <ArrowUpRight className="h-4 w-4" />
                </motion.a>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* 4. Expertise / Services — Clean Editorial List Grid */}
        <section
          id="services"
          className="border-y px-6 py-24 md:py-32"
          style={{ borderColor: COLORS.line, backgroundColor: "#FFFFFF" }}
        >
          <div className="mx-auto max-w-6xl">
            <motion.div
              {...viewProps}
              variants={fadeUp}
              className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
            >
              <h2
                className="font-[family-name:var(--font-serif)] text-4xl leading-[1.08] font-normal tracking-[-0.015em] sm:text-5xl"
                style={{ color: COLORS.ink }}
              >
                The right expertise. At the right stage.
              </h2>
              <p
                className="max-w-sm text-sm leading-relaxed"
                style={{ color: COLORS.muted }}
              >
                Launch a product, connect customer tools, or modernize internal
                operations around measurable outcomes.
              </p>
            </motion.div>

            <div className="relative mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              <motion.div
                {...viewProps}
                variants={lineExpand}
                aria-hidden="true"
                className="absolute top-0 right-0 left-0 h-px"
                style={{ backgroundColor: COLORS.line }}
              />
              {SERVICES.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.article
                    key={item.title}
                    {...viewProps}
                    variants={fadeUp}
                    custom={(idx % 3) * 0.09}
                    whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                    transition={{ duration: 0.25, ease: EASE_OUT }}
                    className="group flex flex-col justify-between border-b py-10 md:pr-10 lg:px-8 lg:first:pl-0 lg:[&:nth-child(4)]:pl-0"
                    style={{ borderColor: COLORS.line }}
                  >
                    <div>
                      <Icon
                        className="h-5 w-5 transition-transform duration-300 group-hover:scale-110 group-hover:text-[#1F42B8]"
                        style={{ color: COLORS.muted }}
                        strokeWidth={1.6}
                      />
                      <h3
                        className="mt-6 font-[family-name:var(--font-serif)] text-2xl font-normal"
                        style={{ color: COLORS.ink }}
                      >
                        {item.title}
                      </h3>
                      <p
                        className="mt-3 text-sm leading-relaxed"
                        style={{ color: COLORS.muted }}
                      >
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-8">
                      <p
                        className="text-[11px] font-medium tracking-wide uppercase"
                        style={{ color: COLORS.muted }}
                      >
                        {item.tags}
                      </p>
                      <button
                        type="button"
                        onClick={() => selectServiceAndScroll(item.title)}
                        className="mt-3 inline-flex items-center gap-1 text-xs font-semibold transition-colors hover:text-[#1F42B8]"
                        style={{ color: COLORS.ink }}
                      >
                        Discuss {item.title.toLowerCase()}
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. Approach / Process Section */}
        <section id="approach" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <motion.div {...viewProps} variants={fadeUp} className="lg:col-span-4">
              <h2
                className="font-[family-name:var(--font-serif)] text-4xl leading-[1.08] font-normal sm:text-5xl"
                style={{ color: COLORS.ink }}
              >
                Less guesswork. More direction.
              </h2>
              <p
                className="mt-4 text-sm leading-relaxed"
                style={{ color: COLORS.muted }}
              >
                A structured four-step engagement from discovery to handover.
              </p>
            </motion.div>

            <div className="lg:col-span-8">
              <div className="relative">
                <motion.div
                  {...viewProps}
                  variants={lineExpand}
                  aria-hidden="true"
                  className="absolute top-0 right-0 left-0 h-px"
                  style={{ backgroundColor: COLORS.line }}
                />
                {STEPS.map((s, idx) => (
                  <motion.div
                    key={s.step}
                    {...viewProps}
                    variants={fadeUp}
                    custom={idx * 0.1}
                    whileHover={prefersReducedMotion ? undefined : { x: 8 }}
                    transition={{ duration: 0.22, ease: EASE_OUT }}
                    className="grid grid-cols-1 gap-3 border-b py-8 sm:grid-cols-12 sm:items-baseline"
                    style={{ borderColor: COLORS.line }}
                  >
                    <span
                      className="text-xs font-semibold tracking-[0.16em] sm:col-span-2"
                      style={{ color: COLORS.accent }}
                    >
                      {s.step}
                    </span>
                    <h3
                      className="font-[family-name:var(--font-serif)] text-2xl font-normal sm:col-span-4"
                      style={{ color: COLORS.ink }}
                    >
                      {s.title}
                    </h3>
                    <p
                      className="text-sm leading-relaxed sm:col-span-6"
                      style={{ color: COLORS.muted }}
                    >
                      {s.copy}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. Minimalist FAQ Accordion */}
        <section
          id="faq"
          className="border-t px-6 py-24 md:py-32"
          style={{ borderColor: COLORS.line, backgroundColor: COLORS.surface }}
        >
          <div className="mx-auto max-w-3xl">
            <motion.div {...viewProps} variants={fadeUp}>
              <h2
                className="font-[family-name:var(--font-serif)] text-4xl leading-[1.08] font-normal sm:text-5xl"
                style={{ color: COLORS.ink }}
              >
                Got questions? Here are the answers.
              </h2>
            </motion.div>

            <div className="relative mt-12">
              <motion.div
                {...viewProps}
                variants={lineExpand}
                aria-hidden="true"
                className="absolute top-0 right-0 left-0 h-px"
                style={{ backgroundColor: COLORS.line }}
              />
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <motion.div
                    key={item.q}
                    {...viewProps}
                    variants={fadeUp}
                    custom={idx * 0.08}
                    className="border-b"
                    style={{ borderColor: COLORS.line }}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 py-6 text-left text-base font-medium transition-opacity hover:opacity-75 sm:text-lg"
                      style={{ color: COLORS.ink }}
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        style={{ color: COLORS.muted }}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={
                            prefersReducedMotion
                              ? false
                              : { opacity: 0, height: 0 }
                          }
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.32, ease: EASE_OUT }}
                          className="overflow-hidden"
                        >
                          <p
                            className="pr-8 pb-6 text-sm leading-relaxed sm:text-[15px]"
                            style={{ color: COLORS.muted }}
                          >
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. Bottom Split Contact Section with image2.jpeg + WhatsApp Brief Form */}
        <section id="contact" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Editorial Contact Panel with image2.jpeg */}
            <motion.div
              {...viewProps}
              variants={fadeUp}
              className="flex flex-col justify-between lg:col-span-6"
            >
              <div>
                <h2
                  className="font-[family-name:var(--font-serif)] text-4xl leading-[1.08] font-normal sm:text-5xl"
                  style={{ color: COLORS.ink }}
                >
                  You don’t need every answer. Just a place to start.
                </h2>
                <p
                  className="mt-4 max-w-md text-sm leading-relaxed sm:text-[15px]"
                  style={{ color: COLORS.muted }}
                >
                  Bring your idea, your bottleneck, or the system you’ve
                  outgrown. We’ll map practical next steps together.
                </p>

                <motion.div
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
                  transition={{ duration: 0.45, ease: EASE_OUT }}
                  className="mt-8 overflow-hidden rounded-2xl"
                >
                  <img
                    src="/image2.jpeg"
                    alt="Godfred Godwin portrait in navy consultation banner"
                    className="h-80 w-full object-cover object-[50%_8%] sm:h-96"
                  />
                </motion.div>
              </div>

              <div
                className="mt-8 space-y-3 border-t pt-6 text-sm"
                style={{ borderColor: COLORS.line }}
              >
                <a
                  href="mailto:contact@godfredgodwinconsults.com"
                  className="flex items-center gap-3 transition-colors hover:text-[#1F42B8]"
                  style={{ color: COLORS.ink }}
                >
                  <Mail className="h-4 w-4" style={{ color: COLORS.muted }} />
                  contact@godfredgodwinconsults.com
                </a>
                <a
                  href="tel:+2348169230330"
                  className="flex items-center gap-3 transition-colors hover:text-[#1F42B8]"
                  style={{ color: COLORS.ink }}
                >
                  <Phone className="h-4 w-4" style={{ color: COLORS.muted }} />
                  +234 816 923 0330
                </a>
                <a
                  href="https://wa.me/2348169230330"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 transition-colors hover:text-[#1F42B8]"
                  style={{ color: COLORS.ink }}
                >
                  <MessageSquare
                    className="h-4 w-4"
                    style={{ color: COLORS.muted }}
                  />
                  Chat with Godfred on WhatsApp
                </a>
              </div>
            </motion.div>

            {/* Right Minimalist Brief Form */}
            <motion.form
              {...viewProps}
              variants={scaleReveal}
              custom={0.12}
              onSubmit={handleSubmit}
              className="flex flex-col justify-center rounded-2xl border p-8 sm:p-10 lg:col-span-6"
              style={{
                borderColor: COLORS.line,
                backgroundColor: "#FFFFFF",
              }}
            >
              <h3
                className="font-[family-name:var(--font-serif)] text-3xl font-normal"
                style={{ color: COLORS.ink }}
              >
                What are you working on?
              </h3>
              <p className="mt-2 text-sm" style={{ color: COLORS.muted }}>
                Create a short brief to review and send on WhatsApp.
              </p>

              <label
                htmlFor="name"
                className="mt-8 text-xs font-semibold tracking-wider uppercase"
                style={{ color: COLORS.muted }}
              >
                Your name
              </label>
              <input
                id="name"
                required
                maxLength={100}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="How should I address you?"
                className="mt-2 border-b bg-transparent py-2.5 text-sm outline-none transition-colors focus:border-[#1F42B8]"
                style={{ borderColor: COLORS.line, color: COLORS.ink }}
              />

              <label
                htmlFor="service"
                className="mt-6 text-xs font-semibold tracking-wider uppercase"
                style={{ color: COLORS.muted }}
              >
                I’m interested in
              </label>
              <select
                id="service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="mt-2 border-b bg-transparent py-2.5 text-sm outline-none transition-colors focus:border-[#1F42B8]"
                style={{ borderColor: COLORS.line, color: COLORS.ink }}
              >
                <option>Not sure yet — let’s talk</option>
                {SERVICES.map((s) => (
                  <option key={s.title} value={s.title}>
                    {s.title}
                  </option>
                ))}
              </select>

              <label
                htmlFor="message"
                className="mt-6 text-xs font-semibold tracking-wider uppercase"
                style={{ color: COLORS.muted }}
              >
                A little about your project
              </label>
              <textarea
                id="message"
                rows={4}
                required
                maxLength={2500}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Your idea, goal, or the problem you want to solve…"
                className="mt-2 resize-none border-b bg-transparent py-2.5 text-sm outline-none transition-colors focus:border-[#1F42B8]"
                style={{ borderColor: COLORS.line, color: COLORS.ink }}
              />

              <motion.button
                type="submit"
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                className="mt-8 w-full rounded-full px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#173392]"
                style={{ backgroundColor: COLORS.accent }}
              >
                Continue on WhatsApp
              </motion.button>
              <p
                className="mt-3 text-center text-xs"
                style={{ color: COLORS.muted }}
              >
                Opens WhatsApp with your brief pre-filled.
              </p>
            </motion.form>
          </div>
        </section>
      </main>

      {/* Dark Minimalist Footer */}
      <motion.footer
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.65, ease: EASE_OUT }}
        className="px-6 pt-16 pb-10 text-white"
        style={{ backgroundColor: COLORS.dark }}
      >
        <div className="mx-auto max-w-6xl">
          <div
            className="flex flex-col justify-between gap-8 border-b pb-12 sm:flex-row sm:items-end"
            style={{ borderColor: COLORS.darkLine }}
          >
            <div>
              <img
                src="/logo.jpeg"
                alt="Godfred Godwin Consults logo"
                className="h-11 w-11 rounded-full object-cover"
              />
              <p className="mt-3 text-sm" style={{ color: COLORS.darkMuted }}>
                Building technology. Growing businesses.
              </p>
            </div>
            <div
              className="flex flex-wrap gap-7 text-xs font-medium tracking-wider uppercase"
              style={{ color: COLORS.darkMuted }}
            >
              <a href="#services" className="transition-colors hover:text-white">
                Expertise
              </a>
              <a href="#about" className="transition-colors hover:text-white">
                About
              </a>
              <a href="#approach" className="transition-colors hover:text-white">
                Approach
              </a>
              <a href="#faq" className="transition-colors hover:text-white">
                FAQ
              </a>
              <a href="#contact" className="transition-colors hover:text-white">
                Contact
              </a>
            </div>
          </div>

          {/* Animated handwritten signature name */}
          <div className="mt-10 flex justify-center overflow-hidden py-4 select-none sm:mt-12 sm:py-6">
            <motion.div
              initial={prefersReducedMotion ? false : { width: 0, opacity: 0.25 }}
              whileInView={{ width: "auto", opacity: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 1.9,
                delay: 0.15,
                ease: [0.25, 1, 0.5, 1],
              }}
              className="max-w-full overflow-hidden whitespace-nowrap"
            >
              <p className="px-2 text-center font-[family-name:var(--font-signature)] text-[10vw] leading-relaxed tracking-wide text-white/95 sm:px-4 sm:text-6xl md:text-8xl">
                Godfred Godwin
              </p>
            </motion.div>
          </div>

          <div
            className="mt-6 flex flex-col justify-between gap-2 text-xs sm:flex-row"
            style={{ color: COLORS.darkMuted }}
          >
            <span>© {copyrightYears} Godfred Godwin Consults.</span>
            <span>Technology & Business Consulting</span>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}