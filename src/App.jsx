import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Plus,
  Bot,
  Send,
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Award,
  Users,
  ExternalLink,
  Sparkles,
} from 'lucide-react';

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Premises+No.+401+TECHNOCITY+TTC+Industrial+Area+Mahape+Navi+Mumbai+400710';

// Paste your company LinkedIn page link here. The button stays hidden while this is empty.
const LINKEDIN_URL = '';

const MARQUEE_ITEMS = [
  'Permanent Recruitment',
  'Bulk Hiring Services',
  'Executive Search',
  'Overseas Recruitment',
  'Deputation Services',
  'Contract Staffing',
  'RPO Solutions',
  'Payroll Management',
];

const CLIENTS = [
  { name: 'FatakPay', sub: 'Fintech & Digital Credit', logo: '/assets/clients/fatakpay.png', badge: 'FatakPay', bg: '#FFFFFF', fg: '#3B1E6D', accent: '#F97316' },
  { name: 'L&T Finance', sub: 'NBFC & Retail Lending', logo: '/assets/clients/lt-finance.png', badge: 'L&T Finance', bg: '#FACC15', fg: '#111827', accent: '#0284C7' },
  { name: 'SpoctoX', sub: 'AI & Collections Tech', logo: '/assets/clients/spoctox.png', badge: 'spocto X', bg: '#FFFFFF', fg: '#111827', accent: '#2563EB' },
  { name: 'Startek', sub: 'Global CX & Operations', logo: '/assets/clients/startek.png', badge: 'STARTEK', bg: '#FFFFFF', fg: '#1F2937', accent: '#9333EA' },
  { name: 'Northern Arc', sub: 'Structured Credit & Capital', logo: '/assets/clients/northern-arc.png', badge: 'NORTHERN ARC', bg: '#FFFFFF', fg: '#0F172A', accent: '#22D3EE' },
];

const SERVICES = [
  {
    title: 'Permanent Recruitment',
    hover: 'Full-time specialist, BFSI, and leadership hiring with retention SLAs.',
    details: 'Structured talent mapping, technical calibration, and offer-to-joining engagement for core permanent roles.',
    img: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Bulk Hiring Services',
    hover: 'Rapid branch, sales, collections, and operations recruitment drives.',
    details: 'Multi-city assessment pods and high-velocity sourcing engineered for fintech and NBFC expansion.',
    img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Executive Search',
    hover: 'Confidential CXO, VP, and business-head mandates.',
    details: 'Direct market intelligence, board-aligned scorecards, and discreet stakeholder management.',
    img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Overseas Recruitment',
    hover: 'Cross-border hiring, compliance, and international deployment.',
    details: 'End-to-end coordination for GCC, APAC, and global enterprise hiring mandates.',
    img: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Deputation Services',
    hover: 'Skilled technical and commercial manpower deputed on-site.',
    details: 'Flexible deputation models with clear governance and rapid replacement coverage.',
    img: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Contract Staffing',
    hover: 'Project-based and fixed-term workforce scaling.',
    details: 'Complete statutory management, attendance tracking, and contract lifecycle administration.',
    img: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'RPO',
    hover: 'Dedicated recruitment process outsourcing & ATS analytics.',
    details: 'Embedded talent pods aligned to quarterly hiring forecasts, funnel metrics, and cost-per-hire goals.',
    img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Payroll Management',
    hover: 'Compliant payroll processing, PF/ESIC, and onboarding.',
    details: 'Accurate monthly disbursement, tax documentation, and audit-ready HR compliance.',
    img: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=900&q=80',
  },
];

const SECTORS = [
  {
    name: 'BPO/KPO & ITES',
    desc: 'Voice, non-voice, operations leads, and quality pods for high-volume delivery centers.',
    img: 'https://images.unsplash.com/photo-1556745757-8d76bdb6984b?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Banking & Financial Services',
    desc: 'Credit underwriting, wealth, collections, risk, and branch leadership for banks & NBFCs.',
    img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Construction & Real Estate',
    desc: 'Project directors, QS, PMC, sales, and leasing talent across metro corridors.',
    img: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Engineering & Manufacturing',
    desc: 'Plant heads, automation engineers, EHS, and supply chain specialists.',
    img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Hospitality',
    desc: 'General managers, culinary leaders, and guest experience operations.',
    img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Oil & Gas',
    desc: 'Technical specialists, HSE officers, and EPC project professionals.',
    img: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Information Technology',
    desc: 'Cloud, data, product engineering, cybersecurity, and delivery managers.',
    img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'FMCG',
    desc: 'Modern trade, GT/MT sales heads, brand managers, and distribution leads.',
    img: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Healthcare & Life Sciences',
    desc: 'Clinical operations, regulatory affairs, diagnostics, and hospital leadership.',
    img: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Logistics & SCM',
    desc: 'Fleet operations, 3PL network planners, warehouse heads, and compliance teams.',
    img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80',
  },
];

const MOTTOS = [
  {
    title: 'We Deliver the Best to the Clients.',
    body: 'Clear SLAs, transparent pipeline updates, and post-joining support ensure long-term hiring outcomes.',
  },
  {
    title: 'Our Success is our People.',
    body: 'Domain-trained talent researchers and account specialists vet every candidate for capability, integrity, and culture fit.',
  },
  {
    title: 'Our Size is our Strength.',
    body: 'Direct partner involvement paired with a nationwide recruiter network lets us mobilize quickly without enterprise bureaucracy.',
  },
];

const LEADERS = [
  {
    name: 'Hari Golla',
    role: 'Director • Head of RPO & Bulk Hiring',
    exp: '17 Years Industry Experience',
    bio: 'With 17 years of industry experience, Hari leads CXO mandates, BFSI key accounts, and Atlas Talent Hub’s focused expansion across Mumbai and Navi Mumbai. As Head of RPO & Bulk Hiring, he architects high-velocity recruitment drives, dedicated talent pods, SLA governance, and multi-location assessment frameworks. He works closely with employers to understand each role, build the right shortlist, and keep hiring on schedule. His focus is on careful screening, clear communication, compliant onboarding, and post-joining support, so that both clients and candidates get a smooth hiring experience.',
    img: '/Hari_Golla.png',
  },
];

const WHY_CHOOSE_US = [
  {
    icon: Zap,
    title: 'Rapid Turnaround & SLA Discipline',
    desc: 'Pre-vetted talent pools and dedicated pods compress time-to-shortlist across urgent bulk and specialist mandates.',
  },
  {
    icon: ShieldCheck,
    title: 'Audit-Ready Statutory Compliance',
    desc: 'End-to-end governance for contract staffing, deputation, and payroll—covering PF, ESIC, and onboarding checks.',
  },
  {
    icon: Users,
    title: 'BFSI & Enterprise Domain Depth',
    desc: 'Hands-on recruitment execution for fintech, NBFCs, collections, CX, and corporate teams.',
  },
  {
    icon: Award,
    title: 'Partner-Led Accountability',
    desc: 'Direct leadership involvement, transparent funnel reporting, and post-joining support for long-term retention.',
  },
];

const FEEDBACK = [
  {
    quote: 'Atlas Talent Hub ramped up our Vashi and Turbhe acquisition pods ahead of schedule with strong retention.',
    author: 'Amitabh Sawant',
    role: 'Talent Partner • Vashi, Navi Mumbai (FatakPay)',
  },
  {
    quote: 'Consistent screening quality and compliant onboarding across Mahape and Mumbai mandates for L&T Finance workflows.',
    author: 'Priyanka Joshi',
    role: 'Regional HR Lead • Mahape / Mumbai',
  },
  {
    quote: 'From operations leads to specialist analysts, Atlas Talent Hub matches Ghansoli and SpoctoX-grade execution.',
    author: 'Siddharth Gokhale',
    role: 'Operations Head • Ghansoli, Navi Mumbai',
  },
  {
    quote: 'Reliable SLA adherence on CX and voice hiring drives with zero compliance gaps.',
    author: 'Meenakshi Iyer',
    role: 'Delivery Lead • Airoli (Startek Partner)',
  },
  {
    quote: 'Strong credit and risk talent pipeline across western India with responsive partner support.',
    author: 'Vivek Deshmukh',
    role: 'VP People • Lower Parel (Northern Arc)',
  },
  {
    quote: 'Quick turnaround for field recovery executives and team leads across Navi Mumbai and Thane.',
    author: 'Rajesh Nair',
    role: 'Operations Director • RR Debt Solutions',
  },
  {
    quote: 'Their screening quality drastically reduced our early attrition on tele-collections and MIS roles.',
    author: 'Kavita Sharma',
    role: 'HR Manager • KSB Recovery Solutions',
  },
  {
    quote: 'Dependable hiring partner for urgent bulk drives with transparent weekly pipeline updates.',
    author: 'Ajay Kulkarni',
    role: 'Founder • Ajet Debt Recovery Solutions',
  },
  {
    quote: 'From compliance-ready onboarding to fast replacements, Atlas Talent Hub has been a huge asset.',
    author: 'Snehal Patil',
    role: 'People Lead • Vashi Credit Advisory',
  },
  {
    quote: 'Great understanding of BFSI collections and customer support workflows—highly recommended.',
    author: 'Rohan Desai',
    role: 'Regional Head • Apex FinServe Partners',
  },
];

