import { motion } from "framer-motion";
import { Scissors, ArrowRight, AtSign, Globe, Send, MapPin, Phone, Mail } from "lucide-react";
import { BRAND, OWNER } from "../api/api";

const links = {
  "Quick Links": [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Studio", href: "#team" },
    { label: "Gallery", href: "#gallery" },
  ],
  Support: [
    { label: "Book Online", href: "#booking" },
    { label: "Contact", href: "#contact" },
    { label: "FAQ", href: "#faq" },
    { label: "Gift Cards", href: "#" },
    { label: "Careers", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-matte-black overflow-hidden">
      <div className="absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-gold/5 blur-3xl pointer-events-none" />

      <div className="relative">
        {/* CTA strip */}
        <div className="border-b border-white/5">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 sm:gap-6"
            >
              <div>
                <p className="text-[10px] sm:text-xs uppercase tracking-widest text-gold mb-2">
                  Ready when you are
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-soft-white">
                  Your seat is waiting.
                </h3>
              </div>
              <a
                href="#booking"
                className="group inline-flex items-center gap-2 rounded-full gold-bg-gradient px-6 sm:px-7 py-3 sm:py-3.5 text-sm font-semibold text-matte-black shadow-lg shadow-gold/20 hover:shadow-gold/40 transition-all w-full sm:w-auto justify-center"
              >
                Book at {BRAND}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </motion.div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
          <div className="grid grid-cols-2 lg:grid-cols-12 gap-10">
            {/* Brand */}
            <div className="col-span-2 lg:col-span-5">
              <a href="#home" className="flex items-center gap-3 group">
                <div className="relative">
                  <div className="absolute inset-0 gold-bg-gradient blur-md opacity-40 group-hover:opacity-70 transition-opacity" />
                  <div className="relative flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl gold-bg-gradient">
                    <Scissors
                      className="h-4 w-4 sm:h-5 sm:w-5 text-matte-black"
                      strokeWidth={2.5}
                    />
                  </div>
                </div>
                <div className="flex flex-col leading-none">
                  <span className="font-serif text-xl sm:text-2xl font-semibold tracking-wide text-soft-white">
                    {BRAND}
                  </span>
                  <span className="flex items-center gap-1.5 text-[9px] sm:text-[11px] uppercase tracking-[0.25em] sm:tracking-[0.3em] text-gold mt-1">
                    <span>Barbershop · Est. 2014</span>
                  </span>
                  <span className="font-ethiopic text-[10px] sm:text-xs normal-case tracking-normal text-soft-gray mt-1">
                    ኬሜኬም ፀጉር ቤት
                  </span>
                </div>
              </a>
              <p className="mt-5 sm:mt-6 text-soft-gray leading-relaxed text-sm max-w-md">
                A private barbershop owned and operated by {OWNER.name}. One
                chair, one barber, and a decade of craft focused entirely on
                you.
              </p>

              <div className="mt-6 sm:mt-8 space-y-2.5 sm:space-y-3">
                <FooterDetail icon={MapPin} text="Bole Road, Addis Ababa" />
                <FooterDetail icon={Phone} text="+251 91 234 5678" />
                <FooterDetail icon={Mail} text="hello@kemekem.et" />
              </div>

              <div className="mt-6 sm:mt-8 flex items-center gap-2">
                <a
                  href="#"
                  aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-xl glass text-soft-white hover:text-gold hover:border-gold/50 transition-all"
                >
                  <AtSign className="h-4 w-4" />
                </a>
                <a
                  href="#"
                  aria-label="Facebook"
                  className="flex h-10 w-10 items-center justify-center rounded-xl glass text-soft-white hover:text-gold hover:border-gold/50 transition-all"
                >
                  <Globe className="h-4 w-4" />
                </a>
                <a
                  href="#"
                  aria-label="Twitter"
                  className="flex h-10 w-10 items-center justify-center rounded-xl glass text-soft-white hover:text-gold hover:border-gold/50 transition-all"
                >
                  <Send className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Links */}
            {Object.entries(links).map(([title, items]) => (
              <div key={title} className="col-span-1 lg:col-span-2">
                <p className="text-[10px] sm:text-xs uppercase tracking-widest text-gold font-semibold">
                  {title}
                </p>
                <ul className="mt-4 sm:mt-5 space-y-2.5 sm:space-y-3">
                  {items.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        className="text-sm text-soft-gray hover:text-soft-white transition-colors inline-flex items-center gap-1.5 group"
                      >
                        <span className="h-px w-3 bg-gold opacity-0 group-hover:opacity-100 group-hover:w-5 transition-all" />
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Newsletter + hours */}
            <div className="col-span-2 lg:col-span-3">
              <p className="text-[10px] sm:text-xs uppercase tracking-widest text-gold font-semibold">
                Newsletter
              </p>
              <p className="mt-4 sm:mt-5 text-soft-gray text-sm leading-relaxed">
                Style notes, openings, and members-only offers. No spam, ever.
              </p>
              <form
                onSubmit={(e) => e.preventDefault()}
                className="mt-4 sm:mt-5 flex items-center gap-2"
              >
                <input
                  type="email"
                  placeholder="you@email.com"
                  className="flex-1 min-w-0 rounded-full bg-white/5 border border-white/10 px-4 py-3 text-sm text-soft-white placeholder-soft-gray/50 focus:outline-none focus:border-gold/60 transition-all"
                />
                <button
                  type="submit"
                  className="flex h-11 w-11 items-center justify-center rounded-full gold-bg-gradient text-matte-black hover:shadow-lg hover:shadow-gold/30 transition-all flex-shrink-0"
                  aria-label="Subscribe"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>

              <div className="mt-5 sm:mt-6 rounded-2xl glass p-3.5 sm:p-4">
                <p className="text-[10px] uppercase tracking-widest text-gold">
                  Hours
                </p>
                <div className="mt-2 space-y-1.5 text-xs sm:text-sm text-soft-gray">
                  <div className="flex justify-between gap-2">
                    <span>Tue – Fri</span>
                    <span className="text-soft-white">9:00 – 20:00</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span>Sat – Sun</span>
                    <span className="text-soft-white">10:00 – 18:00</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span>Monday</span>
                    <span className="text-soft-gray/60">Closed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 sm:py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-[10px] sm:text-xs text-soft-gray text-center sm:text-left">
              © {new Date().getFullYear()} {BRAND} Barbershop. All rights
              reserved.
            </p>
            <div className="flex items-center gap-4 sm:gap-5 text-[10px] sm:text-xs text-soft-gray">
              <a href="#" className="hover:text-soft-white transition-colors">
                Privacy
              </a>
              <a href="#" className="hover:text-soft-white transition-colors">
                Terms
              </a>
              <a href="#" className="hover:text-soft-white transition-colors">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterDetail({
  icon: Icon,
  text,
}: {
  icon: any;
  text: string;
}) {
  return (
    <div className="flex items-center gap-3 text-xs sm:text-sm text-soft-gray">
      <div className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-white/5 text-gold flex-shrink-0">
        <Icon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
      </div>
      <span className="truncate">{text}</span>
    </div>
  );
}
