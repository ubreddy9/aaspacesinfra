import { Helmet } from "@dr.pogodin/react-helmet";
import {
  Building2,
  Factory,
  Clock,
  ShieldCheck,
  Award,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  Camera,
  ChevronRight,
  Layers,
  Wrench,
  Compass,
  Play,
  Star,
  TrendingUp,
  Zap
} from "lucide-react";
import { useEffect, useState, useRef, useCallback } from "react";
import { Link } from "react-router";
import ClientsSection from "@/components/ClientsSection";
import TeamSection from "@/components/TeamSection";
import ProjectDetailModal from "@/components/ProjectDetailModal";
import QuoteModal from "@/components/QuoteModal";
import { getActiveProjects, type Project } from "@/lib/projectStore";

const site = "https://aaspacesinfra.com";
const url = `${site}/`;
const title = "AA Spaces | Pre-Engineered Buildings — Engineered for Strength";
const description = "AA Spaces delivers precision-engineered Pre-Engineered Steel Buildings (PEB), industrial manufacturing plants, clear-span pavilions, and warehouse logistics hubs across India with an automated plant at Shadnagar, Telangana.";

const orgJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "LocalBusiness", "GeneralContractor"],
      "@id": "https://aaspacesinfra.com/#organization",
      name: "AA Spaces Infra",
      alternateName: "AA Spaces Infra Projects",
      url: "https://aaspacesinfra.com",
      logo: "https://aaspacesinfra.com/assets/brand/logo.png",
      image: "https://aaspacesinfra.com/assets/factory/shadnagar-plant-aerial.jpg",
      description: "Leading Pre-Engineered Building (PEB) design-build and turnkey structural steel infrastructure organization. 4-Acre automated manufacturing plant in Shadnagar, Telangana and Corporate Office at HITEX / Shilpa Layout, Hyderabad.",
      telephone: "+91-9542445555",
      email: "connect@aaspacesinfra.com",
      priceRange: "$$$",
      address: {
        "@type": "PostalAddress",
        streetAddress: "301, 3rd Floor, Cyber Elite Suites, near HITEX Exhibition Center & Shilpa Layout, Izzathnagar",
        addressLocality: "Hyderabad",
        addressRegion: "Telangana",
        postalCode: "500084",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: "17.4716",
        longitude: "78.3756",
      }
    }
  ]
};

// Scroll-reveal hook
function useInView(options = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold: 0.12, ...options }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, inView };
}

// Animated counter
function AnimCounter({ to, suffix = "", duration = 2000 }: { to: number; suffix?: string; duration?: number }) {
  const [val, setVal] = useState(0);
  const { ref, inView } = useInView();
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = Math.ceil(duration / to);
    const timer = setInterval(() => {
      start += Math.ceil(to / (duration / 60));
      if (start >= to) { setVal(to); clearInterval(timer); } else { setVal(start); }
    }, 60);
    return () => clearInterval(timer);
  }, [inView, to, duration]);
  return <span ref={ref}>{val.toLocaleString()}{suffix}</span>;
}

