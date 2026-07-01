'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  const [modalType, setModalType] = useState<'waitlist' | 'preorder' | null>(null);
  const [selectedTier, setSelectedTier] = useState<'breeze' | 'storm'>('storm');
  const [modalSource, setModalSource] = useState<string>('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [selectedInterest, setSelectedInterest] = useState<string | null>(null);
  const [otherText, setOtherText] = useState('');
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const trackEvent = (eventName: string, params?: Record<string, string>) => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', eventName, params);
    }
  };

  const openWaitlist = (source: string) => {
    setModalType('waitlist');
    setModalSource(source);
    resetModal();
    trackEvent('modal_open', { type: 'waitlist', source });
  };

  const openPreorder = (tier: 'breeze' | 'storm') => {
    setModalType('preorder');
    setSelectedTier(tier);
    setModalSource(`preorder-${tier}`);
    resetModal();
    trackEvent('modal_open', { type: 'preorder', source: `preorder-${tier}` });
  };

  const resetModal = () => {
    setName('');
    setEmail('');
    setSubmitted(false);
    setSelectedInterest(null);
    setOtherText('');
    setSubmitError(false);
  };

  const closeModal = () => {
    setModalType(null);
    resetModal();
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (email && selectedInterest) {
      setSubmitting(true);
      setSubmitError(false);
      try {
        // Same-origin API route forwards to the Google Sheet server-side,
        // so we get a real success/failure response back.
        const res = await fetch('/api/waitlist', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email,
            name,
            type: modalType,
            tier: modalType === 'preorder' ? selectedTier : '',
            interest: selectedInterest,
            otherText: selectedInterest === 'Other' ? otherText : '',
            source: modalSource,
          }),
        });

        if (!res.ok) throw new Error(`Request failed with ${res.status}`);

        trackEvent('form_submit', {
          type: modalType || '',
          tier: modalType === 'preorder' ? selectedTier : '',
          source: modalSource,
          interest: selectedInterest || '',
        });
        setSubmitted(true);
      } catch (err) {
        console.error('Form submission error:', err);
        setSubmitError(true);
      } finally {
        setSubmitting(false);
      }
    }
  };

  const fadeUp = {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.7, ease: 'easeOut' },
  } as const;

  const stagger = (delay: number) => ({
    ...fadeUp,
    transition: { ...fadeUp.transition, delay },
  });

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />

      {/* ===================== HERO ===================== */}
      <section className="relative w-full min-h-screen flex items-center overflow-hidden pt-16">
        <div className="max-w-7xl mx-auto px-6 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left — Copy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="space-y-6">
                <p className="uppercase text-sm md:text-base tracking-[0.25em] text-white/40 font-paragraph">
                  Coming May 2026
                </p>
                <h1 className="font-heading text-4xl md:text-5xl lg:text-[3.4rem] font-bold leading-[1.15]">
                  Sleep. Recovery. Performance.
                  <br />
                  <span className="text-[#00C2FF]">Now track the air you breathe.</span>
                </h1>
                <p className="font-paragraph font-normal text-lg md:text-xl text-[#999] max-w-lg leading-relaxed">
                  See how your air affects the way you feel.<br />
                  Powered by Bosch Sensor Technology.<br />
                  Supercharged by our Proprietary AI.
                </p>
              </div>

              <div className="flex flex-col items-start gap-2.5 pt-2">
                <Button
                  size="lg"
                  onClick={() => openWaitlist('hero')}
                  className="bg-[#00C2FF] hover:bg-[#00C2FF]/90 text-[#0a0a0a] font-heading font-bold text-base px-14 py-6 rounded-xl"
                  style={{ boxShadow: '0 0 12px rgba(0, 212, 255, 0.4)' }}
                >
                  Join the Waitlist for Early Access
                </Button>
                <p className="font-paragraph text-sm text-white/40 italic">
                  Free to join. Be first in line when we launch in May.
                </p>
              </div>
            </motion.div>

            {/* Right — Product Render */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative flex items-center justify-center"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/anemos-device.jpg"
                alt="ANEMOS wearable air quality sensor - exploded view"
                className="relative w-[85vw] md:w-full max-w-lg lg:max-w-xl xl:max-w-2xl h-auto"
              />
            </motion.div>
          </div>
        </div>
        {/* Credibility strip at bottom of hero */}
        <div className="absolute bottom-0 left-0 right-0 py-4 border-t border-white/5">
          <div className="max-w-5xl mx-auto px-6 flex items-center justify-center gap-6">
            <p className="font-paragraph text-sm text-white/40 tracking-wide text-center">
              Developed at{' '}
              <a
                href="https://ix.imperial.ac.uk"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 font-bold hover:text-[#00C2FF] transition-colors"
              >
                Imperial College London&apos;s IX Centre
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* ===================== PROBLEM HOOK — STATS ===================== */}
      <section className="w-full py-24 md:py-32 bg-black">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            <motion.div {...stagger(0)} className="space-y-4 md:border-r md:border-white/10 md:pr-16">
              <p className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-[#00C2FF]">
                11,000
              </p>
              <p className="font-heading text-lg font-bold text-white">litres</p>
              <p className="font-paragraph text-base text-white/50 max-w-sm leading-relaxed">
                of air inhaled every day. Most of it{' '}
                <span className="text-white font-bold">untracked, unknown, and unmeasured.</span>
              </p>
            </motion.div>
            <motion.div {...stagger(0.15)} className="space-y-4">
              <p className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-[#00C2FF]">
                95%
              </p>
              <p className="font-heading text-lg font-bold text-white">of UK neighbourhoods</p>
              <p className="font-paragraph text-base text-white/50 max-w-sm leading-relaxed">
                exceed WHO air quality limits. Your health stack has a gap.{' '}
                <span className="text-white font-bold">And it&apos;s in every breath.</span>
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===================== PRODUCT + HOW IT WORKS ===================== */}
      <section className="w-full py-16 bg-black border-t border-white/5">
        <div className="max-w-[1120px] mx-auto px-6">
          {/* Two-column: lifestyle image + headline & steps */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start mb-2">
            {/* Left: lifestyle image + spec badges */}
            <motion.div {...fadeUp}>
              <div className="rounded-2xl overflow-hidden border border-white/5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/anemos-lifestyle.jpg"
                  alt="ANEMOS sensor alongside everyday carry items"
                  className="w-full h-[280px] object-cover"
                />
              </div>
              <div className="grid grid-cols-4 gap-2 mt-2">
                {['45mm diameter', '12g weight', '72hr battery', 'USB-C / Wireless'].map((spec) => (
                  <span
                    key={spec}
                    className="px-3 py-1.5 rounded-full bg-[#141414] border border-[#00C2FF]/40 text-white/70 font-heading text-center"
                    style={{ fontSize: '12px', boxShadow: '0 0 8px rgba(0, 212, 255, 0.3)' }}
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Right: headline + steps */}
            <motion.div {...stagger(0.1)} className="space-y-3">
              <h2 className="font-heading font-bold text-white leading-tight mb-0" style={{ fontSize: '34px' }}>
                Fits right in.
                <br />
                <span className="text-[#00C2FF]">Stands out in data.</span>
              </h2>

              <div className="space-y-1">
                {[
                  { step: '01', title: 'Wear', desc: 'Clips to your bag, bike, belt. Anything. ANEMOS tracks your air all day.' },
                  { step: '02', title: 'Track', desc: 'Real-time PM1.0, PM2.5, and PM10 data, straight to your phone app.' },
                  { step: '03', title: 'Act', desc: "AI identifies what's in your air and how to reduce exposure." },
                ].map((item) => (
                  <div key={item.step} className="flex items-stretch rounded-xl border border-white/5 bg-[#0a0a0a] overflow-hidden">
                    <div className="flex items-center justify-center bg-[#0f0f0f] px-3">
                      <p className="text-[#00C2FF]/[0.25] font-heading font-bold" style={{ fontSize: '32px', lineHeight: '1' }}>
                        {item.step}
                      </p>
                    </div>
                    <div style={{ padding: '8px 14px' }}>
                      <h3 className="font-heading font-bold text-white mb-0.5" style={{ fontSize: '15px' }}>
                        {item.title}
                      </h3>
                      <p className="font-paragraph text-white/40 leading-relaxed" style={{ fontSize: '13px' }}>
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Insight Card Mockups — single container with dividers */}
          <motion.div
            {...fadeUp}
            className="bg-[#141414] rounded-2xl border border-white/5 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/20 mt-6"
          >
            {/* Card 1: Exposure Score + PM Triple Ring */}
            <div style={{ padding: '14px 34px' }}>
              <p className="text-white font-heading font-bold tracking-wider mb-2" style={{ fontSize: '11px' }}>
                REAL-TIME
              </p>
              <div className="flex items-start justify-center gap-8">
                {/* Exposure Score gauge (left, headline metric) */}
                <div className="text-center">
                  <div className="relative w-24 h-24 mx-auto mb-2">
                    <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
                      <circle cx="60" cy="60" r="50" fill="none" stroke="#333" strokeWidth="8" />
                      <circle cx="60" cy="60" r="50" fill="none" stroke="#4CAF50" strokeWidth="8" strokeDasharray="235" strokeDashoffset="40" strokeLinecap="round" />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-white font-heading font-bold text-2xl">82</span>
                      <span className="text-white/40" style={{ fontSize: '9px' }}>score</span>
                    </div>
                  </div>
                  <p className="text-white font-heading font-bold" style={{ fontSize: '14px' }}>Exposure Score</p>
                  <p className="font-heading" style={{ fontSize: '13px', color: '#4CAF50' }}>Good</p>
                  <p className="text-white/40 font-paragraph mt-1" style={{ fontSize: '12px' }}>Personalised daily exposure score</p>
                </div>
                {/* PM Triple Concentric Ring (right) */}
                <div className="text-center">
                  <div className="relative w-24 h-24 mx-auto mb-2">
                    <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
                      {/* PM10 outer ring */}
                      <circle cx="60" cy="60" r="52" fill="none" stroke="#333" strokeWidth="6" />
                      <circle cx="60" cy="60" r="52" fill="none" stroke="#1565C0" strokeWidth="6" strokeDasharray="327" strokeDashoffset="245" strokeLinecap="round" />
                      {/* PM2.5 middle ring */}
                      <circle cx="60" cy="60" r="42" fill="none" stroke="#333" strokeWidth="6" />
                      <circle cx="60" cy="60" r="42" fill="none" stroke="#2196F3" strokeWidth="6" strokeDasharray="264" strokeDashoffset="165" strokeLinecap="round" />
                      {/* PM1.0 inner ring */}
                      <circle cx="60" cy="60" r="32" fill="none" stroke="#333" strokeWidth="6" />
                      <circle cx="60" cy="60" r="32" fill="none" stroke="#64B5F6" strokeWidth="6" strokeDasharray="201" strokeDashoffset="151" strokeLinecap="round" />
                    </svg>
                  </div>
                  <p className="text-white font-heading font-bold" style={{ fontSize: '14px' }}>PM Levels</p>
                  <p className="font-heading" style={{ fontSize: '13px', color: '#4CAF50' }}>Good</p>
                  <p className="font-paragraph mt-1" style={{ fontSize: '12px' }}>
                    <span style={{ color: '#64B5F6' }}>PM1.0</span>
                    <span className="text-white/40">, </span>
                    <span style={{ color: '#2196F3' }}>PM2.5</span>
                    <span className="text-white/40">, </span>
                    <span style={{ color: '#1565C0' }}>PM10</span>
                    <br />
                    <span className="text-white/40">at professional grade accuracy</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2: Source Breakdown */}
            <div className="flex flex-col" style={{ padding: '14px 34px' }}>
              <p className="text-white font-heading font-bold tracking-wider mb-2" style={{ fontSize: '11px' }}>
                SOURCE BREAKDOWN
              </p>
              <div className="mb-2" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {[
                  { label: 'Traffic', pct: 35, color: '#8BC34A' },
                  { label: 'Cooking', pct: 20, color: '#9C7CBA' },
                  { label: 'Pollen', pct: 12, color: '#00C2FF' },
                  { label: 'Underground', pct: 10, color: '#4A9E8E' },
                  { label: 'Background', pct: 5, color: '#666' },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="flex justify-between" style={{ fontSize: '11px', marginBottom: '2px' }}>
                      <span className="text-white/60 font-paragraph">{s.label}</span>
                      <span className="text-white/40 font-heading">{s.pct}%</span>
                    </div>
                    <div className="bg-[#1a1a1a] rounded-full overflow-hidden" style={{ height: '6px' }}>
                      <div className="h-full rounded-full" style={{ width: `${s.pct}%`, backgroundColor: s.color }}></div>
                    </div>
                  </div>
                ))}
              </div>
              <div>
                <p className="text-white font-heading font-bold" style={{ fontSize: '13px' }}>Top Contributor: Morning Jog Route</p>
                <p className="text-white/50 font-paragraph mt-1" style={{ fontSize: '10px' }}>
                  Your A40 run was 35% of today&apos;s exposure. Cleaner route nearby, 60% less pollution.
                </p>
              </div>
            </div>

            {/* Card 3: Daily Timeline */}
            <div className="flex flex-col" style={{ padding: '14px 34px' }}>
              <p className="text-white font-heading font-bold tracking-wider mb-2" style={{ fontSize: '11px' }}>
                TODAY&apos;S EXPOSURE
              </p>
              <div className="flex items-end gap-1 h-[7.5rem] mb-2">
                {[
                  { h: 15, c: '#2a2a2a' }, { h: 20, c: '#2a2a2a' }, { h: 18, c: '#2a2a2a' },
                  { h: 75, c: '#00C2FF' }, { h: 85, c: '#00C2FF' }, { h: 60, c: '#00C2FF' },
                  { h: 35, c: '#F59E0B' }, { h: 25, c: '#4A9E8E' }, { h: 30, c: '#9C7CBA' },
                  { h: 55, c: '#00C2FF' }, { h: 45, c: '#00C2FF' }, { h: 30, c: '#9C7CBA' },
                  { h: 20, c: '#9C7CBA' }, { h: 15, c: '#2a2a2a' }, { h: 12, c: '#2a2a2a' },
                  { h: 18, c: '#2a2a2a' }, { h: 25, c: '#9C7CBA' }, { h: 45, c: '#9C7CBA' },
                  { h: 35, c: '#9C7CBA' }, { h: 20, c: '#2a2a2a' }, { h: 15, c: '#2a2a2a' },
                  { h: 10, c: '#2a2a2a' }, { h: 8, c: '#2a2a2a' }, { h: 5, c: '#2a2a2a' },
                ].map((bar, i) => (
                  <div key={i} className="flex-1 rounded-sm" style={{ height: `${bar.h}%`, backgroundColor: bar.c }}></div>
                ))}
              </div>
              <div className="flex justify-between text-white/30 font-heading mb-2" style={{ fontSize: '10px' }}>
                <span>6am</span>
                <span>12pm</span>
                <span>6pm</span>
                <span>12am</span>
              </div>
              <div>
                <p className="text-white font-heading font-bold" style={{ fontSize: '14px' }}>Unusual Indoor Spike Detected</p>
                <p className="text-white/50 font-paragraph mt-1" style={{ fontSize: '11px' }}>
                  PM2.5 spiked at home around 7pm. Likely a candle or freshener. Ventilate for 15 mins.
                </p>
              </div>
            </div>
          </motion.div>

          {/* App Store Badges */}
          <motion.div {...fadeUp} className="mt-10 flex flex-wrap gap-4">
            <div className="inline-flex items-center gap-4 bg-black border border-white/20 rounded-xl px-6 py-4">
              <svg className="w-10 h-10 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              <div>
                <p className="text-white/70 text-xs font-heading tracking-wider">COMING SOON TO THE</p>
                <p className="text-white text-2xl font-heading font-bold -mt-1">App Store</p>
              </div>
            </div>
            <div className="inline-flex items-center gap-4 bg-black border border-white/20 rounded-xl px-6 py-4">
              <svg className="w-10 h-10" viewBox="0 0 24 24">
                <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92z" fill="#4285F4" />
                <path d="M17.556 8.15l-3.764 3.85 3.764 3.85 4.243-2.424a1 1 0 000-1.752L17.556 8.15z" fill="#FBBC04" />
                <path d="M3.609 1.814L13.792 12l3.764-3.85-12.29-7.014a1.003 1.003 0 00-1.657.678z" fill="#34A853" />
                <path d="M13.792 12L3.61 22.186a1.003 1.003 0 001.657.678l12.29-7.014L13.792 12z" fill="#EA4335" />
              </svg>
              <div>
                <p className="text-white/70 text-xs font-heading tracking-wider">COMING SOON TO</p>
                <p className="text-white text-2xl font-heading font-bold -mt-1">Google Play</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===================== PRICING ===================== */}
      <section id="pricing" className="w-full py-24 md:py-32 bg-black border-t border-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-3">
              Ready to lock in? Select your plan.
            </h2>
            <p className="font-paragraph text-white/40 text-sm italic">
              Pre-orders ship first, lock in founding member pricing, and get 4 months free subscription.
            </p>
            <p className="font-paragraph text-white/40 text-sm italic mt-2">
              Risk-free: 30-day money-back guarantee on all pre-orders.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {/* Core Tier */}
            <motion.div
              {...stagger(0)}
              className="rounded-2xl p-8 border border-white/10 flex flex-col"
              style={{ background: 'linear-gradient(145deg, #2a2a2e, #1c1c1f, #222226)' }}
            >
              <h3 className="font-heading text-xl font-bold text-white mb-2">Anemos Breeze</h3>
              <div className="mb-6">
                <span className="font-heading text-4xl font-bold text-white">£149</span>
                <span className="text-white/40 text-sm ml-2">+ £9.99/mo</span>
                <span className="text-white/30 text-xs ml-1">(or £7.99/mo billed annually)</span>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {[
                  'Real-time PM1.0, PM2.5, PM10 tracking',
                  'Daily exposure score',
                  'Pollution spike alerts',
                  'Exposure timeline (hour by hour)',
                  'Regular sensor calibration to maintain accuracy',
                ].map((f) => (
                  <li key={f} className="flex gap-3 items-baseline">
                    <span className="text-[#00C2FF] text-sm shrink-0">&#10003;</span>
                    <span className="font-paragraph text-white/60 text-sm">{f}</span>
                  </li>
                ))}
              </ul>
              <Button
                onClick={() => openPreorder('breeze')}
                className="w-full bg-[#222222] hover:bg-[#2a2a2a] text-white font-heading font-bold rounded-xl py-5 border border-white/20"
              >
                Pre-order Breeze
              </Button>
              <button
                onClick={() => openWaitlist('pricing-breeze-fallback')}
                className="w-full text-center text-white/40 hover:text-[#00C2FF] text-xs font-paragraph mt-2 italic transition-colors"
              >
                Not ready yet? Join the waitlist instead.
              </button>
            </motion.div>

            {/* Pro Tier */}
            <motion.div
              {...stagger(0.1)}
              className="relative rounded-2xl p-8 border border-[#00C2FF]/30 flex flex-col"
              style={{
                background: 'linear-gradient(to bottom, #0a1a2a, #0a0a0a)',
                boxShadow: '0 0 40px rgba(0, 194, 255, 0.08)',
              }}
            >
              <h3 className="font-heading text-xl font-bold text-white mb-2">Anemos Storm</h3>
              <div className="mb-6">
                <span className="font-heading text-4xl font-bold text-white">£189</span>
                <span className="text-white/40 text-sm ml-2">+ £9.99/mo</span>
                <span className="text-white/30 text-xs ml-1">(or £7.99/mo billed annually)</span>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {[
                  'Everything in Breeze, plus:',
                  'AI source attribution (traffic, cooking, construction, pollen)',
                  'Aero AI assistant. Personalised insights in plain English.',
                  'Cleaner route suggestions',
                  'Symptom-exposure correlations over time',
                  'Exportable health reports',
                ].map((f, i) => (
                  <li key={f} className="flex gap-3 items-baseline">
                    <span className="text-[#00C2FF] text-sm shrink-0">{i === 0 ? '' : '✓'}</span>
                    <span className={`font-paragraph text-sm ${i === 0 ? 'text-[#00C2FF] font-heading font-bold' : 'text-white/60'}`}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
              <Button
                onClick={() => openPreorder('storm')}
                className="w-full bg-[#00C2FF] hover:bg-[#00C2FF]/90 text-[#0a0a0a] font-heading font-bold rounded-xl py-5"
              >
                Pre-order Storm
              </Button>
              <button
                onClick={() => openWaitlist('pricing-storm-fallback')}
                className="w-full text-center text-white/40 hover:text-[#00C2FF] text-xs font-paragraph mt-2 italic transition-colors"
              >
                Not ready yet? Join the waitlist instead.
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===================== FAQ ===================== */}
      <section className="w-full py-24 md:py-32 bg-black border-t border-white/5">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-white">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="space-y-1">
            {[
              {
                q: 'What does ANEMOS measure?',
                a: "ANEMOS tracks the particulate matter in your air in real time, including PM1.0, PM2.5 and PM10. These are microscopic particles from traffic, cooking, pollen and other everyday sources. You get a personalised exposure score throughout the day so you can see exactly what you're breathing and where your exposure is highest.",
              },
              {
                q: 'How is ANEMOS different from checking an air quality app?',
                a: 'Air quality apps pull data from the nearest government monitoring station, which could be miles from where you actually are. They tell you what the air is like in your city. ANEMOS tells you what the air is like in your lungs. Your exposure on a busy road, in your kitchen, on your commute... none of that shows up in a city-wide average.',
              },
              {
                q: 'Is my data private?',
                a: "Yes. Your air quality and exposure data belongs to you. We don't sell it to third parties and we don't share it with advertisers. You can delete your account and all associated data at any time.",
              },
              {
                q: 'When will ANEMOS ship?',
                a: "We're targeting May 2026 for first shipments. We'll keep you updated on production progress via email.",
              },
              {
                q: "What's your refund policy for pre-orders?",
                a: 'You can cancel your pre-order for a full refund at any time before your unit ships. No questions asked.',
              },
            ].map((faq) => (
              <div key={faq.q} className="border-b border-white/5">
                <button
                  onClick={() => setOpenFaq(openFaq === faq.q ? null : faq.q)}
                  className="w-full flex justify-between items-center py-4 text-left"
                >
                  <span className="font-paragraph text-white/80 text-sm pr-4">{faq.q}</span>
                  <span className="text-white/40 text-lg shrink-0">{openFaq === faq.q ? '−' : '+'}</span>
                </button>
                {openFaq === faq.q && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="pb-4"
                  >
                    <p className="font-paragraph text-white/50 text-sm leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== FINAL CTA ===================== */}
      <section className="w-full py-24 md:py-32 bg-black border-t border-white/5">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.div {...fadeUp} className="space-y-8">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-white">
              The air you breathe matters. Start measuring it.
            </h2>
            <p className="font-paragraph text-lg text-white/50">
              Waitlist members get early access to pre-orders, behind-the-scenes updates, and 2 months free subscription.
            </p>
            <div className="flex flex-col items-center gap-3">
              <Button
                size="lg"
                onClick={() => openWaitlist('footer')}
                className="bg-[#00C2FF] hover:bg-[#00C2FF]/90 text-[#0a0a0a] font-heading font-bold text-base px-14 py-6 rounded-xl"
                style={{ boxShadow: '0 0 12px rgba(0, 212, 255, 0.4)' }}
              >
                Join the Waitlist for Early Access
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />

      {/* ===================== WAITLIST MODAL ===================== */}
      {modalType === 'waitlist' && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-2xl p-8 max-w-md w-full relative overflow-hidden"
            style={{
              background: 'linear-gradient(to bottom, #151515, #0e0e0e)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
            }}
          >
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#00C2FF]" />
            <button onClick={closeModal} className="absolute top-4 right-4 text-white/40 hover:text-white text-xl">
              &times;
            </button>

            {!submitted ? (
              <>
                <p className="font-heading text-sm font-bold text-white tracking-wide mb-3">ANEMOS</p>
                <h3 className="font-heading text-2xl font-bold text-[#00C2FF] mb-2">Reserve your spot</h3>
                <p className="font-paragraph text-white/50 text-sm mb-6">
                  Be one of the first to know what you&apos;re breathing.
                </p>
                <form onSubmit={handleEmailSubmit} className="space-y-4">
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 font-paragraph text-sm focus:outline-none focus:border-[#00C2FF]/50"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 font-paragraph text-sm focus:outline-none focus:border-[#00C2FF]/50"
                  />
                  <div>
                    <p className="font-heading text-sm font-bold text-white mb-3">What matters most to you?</p>
                    <div className="space-y-2">
                      {[
                        "I hadn't thought about tracking the air I breathe before",
                        'I run or cycle and want to avoid pollution',
                        'I have asthma, allergies or a lung condition',
                        "I'm worried about the air quality in my home",
                        'Other',
                      ].map((option) => (
                        <button
                          type="button"
                          key={option}
                          onClick={() => setSelectedInterest(option)}
                          className={`w-full text-left px-4 py-3 rounded-xl bg-[#1a1a1a] border text-sm font-paragraph transition-colors ${
                            selectedInterest === option
                              ? 'border-[#00C2FF] text-white'
                              : 'border-white/5 hover:border-[#00C2FF]/30 text-white/70'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                      {selectedInterest === 'Other' && (
                        <input
                          type="text"
                          placeholder="Tell us more..."
                          maxLength={50}
                          value={otherText}
                          onChange={(e) => setOtherText(e.target.value)}
                          className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 font-paragraph text-sm focus:outline-none focus:border-[#00C2FF]/50"
                        />
                      )}
                    </div>
                  </div>
                  <Button
                    type="submit"
                    disabled={!selectedInterest || submitting}
                    className="w-full bg-[#00C2FF] hover:bg-[#00C2FF]/90 text-[#0a0a0a] font-heading font-bold rounded-xl py-5 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    {submitting ? 'Submitting...' : 'Reserve Your Spot'}
                  </Button>
                  {submitError && (
                    <p className="font-paragraph text-sm text-[#EF4444] text-center">
                      Something went wrong. Please try again.
                    </p>
                  )}
                </form>
              </>
            ) : (
              <>
                <p className="font-heading text-sm font-bold text-white tracking-wide mb-3">ANEMOS</p>
                <h3 className="font-heading text-2xl font-bold text-[#00C2FF] mb-2">You&apos;re on the list.</h3>
                <p className="font-paragraph text-white/50 text-sm">
                  We&apos;ll email you when pre-orders open with your exclusive early-access link.
                </p>
              </>
            )}
          </motion.div>
        </div>
      )}

      {/* ===================== PRE-ORDER MODAL ===================== */}
      {modalType === 'preorder' && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-2xl p-8 max-w-md w-full relative"
            style={
              selectedTier === 'storm'
                ? {
                    background: 'linear-gradient(to bottom, #0a1a2a, #0a0a0a)',
                    border: '1px solid rgba(0, 194, 255, 0.3)',
                    boxShadow: '0 0 40px rgba(0, 194, 255, 0.08)',
                  }
                : {
                    background: 'linear-gradient(145deg, #2a2a2e, #1c1c1f, #222226)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                  }
            }
          >
            <button onClick={closeModal} className="absolute top-4 right-4 text-white/40 hover:text-white text-xl">
              &times;
            </button>

            {!submitted ? (
              <>
                <h3 className="font-heading text-xl font-bold text-white mb-2">
                  {selectedTier === 'storm' ? 'Anemos Storm' : 'Anemos Breeze'}
                </h3>
                <div className="mb-2">
                  <span className="font-heading text-4xl font-bold text-white">
                    {selectedTier === 'storm' ? '£189' : '£149'}
                  </span>
                  <span className="text-white/40 text-sm ml-2">+ £9.99/mo</span>
                </div>
                <p className="font-paragraph text-white/40 text-xs mb-6">
                  We&apos;re preparing for our first production run and will be in touch shortly with your next steps.
                </p>
                <form onSubmit={handleEmailSubmit} className="space-y-4">
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 font-paragraph text-sm focus:outline-none focus:border-[#00C2FF]/50"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 font-paragraph text-sm focus:outline-none focus:border-[#00C2FF]/50"
                  />
                  <div>
                    <p className="font-heading text-sm font-bold text-white mb-3">What matters most to you?</p>
                    <div className="space-y-2">
                      {[
                        "I hadn't thought about tracking the air I breathe before",
                        'I run or cycle and want to avoid pollution',
                        'I have asthma, allergies or a lung condition',
                        "I'm worried about the air quality in my home",
                        'Other',
                      ].map((option) => (
                        <button
                          type="button"
                          key={option}
                          onClick={() => setSelectedInterest(option)}
                          className={`w-full text-left px-4 py-3 rounded-xl bg-[#1a1a1a] border text-sm font-paragraph transition-colors ${
                            selectedInterest === option
                              ? 'border-[#00C2FF] text-white'
                              : 'border-white/5 hover:border-[#00C2FF]/30 text-white/70'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                      {selectedInterest === 'Other' && (
                        <input
                          type="text"
                          placeholder="Tell us more..."
                          maxLength={50}
                          value={otherText}
                          onChange={(e) => setOtherText(e.target.value)}
                          className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 font-paragraph text-sm focus:outline-none focus:border-[#00C2FF]/50"
                        />
                      )}
                    </div>
                  </div>
                  <Button
                    type="submit"
                    disabled={!selectedInterest || submitting}
                    className="w-full bg-[#00C2FF] hover:bg-[#00C2FF]/90 text-[#0a0a0a] font-heading font-bold rounded-xl py-5 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    {submitting ? 'Submitting...' : 'Confirm Interest'}
                  </Button>
                  {submitError && (
                    <p className="font-paragraph text-sm text-[#EF4444] text-center">
                      Something went wrong. Please try again.
                    </p>
                  )}
                </form>
              </>
            ) : (
              <>
                <h3 className="font-heading text-2xl font-bold text-white mb-2">You&apos;re locked in.</h3>
                <p className="font-paragraph text-white/50 text-sm">
                  Your ANEMOS will ship first when we launch in May. We&apos;ll be in touch with your next steps.
                </p>
              </>
            )}
          </motion.div>
        </div>
      )}
    </div>
  );
}
