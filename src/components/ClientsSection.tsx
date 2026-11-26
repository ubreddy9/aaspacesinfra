import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  Star,
  ChevronLeft,
  ChevronRight,
  MapPin,
  ArrowUpRight,
  ShieldCheck,
  Award,
  Quote
} from 'lucide-react';

export interface ClientData {
  id: string;
  name: string;
  sector: string;
  location: string;
  logo: string;
  project: string;
  testimonial: {
    quote: string;
    author: string;
    rating: number;
  };
}

export const CLIENTS_DATA: ClientData[] = [
  {
    id: 'azad',
    name: 'Azad Engineering',
    sector: 'Aerospace & Precision Manufacturing',
    location: 'Jeedimetla, Hyderabad',
    logo: '/assets/clients/azad-logo.png',
    project: '65,000 sq.ft Turnkey Facility in 48 Days',
    testimonial: {
      quote: "We are thoroughly impressed with the ability to deliver our 65,000 sq.ft facility within just 48 days. From civil works to final PEB structure, the team ensured flawless execution while adhering to our stringent aerospace standards.",
      author: 'Head of Operations',
      rating: 5
    }
  },
  {
    id: 'reliance',
    name: 'Reliance Retail',
    sector: 'Commercial Retail & Superstores',
    location: 'Tirupati (Adjacent to Temple)',
    logo: '/assets/clients/reliance-logo.png',
    project: 'Night-Shift Commercial Hypermarket (2.5 Months)',
    testimonial: {
      quote: "Executing a project next to the temple in a bustling market under night-only work constraints was no small feat. The dedication, planning & professionalism helped us complete the project on time without disrupting the surrounding activity.",
      author: 'Senior Project Manager',
      rating: 5
    }
  },
  {
    id: 'geekay',
    name: 'Geekay Wires Limited',
    sector: 'Heavy Galvanized Steel Wires',
    location: 'Wadiram, Telangana',
    logo: '/assets/clients/geekay-logo.png',
    project: '95,000 sq.ft Plant with 15T Crane Gantry',
    testimonial: {
      quote: "From prefab structural design to turnkey site execution, everything was delivered ahead of schedule. The automated fabrication quality and crane integration were outstanding.",
      author: 'Director of Manufacturing',
      rating: 5
    }
  },
  {
    id: 'shri-raj',
    name: 'Shri Raj Udyog Pvt Ltd',
    sector: 'Iron & Steel Integrated Mega Plant',
    location: 'Cherkurda, Hyderabad',
    logo: '/assets/clients/sri-raj-logo.png',
    project: '250,000 sq.ft Integrated Steel Plant (30T Cranes)',
    testimonial: {
      quote: "A dependable structural partner for heavy industrial sheds and mega facilities. Their engineering quality, erection speed, and post-completion accountability are unmatched in the PEB sector.",
      author: 'Managing Director',
      rating: 5
    }
  },
  {
    id: 'ananda',
    name: 'Ananda Convention Center',
    sector: 'Commercial & Convention Infrastructure',
    location: 'Hyderabad, Telangana',
    logo: '/assets/clients/ananda-logo.png',
    project: '70,000 sq.ft Clear-Span Grand Event Center',
    testimonial: {
      quote: "Delivered a top-class 45m+ clear-span structure that perfectly balances aesthetics and functionality for our convention center. The attention to detail and adherence to strict deadlines made the experience effortless.",
      author: 'Executive Director',
      rating: 5
    }
  },
  {
    id: 'parle',
    name: 'Vivala Amrit (Parle Agro Bailley)',
    sector: 'Food & Beverage Processing Hub',
    location: 'Hyderabad, Telangana',
    logo: '/assets/projects/vivala-01.jpg',
    project: '85,000 sq.ft Food-Grade Beverage Plant',
    testimonial: {
      quote: "A high-performance industrial facility built to strict hygienic and 24/7 continuous operational standards. The custom engineering, insulated panels, and rapid erection exceeded all benchmarks.",
      author: 'Plant Operations Head',
      rating: 5
    }
  },
  {
    id: 'devi',
    name: 'Devi Function Hall',
    sector: 'Grand Convention & Hospitality',
    location: 'Shankarpally, Hyderabad',
    logo: '/assets/projects/devi-01.jpg',
    project: '70,000 sq.ft Architectural Convention Facility',
    testimonial: {
      quote: "Delivered a spacious and fully customized clear-span structure tailored for high-traffic public events and grand gatherings, with a strong emphasis on structural durability and design flexibility.",
      author: 'Managing Trustee',
      rating: 5
    }
  }
];

