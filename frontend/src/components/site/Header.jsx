import { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV } from "@/lib/testIds";

const links = [
  { to: "/", label: "Home", testid: NAV.home, end: true },
  { to: "/about", label: "About", testid: NAV.about },
  { to: "/solutions", label: "Solutions", testid: NAV.services },
  { to: "/advisory", label: "Advisory", testid: "nav-advisory-link" },
  { to: "/infrastructure", label: "Infrastructure", testid: NAV.fulfillment },
  { to: "/industries", label: "Industries", testid: NAV.industries },
  { to: "/contact", label: "Contact", testid: NAV.contact },
];

export const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 bg-white/90 backdrop-blur-xl backdrop-saturate-150 transition-all ${
        scrolled ? "border-b border-gray-200/80 shadow-[0_1px_0_rgba(0,0,0,0.02)]" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link to="/" data-testid={NAV.logo} className="flex items-center gap-2 group">
            <div className="flex h-9 w-9 items-center justify-center bg-[#0A192F] text-white font-serif text-lg tracking-tight">
              G
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-serif text-lg text-[#0A192F] tracking-tight">GlobiSync</span>
              <span className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#D4AF37]">
                Global Commerce
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-10">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                data-testid={l.testid}
                className={({ isActive }) =>
                  `nav-link text-sm font-sans font-medium tracking-wide transition-colors ${
                    isActive ? "text-[#0A192F] active" : "text-gray-600 hover:text-[#0A192F]"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center">
            <Link
              to="/contact"
              data-testid={NAV.ctaConsult}
              className="btn-shine inline-flex items-center gap-2 bg-[#0A192F] text-white px-5 py-3 text-sm font-sans font-semibold tracking-wide hover:bg-[#112240] transition-colors"
            >
              Book Consultation
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            data-testid={NAV.mobileToggle}
            onClick={() => setOpen((o) => !o)}
            className="lg:hidden text-[#0A192F] p-2"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {open && (
          <div className="lg:hidden pb-6 border-t border-gray-100 pt-4">
            <nav className="flex flex-col gap-1">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.end}
                  data-testid={`${l.testid}-mobile`}
                  className={({ isActive }) =>
                    `text-base font-sans font-medium py-3 px-2 border-b border-gray-100 ${
                      isActive ? "text-[#0A192F]" : "text-gray-600"
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <Link
                to="/contact"
                className="btn-shine mt-4 inline-flex items-center justify-center gap-2 bg-[#0A192F] text-white px-5 py-3 text-sm font-semibold"
              >
                Book Consultation <ArrowUpRight className="h-4 w-4" />
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
