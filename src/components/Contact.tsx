import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, AtSign, Globe, Send, ArrowRight } from "lucide-react";
import { OWNER } from "../api/api";

const details = [
  {
    icon: MapPin,
    label: "Visit",
    primary: "Bole Road, Friendship Heights",
    secondary: "Addis Ababa, Ethiopia",
  },
  {
    icon: Phone,
    label: "Call",
    primary: "+251 91 234 5678",
    secondary: "Tue – Sun, 9am – 7pm",
  },
  {
    icon: Mail,
    label: "Email",
    primary: "hello@kemekem.et",
    secondary: "We reply within 24 hours",
  },
  {
    icon: Clock,
    label: "Hours",
    primary: "Tue – Fri: 9:00 – 20:00",
    secondary: "Sat – Sun: 10:00 – 18:00",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-20 sm:py-24 lg:py-32 bg-charcoal/30"
    >
      <div className="absolute top-0 left-0 right-0 h-px divider-gold" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-xs font-semibold uppercase tracking-[0.3em] text-gold mb-3 sm:mb-4"
          >
            Get in Touch
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl lg:text-6xl text-soft-white leading-[1.1]"
          >
            Come say{" "}
            <span className="gold-gradient italic">hello.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 font-ethiopic text-base sm:text-lg text-gold/80"
          >
            እንኳን ደህና መጡ
          </motion.p>
        </div>

        {/* Info Cards */}
        <div className="mt-12 sm:mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {details.map((d, i) => (
            <motion.div
              key={d.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group rounded-2xl glass p-5 sm:p-6 transition-all duration-500 hover:border-gold/40 hover:-translate-y-1"
            >
              <div className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl gold-bg-gradient mb-4 sm:mb-5 transition-transform group-hover:scale-110">
                <d.icon className="h-4 w-4 sm:h-5 sm:w-5 text-matte-black" strokeWidth={2.5} />
              </div>
              <p className="text-[10px] sm:text-xs uppercase tracking-widest text-gold">
                {d.label}
              </p>
              <p className="font-serif text-base sm:text-lg text-soft-white mt-1.5">
                {d.primary}
              </p>
              <p className="text-xs sm:text-sm text-soft-gray mt-1">
                {d.secondary}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Map & Social */}
        <div className="mt-8 sm:mt-10 grid lg:grid-cols-3 gap-5 sm:gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 relative overflow-hidden rounded-3xl border border-white/10 aspect-[16/10] lg:aspect-auto lg:min-h-[400px]"
          >
            <div className="absolute inset-0 bg-[#1a1a1a]">
              <svg
                viewBox="0 0 800 500"
                className="w-full h-full opacity-60"
                preserveAspectRatio="xMidYMid slice"
              >
                <defs>
                  <pattern
                    id="grid"
                    width="40"
                    height="40"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 40 0 L 0 0 0 40"
                      fill="none"
                      stroke="#2a2a2a"
                      strokeWidth="0.5"
                    />
                  </pattern>
                  <linearGradient id="street" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#C8A14A" stopOpacity="0.15" />
                    <stop offset="100%" stopColor="#C8A14A" stopOpacity="0.05" />
                  </linearGradient>
                </defs>
                <rect width="800" height="500" fill="url(#grid)" />
                <path
                  d="M 0 200 L 800 220"
                  stroke="url(#street)"
                  strokeWidth="14"
                  fill="none"
                />
                <path
                  d="M 380 0 L 400 500"
                  stroke="url(#street)"
                  strokeWidth="14"
                  fill="none"
                />
                <path
                  d="M 0 350 L 800 340"
                  stroke="#2a2a2a"
                  strokeWidth="6"
                  fill="none"
                />
                <path
                  d="M 150 0 L 160 500"
                  stroke="#2a2a2a"
                  strokeWidth="6"
                  fill="none"
                />
                <path
                  d="M 600 0 L 620 500"
                  stroke="#2a2a2a"
                  strokeWidth="6"
                  fill="none"
                />
                <rect x="50" y="50" width="100" height="120" fill="#1e1e1e" />
                <rect x="170" y="40" width="180" height="130" fill="#1e1e1e" />
                <rect x="420" y="50" width="160" height="120" fill="#1e1e1e" />
                <rect x="640" y="40" width="130" height="140" fill="#1e1e1e" />
                <rect x="50" y="240" width="100" height="80" fill="#1e1e1e" />
                <rect x="170" y="240" width="180" height="80" fill="#1e1e1e" />
                <rect x="420" y="240" width="160" height="80" fill="#1e1e1e" />
                <rect x="640" y="240" width="130" height="80" fill="#1e1e1e" />
                <rect x="50" y="370" width="100" height="100" fill="#1e1e1e" />
                <rect x="170" y="370" width="180" height="100" fill="#1e1e1e" />
                <rect x="420" y="370" width="160" height="100" fill="#1e1e1e" />
                <rect x="640" y="370" width="130" height="100" fill="#1e1e1e" />
              </svg>

              {/* Pin */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full">
                <div className="relative">
                  <div className="absolute inset-0 gold-bg-gradient rounded-full blur-2xl opacity-60 animate-pulse" />
                  <div className="relative flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full gold-bg-gradient shadow-2xl shadow-gold/40">
                    <MapPin
                      className="h-5 w-5 sm:h-6 sm:w-6 text-matte-black"
                      strokeWidth={2.5}
                    />
                  </div>
                </div>
              </div>

              {/* Map label */}
              <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-auto glass-strong rounded-2xl p-3.5 sm:p-4 max-w-xs">
                <p className="font-serif text-base sm:text-lg text-soft-white">
                  Kemekem Barbershop
                </p>
                <p className="text-[11px] sm:text-xs text-soft-gray mt-0.5">
                  Bole Road, Addis Ababa
                </p>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs uppercase tracking-widest text-gold mt-2.5 sm:mt-3 hover:gap-2.5 transition-all"
                >
                  Get Directions
                  <ArrowRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="rounded-3xl glass-strong p-6 sm:p-7 flex flex-col"
          >
            <p className="text-[10px] sm:text-xs uppercase tracking-widest text-gold mb-2">
              Follow Along
            </p>
            <h3 className="font-serif text-xl sm:text-2xl text-soft-white">
              {OWNER.name}'s journal
            </h3>
            <p className="text-xs sm:text-sm text-soft-gray mt-2.5 sm:mt-3 leading-relaxed">
              Behind-the-chair moments, style notes, and early access to
              openings.
            </p>

            <div className="mt-5 sm:mt-6 space-y-2.5 sm:space-y-3 flex-1">
              <SocialRow icon={AtSign} label="@kemekem.barbershop" sub="Instagram · 24k followers" />
              <SocialRow icon={Globe} label="facebook.com/kemekem" sub="Facebook · 12k followers" />
              <SocialRow icon={Send} label="@kemekem" sub="Twitter · 8k followers" />
            </div>

            <a
              href="#booking"
              className="mt-5 sm:mt-6 inline-flex items-center justify-center gap-2 rounded-full gold-bg-gradient px-5 py-3 text-sm font-semibold text-matte-black"
            >
              Book Your Visit
              <ArrowRight className="h-4 w-4" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SocialRow({
  icon: Icon,
  label,
  sub,
}: {
  icon: any;
  label: string;
  sub: string;
}) {
  return (
    <a
      href="#"
      className="group flex items-center gap-3 rounded-xl p-2.5 sm:p-3 border border-white/5 hover:border-gold/30 hover:bg-white/[0.03] transition-all active:scale-[0.99]"
    >
      <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg bg-white/5 text-gold group-hover:gold-bg-gradient group-hover:text-matte-black transition-all flex-shrink-0">
        <Icon className="h-4 w-4" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-soft-white truncate">{label}</p>
        <p className="text-[10px] sm:text-[11px] text-soft-gray truncate">{sub}</p>
      </div>
      <ArrowRight className="h-4 w-4 text-soft-gray group-hover:text-gold transition-colors flex-shrink-0" />
    </a>
  );
}