export default function ClientsSection({ onOpenQuote }: { onOpenQuote?: () => void }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeClient = CLIENTS_DATA[activeIdx];

  return (
    <section className="relative overflow-hidden py-28" style={{ background: 'linear-gradient(160deg, #0A2A1F 0%, #0E3B2D 60%, #0A2A1F 100%)' }}>
      {/* CAD grid overlay */}
      <div className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '48px 48px'
        }}
      />
      {/* Orange accent line */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#F16A1B] via-[#F16A1B]/60 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[#F16A1B] text-[11px] font-black uppercase tracking-[0.2em] mb-4 block">
            Enterprise Trust & Performance
          </span>
          <h2 className="font-['Barlow'] font-black text-white uppercase leading-tight mb-4"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)' }}>
            Trusted by India's<br />Leading Brands
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            From aerospace manufacturing to fast-track commercial hypermarkets — AA Spaces delivers structural steel excellence on time and within budget.
          </p>
        </div>

        {/* Client Selector Strip */}
        <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-5 mb-10 backdrop-blur-sm">
          <div className="flex flex-wrap items-center justify-around gap-3">
            {CLIENTS_DATA.map((client, idx) => (
              <button
                key={client.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className="flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-250 cursor-pointer border"
                style={{
                  background: activeIdx === idx ? 'rgba(241,106,27,0.15)' : 'transparent',
                  borderColor: activeIdx === idx ? 'rgba(241,106,27,0.5)' : 'transparent',
                  opacity: activeIdx === idx ? 1 : 0.6
                }}
                onMouseEnter={e => { if (activeIdx !== idx) (e.currentTarget as HTMLButtonElement).style.opacity = '1'; }}
                onMouseLeave={e => { if (activeIdx !== idx) (e.currentTarget as HTMLButtonElement).style.opacity = '0.6'; }}
              >
                <div className="w-9 h-9 rounded-lg bg-white flex items-center justify-center shrink-0 shadow-md overflow-hidden">
                  <img src={client.logo} alt={client.name} className="w-full h-full object-contain" />
                </div>
                <div className="text-left hidden sm:block">
                  <p className="text-white text-[13px] font-bold leading-tight">{client.name}</p>
                  <p className="text-[#F16A1B] text-[10px] font-semibold">{client.sector.split('&')[0].trim()}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Featured Testimonial Card */}
        <motion.div
          key={activeClient.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-2xl overflow-hidden border border-white/12 backdrop-blur-sm"
          style={{
            background: 'linear-gradient(135deg, rgba(14,59,45,0.9) 0%, rgba(10,42,31,0.95) 100%)',
            boxShadow: '0 24px 80px rgba(0,0,0,0.4)'
          }}
        >
          {/* Radial glow */}
          <div className="absolute top-0 right-0 w-72 h-72 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(241,106,27,0.08) 0%, transparent 70%)' }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch">
            {/* Left: Testimonial */}
            <div className="p-8 lg:p-10">
              {/* Stars */}
              <div className="flex items-center gap-1 mb-6">
                {[...Array(activeClient.testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-[#F16A1B] fill-[#F16A1B]" />
                ))}
                <span className="text-[11px] font-bold text-[#F16A1B] ml-2 uppercase tracking-wider">Verified Review</span>
              </div>

              <div className="flex gap-4 items-start mb-6">
                <Quote className="w-8 h-8 text-[#F16A1B]/60 shrink-0 mt-1" />
                <p className="text-white text-lg font-medium leading-relaxed italic">
                  &ldquo;{activeClient.testimonial.quote}&rdquo;
                </p>
              </div>

              <div className="flex items-center justify-between flex-wrap gap-4 pt-5 border-t border-white/10">
                <div>
                  <p className="text-[#F16A1B] font-black text-sm uppercase tracking-wide">{activeClient.testimonial.author}</p>
                  <p className="text-slate-400 text-xs mt-0.5 flex items-center gap-1">
                    {activeClient.name}
                    <span className="opacity-50">•</span>
                    <MapPin className="w-3 h-3 text-[#F16A1B]" />
                    {activeClient.location}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveIdx((prev) => (prev - 1 + CLIENTS_DATA.length) % CLIENTS_DATA.length)}
                    aria-label="Previous"
                    className="w-10 h-10 rounded-xl bg-white/8 hover:bg-[#F16A1B] border border-white/15 text-white flex items-center justify-center transition-all duration-200 cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIdx((prev) => (prev + 1) % CLIENTS_DATA.length)}
                    aria-label="Next"
                    className="w-10 h-10 rounded-xl bg-white/8 hover:bg-[#F16A1B] border border-white/15 text-white flex items-center justify-center transition-all duration-200 cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Project details */}
            <div className="bg-white/[0.04] border-l border-white/10 p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-[#F16A1B]/15 border border-[#F16A1B]/30 flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5 text-[#F16A1B]" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-[#F16A1B] uppercase tracking-widest">Project Benchmark</p>
                    <p className="text-white text-sm font-bold">{activeClient.project}</p>
                  </div>
                </div>

                <div className="space-y-3 mb-8">
                  {[
                    "Tekla 3D Detailing & Automated SAW Welding",
                    "100% In-House Shadnagar Plant Fabrication QA",
                    "Zero Incident On-Site Turnkey Erection"
                  ].map((f, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-[#F16A1B] shrink-0" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              {onOpenQuote && (
                <button
                  type="button"
                  onClick={onOpenQuote}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#F16A1B] hover:bg-[#D9580F] text-white font-bold text-sm transition-all duration-200 cursor-pointer border-none"
                  style={{ boxShadow: '0 6px 24px rgba(241,106,27,0.3)' }}
                >
                  <span>Request Similar Project Proposal</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
