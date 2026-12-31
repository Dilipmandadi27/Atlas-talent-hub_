import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react';

const FORM_ENDPOINT =
  (typeof window !== 'undefined' && window.__ATLAS_FORMSPREE_ENDPOINT__) ||
  'https://formspree.io/f/mjyrzavq';

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=TECHNOCITY+TTC+Industrial+Area+Mahape+Navi+Mumbai+400710';

const HERO_IMAGE_URL =
  'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=80';

const MARQUEE_ITEMS = [
  'BFSI & FinTech Hiring',
  'Executive Search',
  'RPO & Volume Staffing',
  'Contract & Payroll Compliance',
  'Pan-India Talent Mapping',
  'Mahape, Navi Mumbai Desk',
];

const SERVICES = [
  {
    id: 'executive',
    code: '01',
    title: 'Leadership & Executive Search',
    tag: 'C-Suite & VP Mandates',
    summary:
      'Confidential retained search for CXOs, business heads, risk leaders, and revenue builders across high-growth enterprises.',
    highlights: [
      'Direct headhunting & succession calibration',
      'Structured competency scorecards',
      'Offer-to-onboarding retention support',
    ],
  },
  {
    id: 'bfsi',
    code: '02',
    title: 'BFSI, FinTech & Enterprise Hiring',
    tag: 'Core Domain Strength',
    summary:
      'Specialized recruitment across lending, collections, wealth, credit underwriting, product, and engineering pods.',
    highlights: [
      'Pre-vetted domain talent pools',
      'Rapid interview-to-offer turnarounds',
      'Multi-city branch & hub ramp-ups',
    ],
  },
  {
    id: 'rpo',
    code: '03',
    title: 'RPO & High-Volume Drives',
    tag: 'Scalable Pipelines',
    summary:
      'Dedicated recruiter pods engineered for quarterly expansion, new market launches, and time-bound hiring sprints.',
    highlights: [
      'SLA-backed funnel reporting',
      'Employer brand & candidate screening',
      'Seamless ATS & hiring-manager sync',
    ],
  },
  {
    id: 'compliance',
    code: '04',
    title: 'Staffing & Statutory Compliance',
    tag: 'Audit-Ready Operations',
    summary:
      'End-to-end contract staffing, background verification coordination, and statutory alignment with zero friction.',
    highlights: [
      'PF, ESIC & labor-law documentation',
      'Transparent billing & governance',
      'Dedicated account escalation desk',
    ],
  },
];

const SECTORS = [
  'Banking & NBFCs',
  'FinTech & Payments',
  'Collections & Credit Risk',
  'Enterprise SaaS & IT',
  'Insurance & Wealth',
  'Logistics & Supply Chain',
];

const MOTTOS = [
  {
    title: 'We Deliver the Best to the Clients.',
    detail:
      'Clear SLAs, transparent pipeline updates, and post-joining support ensure long-term hiring outcomes.',
  },
  {
    title: 'Our Success is our People.',
    detail:
      'Domain-trained talent researchers and account specialists vet every candidate for capability, integrity, and culture fit.',
  },
  {
    title: 'Our Size is our Strength.',
    detail:
      'Direct partner involvement paired with a nimble recruiter network lets us mobilize quickly without enterprise bureaucracy.',
  },
];

const FAQS = [
  {
    q: 'Which locations does Atlas Talent Hub hire for?',
    a: 'Our headquarters is in Mahape, Navi Mumbai, and we support mandates across Mumbai, Navi Mumbai, Thane, Pune, Bengaluru, Hyderabad, Delhi NCR, and select international roles.',
  },
  {
    q: 'What sectors do you specialize in?',
    a: 'We focus heavily on BFSI, FinTech, lending and credit operations, IT/SaaS, insurance, and enterprise commercial functions.',
  },
  {
    q: 'How fast can you share shortlisted profiles?',
    a: 'For active mandates with clear role calibration, initial calibrated profiles typically land within 48 to 72 hours.',
  },
  {
    q: 'How do employers and candidates initiate contact?',
    a: 'Use the Employers or Candidates enquiry tabs below, email enquiry@atlastalenthub.com, or call +91 88793 44041.',
  },
];

