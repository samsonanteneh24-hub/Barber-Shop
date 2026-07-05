import { motion } from "framer-motion";
import { ArrowRight, Calendar, Star, Sparkles } from "lucide-react";
import { OWNER } from "../api/api";
import { EthiopianCross } from "./EthiopianMotif";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] w-full overflow-hidden flex items-end sm:items-center pt-20 pb-10 sm:pt-24 sm:pb-16"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=1920&h=1080&fit=crop&q=80"
          alt="Kemekem Barbershop interior"
          className="h-full w-full object-cover scale-105"
          loading="eager"
        />
        {/* Overlays for readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-matte-black via-matte-black/85 to-matte-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-matte-black via-matte-black/30 to-matte-black/60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(200,161,74,0.18),transparent_60%)]" />
      </div>

      {/* Decorative grid lines + Ethiopian cross pattern */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, #C8A14A 1px, transparent 1px), linear-gradient(to bottom, #C8A14A 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />
      {/* Subtle Habesha lattice overlay */}
      <div className="absolute inset-0 habesha-lattice pointer-events-none" />

      {/* Mobile portrait accent (extra gold glow, hidden on sm+) */}
      <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-gold/20 blur-3xl pointer-events-none sm:hidden" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-8 max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="inline-flex items-center gap-2 sm:gap-2.5 rounded-full glass px-3.5 py-1.5 mb-5 sm:mb-8"
            >
              <Star className="h-3 w-3 fill-gold text-gold" />
              <span className="text-[10px] sm:text-xs font-medium tracking-[0.18em] sm:tracking-[0.2em] uppercase text-soft-white/90">
                One Barber · One Chair · One Promise
              </span>
              <span className="hidden sm:inline-block h-3 w-px bg-gold/40" />
              <span className="hidden sm:inline-block font-ethiopic text-xs text-gold/90">
                አንድ ፀጉር ቤት
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-serif text-[2.75rem] leading-[1.02] sm:text-6xl md:text-7xl lg:text-8xl font-medium tracking-tight text-balance"
            >
              Cut by{" "}
              <span className="gold-gradient italic">{OWNER.name}.</span>
              <br />
              <span className="text-soft-white">Always by him.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-5 sm:mt-7 text-base sm:text-lg md:text-xl text-soft-gray leading-relaxed max-w-xl"
            >
              A private barbershop where every cut, shave, and conversation
              is delivered personally by the owner. No rotating staff — just
              a decade of craft, focused on you.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4"
            >
              <a
                href="#booking"
                className="group relative inline-flex items-center justify-center gap-2.5 rounded-full gold-bg-gradient px-7 sm:px-8 py-3.5 sm:py-4 text-sm font-semibold text-matte-black shadow-xl shadow-gold/20 transition-all duration-300 hover:shadow-gold/40 hover:-translate-y-0.5 active:scale-[0.98]"
              >
                <Calendar className="h-4 w-4" strokeWidth={2.5} />
                <span>Book an Appointment</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  strokeWidth={2.5}
                />
              </a>
              <a
                href="#services"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-soft-white/15 bg-white/5 backdrop-blur px-7 sm:px-8 py-3.5 sm:py-4 text-sm font-semibold text-soft-white transition-all duration-300 hover:border-gold/60 hover:bg-white/10 hover:-translate-y-0.5 active:scale-[0.98]"
              >
                <span>View Services</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </motion.div>

            {/* Mobile-only "today's availability" pill (replaces desktop card) */}
            <motion.a
              href="#booking"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="mt-7 sm:hidden flex items-center justify-between gap-3 rounded-2xl glass-strong p-3.5"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl gold-bg-gradient">
                  <Sparkles className="h-4.5 w-4.5 text-matte-black" strokeWidth={2.5} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-soft-gray">
                    Today
                  </p>
                  <p className="text-sm text-soft-white font-medium">
                    6 slots open
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-gold/15 px-3 py-1.5 text-[10px] uppercase tracking-widest text-gold">
                See times
                <ArrowRight className="h-3 w-3" />
              </span>
            </motion.a>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
              className="mt-8 sm:mt-14 flex flex-wrap items-center gap-x-8 sm:gap-x-10 gap-y-4"
            >
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[
                    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=faces",
                    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=faces",
                    "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=80&h=80&fit=crop&faces",
                    "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=80&h=80&fit=crop&crop=faces",
                  ].map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt=""
                      className="h-8 w-8 sm:h-9 sm:w-9 rounded-full border-2 border-matte-black object-cover"
                      loading="lazy"
                    />
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-3 w-3 sm:h-3.5 sm:w-3.5 fill-gold text-gold"
                      />
                    ))}
                  </div>
                  <p className="text-[10px] sm:text-xs text-soft-gray mt-0.5">
                    5.0 · 1,200+ reviews
                  </p>
                </div>
              </div>
              <div className="h-8 w-px bg-white/10 hidden sm:block" />
              <div>
                <p className="text-xl sm:text-2xl font-serif text-soft-white">
                  12+
                </p>
                <p className="text-[10px] sm:text-xs uppercase tracking-widest text-soft-gray">
                  Years of Craft
                </p>
              </div>
              <div className="h-8 w-px bg-white/10 hidden sm:block" />
              <div>
                <p className="text-xl sm:text-2xl font-serif text-soft-white">
                  1
                </p>
                <p className="text-[10px] sm:text-xs uppercase tracking-widest text-soft-gray">
                  Barber, Always
                </p>
              </div>
            </motion.div>
          </div>

          {/* Floating card — desktop only */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="hidden lg:block lg:col-span-4"
          >
            <div className="relative">
              <div className="absolute -inset-4 gold-bg-gradient rounded-3xl blur-2xl opacity-20 animate-float" />
              <div className="relative glass-strong rounded-3xl p-6 shadow-2xl">
                <div className="flex items-center gap-3 pb-5 border-b border-white/5">
                  <img
                    src={OWNER.photoUrl}
                    alt={OWNER.name}
                    className="h-12 w-12 rounded-2xl object-cover ring-2 ring-gold/30"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] uppercase tracking-widest text-gold">
                      Today with
                    </p>
                    <p className="font-serif text-xl text-soft-white leading-tight">
                      {OWNER.name}
                    </p>
                  </div>
                  <EthiopianCross size={22} className="text-gold/70 flex-shrink-0" />
                </div>

                <div className="mt-5 mb-3 flex items-center justify-between">
                  <p className="text-xs uppercase tracking-widest text-soft-gray">
                    Available Times
                  </p>
                  <p className="text-xs text-gold font-semibold">6 open</p>
                </div>

                <div className="space-y-2">
                  {["09:00", "11:15", "13:45", "15:15", "17:30"].map(
                    (time, i) => (
                      <div
                        key={time}
                        className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-3 border border-white/5 hover:border-gold/30 transition-colors"
                      >
                        <span className="text-sm font-medium text-soft-white">
                          {time}
                        </span>
                        <span
                          className={`text-[10px] uppercase tracking-widest ${
                            i === 2 ? "text-gold" : "text-soft-gray"
                          }`}
                        >
                          {i === 2 ? "Filling fast" : "Available"}
                        </span>
                      </div>
                    )
                  )}
                </div>
                <a
                  href="#booking"
                  className="mt-5 flex items-center justify-center gap-2 w-full rounded-xl gold-bg-gradient py-3 text-sm font-semibold text-matte-black"
                >
                  Reserve Your Slot
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator (desktop only) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-soft-gray">
          Scroll
        </span>
        <div className="h-10 w-px bg-gradient-to-b from-gold to-transparent" />
      </motion.div>
    </section>
  );
}
