import { Link, useLocation } from "react-router";
import { ArrowUpRight, Menu, X, Shield, Phone, Mail, MapPin, Factory, ChevronRight } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { getActiveProjects } from "@/lib/projectStore";

export default function Header() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [projectCount, setProjectCount] = useState<number>(7);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function syncProjectCount() {
      getActiveProjects()
        .then((list) => {
          if (typeof list?.length === "number") {
            setProjectCount(list.length);
          }
        })
        .catch(() => {});
    }

    syncProjectCount();
    window.addEventListener("projects-updated", syncProjectCount);
    window.addEventListener("storage", syncProjectCount);
    return () => {
      window.removeEventListener("projects-updated", syncProjectCount);
      window.removeEventListener("storage", syncProjectCount);
    };
  }, [location.pathname]);

  // Scroll state for glass header effect
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/capabilities", label: "Capabilities & Plant" },
    { href: "/projects", label: "Projects", badge: String(projectCount) },
    { href: "/proposal", label: "Contact Us" },
  ];

  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  const isActive = (href: string) =>
    href === "/" ? location.pathname === "/" : location.pathname.startsWith(href);

  return (
    <header
      className="w-full z-50 sticky top-0 font-sans transition-all duration-500"
      style={scrolled ? {
        background: 'rgba(255,255,255,0.92)',
        backdropFilter: 'blur(20px) saturate(180%)',
        WebkitBackdropFilter: 'blur(20px) saturate(180%)',
        boxShadow: '0 1px 24px rgba(14,59,45,0.10)',
        borderBottom: '1px solid rgba(224,234,229,0.8)'
      } : {
        background: '#ffffff',
        boxShadow: '0 1px 0 rgba(224,234,229,1)',
        borderBottom: '1px solid #E0EAE5'
      }}
    >
      {/* Top Utility Bar — hides on scroll */}
      <div
        className="bg-[#F6F9F7] text-slate-600 text-xs border-b border-[#E0EAE5] hidden md:block overflow-hidden transition-all duration-500"
        style={{ maxHeight: scrolled ? '0px' : '36px', opacity: scrolled ? 0 : 1 }}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 h-9 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a
              href="tel:+919542445555"
              className="flex items-center gap-1.5 hover:text-[#F16A1B] transition-colors font-semibold text-slate-700"
            >
              <Phone className="w-3 h-3 text-[#0E3B2D]" />
              <span>+91 95424 45555</span>
            </a>
            <span className="text-slate-200">|</span>
            <a
              href="tel:+919849028657"
              className="hover:text-[#F16A1B] transition-colors font-semibold text-slate-700"
            >
              +91 98490 28657
            </a>
            <a
              href="mailto:connect@aaspacesinfra.com"
              className="flex items-center gap-1.5 hover:text-[#F16A1B] transition-colors text-slate-700"
            >
              <Mail className="w-3 h-3 text-[#0E3B2D]" />
              <span>connect@aaspacesinfra.com</span>
            </a>
            <div className="flex items-center gap-1.5 text-slate-500">
              <Factory className="w-3 h-3 text-[#F16A1B]" />
              <span>Plant: Shadnagar, Telangana</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-slate-500">
            <MapPin className="w-3 h-3 text-[#0E3B2D]" />
            <span>HITEX / Shilpa Layout, Hyderabad</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav>
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between h-20">

            {/* Logo */}
            <Link
              to="/"
              className="flex items-center py-2 cursor-pointer group no-underline"
              aria-label="AA Spaces Home - PEB Engineered for Strength"
            >
              <img
                src="/assets/brand/logo.png"
                alt="AA Spaces - PEB Engineered for Strength"
                className="h-11 sm:h-13 w-auto object-contain transition-all duration-300 group-hover:opacity-90"
                style={{ maxHeight: '52px' }}
              />
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    to={link.href}
                    className={`relative px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 flex items-center gap-1.5 no-underline ${
                      active
                        ? "text-[#0E3B2D] bg-[#0E3B2D]/8 font-bold"
                        : "text-slate-600 hover:text-[#0E3B2D] hover:bg-[#F6F9F7]"
                    }`}
                  >
                    <span>{link.label}</span>
                    {link.badge && (
                      <span className={`text-[10px] font-black px-1.5 py-0.5 rounded-full ${
                        active ? "bg-[#F16A1B] text-white" : "bg-slate-100 text-slate-600"
                      }`}>
                        {link.badge}
                      </span>
                    )}
                    {/* Active indicator */}
                    {active && (
                      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#F16A1B]" />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Right Actions */}
            <div className="hidden sm:flex items-center gap-3">
              <Link
                to="/admin"
                aria-label="Admin Portal"
                className="p-2 rounded-lg text-slate-400 hover:text-[#0E3B2D] hover:bg-[#F6F9F7] transition-colors"
                title="Admin Portal"
              >
                <Shield className="w-4 h-4" />
              </Link>
              <Link
                to="/proposal"
                className="group bg-[#0E3B2D] hover:bg-[#14533F] text-white font-bold px-5 py-2.5 rounded-xl text-sm transition-all duration-300 flex items-center gap-2 no-underline"
                style={{ boxShadow: '0 4px 16px rgba(14,59,45,0.25)' }}
              >
                <span>Get In Touch</span>
                <ArrowUpRight className="w-4 h-4 text-[#F16A1B] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
              </Link>
            </div>

            {/* Mobile */}
            <div className="flex items-center gap-2 lg:hidden">
              <Link
                to="/proposal"
                className="bg-[#0E3B2D] text-white text-xs font-bold px-3 py-1.5 rounded-lg no-underline"
              >
                Inquire
              </Link>
              <button
                onClick={() => setMobileOpen((v) => !v)}
                className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors focus:outline-none"
                aria-label="Toggle navigation"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-100 bg-white px-5 pt-4 pb-6 space-y-1 shadow-xl">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold no-underline transition-colors ${
                    active
                      ? "bg-[#0E3B2D]/8 text-[#0E3B2D] font-bold border border-[#0E3B2D]/12"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                      active ? "bg-[#F16A1B] text-white" : "bg-slate-100 text-slate-600"
                    }`}>
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}

            <div className="pt-4 border-t border-slate-100 text-xs text-slate-500 space-y-2 px-2">
              <div className="flex items-center gap-2">
                <Factory className="w-3.5 h-3.5 text-[#F16A1B]" />
                <span>Shadnagar Industrial Area, Telangana</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#0E3B2D]" />
                <span>+91 95424 45555 / +91 98490 28657</span>
              </div>
            </div>

            <div className="pt-3">
              <Link
                to="/proposal"
                className="w-full bg-[#0E3B2D] hover:bg-[#14533F] text-white font-bold py-3 rounded-xl text-sm text-center block no-underline transition-colors"
              >
                Get Project Estimation
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