function DigitCounter({ target, pad = 2, label, highlight = false, delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let rafId;
    const duration = 1200;
    const start = performance.now() + delay * 400;

    const tick = (now) => {
      if (now < start) {
        rafId = requestAnimationFrame(tick);
        return;
      }
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target, delay]);

  const digits = String(value).padStart(pad, '0').split('');

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, delay }}
      className={`rounded-2xl p-5 sm:p-6 border transition-transform duration-300 hover:-translate-y-0.5 ${
        highlight
          ? 'bg-gradient-to-br from-[#4F46E5] via-[#6366F1] to-[#7C3AED] text-white border-indigo-400/40 shadow-xl shadow-indigo-950/20'
          : 'bg-[#081126] text-white border-slate-800 shadow-lg shadow-slate-950/15'
      }`}
    >
      <div className="flex items-center justify-center gap-1.5">
        {digits.map((digit, idx) => (
          <span
            key={idx}
            className={`inline-flex items-center justify-center w-9 h-11 sm:w-10 sm:h-12 rounded-lg text-xl sm:text-2xl font-bold tabular-nums ${
              highlight
                ? 'bg-white text-[#0F172A]'
                : 'bg-white text-[#081126]'
            }`}
          >
            {digit}
          </span>
        ))}
        <span className="ml-1 text-xl font-bold text-sky-400">+</span>
      </div>
      <p className="mt-4 text-center text-[11px] sm:text-xs font-semibold tracking-[0.14em] uppercase text-slate-200 leading-snug">
        {label}
      </p>
    </motion.div>
  );
}

function HeroWheelBadge() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.15 }}
      className="relative z-30 pointer-events-auto w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-[#3B49DF] border-4 border-[#081126] shadow-2xl flex items-center justify-center select-none"
      aria-label="Atlas Talent Hub Advisory Wheel"
    >
      <motion.svg
        viewBox="0 0 120 120"
        className="w-full h-full p-1.5"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 24, ease: 'linear' }}
      >
        <defs>
          <path
            id="atlasWheelPath"
            d="M 60, 60 m -43, 0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
          />
        </defs>
        <text
          fill="#E0E7FF"
          fontSize="8.3"
          fontWeight="700"
          letterSpacing="2.4"
        >
          <textPath href="#atlasWheelPath" startOffset="0%">
            TALENT SOLUTIONS • HR ADVISORY •
          </textPath>
        </text>
      </motion.svg>
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-10 h-10 rounded-full bg-white text-[#3B49DF] flex items-center justify-center shadow-md">
          <Sparkles className="w-4 h-4" />
        </div>
      </div>
    </motion.div>
  );
}

function LyncAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      from: 'bot',
      text: 'Hi, I am Lync. Ask me what I can do, our locations, services, industries we cover, or our team contact details.',
    },
  ]);

  const replyFor = (raw) => {
    const q = raw.toLowerCase();

    if (
      q.includes('what can you do') ||
      q.includes('what all') ||
      q.includes('help') ||
      q.includes('capabilities')
    ) {
      return 'I can help you with the locations, I can help you with the services we provide, I can help you with the industries or sectors we cover, and I can help you with the contact details of our team.';
    }
    if (
      q.includes('location') ||
      q.includes('where') ||
      q.includes('address') ||
      q.includes('office') ||
      q.includes('mahape')
    ) {
      return 'Our headquarters is in Mahape, Navi Mumbai (TECHNOCITY, TTC Industrial Area, 400710). We also recruit across Mumbai, Thane, Pune, Bengaluru, Hyderabad, Delhi NCR, and select global mandates.';
    }
    if (
      q.includes('contact') ||
      q.includes('email') ||
      q.includes('phone') ||
      q.includes('call') ||
      q.includes('team')
    ) {
      return 'Reach our team at enquiry@atlastalenthub.com or call +91 88793 44041 from our Mahape, Navi Mumbai desk.';
    }
    if (q.includes('sector') || q.includes('industr') || q.includes('bfsi') || q.includes('domain')) {
      return 'We cover BFSI, NBFCs, FinTech & payments, collections & credit risk, enterprise IT/SaaS, insurance & wealth, and logistics.';
    }
    if (q.includes('service') || q.includes('hire') || q.includes('rpo') || q.includes('executive')) {
      return 'We provide Leadership & Executive Search, BFSI/FinTech & Enterprise Hiring, RPO & High-Volume Drives, and Staffing & Statutory Compliance.';
    }

    return 'I can help you with the locations, services we provide, industries or sectors we cover, and contact details of our team—or you can jump straight to #contact.';
  };

  const handleSend = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    const reply = replyFor(trimmed);
    setMessages((prev) => [
      ...prev,
      { from: 'user', text: trimmed },
      { from: 'bot', text: reply },
    ]);
    setInput('');
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2.5">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            className="w-[330px] sm:w-[360px] rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden text-slate-900"
          >
            <div className="flex items-center justify-between px-4 py-3 bg-[#081126] text-white">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                <div>
                  <p className="text-sm font-semibold leading-none">Lync • Atlas Concierge</p>
                  <p className="text-[11px] text-slate-300 mt-0.5">Locations • Services • Sectors • Contact</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1 rounded-lg hover:bg-white/10"
                aria-label="Close Lync assistant"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-72 overflow-y-auto p-3.5 space-y-2.5 text-sm bg-slate-50">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`rounded-xl px-3 py-2 leading-relaxed ${
                    m.from === 'user'
                      ? 'ml-8 bg-[#4F46E5] text-white'
                      : 'mr-6 bg-white border border-slate-200 text-slate-800'
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>

            <form onSubmit={handleSend} className="flex items-center gap-2 p-2.5 border-t border-slate-200 bg-white">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about locations, services, contact..."
                className="flex-1 text-sm px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-indigo-500"
              />
              <button
                type="submit"
                className="p-2 rounded-lg bg-[#081126] text-white hover:bg-indigo-600 transition-colors"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {!open && (
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
          className="px-3 py-1 rounded-full bg-white text-[#081126] border border-slate-200 shadow-lg text-xs font-medium pointer-events-none"
        >
          Ask Lync: locations, services &amp; contact
        </motion.div>
      )}

      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        initial={{ rotate: 0, scale: 1 }}
        animate={
          open
            ? { scale: 1, rotate: 0 }
            : {
                rotate: [0, -8, 8, -6, 6, 0],
                y: [0, -5, 0, -3, 0],
              }
        }
        transition={
          open
            ? { duration: 0.2 }
            : {
                repeat: Infinity,
                repeatDelay: 3.2,
                duration: 1.4,
                ease: 'easeInOut',
              }
        }
        className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#4F46E5] hover:bg-[#4338CA] text-white shadow-xl shadow-indigo-950/30 font-semibold text-sm"
        aria-label="Open Lync AI assistant"
      >
        <MessageSquare className="w-4 h-4" />
        <span>Ask Lync</span>
      </motion.button>
    </div>
  );
}

