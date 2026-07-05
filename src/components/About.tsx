import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Award, Shield, Heart, Sparkles, Quote } from "lucide-react";
import { OWNER } from "../api/api";
import { CulturalDivider, KemisAccent } from "./EthiopianMotif";

function Counter({
  end,
  suffix = "",
  duration = 2,
}: {
  end: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const steps = 60;
    const inc = end / steps;
    const interval = (duration * 1000) / steps;
    const id = setInterval(() => {
      start += inc;
      if (start >= end) {
        setValue(end);
        clearInterval(id);
      } else {
        setValue(Math.floor(start));
      }
    }, interval);
    return () => clearInterval(id);
  }, [inView, end, duration]);

  return (
    <span ref={ref}>
      {value.toLocaleString()}
      {suffix}
    </span>
  );
}

const stats = [
  { value: 12, suffix: "+", label: "Years of Experience" },
  { value: 1200, suffix: "+", label: "Happy Clients" },
  { value: 1, suffix: "", label: "Barber, Always" },
  { value: 5, suffix: "★", label: "Average Rating" },
];

const values = [
  {
    icon: Award,
    title: "Master Craftsmanship",
    text: "A decade of apprenticeship and a relentless eye for proportion, line, and finish.",
  },
  {
    icon: Shield,
    title: "Immaculate Hygiene",
    text: "Sterilized tools, single-use products, and a studio kept to clinical standards.",
  },
  {
    icon: Heart,
    title: "Personal Attention",
    text: "A single chair means every appointment is yours — no rush, no distractions.",
  },
  {
    icon: Sparkles,
    title: "Premium Products",
    text: "Hand-picked, salon-grade brands that protect your hair and elevate the result.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative py-20 sm:py-24 lg:py-32 overflow-hidden"
    >
      <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-gold/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-gold/5 blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Owner spotlight — mobile-first vertical card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mb-14 sm:mb-20 rounded-3xl glass-strong overflow-hidden"
        >
          <div className="grid md:grid-cols-2 gap-0">
            <div className="relative aspect-[4/5] md:aspect-auto md:min-h-[480px] overflow-hidden">
              <img
                src={OWNER.photoUrl}
                alt={OWNER.name}
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-matte-black via-matte-black/30 to-transparent md:bg-gradient-to-r" />
              <div className="absolute bottom-5 left-5 right-5 md:hidden">
                <p className="text-[10px] uppercase tracking-widest text-gold">
                  {OWNER.title}
                </p>
                <p className="font-serif text-3xl text-soft-white mt-1">
                  {OWNER.name}
                </p>
              </div>
            </div>
            <div className="p-7 sm:p-10 lg:p-14 flex flex-col justify-center">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.3em] text-gold mb-4">
                Meet the Owner
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-soft-white leading-[1.1]">
                One barber.
                <br />
                <span className="gold-gradient italic">One obsession.</span>
              </h2>
              <KemisAccent className="mb-5" />
              <p className="text-soft-gray leading-relaxed text-base sm:text-lg">
                {OWNER.bio}
              </p>
              <p className="mt-3 text-soft-gray leading-relaxed">
                After a decade of cutting in some of the city's most respected
                studios, {OWNER.name} opened the studio with a simple idea: do
                fewer things, but do them perfectly. No team to manage, no
                rookies learning on your hair — just one master barber, one
                chair, and a level of care you can feel from the first cut.
              </p>
              <div className="mt-7 flex items-start gap-3 rounded-2xl bg-white/[0.03] border border-gold/15 p-4 sm:p-5">
                <Quote className="h-5 w-5 text-gold flex-shrink-0 mt-0.5" />
                <p className="text-sm sm:text-base text-soft-white italic">
                  "When you book {OWNER.name}, you get me. Every cut, every
                  shave, every time."
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Values + Stats */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image collage */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative order-2 lg:order-1"
          >
            <div className="grid grid-cols-12 gap-3 sm:gap-4">
              <div className="col-span-7 space-y-3 sm:space-y-4">
                <div className="relative overflow-hidden rounded-3xl aspect-[3/4] group">
                  <img
                    src="https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=800&h=1000&fit=crop&q=80"
                    alt="Ambachew at work"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-matte-black/60 to-transparent" />
                </div>
              </div>
              <div className="col-span-5 space-y-3 sm:space-y-4 pt-8 sm:pt-12">
                <div className="relative overflow-hidden rounded-3xl aspect-square group">
                  <img
                    src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=500&h=500&fit=crop&q=80"
                    alt="Barber tools"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
                <div className="relative overflow-hidden rounded-3xl aspect-square group">
                  <img
                    src="https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=500&h=500&fit=crop&q=80"
                    alt="Studio details"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute -bottom-5 -left-3 sm:-bottom-6 sm:-left-6 glass-strong rounded-2xl p-4 sm:p-5 shadow-2xl"
            >
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl gold-bg-gradient">
                  <Award className="h-4 w-4 sm:h-5 sm:w-5 text-matte-black" strokeWidth={2.5} />
                </div>
                <div>
                  <p className="font-serif text-lg sm:text-2xl text-soft-white leading-none">
                    Award
                  </p>
                  <p className="text-[10px] sm:text-xs uppercase tracking-widest text-gold mt-1">
                    Best New Studio 2024
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.3em] text-gold mb-4">
              The Philosophy
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-soft-white leading-[1.1]">
              Craft over volume.
              <br />
              <span className="gold-gradient italic">Always.</span>
            </h2>
            <p className="mt-5 text-soft-gray text-base sm:text-lg leading-relaxed">
              Most shops try to do it all. We do the opposite. Kemekem is a
              single-chair studio with a single rule: every client leaves
              looking — and feeling — like the best version of themselves.
            </p>
            <p className="mt-4 text-soft-gray leading-relaxed">
              That means fewer appointments per day, longer sessions, and
              time for the kind of conversation that turns a haircut into a
              ritual.
            </p>

            {/* Cultural divider */}
            <div className="mt-8">
              <CulturalDivider label="The Pillars" amharic="ዓምዶች" />
            </div>

            {/* Values */}
            <div className="mt-2 grid sm:grid-cols-2 gap-3 sm:gap-4">
              {values.map((v, i) => (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="group rounded-2xl glass p-4 sm:p-5 transition-all duration-300 hover:border-gold/40 hover:-translate-y-1"
                >
                  <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg gold-bg-gradient mb-3 sm:mb-4 transition-transform group-hover:scale-110">
                    <v.icon className="h-4 w-4 sm:h-4.5 sm:w-4.5 text-matte-black" strokeWidth={2.5} />
                  </div>
                  <h3 className="font-serif text-base sm:text-lg text-soft-white">
                    {v.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-soft-gray mt-1.5 leading-relaxed">
                    {v.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="mt-20 sm:mt-24 relative rounded-3xl glass overflow-hidden">
          <div className="absolute inset-0 gold-bg-gradient opacity-[0.03]" />
          <div className="relative grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/5">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="p-6 sm:p-8 lg:p-10 text-center"
              >
                <p className="font-serif text-3xl sm:text-4xl lg:text-5xl text-soft-white">
                  <Counter end={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-[10px] sm:text-xs uppercase tracking-[0.18em] sm:tracking-[0.25em] text-soft-gray">
                  {s.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
