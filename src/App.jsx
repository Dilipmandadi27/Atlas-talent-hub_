import React, { useState } from 'react';

const OFFICE_ADDRESS =
  'Premises No. 401, Fourth Floor, "A" Wing, "TECHNOCITY", TTC Industrial area, MIDC Mahape, Navi Mumbai, Tal.& Dist. Thane, 400710.';
const CONTACT_EMAIL = 'enquiry@atlastalenthub.com';
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mljnvrvq';

const CLIENTS = [
  { name: 'FatakPay', src: '/assets/clients/fatakpay.png', sector: 'Fintech & Credit' },
  { name: 'L&T Finance', src: '/assets/clients/lt-finance.png', sector: 'BFSI' },
  { name: 'SpoctoX', src: '/assets/clients/spoctox.png', sector: 'Collections Tech' },
  { name: 'Startek', src: '/assets/clients/startek.png', sector: 'CX & Telecalling' },
  { name: 'Northern Arc', src: '/assets/clients/northern-arc.png', sector: 'Structured Finance' },
];

const SERVICES = [
  {
    title: 'BFSI & FinTech Staffing',
    desc: 'Field officers, telecallers, relationship managers, and collections specialists across Navi Mumbai, Mumbai, Thane, and Pan-India.',
  },
  {
    title: 'RPO & Bulk Hiring Drives',
    desc: 'High-volume recruitment pods, walk-in drives, and SLA-backed onboarding for fast-scaling enterprises.',
  },
  {
    title: 'Executive & Leadership Search',
    desc: 'Confidential mandates for regional heads, operations leads, and revenue builders.',
  },
];

function BrandLogo({ className = 'h-14' }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imgFailed) {
    return (
      <img
        src="/Atlas_Talent_Hub_logo_design_b16d111d_2K.png"
        alt="Atlas Talent Hub"
        onError={() => setImgFailed(true)}
        className={`w-auto object-contain rounded-xl bg-[#FAF9F6] px-4 py-2 border border-[#D4AF37]/40 ${className}`}
      />
    );
  }

  return (
    <div
      className={`inline-flex items-center gap-3 rounded-xl bg-[#FAF9F6] px-4 py-2 border border-[#D4AF37]/40 text-[#0B1021] ${className}`}
    >
      <svg viewBox="0 0 64 64" className="h-full w-auto" aria-hidden="true">
        <polygon points="32,4 54,26 46,34 32,20 18,34 10,26" fill="#1A242B" />
        <polygon points="10,38 18,30 32,44 46,30 54,38 32,60" fill="#C9973B" />
      </svg>
      <div className="leading-tight text-left">
        <div className="font-serif text-lg font-bold tracking-[0.18em]">ATLAS</div>
        <div className="text-[10px] font-semibold tracking-[0.22em] text-[#52606D]">
          TALENT HUB
        </div>
      </div>
    </div>
  );
}

function ClientLogoTile({ client }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className="flex h-20 items-center justify-center rounded-lg bg-[#F8F7F4] px-4 text-center">
        <span className="font-serif text-lg font-semibold text-[#0B1021]">{client.name}</span>
      </div>
    );
  }
  return (
    <div className="flex h-20 items-center justify-center rounded-lg bg-[#F8F7F4] p-3">
      <img
        src={client.src}
        alt={`${client.name} logo`}
        onError={() => setFailed(true)}
        className="max-h-full w-auto object-contain"
      />
    </div>
  );
}

