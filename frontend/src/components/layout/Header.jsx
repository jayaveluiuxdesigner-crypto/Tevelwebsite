import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, ChevronDown } from "lucide-react";
import { PRIMARY_NAV, SECONDARY_NAV, LOGO_WHITE } from "@/data/nav";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

function MegaMenu({ item, open }) {
  if (!item.columns) return null;
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          className="absolute left-0 top-full pt-3"
        >
          <div
            data-testid={`mega-menu-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
            className="w-[520px] rounded-xl border border-white/10 bg-navy/95 p-5 shadow-2xl backdrop-blur-2xl"
          >
            <div className={`grid gap-5 ${item.columns.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}>
              {item.columns.map((col) => (
                <div key={col.heading}>
                  <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-cyan">
                    {col.heading}
                  </p>
                  <ul className="space-y-1">
                    {col.items.map((sub) => (
                      <li key={sub.label}>
                        <Link
                          to={sub.to}
                          className="block rounded-md px-3 py-2 transition-colors hover:bg-white/5"
                        >
                          <span className="block text-sm font-medium text-white hover:text-cyan">
                            {sub.label}
                          </span>
                          {sub.desc && (
                            <span className="block text-xs text-gray-400">{sub.desc}</span>
                          )}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [location.pathname]);

  return (
    <header
      data-testid="site-header"
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-white/10 bg-navy/85 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      {/* top strip */}
      <div className="hidden border-b border-white/5 bg-navy/40 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5 text-xs text-gray-400">
          <span className="font-mono tracking-wide">ISO 27001 Certified · CERT-In Empanelled</span>
          <div className="flex items-center gap-5">
            {SECONDARY_NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                data-testid={`secondary-nav-${n.label.toLowerCase().replace(/\s+/g, "-")}`}
                className="transition-colors hover:text-cyan"
              >
                {n.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" data-testid="logo-link" className="flex items-center">
          <img src={LOGO_WHITE} alt="Tevel Cyber Corps" className="h-9 w-auto" />
        </Link>

        <nav className="hidden items-center gap-1 xl:flex">
          {PRIMARY_NAV.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => setHovered(item.label)}
              onMouseLeave={() => setHovered(null)}
            >
              <Link
                to={item.to}
                data-testid={`primary-nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-gray-200 transition-colors hover:text-cyan"
              >
                {item.label}
                {item.columns && <ChevronDown className="h-3.5 w-3.5 opacity-60" />}
              </Link>
              <MegaMenu item={item} open={hovered === item.label} />
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            asChild
            data-testid="header-cta-button"
            className="hidden rounded-full bg-electric px-5 font-semibold text-white shadow-[0_0_18px_rgba(15,117,188,0.35)] hover:bg-cyan hover:text-navy transition-all md:inline-flex"
          >
            <Link to="/contact">Get Assessment</Link>
          </Button>

          {/* Mobile */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button
                data-testid="mobile-menu-trigger"
                className="rounded-md p-2 text-white xl:hidden"
                aria-label="Open menu"
              >
                <Menu className="h-6 w-6" />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-full max-w-sm overflow-y-auto border-l border-white/10 bg-navy p-0 text-white"
            >
              <SheetHeader className="border-b border-white/10 p-5">
                <SheetTitle className="text-left">
                  <img src={LOGO_WHITE} alt="Tevel" className="h-8 w-auto" />
                </SheetTitle>
              </SheetHeader>
              <div className="p-4">
                <Accordion type="single" collapsible className="w-full">
                  {PRIMARY_NAV.map((item) =>
                    item.columns ? (
                      <AccordionItem key={item.label} value={item.label} className="border-white/10">
                        <AccordionTrigger
                          data-testid={`mobile-nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                          className="text-sm font-medium text-gray-100 hover:text-cyan hover:no-underline"
                        >
                          {item.label}
                        </AccordionTrigger>
                        <AccordionContent>
                          <div className="space-y-1 pl-2">
                            <Link to={item.to} className="block py-2 text-sm text-cyan">
                              Overview →
                            </Link>
                            {item.columns.flatMap((c) => c.items).map((sub) => (
                              <Link
                                key={sub.label}
                                to={sub.to}
                                className="block py-2 text-sm text-gray-300 hover:text-white"
                              >
                                {sub.label}
                              </Link>
                            ))}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    ) : (
                      <Link
                        key={item.label}
                        to={item.to}
                        data-testid={`mobile-nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                        className="block border-b border-white/10 py-4 text-sm font-medium text-gray-100 hover:text-cyan"
                      >
                        {item.label}
                      </Link>
                    )
                  )}
                </Accordion>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  {SECONDARY_NAV.map((n) => (
                    <Link
                      key={n.to}
                      to={n.to}
                      className="rounded-md bg-white/5 px-3 py-2 text-sm text-gray-200 hover:text-cyan"
                    >
                      {n.label}
                    </Link>
                  ))}
                </div>

                <Button
                  asChild
                  className="mt-5 w-full rounded-full bg-electric font-semibold text-white hover:bg-cyan hover:text-navy"
                >
                  <Link to="/contact">Get Your Security Assessment</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