export default function HomePage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [quoteBaseline, setQuoteBaseline] = useState<Project | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [heroLoaded, setHeroLoaded] = useState(false);

  useEffect(() => {
    getActiveProjects().then((list) => setProjects(list.slice(0, 6)));
    const t = setTimeout(() => setHeroLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  const slides = [
    {
      title: "PEB –\nEngineered\nfor Strength",
      subtitle: "Turnkey Pre-Engineered Steel Buildings & Infrastructure",
      desc: "Complete design-build solutions from Tekla 3D detailing to automated SAW welding at our Shadnagar plant and rapid on-site erection.",
      image: "/assets/factory/shadnagar-plant-aerial.jpg",
      tag: "PRE-ENGINEERED STEEL BUILDINGS"
    },
    {
      title: "Heavy\nManufacturing\nAt Scale",
      subtitle: "4-Acre Industrial Campus • Automated SAW Welding",
      desc: "Equipped with high-capacity portal welding lines, 30T heavy gantry bays, CNC beam drilling, and expansive raw steel staging yards.",
      image: "/assets/factory/shadnagar-plant-front.jpg",
      tag: "STATE-OF-THE-ART MANUFACTURING"
    },
    {
      title: "Record\nSpeed\nDelivery",
      subtitle: "65,000 Sq.Ft Aerospace Facility Delivered in Just 48 Days",
      desc: "Proven execution across aerospace tolerances, 2.5L sq.ft heavy steel plants, and clear-span convention centers across India.",
      image: "/assets/projects/sri-raj-01.jpg",
      tag: "PROVEN TRACK RECORD"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const testimonials = [
    { client: "Azad Engineering Limited", role: "Head of Operations", quote: "We are thoroughly impressed with AA Spaces' ability to deliver our 65,000 sq.ft aerospace manufacturing facility within just 48 days. Their team ensured flawless execution while adhering to our stringent aerospace tolerances." },
    { client: "Reliance Retail", role: "Senior Project Manager", quote: "Executing adjacent to the temple in a bustling market zone under night-only work constraints was no small feat. AA Spaces' structural detailing & professionalism helped us complete on time without disrupting daily pilgrimage activity." },
    { client: "Geekay Wires Limited", role: "Head of Plant Operations", quote: "From prefab structural design to turnkey execution, AA Spaces delivered everything ahead of schedule. Their automated fabrication quality and heavy crane gantry integration were outstanding." },
    { client: "Shri Raj Udyog Pvt Ltd", role: "Managing Director", quote: "AA Spaces is an exceptional partner for massive industrial manufacturing sheds. Their engineering quality across our 250,000 sq.ft integrated steel plant, erection speed, and post-completion service are unmatched." },
    { client: "Ananda Convention Center", role: "Executive Director", quote: "AA Spaces delivered a top-class structure that perfectly balances column-free functionality with architectural elegance. The team's attention to detail made the entire handover smooth and stress-free." }
  ];

  const sectors = [
    {
      tag: "Aerospace & Manufacturing",
      tagColor: "#0E3B2D",
      image: "/assets/sectors/sector-aerospace-manufacturing.jpg",
      title: "Industrial & Aerospace Manufacturing Sheds",
      desc: "High-precision industrial factories housing heavy machinery, automated gantry crane systems up to 30T, and strict climate control. Proven through Azad Engineering's 65,000 sq.ft facility in 48 days.",
      specs: ["Clear Spans Up to 60m", "Automated SAW Welding"]
    },
    {
      tag: "Logistics & Heavy Steel",
      tagColor: "#F16A1B",
      image: "/assets/sectors/sector-logistics-warehouse.jpg",
      title: "Integrated Steel Plants & Mega Logistics Hubs",
      desc: "Massive warehousing distribution hubs and steel manufacturing plants built to accommodate high-traffic forklift logistics, automated dock levelers, and 2.5L+ sq.ft scales.",
      specs: ["FM2 Superflat Floors", "100% Leak-Proof Roof"]
    },
    {
      tag: "Grand Event Centers",
      tagColor: "#0E3B2D",
      image: "/assets/sectors/sector-convention-hall.jpg",
      title: "Column-Free Grand Convention Pavilions",
      desc: "Aesthetic structural architecture combining massive 45m+ clear spans with acoustic sandwich insulation, glass facade framing, and grand porticos built to host thousands of guests.",
      specs: ["Acoustic Thermal Insulation", "Architectural Glazing"]
    },
    {
      tag: "Commercial & Retail",
      tagColor: "#F16A1B",
      image: "/assets/sectors/sector-commercial-retail.jpg",
      title: "Commercial Hypermarkets & Multi-Storey Frames",
      desc: "Multi-storey structural steel frameworks with composite metal decking, rapid erection timelines, and 50% lighter foundation loads compared to conventional RCC.",
      specs: ["Fast-Track Night Shifts", "High Footfall Design"]
    }
  ];

  // Scroll sections
  const { ref: metricsRef, inView: metricsInView } = useInView();
  const { ref: mfgRef, inView: mfgInView } = useInView();
  const { ref: sectorsRef, inView: sectorsInView } = useInView();
  const { ref: projectsRef, inView: projectsInView } = useInView();
  const { ref: testimonialsRef, inView: testimonialsInView } = useInView();
  const { ref: ctaRef, inView: ctaInView } = useInView();

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={url} />
        <meta property="og:image" content="https://aaspacesinfra.com/assets/factory/shadnagar-plant-aerial.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content="https://aaspacesinfra.com/assets/factory/shadnagar-plant-aerial.jpg" />
        <script type="application/ld+json">{JSON.stringify(orgJsonLd).replace(/</g, "\\u003c")}</script>
      </Helmet>

      <main className="w-full bg-white text-slate-800 font-sans overflow-x-hidden">

        {/* ═══════════════════════════════════════════════════════════
            HERO — Full-Viewport Cinematic
        ═══════════════════════════════════════════════════════════ */}
        <section className="relative h-screen min-h-[600px] max-h-[900px] bg-[#0A2A1F] overflow-hidden text-white flex items-end pb-16 md:pb-24">

          {/* Background Slides */}
          {slides.map((slide, index) => (
            <div
              key={index}
              className="absolute inset-0 transition-opacity duration-1500 ease-in-out"
              style={{ opacity: index === currentSlide ? 1 : 0, transitionDuration: '1500ms' }}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover object-center"
                style={{
                  filter: 'brightness(0.28)',
                  transform: index === currentSlide ? 'scale(1.04)' : 'scale(1)',
                  transition: 'transform 7s ease-out'
                }}
              />
            </div>
          ))}

          {/* Multi-layer overlay for depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A2A1F] via-[#0A2A1F]/40 to-transparent z-[1]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A2A1F]/80 via-transparent to-transparent z-[1]" />

          {/* Orange accent line top */}
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#F16A1B] via-[#F16A1B]/60 to-transparent z-10" />

          {/* Content */}
          <div className="relative z-20 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full">
            <div className="max-w-3xl">

              {/* Tag pill */}
              <div
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#F16A1B]/40 text-[#F16A1B] text-[11px] font-bold uppercase tracking-widest mb-6 backdrop-blur-sm"
                style={{
                  background: 'rgba(241,106,27,0.1)',
                  opacity: heroLoaded ? 1 : 0,
                  transform: heroLoaded ? 'translateY(0)' : 'translateY(16px)',
                  transition: 'opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s'
                }}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{slides[currentSlide].tag}</span>
              </div>

              {/* Main headline — editorial large type */}
              <h1
                className="font-['Barlow'] font-black leading-[0.95] tracking-tight text-white mb-6 whitespace-pre-line"
                style={{
                  fontSize: 'clamp(3.5rem, 8vw, 7rem)',
                  opacity: heroLoaded ? 1 : 0,
                  transform: heroLoaded ? 'translateY(0)' : 'translateY(24px)',
                  transition: 'opacity 0.9s ease 0.4s, transform 0.9s ease 0.4s'
                }}
              >
                {slides[currentSlide].title}
              </h1>

              {/* Sub headline with orange accent */}
              <p
                className="text-[#F16A1B] font-['Barlow'] font-bold text-lg sm:text-xl mb-4"
                style={{
                  opacity: heroLoaded ? 1 : 0,
                  transform: heroLoaded ? 'translateY(0)' : 'translateY(20px)',
                  transition: 'opacity 0.9s ease 0.55s, transform 0.9s ease 0.55s'
                }}
              >
                {slides[currentSlide].subtitle}
              </p>

              {/* Description */}
              <p
                className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl mb-8"
                style={{
                  opacity: heroLoaded ? 1 : 0,
                  transition: 'opacity 0.9s ease 0.65s'
                }}
              >
                {slides[currentSlide].desc}
              </p>

              {/* CTAs */}
              <div
                className="flex flex-wrap items-center gap-4"
                style={{
                  opacity: heroLoaded ? 1 : 0,
                  transform: heroLoaded ? 'translateY(0)' : 'translateY(16px)',
                  transition: 'opacity 0.9s ease 0.75s, transform 0.9s ease 0.75s'
                }}
              >
                <button
                  type="button"
                  onClick={() => setIsQuoteOpen(true)}
                  className="group bg-[#F16A1B] hover:bg-[#D9580F] text-white font-bold px-7 py-4 rounded-xl text-sm transition-all duration-300 flex items-center gap-2 cursor-pointer border-none"
                  style={{ boxShadow: '0 8px 32px rgba(241,106,27,0.35)' }}
                >
                  <span>Get Free Estimation</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </button>

                <Link
                  to="/projects"
                  className="group bg-white/10 hover:bg-white/18 text-white font-semibold px-6 py-4 rounded-xl text-sm border border-white/20 hover:border-white/40 transition-all duration-300 flex items-center gap-2 no-underline backdrop-blur-sm"
                >
                  <span>View Projects</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </div>
            </div>
          </div>

          {/* Spec badge — bottom right corner, trionn-style */}
          <div
            className="absolute bottom-10 right-8 z-20 hidden md:flex items-center gap-3 text-[10px] font-bold tracking-widest uppercase text-white/60 border border-white/15 px-3 py-2 rounded-lg backdrop-blur-sm"
            style={{ background: 'rgba(255,255,255,0.05)' }}
          >
            <span>EST. 2009</span>
            <span className="w-px h-3 bg-white/20" />
            <span>ISO 9001:2015</span>
            <span className="w-px h-3 bg-white/20" />
            <span>Shadnagar, Telangana</span>
          </div>

          {/* Slide Indicators — left column dots */}
          <div className="absolute right-8 top-1/2 -translate-y-1/2 z-30 flex flex-col items-center gap-3">
            {slides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentSlide(idx)}
                className="transition-all duration-500 cursor-pointer border-none bg-transparent p-0"
                aria-label={`Slide ${idx + 1}`}
              >
                <span className="block rounded-full transition-all duration-500"
                  style={{
                    width: currentSlide === idx ? '8px' : '6px',
                    height: currentSlide === idx ? '32px' : '6px',
                    background: currentSlide === idx ? '#F16A1B' : 'rgba(255,255,255,0.3)'
                  }}
                />
              </button>
            ))}
          </div>

          {/* Bottom scroll cue */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 opacity-50">
            <span className="text-[10px] font-bold tracking-widest uppercase text-white">Scroll</span>
            <div className="w-px h-10 bg-gradient-to-b from-white/60 to-transparent" />
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            MARQUEE STRIP — Trionn-style kinetic band
        ═══════════════════════════════════════════════════════════ */}
        <div className="bg-[#F16A1B] overflow-hidden py-3 relative">
          <div className="flex whitespace-nowrap" style={{ animation: 'marquee 28s linear infinite' }}>
            {[...Array(3)].map((_, ri) => (
              <span key={ri} className="inline-flex items-center gap-6 px-6 text-white text-[11px] font-black uppercase tracking-[0.18em] shrink-0">
                {["PEB – Engineered for Strength", "Turnkey Steel Structures", "ISO 9001:2015 Certified", "Shadnagar Manufacturing Plant", "Design-Build Experts", "Clear Spans up to 60m", "48 Days Record Delivery"].map((t, i) => (
                  <span key={i} className="inline-flex items-center gap-5">
                    <span>{t}</span>
                    <span className="opacity-50 text-base">·</span>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════════
            METRICS STRIP — Animated Counters
        ═══════════════════════════════════════════════════════════ */}
        <section className="bg-[#0E3B2D] relative overflow-hidden">
          {/* Subtle diagonal texture */}
          <div className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: 'repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)',
              backgroundSize: '20px 20px'
            }}
          />
          <div ref={metricsRef} className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/10">

              {[
                { label: "Sq.Ft PEB Delivered", suffix: "M+", value: 1.2, isStat: false, display: "1.2M+" },
                { label: "Manufacturing Campus", suffix: "", value: 4, isStat: false, display: "4-Acre" },
                { label: "Record Delivery — Azad Aero", suffix: " Days", value: 48, isStat: true, display: "48" },
                { label: "Structural Steel Leadership", suffix: "+ Years", value: 15, isStat: true, display: "15" }
              ].map((m, i) => (
                <div
                  key={i}
                  className="py-10 px-8 text-center"
                  style={{
                    opacity: metricsInView ? 1 : 0,
                    transform: metricsInView ? 'translateY(0)' : 'translateY(20px)',
                    transition: `opacity 0.7s ease ${i * 0.12}s, transform 0.7s ease ${i * 0.12}s`
                  }}
                >
                  <div className="text-4xl sm:text-5xl font-black font-['Barlow'] text-white leading-none mb-2">
                    {m.isStat
                      ? <><AnimCounter to={m.value} suffix={m.suffix} /></>
                      : <span>{m.display}</span>
                    }
                  </div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[#F16A1B]/80 mt-1">{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── SHUTTER TRANSITION: dark → light ─────────────────────── */}
        <div className="relative h-8 bg-white overflow-hidden" aria-hidden="true">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="absolute top-0 bottom-0 bg-[#0E3B2D]"
              style={{ left: `${i * 12.5}%`, width: '12.5%', transformOrigin: 'top', transform: 'scaleY(1)' }} />
          ))}
        </div>

        {/* ═══════════════════════════════════════════════════════════
            MANUFACTURING CAMPUS — Split Layout
        ═══════════════════════════════════════════════════════════ */}
        <section className="py-28 bg-white relative overflow-hidden" ref={mfgRef}>
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

              {/* Text side */}
              <div
                style={{
                  opacity: mfgInView ? 1 : 0,
                  transform: mfgInView ? 'translateX(0)' : 'translateX(-40px)',
                  transition: 'opacity 0.9s ease, transform 0.9s ease'
                }}
              >
                <span className="inline-block text-[#F16A1B] text-[11px] font-black uppercase tracking-[0.2em] mb-5">
                  Heavy Industrial Infrastructure
                </span>
                <h2 className="font-['Barlow'] font-black text-[#0E3B2D] uppercase leading-tight mb-6"
                  style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}>
                  Shadnagar<br />Manufacturing<br />Campus
                </h2>
                <div className="w-16 h-1 bg-[#F16A1B] mb-6 rounded-full" />
                <p className="text-slate-600 leading-relaxed mb-5">
                  At <strong>AA Spaces</strong>, we don't just erect buildings — we manufacture precision structural steel from first principles. Our <strong>4-acre heavy manufacturing campus in Shadnagar, Telangana</strong> operates automated submerged arc welding lines, heavy plate cutting bays, and continuous cold roll-forming purlin machines.
                </p>
                <p className="text-slate-600 leading-relaxed mb-8">
                  From foundation civil design and Tekla 3D BIM structural modeling to automated factory fabrication and certified site erection — our integrated model guarantees maximum speed, structural safety, and uncompromised quality.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {[
                    "Automated Submerged Arc Welding (SAW)",
                    "345 MPa Galvanized C & Z Purlins",
                    "30T Heavy Gantry Crane Bays",
                    "Tekla 3D Detailing & Ultrasonic QA"
                  ].map((f, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <span className="w-5 h-5 rounded-full bg-[#F16A1B]/12 flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#F16A1B]" />
                      </span>
                      <span className="text-sm text-slate-700 font-medium">{f}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-4">
                  <Link
                    to="/capabilities"
                    className="group bg-[#0E3B2D] hover:bg-[#14533F] text-white font-bold px-7 py-3.5 rounded-xl text-sm transition-all duration-300 inline-flex items-center gap-2 no-underline"
                    style={{ boxShadow: '0 4px 20px rgba(14,59,45,0.25)' }}
                  >
                    <span>Explore Plant Capabilities</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link
                    to="/about"
                    className="text-slate-500 hover:text-[#0E3B2D] font-semibold text-sm inline-flex items-center gap-1 no-underline transition-colors"
                  >
                    <span>Company Profile</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Image side */}
              <div
                className="relative"
                style={{
                  opacity: mfgInView ? 1 : 0,
                  transform: mfgInView ? 'translateX(0)' : 'translateX(40px)',
                  transition: 'opacity 0.9s ease 0.2s, transform 0.9s ease 0.2s'
                }}
              >
                {/* Main image */}
                <div className="relative rounded-2xl overflow-hidden" style={{ boxShadow: '0 24px 80px rgba(14,59,45,0.18)' }}>
                  <img
                    src="/assets/factory/shadnagar-plant-aerial-2.jpg"
                    alt="AA Spaces Shadnagar Manufacturing Campus"
                    className="w-full h-[500px] object-cover"
                  />
                  {/* Orange accent bar */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-[#F16A1B]" />
                </div>

                {/* Float info card */}
                <div
                  className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 border border-slate-100"
                  style={{ boxShadow: '0 20px 50px rgba(0,0,0,0.12)' }}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#0E3B2D]/8 rounded-xl flex items-center justify-center">
                      <Factory className="w-6 h-6 text-[#0E3B2D]" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-[#F16A1B] uppercase tracking-wider">Automated Fabrication</p>
                      <p className="text-sm font-bold text-[#0E3B2D]">Shadnagar Campus • ISO 9001:2015</p>
                    </div>
                  </div>
                </div>

                {/* Float stat card */}
                <div
                  className="absolute -top-6 -right-6 bg-[#F16A1B] rounded-2xl p-4 text-white text-center"
                  style={{ boxShadow: '0 12px 30px rgba(241,106,27,0.4)' }}
                >
                  <div className="text-3xl font-black font-['Barlow'] leading-none">4</div>
                  <div className="text-[11px] font-bold uppercase tracking-wider opacity-90 mt-0.5">Acre<br />Plant</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            PEB SECTORS — Full-Width Editorial Grid
        ═══════════════════════════════════════════════════════════ */}
        <section className="py-28 bg-[#F6F9F7] relative" ref={sectorsRef}>
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">

            {/* Section header */}
            <div
              className="mb-16 max-w-2xl"
              style={{
                opacity: sectorsInView ? 1 : 0,
                transform: sectorsInView ? 'translateY(0)' : 'translateY(30px)',
                transition: 'opacity 0.8s ease, transform 0.8s ease'
              }}
            >
              <span className="text-[#F16A1B] text-[11px] font-black uppercase tracking-[0.2em] mb-4 block">
                What We Build
              </span>
              <h2 className="font-['Barlow'] font-black text-[#0E3B2D] uppercase leading-tight mb-4"
                style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
                Specialized PEB<br />Solutions
              </h2>
              <p className="text-slate-500 leading-relaxed">
                Engineered for structural durability, column-free operational volume, and rapid on-site commissioning.
              </p>
            </div>

            {/* Sectors grid — 2 large + 2 large */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {sectors.map((s, i) => (
                <div
                  key={i}
                  className="group relative bg-white rounded-2xl overflow-hidden border border-slate-200/80 cursor-pointer"
                  style={{
                    opacity: sectorsInView ? 1 : 0,
                    transform: sectorsInView ? 'translateY(0)' : 'translateY(40px)',
                    transition: `opacity 0.8s ease ${i * 0.1}s, transform 0.8s ease ${i * 0.1}s`,
                    boxShadow: '0 4px 20px rgba(0,0,0,0.06)'
                  }}
                >
                  {/* Image */}
                  <div className="relative h-72 overflow-hidden">
                    <img
                      src={s.image}
                      alt={s.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    {/* Tag */}
                    <div
                      className="absolute top-5 left-5 text-white text-[11px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full"
                      style={{ background: s.tagColor === "#F16A1B" ? '#F16A1B' : '#0E3B2D' }}
                    >
                      {s.tag}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-7">
                    <h3 className="font-['Barlow'] font-black text-[#0E3B2D] uppercase text-lg leading-tight mb-3 group-hover:text-[#14533F] transition-colors">
                      {s.title}
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed mb-5">{s.desc}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                      <div className="flex gap-4">
                        {s.specs.map((spec, j) => (
                          <span key={j} className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">{spec}</span>
                        ))}
                      </div>
                      <span className="w-8 h-8 rounded-full bg-[#0E3B2D]/8 flex items-center justify-center group-hover:bg-[#F16A1B] transition-colors duration-300">
                        <ArrowUpRight className="w-4 h-4 text-[#0E3B2D] group-hover:text-white transition-colors duration-300" />
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            FEATURED PROJECTS — Elevated Grid
        ═══════════════════════════════════════════════════════════ */}
        <section className="py-28 bg-white" ref={projectsRef}>
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">

            <div
              className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6"
              style={{
                opacity: projectsInView ? 1 : 0,
                transform: projectsInView ? 'translateY(0)' : 'translateY(30px)',
                transition: 'opacity 0.8s ease, transform 0.8s ease'
              }}
            >
              <div>
                <span className="text-[#F16A1B] text-[11px] font-black uppercase tracking-[0.2em] mb-4 block">
                  Delivered Portfolio
                </span>
                <h2 className="font-['Barlow'] font-black text-[#0E3B2D] uppercase leading-tight"
                  style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)' }}>
                  Featured PEB Projects
                </h2>
                <p className="text-slate-500 text-sm mt-2">Click any card to inspect technical specifications, tonnage & photo gallery.</p>
              </div>
              <Link
                to="/projects"
                className="group inline-flex items-center gap-2 text-[#0E3B2D] hover:text-[#F16A1B] font-bold text-sm no-underline transition-colors whitespace-nowrap"
              >
                <span>View All Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project, i) => (
                <article
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden cursor-pointer flex flex-col"
                  style={{
                    opacity: projectsInView ? 1 : 0,
                    transform: projectsInView ? 'translateY(0)' : 'translateY(40px)',
                    transition: `opacity 0.7s ease ${i * 0.08}s, transform 0.7s ease ${i * 0.08}s, box-shadow 0.3s ease`,
                    boxShadow: '0 2px 12px rgba(0,0,0,0.06)'
                  }}
                  onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 20px 50px rgba(14,59,45,0.14)')}
                  onMouseLeave={e => (e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.06)')}
                >
                  <div className="relative h-56 overflow-hidden bg-slate-100">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute top-4 left-4 bg-[#0E3B2D] text-white text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {project.sector}
                    </div>
                    {project.gallery && project.gallery.length > 1 && (
                      <div className="absolute top-4 right-4 bg-white/90 text-slate-700 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                        <Camera className="w-3 h-3 text-[#F16A1B]" />
                        <span>{project.gallery.length} Photos</span>
                      </div>
                    )}
                  </div>

                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center justify-between text-xs text-slate-400 mb-2 font-medium">
                      <span className="text-[#0E3B2D] font-black">{project.code}</span>
                      {project.area && <span className="bg-[#F6F9F7] border border-slate-200 px-2 py-0.5 rounded-lg text-slate-600 font-semibold">{project.area}</span>}
                    </div>

                    {project.client && (
                      <p className="text-[11px] font-black text-slate-400 uppercase tracking-wider mb-1">{project.client}</p>
                    )}

                    <h3 className="text-base font-bold text-[#0E3B2D] font-['Barlow'] line-clamp-2 leading-snug flex-1">
                      {project.title}
                    </h3>

                    {project.location && (
                      <p className="flex items-center text-xs text-slate-400 mt-2 gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#F16A1B] shrink-0" />
                        <span>{project.location}</span>
                      </p>
                    )}

                    <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs font-bold text-[#0E3B2D] uppercase tracking-wide">Inspect Specs</span>
                      <span className="w-7 h-7 rounded-full bg-[#0E3B2D]/8 flex items-center justify-center group-hover:bg-[#F16A1B] transition-colors duration-300">
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#0E3B2D] group-hover:text-white transition-colors duration-300" />
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            TESTIMONIALS — Clean Cards
        ═══════════════════════════════════════════════════════════ */}
        <section className="py-28 bg-[#F6F9F7] relative overflow-hidden" ref={testimonialsRef}>
          {/* Decorative circle */}
          <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#0E3B2D]/4 pointer-events-none" />
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">

            <div
              className="text-center max-w-xl mx-auto mb-16"
              style={{
                opacity: testimonialsInView ? 1 : 0,
                transform: testimonialsInView ? 'translateY(0)' : 'translateY(30px)',
                transition: 'opacity 0.8s ease, transform 0.8s ease'
              }}
            >
              <span className="text-[#F16A1B] text-[11px] font-black uppercase tracking-[0.2em] mb-4 block">
                Client Endorsements
              </span>
              <h2 className="font-['Barlow'] font-black text-[#0E3B2D] uppercase leading-tight"
                style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)' }}>
                Trusted by<br />Industry Leaders
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((t, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-7 border border-slate-200/80 flex flex-col"
                  style={{
                    opacity: testimonialsInView ? 1 : 0,
                    transform: testimonialsInView ? 'translateY(0)' : 'translateY(40px)',
                    transition: `opacity 0.7s ease ${idx * 0.1}s, transform 0.7s ease ${idx * 0.1}s`,
                    boxShadow: '0 2px 12px rgba(0,0,0,0.05)'
                  }}
                >
                  {/* Stars */}
                  <div className="flex gap-1 mb-5">
                    {[...Array(5)].map((_, si) => (
                      <Star key={si} className="w-4 h-4 text-[#F16A1B] fill-[#F16A1B]" />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-slate-600 text-sm leading-relaxed flex-1 mb-6 italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>

                  {/* Client */}
                  <div className="pt-5 border-t border-slate-100 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#0E3B2D] flex items-center justify-center shrink-0">
                      <span className="text-white text-sm font-black">{t.client[0]}</span>
                    </div>
                    <div>
                      <p className="text-sm font-black text-[#0E3B2D] font-['Barlow'] uppercase">{t.client}</p>
                      <p className="text-xs text-slate-400 font-medium">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── LEADERSHIP + CLIENTS ─── */}
        <TeamSection bgLight={true} />
        <ClientsSection />

        {/* ═══════════════════════════════════════════════════════════
            BOTTOM CTA — Full-Width Dark Section
        ═══════════════════════════════════════════════════════════ */}
        <section
          className="relative py-32 overflow-hidden"
          ref={ctaRef}
          style={{ background: 'linear-gradient(135deg, #0A2A1F 0%, #0E3B2D 60%, #14533F 100%)' }}
        >
          {/* Pattern overlay */}
          <div className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: 'repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)',
              backgroundSize: '24px 24px'
            }}
          />
          {/* Orange accent strip */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-[#F16A1B]" />

          <div
            className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 text-center"
            style={{
              opacity: ctaInView ? 1 : 0,
              transform: ctaInView ? 'translateY(0)' : 'translateY(40px)',
              transition: 'opacity 0.9s ease, transform 0.9s ease'
            }}
          >
            <span className="text-[#F16A1B] text-[11px] font-black uppercase tracking-[0.3em] mb-6 block">
              Take the Next Step
            </span>
            <h2
              className="font-['Barlow'] font-black text-white uppercase leading-tight mb-6"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
            >
              Ready to Build Your<br />Steel Structure?
            </h2>
            <p className="text-slate-300 text-base leading-relaxed max-w-2xl mx-auto mb-10">
              Contact our engineering team for Tekla 3D layout consultation, preliminary tonnage estimation, and site-specific proposal discussions.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => setIsQuoteOpen(true)}
                className="group bg-[#F16A1B] hover:bg-[#D9580F] text-white font-black px-10 py-5 rounded-xl text-sm transition-all duration-300 cursor-pointer border-none flex items-center gap-2"
                style={{ boxShadow: '0 12px 40px rgba(241,106,27,0.45)' }}
              >
                <span>Get Project Estimation</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href="tel:+919542445555"
                className="group bg-white/10 hover:bg-white/18 text-white font-bold px-8 py-5 rounded-xl text-sm border border-white/20 hover:border-white/40 transition-all duration-300 flex items-center gap-2 no-underline"
              >
                <span>Call: +91 95424 45555</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestQuote={(p) => {
          setQuoteBaseline(p || null);
          setIsQuoteOpen(true);
        }}
      />

      <QuoteModal
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        initialProject={quoteBaseline}
      />
    </>
  );
}
