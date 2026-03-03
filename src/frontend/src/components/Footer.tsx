import { Link } from "@tanstack/react-router";
import { Heart, Mail, MapPin } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname = window.location.hostname;
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer className="bg-foreground text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/assets/generated/vh-logo-transparent.dim_300x80.png"
                alt="VH Logo"
                className="h-12 w-auto object-contain bg-white rounded px-1"
              />
              <div>
                <div className="font-heading font-bold text-white text-sm leading-tight">
                  VEKARIA HEALTHCARE LLP
                </div>
              </div>
            </div>
            <p className="text-xs text-white/70 mt-3 leading-relaxed">
              Focusing on prevention & cure, improving quality of care — with
              the vision of entering only strategic & unique segments of the
              healthcare sector.
            </p>
          </div>

          {/* Address */}
          <div>
            <h4 className="font-heading font-semibold text-sm mb-4 text-brand-light">
              Address
            </h4>
            <div className="flex gap-2 text-xs text-white/80 leading-relaxed">
              <MapPin className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-brand-light" />
              <span>
                Vekaria Healthcare LLP, Opposite Kabir Ashram (Near Vekaria
                Street), Kishan Chowk, Dwarkapuri Road, Jamnagar, Gujarat,
                India.
              </span>
            </div>
            <div className="flex flex-col gap-2 mt-3">
              <a
                href="mailto:info@vekariahealthcare.com"
                className="flex items-center gap-2 text-xs text-white/80 hover:text-brand-light transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-brand-light" />
                info@vekariahealthcare.com
              </a>
              <a
                href="mailto:covid-19@vekariahealthcare.com"
                className="flex items-center gap-2 text-xs text-white/80 hover:text-brand-light transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-brand-light" />
                covid-19@vekariahealthcare.com
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-heading font-semibold text-sm mb-4 text-brand-light">
              Quick Links
            </h4>
            <div className="flex flex-col gap-2">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/company/about-us" },
                {
                  label: "Macular Densitometer",
                  href: "/macular-densitometer",
                },
                {
                  label: "Research & Development",
                  href: "/research-development",
                },
                { label: "Collaborations", href: "/collaborations" },
                { label: "Contact Us", href: "/contact-us" },
                { label: "Career", href: "/career" },
              ].map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-xs text-white/80 hover:text-brand-light transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-xs text-white/50">
            © {year} All Rights Reserved. Vekaria Healthcare LLP.
          </p>
          <div className="flex items-center gap-3 text-xs text-white/50">
            <Link
              to="/contact-us"
              className="hover:text-brand-light transition-colors"
            >
              Contact Us
            </Link>
            <span>|</span>
            <Link
              to="/career"
              className="hover:text-brand-light transition-colors"
            >
              Career
            </Link>
            <span>|</span>
            <Link
              to="/contact-us"
              className="hover:text-brand-light transition-colors"
            >
              Inquiry
            </Link>
          </div>
          <p className="text-xs text-white/40 flex items-center gap-1">
            Built with <Heart className="w-3 h-3 text-red-400 fill-red-400" />{" "}
            using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-brand-light transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