export default function App() {
  const [audience, setAudience] = useState('employers');
  const [openFaq, setOpenFaq] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submittedMsg, setSubmittedMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [resumeName, setResumeName] = useState('');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState('');

  const handleEnquirySubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmittedMsg('');
    setErrorMsg('');

    const formData = new FormData(e.currentTarget);
    const payload = Object.fromEntries(formData.entries());
    payload.audience = audience;
    if (resumeName) payload.uploadedFileName = resumeName;

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Submission failed');
      setSubmittedMsg('Enquiry sent. Our Mahape, Navi Mumbai desk will respond shortly.');
      e.currentTarget.reset();
      setResumeName('');
    } catch {
      setErrorMsg('Could not submit right now. Please email enquiry@atlastalenthub.com.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleNewsletter = async (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterStatus('');
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ formType: 'newsletter', email: newsletterEmail.trim() }),
      });
      if (!res.ok) throw new Error('Failed');
      setNewsletterStatus('Subscribed.');
      setNewsletterEmail('');
    } catch {
      setNewsletterStatus('Try again or email enquiry@atlastalenthub.com.');
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#0F172A] selection:bg-indigo-600 selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#081126]/95 backdrop-blur border-b border-white/10 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2.5 font-semibold tracking-tight text-lg">
            <span className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-sm font-bold">
              A
            </span>
            <span>Atlas Talent Hub</span>
          </a>
          <nav className="hidden md:flex items-center gap-7 text-sm text-slate-300">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#sectors" className="hover:text-white transition-colors">Sectors</a>
            <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
            <a
              href="#contact"
              className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition-colors"
            >
              Get in Touch
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative bg-[#081126] text-white pt-14 pb-24 overflow-visible">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-sky-300">
              <span>Mahape, Navi Mumbai</span>
              <span>•</span>
              <span>BFSI, FinTech &amp; Enterprise Search</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08]">
              Precision talent for teams that set the pace.
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl">
              Focused recruitment, executive search, and compliant workforce delivery built for speed and long-term retention.
            </p>
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#contact"
                onClick={() => setAudience('employers')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 font-semibold text-sm transition-colors"
              >
                Hire With Us <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                onClick={() => setAudience('candidates')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 font-semibold text-sm transition-colors"
              >
                Submit Profile
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-visible border border-white/15 shadow-2xl">
              <img
                src={HERO_IMAGE_URL}
                alt="Atlas Talent Hub recruitment strategy session"
                className="w-full h-[340px] sm:h-[420px] object-cover rounded-3xl"
              />
              <div className="absolute -bottom-8 -left-5 sm:-left-7 z-30">
                <HeroWheelBadge />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Animated Digit-Box Metrics */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="relative z-20 -mt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          <DigitCounter target={1350} pad={4} label="People Placed" delay={0.05} />
          <DigitCounter target={7} pad={2} label="Clients" highlight delay={0.14} />
          <DigitCounter target={95} pad={2} label="Hiring Mandates Closed" delay={0.22} />
          <DigitCounter target={1} pad={1} label="Years Handling Atlas Talent Hub" delay={0.3} />
        </div>
      </motion.section>

      {/* Marquee */}
      <div className="mt-12 border-y border-slate-200 bg-slate-50 py-3.5 overflow-hidden">
        <div className="flex w-max gap-8 animate-[marquee_28s_linear_infinite] text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-slate-700">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-3 whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* About, Mission & Vision */}
      <section id="about" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">About Atlas Talent Hub</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Built for high-conviction hiring without friction.
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Headquartered in Mahape, Navi Mumbai, Atlas Talent Hub delivers one year of focused, specialized delivery across BFSI, fintech, IT, and enterprise mandates. We combine structured market mapping, pre-vetted talent pipelines, and audit-ready statutory compliance so growing teams scale without friction.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-600">Mission</p>
            <p className="text-slate-800 text-base leading-relaxed font-medium">
              Turn hiring from a bottleneck into a competitive edge—matching extraordinary talent with ambitious teams at speed, precision, and zero compromise.
            </p>
          </div>
          <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-600">Vision</p>
            <p className="text-slate-800 text-base leading-relaxed font-medium">
              Architect the borderless talent engine of tomorrow—where every career finds its apex and every category leader scales effortlessly from India to the world.
            </p>
          </div>
        </div>

        {/* Operating Principles (Descending: 3 -> 2 -> 1, no numeric prefixes) */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Operating Principles</h3>
          <div className="grid md:grid-cols-3 gap-5">
            {MOTTOS.map((m) => (
              <div key={m.title} className="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm space-y-2">
                <h4 className="text-lg font-bold text-slate-900">{m.title}</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{m.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">Capabilities</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mt-1">Recruitment &amp; Workforce Solutions</h2>
            </div>
            <a href="#contact" className="text-sm font-semibold text-indigo-600 hover:underline inline-flex items-center gap-1">
              Discuss a mandate <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {SERVICES.map((s) => (
              <div key={s.id} className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 space-y-4">
                <div className="flex items-center justify-between text-xs font-semibold text-indigo-600">
                  <span>{s.code}</span>
                  <span className="px-2.5 py-1 rounded-full bg-indigo-50">{s.tag}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900">{s.title}</h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{s.summary}</p>
                <ul className="space-y-2 pt-1">
                  {s.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sectors */}
      <section id="sectors" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#081126] text-white p-8 sm:p-12 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-400">Industry Coverage</p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Sectors we calibrate for every cycle.</h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              From regulated financial institutions to fast-scaling tech operators, our researchers speak your mandate language.
            </p>
          </div>
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3">
            {SECTORS.map((sector) => (
              <div
                key={sector}
                className="flex items-center gap-3 px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-sm font-medium"
              >
                <Building2 className="w-4 h-4 text-sky-400 shrink-0" />
                <span>{sector}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">FAQ</p>
          <h2 className="text-3xl font-bold tracking-tight">Common Questions</h2>
        </div>
        <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl overflow-hidden bg-white">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-semibold text-slate-900 hover:bg-slate-50"
                >
                  <span>{item.q}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">{item.a}</div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Editorial Brand Banner Above Contact */}
      <div className="bg-white pt-12 sm:pt-14 pb-6 text-center select-none overflow-hidden border-t border-slate-100 px-3">
        <div className="inline-block">
          <p className="font-editorial-serif italic font-bold text-[42px] sm:text-[90px] lg:text-[130px] leading-none tracking-tight bg-gradient-to-r from-sky-400 via-sky-500 to-cyan-300 bg-clip-text text-transparent opacity-25 break-words pb-3 border-b-4 border-[#0F172A]">
            Atlas Talent Hub
          </p>
          <p
            style={{
              fontFamily: "'Brush Script MT', 'Brush Script M7', 'Dancing Script', cursive",
              fontSize: '36px',
            }}
            className="mt-3 text-[#0F172A] leading-tight tracking-wide"
          >
            Sharper Insights, Enduring Impact.
          </p>
        </div>
      </div>

      {/* Contact */}
      <section id="contact" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 rounded-3xl bg-[#081126] text-white p-7 sm:p-9 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-400">Office Desk</p>
              <h2 className="text-2xl sm:text-3xl font-bold">Connect with Atlas Talent Hub</h2>
              <p className="text-sm text-slate-300">
                Click any detail below to open maps, call directly, or email our hiring desk.
              </p>
            </div>

            <div className="space-y-4 text-sm">
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
              >
                <MapPin className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                <span>
                  Premises No. 401, Fourth Floor, &ldquo;A&rdquo; Wing, &ldquo;TECHNOCITY&rdquo;, TTC Industrial Area, Mahape, Navi Mumbai, 400710
                </span>
              </a>

              <a
                href="tel:+918879344041"
                className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
              >
                <Phone className="w-5 h-5 text-sky-400 shrink-0" />
                <span>+91 88793 44041</span>
              </a>

              <a
                href="mailto:enquiry@atlastalenthub.com"
                className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
              >
                <Mail className="w-5 h-5 text-sky-400 shrink-0" />
                <span>enquiry@atlastalenthub.com</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl border border-slate-200 bg-white p-7 sm:p-9 shadow-sm">
            <div className="inline-flex rounded-xl bg-slate-100 p-1 mb-6">
              <button
                type="button"
                onClick={() => setAudience('employers')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  audience === 'employers' ? 'bg-[#081126] text-white' : 'text-slate-600'
                }`}
              >
                Employers Enquiry
              </button>
              <button
                type="button"
                onClick={() => setAudience('candidates')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  audience === 'candidates' ? 'bg-[#081126] text-white' : 'text-slate-600'
                }`}
              >
                Candidates Enquiry
              </button>
            </div>

            <form onSubmit={handleEnquirySubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Full Name"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-indigo-600"
                />
                <input
                  type="email"
                  name="email"
                  required
                  placeholder={audience === 'employers' ? 'Work Email' : 'Email Address'}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-indigo-600"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="Phone Number"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-indigo-600"
                />
                <input
                  type="text"
                  name={audience === 'employers' ? 'company' : 'role'}
                  required
                  placeholder={audience === 'employers' ? 'Company Name' : 'Target Role / Domain'}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-indigo-600"
                />
              </div>

              {audience === 'candidates' && (
                <div className="space-y-1">
                  <label className="block text-xs font-medium text-slate-600">
                    Upload Resume (PDF/DOCX name recorded; attach via email if needed)
                  </label>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => setResumeName(e.target.files?.[0]?.name || '')}
                    className="block w-full text-sm text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-slate-100 file:font-semibold file:text-slate-800 hover:file:bg-slate-200"
                  />
                </div>
              )}

              <textarea
                name="message"
                rows={4}
                required
                placeholder={
                  audience === 'employers'
                    ? 'Share role count, locations, and hiring timeline...'
                    : 'Share experience, current CTC/location, and preferred roles...'
                }
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-indigo-600"
              />

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white font-semibold text-sm transition-colors"
              >
                {submitting ? 'Sending...' : 'Submit Enquiry'}
              </button>

              {submittedMsg && <p className="text-sm text-emerald-700 font-medium">{submittedMsg}</p>}
              {errorMsg && <p className="text-sm text-rose-600 font-medium">{errorMsg}</p>}
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#081126] text-slate-300 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid md:grid-cols-12 gap-10">
          <div className="md:col-span-4 space-y-3">
            <p className="text-white font-semibold text-lg">Atlas Talent Hub</p>
            <p className="text-sm text-slate-400 leading-relaxed">
              Focused recruitment and workforce solutions headquartered in Mahape, Navi Mumbai.
            </p>
            <div className="flex flex-wrap gap-3 pt-1 text-xs">
              <a href="#about" className="hover:text-white">About</a>
              <a href="#services" className="hover:text-white">Services</a>
              <a href="#sectors" className="hover:text-white">Sectors</a>
              <a href="#contact" className="hover:text-white">Contact</a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-white">Direct Desk</p>
            <a href="tel:+918879344041" className="block hover:text-white">+91 88793 44041</a>
            <a href="mailto:enquiry@atlastalenthub.com" className="block hover:text-white">
              enquiry@atlastalenthub.com
            </a>
            <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="block hover:text-white">
              Google Maps • Mahape
            </a>
          </div>

          <div className="md:col-span-5 space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-white">Newsletter</p>
            <form onSubmit={handleNewsletter} className="flex gap-2">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Work email"
                className="flex-1 px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-indigo-400"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-colors"
              >
                Join
              </button>
            </form>
            {newsletterStatus && <p className="text-xs text-sky-300">{newsletterStatus}</p>}

            {/* Filled footer space: social links + quick action cues */}
            <div className="pt-2 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-xs text-white transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5 text-sky-400" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://wa.me/918879344041"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-xs text-white transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                  <span>WhatsApp Desk</span>
                </a>
                <a
                  href="mailto:enquiry@atlastalenthub.com"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-xs text-white transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-indigo-300" />
                  <span>Email Desk</span>
                </a>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Mon–Sat hiring support • Typical SLA response within 24 business hours.</span>
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 py-4 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} Atlas Talent Hub. All rights reserved.
        </div>
      </footer>

      <LyncAssistant />
    </div>
  );
}