export default function App() {
  const [leaderImgFailed, setLeaderImgFailed] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        setStatusMsg('Inquiry received. Our Mahape desk will respond shortly.');
        form.reset();
      } else {
        setStatusMsg('Could not send right now. Please email enquiry@atlastalenthub.com.');
      }
    } catch {
      setStatusMsg('Network error. Please email enquiry@atlastalenthub.com.');
    }
  };

  return (
    <div className="min-h-screen bg-[#0B1021] text-[#FAF9F6] font-sans">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B1021]/95 backdrop-blur">
        <div className="mx-auto flex h-20 sm:h-24 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#top" className="flex items-center">
            <BrandLogo className="h-14 sm:h-[74px]" />
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm text-[#E5E7EB]">
            <a href="#services" className="hover:text-[#D4AF37] transition">Services</a>
            <a href="#leadership" className="hover:text-[#D4AF37] transition">Leadership</a>
            <a href="#clients" className="hover:text-[#D4AF37] transition">Valued Clients</a>
            <a href="#contact" className="rounded-full bg-[#D4AF37] px-5 py-2.5 font-semibold text-[#0B1021] hover:bg-[#E5C158] transition">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24">
          <p className="text-xs uppercase tracking-[0.28em] text-[#D4AF37]">
            Navi Mumbai • Mumbai • Thane • Pan-India
          </p>
          <h1 className="mt-4 font-serif text-4xl sm:text-6xl font-semibold leading-tight max-w-4xl">
            Precision BFSI Hiring, RPO &amp; Bulk Talent Architecture.
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg text-[#CBD5E1]">
            Built for high-velocity telecalling hubs, lending portfolios, and enterprise hiring
            mandates across Maharashtra and India.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="rounded-full bg-[#D4AF37] px-7 py-3 text-sm font-semibold text-[#0B1021] hover:bg-[#E5C158] transition"
            >
              Request Hiring Proposal
            </a>
            <a
              href="#clients"
              className="rounded-full border border-white/20 px-7 py-3 text-sm font-medium text-white hover:border-[#D4AF37] transition"
            >
              View Valued Clients
            </a>
          </div>
        </section>

        <section id="services" className="border-t border-white/10 bg-[#10172E] py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="font-serif text-3xl sm:text-4xl text-[#D4AF37]">Core Capabilities</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {SERVICES.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-[#0B1021]/80 p-6"
                >
                  <h3 className="font-serif text-2xl text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="leadership" className="border-t border-white/10 py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="font-serif text-3xl sm:text-4xl text-[#D4AF37]">Leadership</h2>
            <div className="mt-8 grid gap-8 md:grid-cols-12 items-start rounded-2xl border border-white/10 bg-[#10172E] p-6 sm:p-8">
              <div className="md:col-span-7 space-y-4">
                <h3 className="font-serif text-3xl text-white">Hari Golla</h3>
                <p className="text-sm font-medium text-[#D4AF37]">
                  Director • Head of RPO &amp; Bulk Hiring • 17 Years Experience
                </p>
                <p className="text-sm sm:text-base leading-relaxed text-[#CBD5E1]">
                  Leads enterprise RPO programs, multi-city bulk recruitment drives, and BFSI
                  talent delivery across Navi Mumbai, Mumbai, Thane, and Pan-India. Focused on
                  turnaround speed, compliance, and scalable frontline teams.
                </p>
              </div>
              <div className="md:col-span-5">
                {!leaderImgFailed ? (
                  <img
                    src="/Hari_Golla.png"
                    alt="Hari Golla — Director, Head of RPO & Bulk Hiring"
                    onError={() => setLeaderImgFailed(true)}
                    className="aspect-[4/3] w-full rounded-xl object-cover border border-white/10"
                  />
                ) : (
                  <div className="flex aspect-[4/3] w-full items-center justify-center rounded-xl border border-[#D4AF37]/40 bg-[#0B1021] font-serif text-4xl text-[#D4AF37]">
                    HG
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        <section id="clients" className="border-t border-white/10 bg-[#10172E] py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="font-serif text-3xl sm:text-4xl text-[#D4AF37]">Valued Clients</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {CLIENTS.map((client) => (
                <div
                  key={client.name}
                  className="rounded-xl border border-white/10 bg-[#0B1021] p-4"
                >
                  <ClientLogoTile client={client} />
                  <p className="mt-3 text-sm font-semibold text-white">{client.name}</p>
                  <p className="text-xs text-[#94A3B8]">{client.sector}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="border-t border-white/10 py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#D4AF37]">Corporate Office</h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#CBD5E1]">
                {OFFICE_ADDRESS}
              </p>
              <p className="mt-4 text-sm text-white">
                Email:{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#D4AF37] underline">
                  {CONTACT_EMAIL}
                </a>
              </p>
            </div>
            <form
              onSubmit={handleSubmit}
              className="space-y-4 rounded-2xl border border-white/10 bg-[#10172E] p-6"
            >
              <input
                type="text"
                name="name"
                required
                placeholder="Your Name"
                className="w-full rounded-lg border border-white/15 bg-[#0B1021] px-4 py-3 text-sm text-white"
              />
              <input
                type="email"
                name="email"
                required
                placeholder="Work Email"
                className="w-full rounded-lg border border-white/15 bg-[#0B1021] px-4 py-3 text-sm text-white"
              />
              <textarea
                name="message"
                rows={4}
                required
                placeholder="Hiring volume, locations, or RPO requirements..."
                className="w-full rounded-lg border border-white/15 bg-[#0B1021] px-4 py-3 text-sm text-white"
              />
              <button
                type="submit"
                className="w-full rounded-lg bg-[#D4AF37] py-3 text-sm font-semibold text-[#0B1021] hover:bg-[#E5C158] transition"
              >
                Send Inquiry
              </button>
              {statusMsg && <p className="text-sm text-[#E5C158]">{statusMsg}</p>}
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#070B17] py-10">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-6 px-4 sm:px-6">
          <BrandLogo className="h-14 sm:h-16" />
          <div className="text-center sm:text-right text-xs text-[#94A3B8] space-y-1">
            <p>{CONTACT_EMAIL} • Mahape, Navi Mumbai</p>
            <div className="flex items-center justify-center sm:justify-end gap-4 pt-1 text-[#CBD5E1]">
              <span aria-label="LinkedIn">in</span>
              <span aria-label="Instagram">ig</span>
              <span aria-label="X">x</span>
            </div>
          </div>
        </div>
      </footer>

      <button
        type="button"
        onClick={() => setChatOpen((prev) => !prev)}
        className="fixed bottom-5 right-5 z-50 rounded-full bg-[#D4AF37] px-4 py-3 text-xs font-bold text-[#0B1021] shadow-lg"
      >
        {chatOpen ? 'Close Lync AI' : 'Ask Lync AI'}
      </button>
      {chatOpen && (
        <div className="fixed bottom-20 right-5 z-50 w-80 rounded-2xl border border-[#D4AF37]/40 bg-[#0B1021] p-4 text-xs text-[#E2E8F0] shadow-2xl space-y-2">
          <p className="font-semibold text-[#D4AF37]">Lync AI Assistant</p>
          <p>Office: {OFFICE_ADDRESS}</p>
          <p>Contact: {CONTACT_EMAIL}</p>
        </div>
      )}
    </div>
  );
}
