import { cn } from "@/lib/utils";
import { Link, useLocation } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface DropdownItem {
  label: string;
  href: string;
  subItems?: { label: string; href: string }[];
}

interface NavItem {
  label: string;
  href: string;
  dropdown?: DropdownItem[];
}

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Company",
    href: "#",
    dropdown: [
      { label: "About the Startup", href: "/company/about-us" },
      { label: "Background", href: "/company/about-us" },
    ],
  },
  {
    label: "Devices",
    href: "#",
    dropdown: [
      {
        label: "Macular Densitometer",
        href: "/macular-densitometer",
        subItems: [
          {
            label: "Note From Founder & M.D.",
            href: "/macular-densitometer#note_from_founder_md",
          },
          {
            label: "Aiding Innovations",
            href: "/macular-densitometer#aiding_innovations",
          },
          {
            label: "Research Papers",
            href: "/macular-densitometer#research_papers",
          },
          {
            label: "Role Of Device",
            href: "/macular-densitometer#role_of_device",
          },
          { label: "Macula", href: "/macular-densitometer#macula" },
          {
            label: "Macular Degeneration",
            href: "/macular-densitometer#macular_degeneration",
          },
          { label: "Risks", href: "/macular-densitometer#risks" },
          { label: "Symptoms", href: "/macular-densitometer#symptoms" },
          {
            label: "Diabetic Retinopathy",
            href: "/macular-densitometer#diabetic_retinopathy",
          },
          {
            label: "Retinopathy of Prematurity",
            href: "/macular-densitometer#retinopathy_of_prematurity",
          },
        ],
      },
      { label: "FAQs", href: "/macular-densitometer" },
    ],
  },
  { label: "Medicine", href: "/medicine" },
  { label: "Research & Development", href: "/research-development" },
  {
    label: "Pandemic Task Force",
    href: "/the-pandemic-task-force-for-covid-19",
  },
  { label: "Collaborations", href: "/collaborations" },
  { label: "CSR – Scope", href: "/" },
  { label: "Press Release", href: "/" },
  { label: "Media", href: "/" },
  { label: "Gallery", href: "/" },
];