function useViewportSlots() {
  const [sizes, setSizes] = useState({ clients: 3, sectors: 4, feedback: 3 });

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setSizes({
        clients: w >= 1024 ? 3 : w >= 640 ? 2 : 1,
        sectors: w >= 1024 ? 4 : w >= 640 ? 2 : 1,
        feedback: w >= 768 ? 3 : 1,
      });
    };
    update();
    window.addEventListener('resize', update, { passive: true });
    return () => window.removeEventListener('resize', update);
  }, []);

  return sizes;
}

function BrandLogo({ className = 'h-12 sm:h-14', bare = false, zoom = false }) {
  const [imgError, setImgError] = useState(false);

  if (!imgError) {
    return (
      <div
        className={`${className} inline-flex items-center justify-center overflow-hidden ${
          bare
            ? 'bg-transparent px-1 py-0.5'
            : 'rounded-xl bg-[#FAF9F6] px-2.5 py-1 shadow-lg border border-amber-200/40'
        }`}
      >
        <img
          src="/Atlas_Talent_Hub_logo_design_b16d111d_2K.png"
          alt="Atlas Talent Hub"
          onError={() => setImgError(true)}
          className={`h-full w-auto max-w-none object-contain transition-transform ${
            zoom ? 'scale-[1.28] origin-center' : ''
          }`}
        />
      </div>
    );
  }

  return (
    <div
      className={`${className} inline-flex items-center justify-center overflow-hidden ${
        bare
          ? 'bg-transparent px-1 py-0.5'
          : 'rounded-xl bg-[#FAF9F6] px-3 py-1 shadow-lg border border-amber-200/40'
      }`}
      aria-label="Atlas Talent Hub"
    >
      <svg viewBox="0 0 220 130" className="h-full w-auto" role="img" aria-label="Atlas Talent Hub">
        <g transform="translate(50, 2) scale(1.0)">
          <polygon points="48,10 58,21 30,48 12,48" fill="#1A2226" />
          <polygon points="12,52 48,90 66,70 54,58 48,65 34,52" fill="#1A2226" />
          <polygon points="56,52 72,52 50,74 44,68" fill="#1A2226" />
          <polygon points="72,10 108,48 86,48 64,26 52,38 42,28" fill="#C68E35" />
          <polygon points="108,52 72,90 54,70 66,58 72,65 86,52" fill="#C68E35" />
        </g>
        <text x="110" y="106" textAnchor="middle" fill="#111827" fontSize="26" fontWeight="900" letterSpacing="4">
          ATLAS
        </text>
        <text x="110" y="124" textAnchor="middle" fill="#374151" fontSize="11" fontWeight="700" letterSpacing="5">
          TALENT HUB
        </text>
      </svg>
    </div>
  );
}

function HeroAdvisoryWheel() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="relative z-30 pointer-events-auto w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#2563EB] border-4 border-[#0B1528] shadow-2xl flex items-center justify-center select-none"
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
        <text fill="#E0E7FF" fontSize="8.2" fontWeight="700" letterSpacing="2.3">
          <textPath href="#atlasWheelPath" startOffset="0%">
            TALENT SOLUTIONS • HR ADVISORY •
          </textPath>
        </text>
      </motion.svg>
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-9 h-9 rounded-full bg-white text-[#2563EB] flex items-center justify-center shadow-md">
          <Sparkles className="w-4 h-4" />
        </div>
      </div>
    </motion.div>
  );
}

function ClientLogoTile({ client }) {
  const [imgError, setImgError] = useState(false);

  if (!imgError) {
    return (
      <div
        className="w-full h-28 rounded-2xl border border-slate-200/70 flex items-center justify-center px-4 py-2 relative overflow-hidden"
        style={{ backgroundColor: client.bg }}
      >
        <img
          src={client.logo}
          alt={`${client.name} logo`}
          onError={() => setImgError(true)}
          className="max-h-full max-w-full object-contain"
        />
      </div>
    );
  }

  return (
    <div
      className="w-full h-28 rounded-2xl border border-slate-200/70 flex items-center justify-center px-4 relative overflow-hidden"
      style={{ backgroundColor: client.bg, color: client.fg }}
    >
      <span className="font-black text-xl tracking-tight">{client.badge}</span>
      <span
        className="absolute bottom-3 left-5 right-5 h-1.5 rounded-full"
        style={{ backgroundColor: client.accent }}
      />
    </div>
  );
}

function DigitCounter({ target, pad, label, highlight, delay = 0 }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    const duration = 1200;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.floor(eased * target));
      if (progress < 1) raf = requestAnimationFrame(tick);
      else setVal(target);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  const digits = String(val).padStart(pad, '0').split('');

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`rounded-2xl p-5 sm:p-6 text-center shadow-xl border ${
        highlight
          ? 'bg-gradient-to-br from-[#2563EB] to-[#6366F1] border-white/15'
          : 'bg-[#0B1528] border-white/10'
      }`}
    >
      <div className="flex items-center justify-center gap-1.5 mb-2.5">
        {digits.map((d, i) => (
          <span
            key={i}
            className="inline-flex items-center justify-center min-w-[2.1rem] sm:min-w-[2.25rem] h-[2.6rem] sm:h-[2.85rem] px-1.5 rounded-lg bg-white text-[#0B1528] font-extrabold text-xl sm:text-2xl shadow"
          >
            {d}
          </span>
        ))}
        <span className={`font-extrabold text-xl ml-0.5 ${highlight ? 'text-white' : 'text-blue-400'}`}>
          +
        </span>
      </div>
      <div className={`text-xs font-bold uppercase tracking-widest ${highlight ? 'text-white' : 'text-blue-200'}`}>
        {label}
      </div>
    </motion.div>
  );
}

