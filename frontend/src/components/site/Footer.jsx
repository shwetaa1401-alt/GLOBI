import { Link } from "react-router-dom";
import { Mail, Linkedin, Youtube, Facebook, Instagram, ArrowUpRight, MapPin, Phone } from "lucide-react";
import { FOOTER } from "@/lib/testIds";

export const Footer = () => {
  return (
    <footer
      data-testid={FOOTER.root}
      className="relative bg-[#0A192F] text-white pt-24 md:pt-32 pb-10 overflow-hidden"
    >
      <div className="grain absolute inset-0" />
      <div className="relative mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="overline mb-4 !text-[#D4AF37]">GlobiSync · UK</div>
            <h3 className="font-serif text-3xl md:text-4xl tracking-tight text-white leading-[1.1] mb-6 max-w-md">
              Strategic partners in international commerce.
            </h3>
            <p className="text-white/60 text-sm leading-relaxed max-w-md mb-8">
              We help brands, manufacturers, Amazon sellers and exporters expand across the United Kingdom,
              Asia and emerging markets — without the burden of building local infrastructure.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-[#D4AF37] text-sm font-semibold tracking-wide hover:gap-3 transition-all"
            >
              Start a conversation <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Navigate */}
          <div className="md:col-span-3">
            <div className="overline mb-5 !text-white/40">Navigate</div>
            <ul className="space-y-3 text-sm">
              {[
                ["/", "Home"],
                ["/about", "About"],
                ["/solutions", "Solutions"],
                ["/advisory", "Advisory"],
                ["/infrastructure", "Infrastructure"],
                ["/industries", "Industries"],
                ["/blog", "Blog"],
                ["/careers", "Careers"],
                ["/contact", "Contact"],
              ].map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className="text-white/70 hover:text-[#D4AF37] transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Reach */}
          <div className="md:col-span-4">
            <div className="overline mb-5 !text-white/40">Reach Us</div>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3 text-white/80">
                <MapPin className="h-4 w-4 mt-0.5 text-[#D4AF37]" />
                <span>
                  Birmingham, United Kingdom
                  <br />
                  Operations · UK & India
                </span>
              </li>
              <li>
                <a
                  data-testid={FOOTER.emailLink}
                  href="mailto:globisyncltd@gmail.com"
                  className="inline-flex items-center gap-3 text-white/80 hover:text-[#D4AF37] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#D4AF37]" />
                  globisyncltd@gmail.com
                </a>
              </li>
              <li>
                <a
                  data-testid="footer-growth-email"
                  href="mailto:growth@globisync.com"
                  className="inline-flex items-center gap-3 text-white/80 hover:text-[#D4AF37] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#D4AF37]" />
                  growth@globisync.com
                </a>
              </li>
              <li>
                <a
                  data-testid="footer-phone-link"
                  href="tel:+447309721673"
                  className="inline-flex items-center gap-3 text-white/80 hover:text-[#D4AF37] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#D4AF37]" />
                  +44 7309 721 673
                </a>
              </li>
              <li>
                <a
                  data-testid={FOOTER.linkedinLink}
                  href="https://www.linkedin.com/company/108482827/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-white/80 hover:text-[#D4AF37] transition-colors"
                >
                  <Linkedin className="h-4 w-4 text-[#D4AF37]" />
                  LinkedIn
                </a>
              </li>
            </ul>

            {/* Social icons */}
            <div className="mt-6 pt-5 border-t border-white/10">
              <div className="overline mb-3 !text-white/40 text-[10px]">Follow Us</div>
              <div className="flex flex-wrap gap-2">
                {[
                  { Icon: Linkedin, href: "https://www.linkedin.com/company/108482827/", label: "LinkedIn", testid: "social-linkedin" },
                  { Icon: Instagram, href: "https://www.instagram.com/globisync/", label: "Instagram", testid: "social-instagram" },
                  { Icon: Facebook, href: "https://www.facebook.com/globisync", label: "Facebook", testid: "social-facebook" },
                  { Icon: Youtube, href: "https://www.youtube.com/@globisync", label: "YouTube", testid: "social-youtube" },
                ].map(({ Icon, href, label, testid }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    data-testid={testid}
                    className="inline-flex h-10 w-10 items-center justify-center border border-white/20 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0A192F] text-white/80 transition-all"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-xs text-white/40 tracking-wide">
            © {new Date().getFullYear()} GlobiSync Ltd. Registered in England & Wales.
          </p>
          <p className="text-xs text-white/40 tracking-wide">
            UK · India · Asia · Emerging Markets
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