function DropdownMenu({
  items,
  visible,
}: {
  items: DropdownItem[];
  visible: boolean;
}) {
  if (!visible) return null;
  return (
    <div className="absolute top-full left-0 z-50 min-w-[220px] bg-white shadow-card-hover border border-border rounded-md overflow-hidden">
      {items.map((item) => (
        <div key={item.label} className="group/sub relative">
          <Link
            to={item.href}
            className="flex items-center justify-between px-4 py-2.5 text-sm text-foreground hover:bg-brand-muted hover:text-brand transition-colors whitespace-nowrap"
          >
            <span>{item.label}</span>
            {item.subItems && (
              <ChevronDown className="w-3 h-3 rotate-[-90deg] ml-2" />
            )}
          </Link>
          {item.subItems && (
            <div className="absolute left-full top-0 z-50 min-w-[260px] bg-white shadow-card-hover border border-border rounded-md overflow-hidden hidden group-hover/sub:block">
              {item.subItems.map((sub) => (
                <a
                  key={sub.label}
                  href={sub.href}
                  className="block px-4 py-2 text-sm text-foreground hover:bg-brand-muted hover:text-brand transition-colors"
                >
                  {sub.label}
                </a>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [expandedMobile, setExpandedMobile] = useState<string | null>(null);
  const location = useLocation();
  const navRef = useRef<HTMLDivElement>(null);

  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional pathname-only dep
  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
    setExpandedMobile(null);
  }, [location.pathname]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      className="w-full sticky top-0 z-50 bg-white shadow-xs"
      ref={navRef}
    >
      {/* Top bar */}
      <div className="bg-brand text-white">
        <div className="max-w-7xl mx-auto px-4 flex justify-end gap-4 py-1.5">
          <Link
            to="/contact-us"
            className="text-xs font-medium hover:text-brand-light transition-colors"
          >
            Contact Us
          </Link>
          <Link
            to="/career"
            className="text-xs font-medium hover:text-brand-light transition-colors"
          >
            Career
          </Link>
        </div>
      </div>

      {/* Main nav */}
      <div className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 flex-shrink-0"
            data-ocid="nav.home_link"
          >
            <img
              src="/assets/generated/vh-logo-transparent.dim_300x80.png"
              alt="Vekaria Healthcare Logo"
              className="h-10 w-auto object-contain"
            />
            <span className="font-heading font-bold text-sm md:text-base text-foreground leading-tight hidden sm:block">
              VEKARIA
              <br />
              <span className="text-brand">HEALTHCARE</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden xl:flex items-center gap-0.5">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() =>
                  item.dropdown && setOpenDropdown(item.label)
                }
                onMouseLeave={() => setOpenDropdown(null)}
              >
                {item.dropdown ? (
                  <button
                    type="button"
                    className={cn(
                      "flex items-center gap-0.5 px-2.5 py-2 text-xs font-medium rounded transition-colors",
                      "text-foreground hover:text-brand hover:bg-brand-muted",
                      item.label === "Company" || item.label === "Devices"
                        ? "font-semibold"
                        : "",
                    )}
                    data-ocid={
                      item.label === "Company"
                        ? "nav.company_dropdown"
                        : item.label === "Devices"
                          ? "nav.devices_dropdown"
                          : undefined
                    }
                    aria-haspopup="true"
                    aria-expanded={openDropdown === item.label}
                  >
                    {item.label}
                    <ChevronDown className="w-3 h-3" />
                  </button>
                ) : (
                  <Link
                    to={item.href}
                    className={cn(
                      "px-2.5 py-2 text-xs font-medium rounded transition-colors block",
                      "text-foreground hover:text-brand hover:bg-brand-muted",
                    )}
                  >
                    {item.label}
                  </Link>
                )}
                {item.dropdown && (
                  <DropdownMenu
                    items={item.dropdown}
                    visible={openDropdown === item.label}
                  />
                )}
              </div>
            ))}
          </nav>

          {/* Mobile toggle */}
          <button
            type="button"
            className="xl:hidden p-2 rounded hover:bg-brand-muted text-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            data-ocid="nav.menu_toggle"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="xl:hidden bg-white border-b border-border shadow-card max-h-[80vh] overflow-y-auto">
          {navItems.map((item) => (
            <div
              key={item.label}
              className="border-b border-border last:border-0"
            >
              {item.dropdown ? (
                <>
                  <button
                    type="button"
                    className="flex items-center justify-between w-full px-4 py-3 text-sm font-medium text-foreground hover:text-brand hover:bg-brand-muted"
                    onClick={() =>
                      setExpandedMobile(
                        expandedMobile === item.label ? null : item.label,
                      )
                    }
                    data-ocid={
                      item.label === "Company"
                        ? "nav.company_dropdown"
                        : item.label === "Devices"
                          ? "nav.devices_dropdown"
                          : undefined
                    }
                  >
                    {item.label}
                    <ChevronDown
                      className={cn(
                        "w-4 h-4 transition-transform",
                        expandedMobile === item.label ? "rotate-180" : "",
                      )}
                    />
                  </button>
                  {expandedMobile === item.label && (
                    <div className="bg-brand-muted pl-4">
                      {item.dropdown.map((sub) => (
                        <div key={sub.label}>
                          <Link
                            to={sub.href}
                            className="block px-4 py-2.5 text-sm text-foreground hover:text-brand"
                          >
                            {sub.label}
                          </Link>
                          {sub.subItems && (
                            <div className="pl-4 border-l-2 border-brand-light ml-4">
                              {sub.subItems.map((s) => (
                                <a
                                  key={s.label}
                                  href={s.href}
                                  className="block px-3 py-2 text-xs text-muted-foreground hover:text-brand"
                                >
                                  {s.label}
                                </a>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  to={item.href}
                  className="block px-4 py-3 text-sm font-medium text-foreground hover:text-brand hover:bg-brand-muted"
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
        </div>
      )}
    </header>
  );
}