export default function App() {
  const slots = useViewportSlots();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [clientIdx, setClientIdx] = useState(0);
  const [clientPaused, setClientPaused] = useState(false);
  const [sectorIdx, setSectorIdx] = useState(0);
  const [sectorPaused, setSectorPaused] = useState(false);
  const [feedbackIdx, setFeedbackIdx] = useState(0);
  const [feedbackPaused, setFeedbackPaused] = useState(false);
  const [openMotto, setOpenMotto] = useState(0);
  const [leaderIdx] = useState(0);
  const [leaderImgError, setLeaderImgError] = useState(false);
  const [contactTab, setContactTab] = useState('office');
  const [formGreeting, setFormGreeting] = useState(null);
  const [candidateFileName, setCandidateFileName] = useState('');
  const [candidateFile, setCandidateFile] = useState(null);
  const [modalData, setModalData] = useState(null);
  const [toast, setToast] = useState('');
  const [submittingForm, setSubmittingForm] = useState('');

  const [employerForm, setEmployerForm] = useState({
    company: '',
    contactPerson: '',
    email: '',
    phone: '',
    volume: '',
    service: 'Permanent Recruitment',
    notes: '',
  });
  const [candidateForm, setCandidateForm] = useState({
    name: '',
    email: '',
    phone: '',
    experience: '',
    role: '',
    resumeUrl: '',
  });
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const [lyncOpen, setLyncOpen] = useState(false);
  const [lyncInput, setLyncInput] = useState('');
  const lyncEndRef = useRef(null);
  const [lyncMessages, setLyncMessages] = useState([
    {
      from: 'bot',
      text: 'Welcome to Atlas Talent Hub! I am Lync, your 24/7 AI assistant. I can help you with the locations, the services we provide, the industries or sectors we cover, and the contact details of our team.',
    },
  ]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    lyncEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [lyncMessages, lyncOpen]);

  useEffect(() => {
    if (clientPaused) return;
    const id = setInterval(() => {
      setClientIdx((i) => (i + 1) % CLIENTS.length);
    }, 4500);
    return () => clearInterval(id);
  }, [clientPaused]);

  useEffect(() => {
    if (sectorPaused) return;
    const id = setInterval(() => {
      setSectorIdx((i) => (i + 1) % SECTORS.length);
    }, 4500);
    return () => clearInterval(id);
  }, [sectorPaused]);

  useEffect(() => {
    if (feedbackPaused) return;
    const id = setInterval(() => {
      setFeedbackIdx((i) => (i + 1) % FEEDBACK.length);
    }, 4500);
    return () => clearInterval(id);
  }, [feedbackPaused]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  };

  const FORM_ENDPOINT =
    (typeof window !== 'undefined' && window.__ATLAS_FORMSPREE_ENDPOINT__) ||
    'https://formspree.io/f/mjyrzavq';

  const submitFormPayload = async (formKey, payload, successMessage, file) => {
    setSubmittingForm(formKey);
    try {
      let body = JSON.stringify(payload);
      const headers = { Accept: 'application/json' };
      if (file) {
        // Files must go as FormData; the browser sets Content-Type itself
        body = new FormData();
        Object.entries(payload).forEach(([key, value]) => body.append(key, value));
        body.append('resume', file);
      } else {
        headers['Content-Type'] = 'application/json';
      }
      const res = await fetch(FORM_ENDPOINT, { method: 'POST', headers, body });
      if (!res.ok) {
        throw new Error(`Submission failed (${res.status})`);
      }
      showToast(successMessage);
      return true;
    } catch {
      showToast('Could not send online—please use WhatsApp (+91 88793 44041) or email enquiry@atlastalenthub.com.');
      return false;
    } finally {
      setSubmittingForm('');
    }
  };

  const handleLyncReply = (rawText) => {
    const q = rawText.trim();
    if (!q) return;
    const t = q.toLowerCase();
    let reply =
      'Sorry, I do not have that information. Please WhatsApp +91 88793 44041 or email enquiry@atlastalenthub.com. I can also help with our locations, services and sectors.';

    if (
      t.includes('what can you do') ||
      t.includes('what all') ||
      t.includes('capabilities') ||
      t.includes('who are you') ||
      t.includes('what do you do') ||
      t.includes('your name') ||
      t.includes('about you')
    ) {
      reply =
        'I can help you with the locations, I can help you with the services we provide, I can help you with the industries or sectors we cover, and I can help you with the contact details of our team.';
    } else if (t.includes('how are you') || t.includes('how r u') || t.includes('how are u')) {
      reply = 'Hello! I am doing great, thank you for asking. How may I help you today?';
    } else if (t.includes('office') || t.includes('mahape') || t.includes('address') || t.includes('location') || t.includes('where')) {
      reply =
        'Our headquarters is in Mahape, Navi Mumbai (Premises No. 401, Fourth Floor, "A" Wing, "TECHNOCITY", TTC Industrial Area, 400710). We also recruit across Mumbai, Thane, Pune, Bengaluru, Hyderabad, Delhi NCR, and overseas mandates.';
    } else if (t.includes('sector') || t.includes('industr') || t.includes('bfsi') || t.includes('domain')) {
      reply =
        'We cover BPO/KPO & ITES, Banking & Financial Services, Construction & Real Estate, Engineering & Manufacturing, Hospitality, Oil & Gas, Information Technology, FMCG, Healthcare & Life Sciences, and Logistics & SCM.';
    } else if (
      t.includes('b2b') ||
      t.includes('partner') ||
      t.includes('hire') ||
      t.includes('looking for') ||
      t.includes('collaborat') ||
      t.includes('requirement')
    ) {
      reply =
        'Our team would love to partner with you! Reach out via WhatsApp (+91 88793 44041), email enquiry@atlastalenthub.com, or submit the Employers Enquiry form in the Contact section.';
    } else if (t.includes('permanent')) {
      reply =
        'Permanent Recruitment covers full-time specialist, BFSI, and leadership hiring with retention SLAs and structured talent mapping.';
    } else if (t.includes('bulk')) {
      reply =
        'Bulk Hiring Services deliver rapid branch, sales, collections, and operations recruitment drives across multiple cities.';
    } else if (t.includes('executive') || t.includes('cxo')) {
      reply =
        'Executive Search handles confidential CXO, VP, and business-head mandates with board-aligned scorecards.';
    } else if (t.includes('overseas')) {
      reply =
        'Overseas Recruitment supports cross-border hiring, compliance, and international deployment for GCC, APAC, and global mandates.';
    } else if (t.includes('deputation')) {
      reply =
        'Deputation Services provide skilled technical and commercial manpower deputed on-site with rapid replacement coverage.';
    } else if (t.includes('contract')) {
      reply =
        'Contract Staffing helps scale project-based and fixed-term teams with full statutory compliance and attendance tracking.';
    } else if (/\brpo\b/.test(t)) {
      reply =
        'RPO (Recruitment Process Outsourcing) embeds dedicated talent pods aligned to your quarterly hiring forecasts and ATS metrics.';
    } else if (t.includes('payroll')) {
      reply =
        'Payroll Management ensures accurate monthly disbursement, PF/ESIC compliance, tax documentation, and audit-ready onboarding.';
    } else if (t.includes('service')) {
      reply =
        'We offer 8 Core Services: Permanent Recruitment, Bulk Hiring Services, Executive Search, Overseas Recruitment, Deputation Services, Contract Staffing, RPO, and Payroll Management.';
    } else if (t.includes('client')) {
      reply =
        'Our valued clients include FatakPay, L&T Finance, SpoctoX, Startek, and Northern Arc, along with specialized recovery and FinServe partners.';
    } else if (
      t.includes('contact') ||
      t.includes('email') ||
      t.includes('phone') ||
      /\bcall\b/.test(t) ||
      /\bteam\b/.test(t)
    ) {
      reply =
        'Reach our team at enquiry@atlastalenthub.com, call or WhatsApp +91 88793 44041, or visit our Mahape, Navi Mumbai desk.';
    } else if (/\b(hi|hello|hey)\b/.test(t)) {
      reply =
        'Hello! Welcome to Atlas Talent Hub. I can help you with the locations, the services we provide, the industries or sectors we cover, and the contact details of our team.';
    }

    setLyncMessages((prev) => [
      ...prev,
      { from: 'user', text: q },
      { from: 'bot', text: reply },
    ]);
    setLyncInput('');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full max-w-[100vw] bg-white text-[#0F172A] overflow-x-clip">
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;1,500;1,600;1,700&family=Dancing+Script:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
          html, body { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; max-width: 100%; overflow-x: clip; }
          .font-editorial-serif { font-family: 'Cormorant Garamond', Georgia, serif; }
          @keyframes marqueeScroll {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
          @keyframes metallicSweep {
            0% { transform: translateX(-140%) skewX(-22deg); }
            100% { transform: translateX(260%) skewX(-22deg); }
          }
          .marquee-track {
            display: flex;
            width: max-content;
            animation: marqueeScroll 28s linear infinite;
            will-change: transform;
          }
          .metallic-shine {
            position: absolute;
            inset: 0;
            width: 42%;
            background: linear-gradient(
              90deg,
              transparent 0%,
              rgba(255, 255, 255, 0.08) 35%,
              rgba(253, 224, 71, 0.34) 50%,
              rgba(255, 255, 255, 0.08) 65%,
              transparent 100%
            );
            animation: metallicSweep 4.8s ease-in-out infinite;
            pointer-events: none;
            z-index: 15;
          }
        `}</style>

        {/* Sticky Navigation — Cream Glassmorphic Bar */}
        <header
          className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 backdrop-blur-xl text-[#0F172A] ${
            scrolled
              ? 'bg-[#FAF9F6]/95 shadow-lg border-b border-slate-900/15'
              : 'bg-[#FAF9F6]/90 border-b border-slate-900/10'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 sm:h-24 flex items-center justify-between gap-3">
            <a href="#home" className="flex items-center shrink-0">
              <BrandLogo className="h-12 sm:h-16 w-[170px] sm:w-[220px]" bare zoom />
            </a>

            <nav className="hidden lg:flex items-center gap-5 xl:gap-7 text-sm font-semibold text-slate-800 whitespace-nowrap">
              <a href="#home" className="hover:text-[#2563EB] transition-colors">Home</a>
              <a href="#about" className="hover:text-[#2563EB] transition-colors">About</a>
              <a href="#clients" className="hover:text-[#2563EB] transition-colors">Clients</a>
              <a href="#services" className="hover:text-[#2563EB] transition-colors">Services</a>
              <a href="#sectors" className="hover:text-[#2563EB] transition-colors">Sectors</a>
              <a href="#team" className="hover:text-[#2563EB] transition-colors">Leadership</a>
              <a href="#contact" className="hover:text-[#2563EB] transition-colors">Contact</a>
            </nav>

            <div className="hidden lg:flex items-center gap-3 shrink-0">
              <a
                href="https://wa.me/918879344041?text=Hello%20Atlas%20Talent%20Hub%2C%20I%20need%20recruitment%20support."
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow whitespace-nowrap transition-colors"
              >
                WhatsApp 88793 44041
              </a>
              <a
                href="#contact"
                onClick={() => {
                  setContactTab('employers');
                  setFormGreeting(null);
                }}
                className="px-5 py-2.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold shadow-md whitespace-nowrap transition-colors"
              >
                Hire Talent
              </a>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden p-2 rounded-lg text-[#0F172A] hover:bg-slate-900/10"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="lg:hidden bg-[#FAF9F6]/98 backdrop-blur-xl border-t border-slate-900/10 px-5 py-5 space-y-3 text-sm font-medium text-slate-800"
              >
                {['home', 'about', 'clients', 'services', 'sectors', 'team', 'contact'].map((sec) => (
                  <a
                    key={sec}
                    href={`#${sec}`}
                    onClick={() => setMobileOpen(false)}
                    className="block py-1.5 capitalize hover:text-[#2563EB]"
                  >
                    {sec}
                  </a>
                ))}
                <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
                  <a
                    href="https://wa.me/918879344041?text=Hello%20Atlas%20Talent%20Hub%2C%20I%20need%20recruitment%20support."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center py-2.5 rounded-full bg-emerald-600 text-white font-bold text-xs"
                  >
                    WhatsApp 88793 44041
                  </a>
                  <a
                    href="#contact"
                    onClick={() => {
                      setContactTab('employers');
                      setFormGreeting(null);
                      setMobileOpen(false);
                    }}
                    className="flex-1 text-center py-2.5 rounded-full bg-[#2563EB] text-white font-bold text-xs"
                  >
                    Hire Talent
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        {/* Hero Section */}
        <section
          id="home"
          className="relative bg-gradient-to-br from-[#0B1528] via-[#132340] to-[#0B1528] text-white pt-28 pb-24 sm:pt-32 sm:pb-28 lg:pt-40 lg:pb-32 overflow-visible"
        >
          <div className="pointer-events-none absolute -top-24 -left-24 w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-[#2563EB]/20 blur-3xl" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-7 space-y-5 sm:space-y-6 min-w-0"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[11px] sm:text-sm text-blue-200 font-medium max-w-full">
                <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                <span className="truncate">Mahape, Navi Mumbai &bull; Focused BFSI, FinTech &amp; Enterprise Search</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[58px] font-bold tracking-[-0.03em] leading-[1.08] break-words">
                Right Talent.{' '}
                <span className="font-editorial-serif italic font-semibold text-amber-300 text-[1.12em] sm:text-[1.16em] tracking-normal">
                  Zero Friction.
                </span>{' '}
                Built for Scale.
              </h1>

              <p className="text-sm sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                Atlas Talent Hub partners with high-growth BFSI, Fintech, IT, and enterprise teams across India and overseas—delivering vetted leaders, bulk mandates, and compliant workforce solutions.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 pt-1 sm:pt-2">
                <a
                  href="#contact"
                  onClick={() => {
                    setContactTab('employers');
                    setFormGreeting(null);
                  }}
                  className="w-full sm:w-auto text-center px-6 sm:px-7 py-3.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold shadow-xl transition-colors"
                >
                  Employers Enquiry
                </a>
                <a
                  href="#contact"
                  onClick={() => {
                    setContactTab('candidates');
                    setFormGreeting(null);
                  }}
                  className="w-full sm:w-auto text-center px-6 sm:px-7 py-3.5 rounded-full border border-white/25 hover:bg-white/10 text-white text-sm font-semibold transition-colors"
                >
                  Candidates Enquiry
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.1 }}
              className="lg:col-span-5 w-full min-w-0 relative"
            >
              <div className="relative w-full rounded-2xl sm:rounded-3xl shadow-2xl border border-white/15 aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-[420px] overflow-visible">
                <img
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80"
                  alt="Atlas Talent Hub executive consultation"
                  className="w-full h-full object-cover object-center block rounded-2xl sm:rounded-3xl"
                />
                <div className="absolute -bottom-7 -left-4 sm:-left-6 z-30">
                  <HeroAdvisoryWheel />
                </div>
              </div>
            </motion.div>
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

        {/* Premium Infinite Marquee with Outlined Boxes & Metallic Shine */}
        <div className="marquee-wrap mt-12 py-5 bg-gradient-to-r from-[#0B1528] via-[#132340] to-[#0B1528] border-y border-amber-300/25 overflow-hidden relative">
          <div className="metallic-shine" />
          <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-16 bg-gradient-to-r from-[#0B1528] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-16 bg-gradient-to-l from-[#0B1528] to-transparent z-10" />
          <div className="marquee-track items-center gap-5 sm:gap-6 relative z-10">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-5 sm:gap-6 shrink-0">
                {MARQUEE_ITEMS.map((item) => (
                  <span key={`${dup}-${item}`} className="inline-flex items-center gap-5 sm:gap-6">
                    <span className="px-3.5 sm:px-4 py-2 rounded-full border border-amber-300/45 bg-white/10 text-[11px] sm:text-sm font-semibold tracking-[0.12em] sm:tracking-[0.14em] uppercase text-amber-100 shadow-inner whitespace-nowrap">
                      {item}
                    </span>
                    <span className="font-editorial-serif italic text-amber-300 text-lg leading-none">
                      &bull;
                    </span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* About Us Section */}
        <section id="about" className="py-16 sm:py-20 bg-[#F4F7FB] border-b border-slate-200/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 sm:gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65 }}
              className="lg:col-span-6 space-y-5 min-w-0"
            >
              <span className="inline-block px-3.5 py-1 rounded-full bg-white text-[#2563EB] text-xs font-bold uppercase tracking-wider border border-slate-200">
                About Us
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0B1528]">
                Consultative{' '}
                <span className="font-editorial-serif italic font-semibold text-[#2563EB] text-[1.15em]">
                  Talent Advisory
                </span>{' '}
                Rooted in Execution
              </h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                Headquartered in Mahape, Navi Mumbai, Atlas Talent Hub delivers one year of focused, specialized delivery across BFSI, fintech, IT, and enterprise mandates. We combine structured market mapping, pre-vetted talent pipelines, and audit-ready statutory compliance so growing teams scale without friction.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 pt-1">
                <div className="bg-white rounded-2xl p-4 border border-slate-200/80">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">Mission</div>
                  <p className="text-xs text-[#475569] mt-1.5 leading-relaxed">
                    To connect the right talent with the right opportunities through reliable, ethical and result-driven HR solutions.
                  </p>
                </div>
                <div className="bg-white rounded-2xl p-4 border border-slate-200/80">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">Vision</div>
                  <p className="text-xs text-[#475569] mt-1.5 leading-relaxed">
                    To be a trusted workforce partner, empowering businesses and shaping successful careers.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-6 min-w-0"
            >
              <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl border border-slate-200 aspect-[16/11] sm:h-[390px]">
                <img
                  src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=80"
                  alt="Atlas Talent Hub team collaboration"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Valued Clients Automated Carousel */}
        <section
          id="clients"
          className="py-14 sm:py-16 bg-white border-b border-slate-100"
          onMouseEnter={() => setClientPaused(true)}
          onMouseLeave={() => setClientPaused(false)}
          onTouchStart={() => setClientPaused(true)}
          onTouchEnd={() => setClientPaused(false)}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-9">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#F4F7FB] text-[#2563EB] text-xs font-bold uppercase tracking-wider mb-2">
                Valued Clients
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1528]">
                Trusted by Fintech, NBFC &amp; CX Leaders
              </h2>
              <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                We partner with high-growth financial services, technology, and customer experience brands across India. Every engagement is built on speed, screening rigor, and lasting retention.
              </p>
              <div className="flex items-center justify-center gap-2 mt-5">
                <button
                  type="button"
                  aria-label="Previous client"
                  onClick={() => setClientIdx((i) => (i - 1 + CLIENTS.length) % CLIENTS.length)}
                  className="p-2.5 rounded-full bg-[#F4F7FB] hover:bg-[#2563EB] hover:text-white transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next client"
                  onClick={() => setClientIdx((i) => (i + 1) % CLIENTS.length)}
                  className="p-2.5 rounded-full bg-[#F4F7FB] hover:bg-[#2563EB] hover:text-white transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {Array.from({ length: slots.clients }, (_, offset) => {
                const c = CLIENTS[(clientIdx + offset) % CLIENTS.length];
                return (
                  <motion.div
                    key={`${clientIdx}-${offset}-${c.name}`}
                    initial={{ opacity: 0.75, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    whileHover={{ y: -10, scale: 1.03 }}
                    transition={{ duration: 0.28 }}
                    className="h-full bg-[#F4F7FB] rounded-3xl border border-slate-200/80 hover:border-[#2563EB]/60 p-5 sm:p-6 flex flex-col items-center text-center justify-between gap-4 shadow-sm hover:shadow-2xl transition-shadow"
                  >
                    <ClientLogoTile client={c} />
                    <div>
                      <div className="text-base font-extrabold text-[#0B1528]">{c.name}</div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#475569] mt-0.5">
                        {c.sub}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 8 Core Services */}
        <section id="services" className="py-16 sm:py-20 lg:py-24 bg-[#F4F7FB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
              <span className="inline-block px-3.5 py-1 rounded-full bg-white text-[#2563EB] text-xs font-bold uppercase tracking-wider border border-slate-200 mb-3">
                Core Services
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0B1528]">
                8 Specialized Talent &amp;{' '}
                <span className="font-editorial-serif italic font-semibold text-[#2563EB] text-[1.15em]">
                  Workforce
                </span>{' '}
                Solutions
              </h2>
              <p className="text-sm text-[#475569] mt-3 leading-relaxed">
                From executive mandates to rapid bulk hiring and compliant payroll operations, we cover the full talent lifecycle. Hover any card to preview capabilities or click to explore full details.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {SERVICES.map((s) => (
                <motion.button
                  key={s.title}
                  whileHover={{ y: -6 }}
                  type="button"
                  onClick={() =>
                    setModalData({
                      kicker: 'Service Overview',
                      title: s.title,
                      img: s.img,
                      body: `${s.hover} ${s.details}`,
                    })
                  }
                  className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-[#2563EB] text-left flex flex-col justify-between shadow-sm transition-colors"
                >
                  <div>
                    <div className="h-36 w-full overflow-hidden bg-slate-100">
                      <img src={s.img} alt={s.title} className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300" />
                    </div>
                    <div className="p-5">
                      <h3 className="font-bold text-base text-[#0B1528]">{s.title}</h3>
                      <p className="text-xs text-[#475569] mt-2 leading-relaxed">{s.hover}</p>
                    </div>
                  </div>
                  <div className="px-5 pb-5 text-xs font-bold text-[#2563EB] inline-flex items-center gap-1">
                    Learn More <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </section>

        {/* 10 Industry Sectors Automated Carousel */}
        <section
          id="sectors"
          className="py-16 sm:py-20 bg-[#0B1528] text-white"
          onMouseEnter={() => setSectorPaused(true)}
          onMouseLeave={() => setSectorPaused(false)}
          onTouchStart={() => setSectorPaused(true)}
          onTouchEnd={() => setSectorPaused(false)}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
              <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 text-blue-300 text-xs font-bold uppercase tracking-wider mb-3">
                Our Expertise
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                10 Industry{' '}
                <span className="font-editorial-serif italic font-normal text-amber-300 text-[1.18em]">
                  Sectors
                </span>{' '}
                We Serve
              </h2>
              <p className="text-sm text-slate-300 mt-2.5 leading-relaxed">
                Our recruiters map domain-specific talent across banking, fintech, manufacturing, IT, and logistics. Select any sector to view role coverage and hiring focus.
              </p>
              <div className="flex items-center justify-center gap-2 mt-5">
                <button
                  type="button"
                  aria-label="Previous sector"
                  onClick={() => setSectorIdx((i) => (i - 1 + SECTORS.length) % SECTORS.length)}
                  className="p-2.5 rounded-full bg-white/10 hover:bg-[#2563EB] text-white transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next sector"
                  onClick={() => setSectorIdx((i) => (i + 1) % SECTORS.length)}
                  className="p-2.5 rounded-full bg-white/10 hover:bg-[#2563EB] text-white transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {Array.from({ length: slots.sectors }, (_, offset) => {
                const sec = SECTORS[(sectorIdx + offset) % SECTORS.length];
                return (
                  <motion.button
                    key={`${sectorIdx}-${offset}-${sec.name}`}
                    initial={{ opacity: 0.7, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.35 }}
                    whileHover={{ y: -5 }}
                    type="button"
                    onClick={() =>
                      setModalData({
                        kicker: 'Industry Sector',
                        title: sec.name,
                        img: sec.img,
                        body: `${sec.desc} Active engagements across Mumbai, Mahape (Navi Mumbai), and pan-India hubs.`,
                      })
                    }
                    className="rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-blue-400 text-left overflow-hidden transition-colors"
                  >
                    <div className="h-32 w-full overflow-hidden bg-white/10">
                      <img src={sec.img} alt={sec.name} className="w-full h-full object-cover object-center" />
                    </div>
                    <div className="p-4">
                      <div className="text-sm font-bold text-white">{sec.name}</div>
                      <p className="text-[11px] text-slate-300 mt-1 line-clamp-2">{sec.desc}</p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3 Motto Accordion (Descending 3 -> 2 -> 1, No Prefixes) */}
        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-9">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#F4F7FB] text-[#2563EB] text-xs font-bold uppercase tracking-wider mb-2">
                Operating Principles
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1528]">
                Our success rides on a 3 motto chart plan.
              </h2>
              <p className="text-sm text-[#475569] mt-2 max-w-xl mx-auto">
                Every mandate is guided by partner-led agility, specialized talent research, and measurable SLA delivery.
              </p>
            </div>
            <div className="space-y-3">
              {MOTTOS.map((m, idx) => {
                const active = openMotto === idx;
                return (
                  <div key={m.title} className="rounded-2xl border border-slate-200 bg-[#F4F7FB] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenMotto(active ? -1 : idx)}
                      className="w-full flex items-center justify-between gap-4 p-5 text-left font-bold text-[#0B1528]"
                    >
                      <span>{m.title}</span>
                      <span
                        className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-transform ${
                          active
                            ? 'rotate-45 bg-[#2563EB] text-white border-[#2563EB]'
                            : 'bg-white text-[#0B1528] border-slate-300'
                        }`}
                      >
                        <Plus className="w-4 h-4" />
                      </span>
                    </button>
                    {active && (
                      <div className="px-5 pb-5 text-sm text-[#475569] leading-relaxed">{m.body}</div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Leadership Section */}
        <section id="team" className="py-16 sm:py-20 bg-[#F4F7FB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="inline-block px-3.5 py-1 rounded-full bg-white text-[#2563EB] text-xs font-bold uppercase tracking-wider border border-slate-200 mb-2">
                Leadership
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1528]">
                Practice Heads &amp; Advisory
              </h2>
              <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                Meet the leadership guiding executive search, RPO, bulk hiring, and strategic talent advisory across Mumbai and Navi Mumbai.
              </p>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg flex flex-col justify-center min-w-0">
                <div className="inline-flex items-center gap-2 self-start px-3.5 py-1 rounded-full bg-[#F4F7FB] text-[#2563EB] text-xs font-bold uppercase tracking-wider mb-4">
                  {LEADERS[leaderIdx].exp}
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0B1528]">
                  {LEADERS[leaderIdx].name}
                </h3>
                <p className="text-sm font-semibold text-[#2563EB] mt-1">
                  {LEADERS[leaderIdx].role}
                </p>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed mt-5">
                  {LEADERS[leaderIdx].bio}
                </p>
                <div className="mt-6 pt-6 border-t border-slate-100 grid sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-3.5 rounded-2xl bg-[#F4F7FB] border border-slate-200/70">
                    <div className="font-bold text-[#0B1528]">Core Focus</div>
                    <p className="text-[#475569] mt-1">CXO Mandates, RPO &amp; Bulk Hiring Drives</p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-[#F4F7FB] border border-slate-200/70">
                    <div className="font-bold text-[#0B1528]">Key Markets</div>
                    <p className="text-[#475569] mt-1">Mumbai, Navi Mumbai &amp; Pan-India BFSI</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-white rounded-3xl p-4 sm:p-5 border border-slate-200 shadow-lg min-w-0 flex flex-col">
                <div className="relative aspect-[4/3] sm:h-80 lg:aspect-auto lg:h-auto lg:flex-1 lg:min-h-[20rem] rounded-2xl overflow-hidden bg-slate-100 flex items-center justify-center">
                  {!leaderImgError ? (
                    <img
                      src={LEADERS[leaderIdx].img}
                      alt={LEADERS[leaderIdx].name}
                      onError={() => setLeaderImgError(true)}
                      className="w-full h-full object-cover object-top lg:absolute lg:inset-0"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#0B1528] via-[#132340] to-[#2563EB] flex flex-col items-center justify-center text-white p-6 text-center">
                      <div className="w-20 h-20 rounded-full bg-white/15 border border-white/25 flex items-center justify-center text-3xl font-extrabold mb-3">
                        HG
                      </div>
                      <div className="text-lg font-bold">{LEADERS[leaderIdx].name}</div>
                      <div className="text-xs text-blue-200 mt-1">{LEADERS[leaderIdx].role}</div>
                    </div>
                  )}
                </div>
                <div className="mt-4">
                  <div className="font-extrabold text-[#0B1528] truncate">{LEADERS[leaderIdx].name}</div>
                  <div className="text-xs text-[#475569]">
                    {LEADERS[leaderIdx].role} &bull; {LEADERS[leaderIdx].exp}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section id="why-choose-us" className="py-16 sm:py-20 bg-gradient-to-b from-white to-[#F4F7FB] border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#F4F7FB] text-[#2563EB] text-xs font-bold uppercase tracking-wider border border-slate-200 mb-3">
                Why Choose Us
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0B1528]">
                Built for{' '}
                <span className="font-editorial-serif italic font-semibold text-[#2563EB] text-[1.15em]">
                  Precision
                </span>{' '}
                &amp; Long-Term Scale
              </h2>
              <p className="text-sm text-[#475569] mt-2.5 leading-relaxed">
                We combine consultative sourcing, statutory discipline, and partner-led accountability so every hire performs from day one.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {WHY_CHOOSE_US.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    whileHover={{ y: -6 }}
                    className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-xl transition-all"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#0B1528] text-amber-300 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-base text-[#0B1528]">{item.title}</h3>
                    <p className="text-xs text-[#475569] mt-2 leading-relaxed">{item.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Testimonials Automated Carousel */}
        <section
          className="py-16 sm:py-20 bg-white"
          onMouseEnter={() => setFeedbackPaused(true)}
          onMouseLeave={() => setFeedbackPaused(false)}
          onTouchStart={() => setFeedbackPaused(true)}
          onTouchEnd={() => setFeedbackPaused(false)}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#F4F7FB] text-[#2563EB] text-xs font-bold uppercase tracking-wider mb-2">
                Testimonials
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1528]">
                Feedback from Local &amp; Enterprise Partners
              </h2>
              <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                Hear how enterprise brands and specialized recovery partners across Navi Mumbai and India rely on Atlas Talent Hub for timely, compliant hiring.
              </p>
              <div className="flex items-center justify-center gap-2 mt-5">
                <button
                  type="button"
                  aria-label="Previous testimonial"
                  onClick={() => setFeedbackIdx((i) => (i - 1 + FEEDBACK.length) % FEEDBACK.length)}
                  className="p-2.5 rounded-full bg-[#F4F7FB] hover:bg-[#2563EB] hover:text-white transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next testimonial"
                  onClick={() => setFeedbackIdx((i) => (i + 1) % FEEDBACK.length)}
                  className="p-2.5 rounded-full bg-[#F4F7FB] hover:bg-[#2563EB] hover:text-white transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {Array.from({ length: slots.feedback }, (_, offset) => {
                const item = FEEDBACK[(feedbackIdx + offset) % FEEDBACK.length];
                return (
                  <motion.div
                    key={`${feedbackIdx}-${offset}-${item.author}`}
                    initial={{ opacity: 0.7, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.35 }}
                    className="p-6 sm:p-7 rounded-2xl bg-[#F4F7FB] border border-slate-200/80 flex flex-col justify-between"
                  >
                    <p className="text-sm text-[#475569] leading-relaxed">&ldquo;{item.quote}&rdquo;</p>
                    <div className="mt-5 font-bold text-sm text-[#0B1528]">
                      {item.author}
                      <span className="block text-xs font-normal text-[#475569]">{item.role}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Low-Opacity 130px Sky-Blue Gradient Editorial Brand Banner Above Contact */}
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

        {/* 3-Tab Contact Section */}
        <section id="contact" className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-sky-100/80 to-blue-100/80">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <span className="inline-block px-3.5 py-1 rounded-full bg-white text-[#2563EB] text-xs font-bold uppercase tracking-wider border border-slate-200 mb-2">
                Contact
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0B1528]">
                Get in Touch with Atlas Talent Hub
              </h2>
              <p className="text-sm text-[#475569] mt-2 max-w-xl mx-auto">
                Visit our Mahape, Navi Mumbai corporate office, submit an employer hiring mandate, or share your candidate profile directly with our team.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-2.5 mb-7">
              {[
                { id: 'office', label: 'Office Address' },
                { id: 'employers', label: 'Employers Enquiry' },
                { id: 'candidates', label: 'Candidates Enquiry' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setContactTab(tab.id);
                    setFormGreeting(null);
                  }}
                  className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
                    contactTab === tab.id
                      ? 'bg-[#2563EB] text-white shadow'
                      : 'bg-white text-[#0B1528] border border-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-5 sm:p-10 border border-slate-200 shadow-lg">
              {formGreeting && (
                <div className="mb-6 p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <div className="font-extrabold">{formGreeting.title}</div>
                    <p className="mt-1 text-emerald-900/90">{formGreeting.message}</p>
                  </div>
                </div>
              )}

              {contactTab === 'office' && (
                <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 items-center">
                  <div className="lg:col-span-5 space-y-4 text-sm min-w-0">
                    <h3 className="text-xl font-extrabold text-[#0B1528]">Atlas Talent Hub Corporate Office</h3>
                    <a
                      href={GOOGLE_MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#475569] hover:text-[#2563EB] flex items-start gap-2 transition-colors"
                    >
                      <MapPin className="w-4 h-4 text-[#2563EB] shrink-0 mt-1" />
                      <span>
                        Premises No. 401, Fourth Floor, &ldquo;A&rdquo; Wing, &ldquo;TECHNOCITY&rdquo;, TTC Industrial area, Mahape, Navi Mumbai, Tal. &amp; Dist. Thane, 400710.
                      </span>
                    </a>
                    <a
                      href="tel:+918879344041"
                      className="text-[#475569] hover:text-[#2563EB] flex items-center gap-2 transition-colors"
                    >
                      <Phone className="w-4 h-4 text-[#2563EB] shrink-0" />
                      <span><strong className="text-[#0B1528]">Phone:</strong> +91 88793 44041</span>
                    </a>
                    <a
                      href="https://wa.me/918879344041?text=Hi%20Atlas%20Talent%20Hub%2C%20I%20need%20immediate%20support."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#475569] hover:text-emerald-700 flex items-center gap-2 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span><strong className="text-[#0B1528]">WhatsApp:</strong> +91 88793 44041</span>
                    </a>
                    <a
                      href="mailto:enquiry@atlastalenthub.com"
                      className="text-[#475569] hover:text-[#2563EB] flex items-center gap-2 break-all transition-colors"
                    >
                      <Mail className="w-4 h-4 text-[#2563EB] shrink-0" />
                      <span><strong className="text-[#0B1528]">Email:</strong> enquiry@atlastalenthub.com</span>
                    </a>
                    <a
                      href="https://wa.me/918879344041?text=Hi%20Atlas%20Talent%20Hub%2C%20I%20need%20immediate%20support."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold"
                    >
                      Immediate WhatsApp Support
                    </a>
                  </div>
                  <div className="lg:col-span-7 h-64 sm:h-72 rounded-2xl overflow-hidden border border-slate-200 min-w-0">
                    <iframe
                      title="Atlas Talent Hub Office Location Pin — TECHNOCITY, Mahape, Navi Mumbai 400710"
                      src="https://www.google.com/maps?q=Premises%20No.%20401%2C%20Fourth%20Floor%2C%20A%20Wing%2C%20TECHNOCITY%2C%20TTC%20Industrial%20area%2C%20Mahape%2C%20Navi%20Mumbai%20400710&output=embed"
                      className="w-full h-full border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </div>
              )}

              {contactTab === 'employers' && (
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const ok = await submitFormPayload(
                      'employers',
                      { formType: 'Employers Enquiry', ...employerForm },
                      'Employer enquiry submitted!'
                    );
                    if (ok) {
                      setFormGreeting({
                        title: 'Thank you for your Employers Enquiry!',
                        message:
                          'Thank you, our team will get back to you soon with tailored hiring options and SLA timelines.',
                      });
                      setEmployerForm({
                        company: '',
                        contactPerson: '',
                        email: '',
                        phone: '',
                        volume: '',
                        service: 'Permanent Recruitment',
                        notes: '',
                      });
                    }
                  }}
                  className="space-y-4"
                >
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      value={employerForm.company}
                      onChange={(e) => setEmployerForm({ ...employerForm, company: e.target.value })}
                      placeholder="Company Name"
                      className="px-4 py-3 rounded-xl bg-[#F4F7FB] border border-slate-200 text-sm"
                    />
                    <input
                      type="text"
                      required
                      value={employerForm.contactPerson}
                      onChange={(e) => setEmployerForm({ ...employerForm, contactPerson: e.target.value })}
                      placeholder="Contact Person & Designation"
                      className="px-4 py-3 rounded-xl bg-[#F4F7FB] border border-slate-200 text-sm"
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <input
                      type="email"
                      required
                      value={employerForm.email}
                      onChange={(e) => setEmployerForm({ ...employerForm, email: e.target.value })}
                      placeholder="Work Email"
                      className="px-4 py-3 rounded-xl bg-[#F4F7FB] border border-slate-200 text-sm"
                    />
                    <input
                      type="tel"
                      required
                      value={employerForm.phone}
                      onChange={(e) => setEmployerForm({ ...employerForm, phone: e.target.value })}
                      placeholder="Contact Number"
                      className="px-4 py-3 rounded-xl bg-[#F4F7FB] border border-slate-200 text-sm"
                    />
                    <input
                      type="number"
                      min="1"
                      value={employerForm.volume}
                      onChange={(e) => setEmployerForm({ ...employerForm, volume: e.target.value })}
                      placeholder="Hiring Volume"
                      className="px-4 py-3 rounded-xl bg-[#F4F7FB] border border-slate-200 text-sm"
                    />
                    <select
                      value={employerForm.service}
                      onChange={(e) => setEmployerForm({ ...employerForm, service: e.target.value })}
                      className="px-4 py-3 rounded-xl bg-[#F4F7FB] border border-slate-200 text-sm"
                    >
                      <option>Permanent Recruitment</option>
                      <option>Bulk Hiring Services</option>
                      <option>Executive Search</option>
                      <option>Overseas Recruitment</option>
                      <option>Deputation Services</option>
                      <option>Contract Staffing &amp; RPO</option>
                      <option>Payroll Management</option>
                    </select>
                  </div>
                  <textarea
                    rows={3}
                    value={employerForm.notes}
                    onChange={(e) => setEmployerForm({ ...employerForm, notes: e.target.value })}
                    placeholder="Share role requirements, locations, and SLA expectations..."
                    className="w-full px-4 py-3 rounded-xl bg-[#F4F7FB] border border-slate-200 text-sm"
                  />
                  <button
                    type="submit"
                    disabled={submittingForm === 'employers'}
                    className="w-full sm:w-auto px-7 py-3 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white text-sm font-semibold"
                  >
                    {submittingForm === 'employers' ? 'Submitting...' : 'Submit Employer Enquiry'}
                  </button>
                </form>
              )}

              {contactTab === 'candidates' && (
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const formElement = e.currentTarget;
                    const ok = await submitFormPayload(
                      'candidates',
                      {
                        formType: 'Candidates Enquiry',
                        ...candidateForm,
                        uploadedFileName: candidateFileName || 'None',
                      },
                      'Candidate enquiry submitted!',
                      candidateFile
                    );
                    if (ok) {
                      setFormGreeting({
                        title: 'Thank you for your Candidates Enquiry!',
                        message:
                          'Thank you, our team will get back to you soon if your profile matches an active mandate.',
                      });
                      setCandidateForm({
                        name: '',
                        email: '',
                        phone: '',
                        experience: '',
                        role: '',
                        resumeUrl: '',
                      });
                      setCandidateFileName('');
                      setCandidateFile(null);
                      formElement.reset();
                    }
                  }}
                  className="space-y-4"
                >
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      value={candidateForm.name}
                      onChange={(e) => setCandidateForm({ ...candidateForm, name: e.target.value })}
                      placeholder="Full Name"
                      className="px-4 py-3 rounded-xl bg-[#F4F7FB] border border-slate-200 text-sm"
                    />
                    <input
                      type="email"
                      required
                      value={candidateForm.email}
                      onChange={(e) => setCandidateForm({ ...candidateForm, email: e.target.value })}
                      placeholder="Email Address"
                      className="px-4 py-3 rounded-xl bg-[#F4F7FB] border border-slate-200 text-sm"
                    />
                  </div>
                  <div className="grid sm:grid-cols-3 gap-4">
                    <input
                      type="tel"
                      required
                      value={candidateForm.phone}
                      onChange={(e) => setCandidateForm({ ...candidateForm, phone: e.target.value })}
                      placeholder="Phone Number"
                      className="px-4 py-3 rounded-xl bg-[#F4F7FB] border border-slate-200 text-sm"
                    />
                    <input
                      type="text"
                      value={candidateForm.experience}
                      onChange={(e) => setCandidateForm({ ...candidateForm, experience: e.target.value })}
                      placeholder="Years of Experience"
                      className="px-4 py-3 rounded-xl bg-[#F4F7FB] border border-slate-200 text-sm"
                    />
                    <input
                      type="text"
                      value={candidateForm.role}
                      onChange={(e) => setCandidateForm({ ...candidateForm, role: e.target.value })}
                      placeholder="Target Role / Sector"
                      className="px-4 py-3 rounded-xl bg-[#F4F7FB] border border-slate-200 text-sm"
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input
                      type="url"
                      value={candidateForm.resumeUrl}
                      onChange={(e) => setCandidateForm({ ...candidateForm, resumeUrl: e.target.value })}
                      placeholder="Resume / LinkedIn URL (optional)"
                      className="px-4 py-3 rounded-xl bg-[#F4F7FB] border border-slate-200 text-sm"
                    />
                    <label className="px-4 py-3 rounded-xl bg-[#F4F7FB] border border-dashed border-slate-300 text-sm text-[#475569] flex items-center justify-between cursor-pointer hover:border-[#2563EB]">
                      <span className="truncate">
                        {candidateFileName ? `Selected: ${candidateFileName}` : 'Upload Resume (optional)'}
                      </span>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={(e) => {
                          const file = e.target.files?.[0] || null;
                          setCandidateFile(file);
                          setCandidateFileName(file?.name || '');
                        }}
                        className="hidden"
                      />
                    </label>
                  </div>
                  <button
                    type="submit"
                    disabled={submittingForm === 'candidates'}
                    className="w-full sm:w-auto px-7 py-3 rounded-full bg-[#0B1528] hover:bg-[#2563EB] disabled:opacity-60 text-white text-sm font-semibold"
                  >
                    {submittingForm === 'candidates' ? 'Submitting...' : 'Submit Candidate Enquiry'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-[#0B1528] text-slate-300 pt-14 pb-8 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-8 pb-10 border-b border-white/10 text-sm">
            <div>
              <a href="#home" className="inline-flex items-center">
                <BrandLogo className="w-[350px] h-[250px] max-w-full" />
              </a>
              <p className="text-slate-400 mt-3 leading-relaxed">
                Focused recruitment and workforce solutions headquartered in Mahape, Navi Mumbai.
              </p>
            </div>
            <div>
              <div className="text-white font-bold uppercase text-xs tracking-wider mb-3">Quick Links</div>
              <ul className="space-y-2">
                <li><a href="#about" className="hover:text-white">About</a></li>
                <li><a href="#services" className="hover:text-white">Services</a></li>
                <li><a href="#clients" className="hover:text-white">Clients</a></li>
                <li><a href="#contact" className="hover:text-white">Contact</a></li>
              </ul>
            </div>
            <div className="space-y-3">
              <div className="text-white font-bold uppercase text-xs tracking-wider">Newsletter</div>
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const ok = await submitFormPayload(
                    'newsletter',
                    { formType: 'Newsletter', email: newsletterEmail },
                    'Subscribed to Atlas Talent Hub updates!'
                  );
                  if (ok) setNewsletterEmail('');
                }}
                className="flex gap-2"
              >
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Work email"
                  className="w-full min-w-0 px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/15 text-white placeholder-slate-400"
                />
                <button
                  type="submit"
                  disabled={submittingForm === 'newsletter'}
                  className="px-4 py-2.5 rounded-xl bg-[#2563EB] disabled:opacity-60 text-white font-semibold shrink-0"
                >
                  {submittingForm === 'newsletter' ? '...' : 'Join'}
                </button>
              </form>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                {LINKEDIN_URL && (
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-xs text-white transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-sky-400" />
                    <span>LinkedIn</span>
                  </a>
                )}
                <a
                  href="https://wa.me/918879344041"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-xs text-white transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href="mailto:enquiry@atlastalenthub.com"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-xs text-white transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-amber-300" />
                  <span>Email Desk</span>
                </a>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Mon–Sat hiring support &bull; Typical SLA response within 24 business hours.</span>
              </p>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 flex items-center justify-center text-center text-xs text-slate-400">
            <span>&copy; 2026 Atlas Talent Hub. All rights reserved.</span>
          </div>
        </footer>

        {/* Toast */}
        {toast && (
          <div className="fixed bottom-5 left-4 right-4 sm:right-auto sm:left-5 z-50 bg-[#0B1528] text-white px-5 py-3.5 rounded-2xl shadow-2xl text-sm font-medium border border-white/15 max-w-md">
            {toast}
          </div>
        )}

        {/* Right-Side AI Chatbot Toggle (Load Vibration + Continuous Subtle Motion) */}
        <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end gap-2">
          {!lyncOpen && (
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
              className="px-3 py-1 rounded-full bg-white text-[#0B1528] border border-slate-200 shadow-lg text-xs font-semibold pointer-events-none"
            >
              Ask Lync: locations, services &amp; contact
            </motion.div>
          )}
          <motion.button
            type="button"
            onClick={() => setLyncOpen((v) => !v)}
            aria-label="Open AI Assistant"
            initial={{ rotate: 0, scale: 1 }}
            animate={
              lyncOpen
                ? { scale: 1, rotate: 0, y: 0 }
                : {
                    rotate: [0, -8, 8, -6, 6, 0],
                    y: [0, -5, 0, -3, 0],
                  }
            }
            transition={
              lyncOpen
                ? { duration: 0.2 }
                : {
                    repeat: Infinity,
                    repeatDelay: 3.2,
                    duration: 1.4,
                    ease: 'easeInOut',
                  }
            }
            className="p-3 sm:p-3.5 rounded-full bg-gradient-to-br from-amber-300 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-600 text-[#0B1528] shadow-2xl border border-amber-200/80 flex items-center justify-center transition-transform hover:scale-105"
          >
            <Bot className="w-7 h-7 sm:w-[32px] sm:h-[32px] text-[#0B1528]" />
          </motion.button>
        </div>

        {/* Right-Side AI Chatbot Window */}
        <AnimatePresence>
          {lyncOpen && (
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.96 }}
              className="fixed bottom-24 sm:bottom-28 right-4 left-4 sm:left-auto sm:right-5 z-50 sm:w-[340px] max-w-[340px] ml-auto bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden"
            >
              <div className="bg-[#0B1528] text-white px-5 py-4 flex items-center justify-between">
                <div>
                  <div className="font-extrabold text-sm">Lync &bull; 24/7 AI Assistant</div>
                  <div className="text-[11px] text-blue-200">Atlas Talent Hub Concierge</div>
                </div>
                <button
                  type="button"
                  onClick={() => setLyncOpen(false)}
                  className="text-xs font-bold px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20"
                >
                  Close
                </button>
              </div>

              <div className="p-4 space-y-3 max-h-72 overflow-y-auto text-xs bg-[#F4F7FB]">
                {lyncMessages.map((m, i) => (
                  <div
                    key={i}
                    className={
                      m.from === 'user'
                        ? 'bg-[#2563EB] text-white p-2.5 rounded-2xl ml-auto max-w-[85%]'
                        : 'bg-white p-3 rounded-2xl border border-slate-200 text-[#0B1528] max-w-[90%]'
                    }
                  >
                    {m.text}
                  </div>
                ))}
                <div ref={lyncEndRef} />
              </div>

              <div className="px-4 py-2 flex flex-wrap gap-1.5 bg-white border-t border-slate-100">
                {['What can you do?', 'Locations', 'Services', 'Sectors', 'Contact'].map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => handleLyncReply(chip)}
                    className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#F4F7FB] text-[#0B1528] hover:bg-blue-50"
                  >
                    {chip}
                  </button>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleLyncReply(lyncInput);
                }}
                className="p-3 bg-white border-t border-slate-100 flex gap-2"
              >
                <input
                  type="text"
                  value={lyncInput}
                  onChange={(e) => setLyncInput(e.target.value)}
                  placeholder="Ask Lync anything..."
                  className="flex-1 min-w-0 px-3 py-2 rounded-xl bg-[#F4F7FB] text-xs border border-slate-200"
                />
                <button
                  type="submit"
                  className="px-3.5 py-2 rounded-xl bg-[#2563EB] text-white text-xs font-bold flex items-center justify-center shrink-0"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Detail Modal */}
        <AnimatePresence>
          {modalData && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-[#0B1528]/70 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setModalData(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 16 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-3xl max-w-2xl w-full p-5 sm:p-8 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto"
              >
                <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-[#F4F7FB] text-[#2563EB] text-[11px] font-bold uppercase tracking-wider">
                      {modalData.kicker}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#0B1528] mt-2">{modalData.title}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setModalData(null)}
                    className="px-3.5 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-xs font-bold text-[#0B1528] shrink-0"
                  >
                    Close
                  </button>
                </div>
                {modalData.img && (
                  <div className="h-48 sm:h-52 rounded-2xl overflow-hidden bg-slate-100">
                    <img src={modalData.img} alt={modalData.title} className="w-full h-full object-cover object-center" />
                  </div>
                )}
                <p className="text-sm text-[#475569] leading-relaxed">{modalData.body}</p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href="#contact"
                    onClick={() => {
                      setContactTab('employers');
                      setFormGreeting(null);
                      setModalData(null);
                    }}
                    className="px-6 py-2.5 rounded-full bg-[#2563EB] text-white text-xs font-bold"
                  >
                    Proceed to Enquiry
                  </a>
                  <a
                    href="https://wa.me/918879344041?text=Hi%20Atlas%20Talent%20Hub%2C%20I%20want%20more%20details."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2.5 rounded-full bg-emerald-500 text-white text-xs font-bold"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
