import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Mic, ArrowUpRight, ShieldCheck, LineChart, BookOpen,
  MessageCircle, BarChart3, GraduationCap, HeartHandshake,
  ChevronRight,
} from 'lucide-react';
import Footer from '../components/Footer';

/* ─── Animation Variants ─── */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay },
});

const fadeIn = (delay = 0) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.8, ease: 'easeOut', delay },
});

const slideUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay },
});

export default function Landing() {
  const navigate = useNavigate();

  const T = {
    bg: 'var(--theme-bg)',
    surface: 'var(--theme-surface)',
    surfaceAlt: 'var(--theme-surface-alt)',
    text: 'var(--theme-text)',
    muted: 'var(--theme-text-muted)',
    soft: 'var(--theme-text-soft)',
    border: 'var(--theme-border)',
    borderSoft: 'var(--theme-border-soft)',
    brand: 'var(--theme-brand)',
    brandHover: 'var(--theme-brand-hover)',
    brandLight: 'var(--theme-brand-light)',
    ink: 'var(--theme-ink)',
  };

  return (
    <div style={{ backgroundColor: T.bg, color: T.text }} className="min-h-screen font-sans antialiased">

      {/* ─── Trust Banner ─── */}
      <motion.section
        {...fadeIn(0)}
        style={{ backgroundColor: T.surfaceAlt, borderBottomColor: T.border }}
        className="border-b"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-3">
          <div className="flex items-center justify-center gap-2.5 text-xs sm:text-[13px] max-w-4xl mx-auto" style={{ color: T.muted }}>
            <ShieldCheck size={15} className="shrink-0" style={{ color: T.brand }} strokeWidth={2} />
            <span className="leading-relaxed tracking-tight">
              <span className="font-semibold" style={{ color: T.text }}>Educational platform.</span>
              {' '}This is a sandbox utility and does not provide personalized investment advice or support transactions.
            </span>
          </div>
        </div>
      </motion.section>

      {/* ─── Hero Section ─── */}
      <section className="relative pt-20 sm:pt-28 lg:pt-36 pb-20 sm:pb-28 lg:pb-32">
        
        {/* Subtle grid overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(to right, var(--theme-text-soft) 1px, transparent 1px),
              linear-gradient(to bottom, var(--theme-text-soft) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: `radial-gradient(circle at 50% 30%, transparent 20%, ${T.bg} 80%)` }}
        />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mx-auto text-center">

            {/* Icon Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="flex justify-center mb-10"
            >
              <div className="relative flex items-center justify-center">
                <motion.div
                  className="absolute left-1/2 top-1/2 -ml-20 -mt-20 sm:-ml-24 sm:-mt-24 w-40 h-40 sm:w-48 sm:h-48 rounded-full"
                  style={{ border: '1.5px solid var(--theme-brand-light)' }}
                  animate={{ scale: [1, 1.08, 1], opacity: [0.6, 0.1, 0.6] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                />
                <motion.div
                  className="absolute left-1/2 top-1/2 -ml-14 -mt-14 sm:-ml-16 sm:-mt-16 w-28 h-28 sm:w-32 sm:h-32 rounded-full"
                  style={{ border: '1.5px solid var(--theme-brand)', opacity: 0.25 }}
                  animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.1, 0.4] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0 }}
                />
                
                {/* Main Mic Button */}
                <div
                  className="relative w-16 h-16 rounded-full flex items-center justify-center"
                  style={{
                    backgroundColor: T.brand,
                    boxShadow: '0 4px 20px rgba(178,83,62,0.3), inset 0 1px 0 rgba(255,255,255,0.15)',
                  }}
                >
                  <Mic className="text-white w-6 h-6" strokeWidth={2} />
                </div>
              </div>
            </motion.div>

            {/* Badge */}
            <motion.div
              {...slideUp(0.06)}
              style={{ borderColor: T.border, backgroundColor: T.surface }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-6 border"
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: T.brand }} />
              <span style={{ color: T.muted }} className="text-xs font-semibold uppercase tracking-[0.08em]">
                Educational Mutual Fund Sandbox
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              {...slideUp(0.12)}
              style={{ color: T.text }}
              className="font-serif text-3xl sm:text-[3.25rem] lg:text-[4rem] font-medium tracking-tight leading-[1.1] mb-6"
            >
              Understand mutual funds <br />
              <span style={{ color: T.brand }} className="italic font-light">through calm conversation.</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              {...slideUp(0.18)}
              style={{ color: T.muted }}
              className="text-base sm:text-lg max-w-xl mx-auto leading-relaxed"
            >
              Speak naturally about your timeline and savings goals. Our adaptive audio guide builds your risk profile and structures an objective, jargon-free analytics briefing.
            </motion.p>

            {/* CTAs */}
            <motion.div
              {...slideUp(0.24)}
              className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <button
                id="hero-start-cta"
                onClick={() => navigate('/disclaimer')}
                style={{
                  backgroundColor: T.brand,
                  borderColor: T.ink,
                  color: 'white',
                  boxShadow: '2px 2px 0 var(--theme-ink)',
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 text-[15px] font-semibold rounded-xl border hover:-translate-y-0.5 hover:translate-x-[-0.5px] transition-all duration-200 cursor-pointer"
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.boxShadow = '3px 3px 0 var(--theme-ink)'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.boxShadow = '2px 2px 0 var(--theme-ink)'}
              >
                <Mic size={17} strokeWidth={2} />
                Start Voice Assessment
              </button>

              <button
                id="hero-how-it-works"
                onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
                style={{ color: T.text, backgroundColor: T.bg, borderColor: T.border }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1 px-6 py-4 text-[15px] font-medium border rounded-xl transition-all duration-200 cursor-pointer hover:opacity-80"
              >
                How It Works
                <ChevronRight size={15} strokeWidth={2.5} />
              </button>
            </motion.div>

            {/* Bottom Meta */}
            <motion.div
              {...fadeIn(0.4)}
              className="mt-8 flex items-center justify-center gap-2 text-xs tracking-tight"
              style={{ color: T.soft }}
            >
              <span>Educational Sandbox</span>
              <span className="w-1 h-1 rounded-full" style={{ backgroundColor: T.border }} />
              <span>Historical NAV Data</span>
              <span className="w-1 h-1 rounded-full" style={{ backgroundColor: T.border }} />
              <span>SEBI-Aligned Guide</span>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Section Divider */}
      <div className="max-w-6xl mx-auto px-5">
        <div className="h-px" style={{ backgroundColor: T.border }} />
      </div>

      {/* ─── How It Works ─── */}
      <section id="how-it-works" style={{ backgroundColor: T.surfaceAlt }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-24 sm:py-32">

          {/* Section header */}
          <motion.div {...fadeUp()} className="max-w-xl mb-16 sm:mb-20">
            <span style={{ color: T.brand }} className="inline-block text-[11px] font-semibold uppercase tracking-[0.12em] mb-3">
              METHODOLOGY
            </span>
            <h2 style={{ color: T.text }} className="font-serif text-2xl sm:text-3xl lg:text-4xl font-medium tracking-tight leading-tight">
              Three steps to absolute clarity.
            </h2>
            <p style={{ color: T.muted }} className="mt-3 text-sm sm:text-base leading-relaxed">
              No spreadsheets, no pushy sales pitches — just an intuitive dialogue designed to educate.
            </p>
          </motion.div>

          {/* Step layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="relative flex flex-col items-start"
              >
                <span style={{ color: T.border }} className="font-serif text-5xl sm:text-6xl font-light leading-none mb-4 select-none">
                  {String(i + 1).padStart(2, '0')}
                </span>

                <div style={{ backgroundColor: T.surface, borderColor: T.border, color: T.brand }} className="w-10 h-10 rounded-lg border flex items-center justify-center mb-4">
                  {step.icon}
                </div>

                <h3 style={{ color: T.text }} className="text-base font-semibold mb-2">{step.title}</h3>
                <p style={{ color: T.muted }} className="text-xs sm:text-[13.5px] leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* Section Divider */}
      <div className="max-w-6xl mx-auto px-5">
        <div className="h-px" style={{ backgroundColor: T.border }} />
      </div>

      {/* ─── Features ─── */}
      <section style={{ backgroundColor: T.bg }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-24 sm:py-32">
          
          <motion.div {...fadeUp()} className="max-w-xl mb-16 sm:mb-20">
            <span style={{ color: T.brand }} className="inline-block text-[11px] font-semibold uppercase tracking-[0.12em] mb-3">
              CAPABILITIES
            </span>
            <h2 style={{ color: T.text }} className="font-serif text-2xl sm:text-3xl lg:text-4xl font-medium tracking-tight leading-tight">
              An ecosystem built for beginners.
            </h2>
            <p style={{ color: T.muted }} className="mt-3 text-sm sm:text-base leading-relaxed">
              Every detail is engineered to parse complex statistics into human explanations.
            </p>
          </motion.div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                style={{
                  backgroundColor: T.surface,
                  borderColor: T.border,
                  boxShadow: '2px 2px 0px var(--theme-border)',
                }}
                className="rounded-xl p-6 sm:p-7 border hover:-translate-y-0.5 transition-all duration-300"
              >
                <div style={{ backgroundColor: T.bg, borderColor: T.border, color: T.brand }} className="w-9 h-9 rounded-lg border flex items-center justify-center mb-5">
                  {feature.icon}
                </div>
                <h3 style={{ color: T.text }} className="text-sm font-semibold mb-2 tracking-tight">{feature.title}</h3>
                <p style={{ color: T.muted }} className="text-xs sm:text-[13px] leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* Section Divider */}
      <div className="max-w-6xl mx-auto px-5">
        <div className="h-px" style={{ backgroundColor: T.border }} />
      </div>

      {/* ─── Why This Matters ─── */}
      <section id="about" style={{ backgroundColor: T.surfaceAlt }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-24 sm:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

            {/* Content panel */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6 }}
            >
              <span style={{ color: T.brand }} className="inline-block text-[11px] font-semibold uppercase tracking-[0.12em] mb-3">
                MISSION & VALUES
              </span>
              <h2 style={{ color: T.text }} className="font-serif text-2xl sm:text-3xl lg:text-4xl font-medium tracking-tight leading-tight mb-5">
                Financial training <br />
                should be calm and independent.
              </h2>
              <p style={{ color: T.muted }} className="text-sm sm:text-base leading-relaxed mb-8">
                Typical broker platforms start with sales templates and risk tables. Aura begins with a simple conversation to build confidence, and separates raw data analytics from AI commentary.
              </p>
              
              <div className="space-y-4">
                {trustPoints.map((point) => (
                  <div key={point.label} className="flex items-start gap-3">
                    <div style={{ backgroundColor: T.bg, borderColor: T.border, color: T.brand }} className="w-5 h-5 rounded border flex items-center justify-center shrink-0 mt-0.5">
                      {point.icon}
                    </div>
                    <div>
                      <span style={{ color: T.text }} className="font-semibold text-xs sm:text-sm">{point.label}</span>
                      <span style={{ color: T.muted }} className="text-xs sm:text-[13px]"> — {point.description}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Stat Box */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6 }}
              style={{ backgroundColor: T.surface, borderColor: T.border }}
              className="rounded-xl p-8 sm:p-10 border"
            >
              <div style={{ color: T.text }} className="font-serif text-[4.5rem] font-light leading-none mb-3">
                ₹<span style={{ color: T.brand }}>0</span>
              </div>
              <p style={{ color: T.text }} className="text-sm font-semibold mb-6">
                Completely free educational sandbox utility.
              </p>
              
              <ul className="space-y-3">
                {[
                  'Zero actual transactions or fund integrations',
                  'No banking or sensitive personal data requested',
                  'Factual metric scoring from historical public data',
                  'Educational report outputs strictly SEBI-aligned',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs leading-relaxed" style={{ color: T.muted }}>
                    <span className="w-1.5 h-1.5 rounded-full shrink-0 mt-1.5" style={{ backgroundColor: T.brand }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ─── Final CTA ─── */}
      <section style={{ backgroundColor: T.bg, borderTopColor: T.border }} className="border-t relative overflow-hidden">
        
        {/* Subtle pattern background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle, ${T.muted} 1px, transparent 1px)`,
            backgroundSize: '24px 24px',
          }}
        />

        <div className="relative max-w-xl mx-auto px-5 py-24 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 style={{ color: T.text }} className="font-serif text-2xl sm:text-3xl lg:text-4xl font-medium tracking-tight leading-tight mb-4">
              Access your visual analysis.
            </h2>
            <p style={{ color: T.muted }} className="text-sm sm:text-base mb-8 leading-relaxed max-w-sm mx-auto">
              Ready to learn how risk profiles translate into actual mutual fund volatility? Talk to Aura today.
            </p>

            <button
              id="final-start-cta"
              onClick={() => navigate('/disclaimer')}
              style={{
                backgroundColor: T.brand,
                borderColor: T.ink,
                color: 'white',
                boxShadow: '2px 2px 0 var(--theme-ink)',
              }}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-[15px] font-semibold rounded-xl border hover:-translate-y-0.5 hover:translate-x-[-0.5px] transition-all duration-200 cursor-pointer"
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.boxShadow = '3px 3px 0 var(--theme-ink)'}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.boxShadow = '2px 2px 0 var(--theme-ink)'}
            >
              <Mic size={17} strokeWidth={2} />
              Start Voice Assessment
            </button>

            <p style={{ color: T.soft }} className="mt-5 text-xs">
              Zero cost &middot; For educational sandbox purposes only
            </p>
          </motion.div>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <Footer />

    </div>
  );
}

/* ─── Data ─── */

const steps = [
  {
    icon: <MessageCircle size={18} strokeWidth={2} />,
    title: 'Adaptive Dialogue',
    description:
      'Have an audio-guided conversation about savings timelines and goals. The voice engine modifies follow-up prompts dynamically based on your replies.',
  },
  {
    icon: <BarChart3 size={18} strokeWidth={2} />,
    title: 'Parameter Scoring',
    description:
      'The engine maps details to standard risk capacity metrics. No long forms or complex sheets required to evaluate duration profiles.',
  },
  {
    icon: <GraduationCap size={18} strokeWidth={2} />,
    title: 'Financial Briefing',
    description:
      'Review historical NAV data (volatility ratios, maximum drawdowns, CAGR statistics) matching your profile, detailed in clear language.',
  },
];

const features = [
  {
    icon: <MessageCircle size={18} strokeWidth={2} />,
    title: 'Conversational Alignment',
    description:
      'Contextually adapts. Every follow-up query maps to parameters shared, enabling highly structured flow.',
  },
  {
    icon: <ShieldCheck size={18} strokeWidth={2} />,
    title: 'Risk Profile Evaluation',
    description:
      'Maps responses directly to proven capacity limits (conservative, balanced, aggressive) through conversation.',
  },
  {
    icon: <LineChart size={18} strokeWidth={2} />,
    title: 'Actual NAV Analysis',
    description:
      'Calculates CAGR, standard deviation, Sharpe ratios, and drawdowns directly from official NAV repositories.',
  },
  {
    icon: <BookOpen size={18} strokeWidth={2} />,
    title: 'Separated Insights',
    description:
      'Factual database parameters are stored and presented strictly separate from secondary AI summaries.',
  },
];

const trustPoints = [
  {
    icon: <ShieldCheck size={12} strokeWidth={2.5} />,
    label: 'Education-First Sandbox',
    description: 'We do not sell investment assets, accept fund transactions, or recommend broker pipelines.',
  },
  {
    icon: <BarChart3 size={12} strokeWidth={2.5} />,
    label: 'Real NAV Metrics',
    description: 'Ratios and returns are computed from historical data points, not synthetic projections.',
  },
  {
    icon: <GraduationCap size={12} strokeWidth={2.5} />,
    label: 'Plain Language Layout',
    description: 'Parsed definitions explain standard risk terminology in readable, clear formats.',
  },
  {
    icon: <HeartHandshake size={12} strokeWidth={2.5} />,
    label: 'SEBI Compliance',
    description: 'Maintains separation between metric databases and contextual educational breakdowns.',
  },
];
