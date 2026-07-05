import { motion } from "framer-motion";
import { Coffee, Flame, Hand, Sparkles } from "lucide-react";
import { EthiopianCross } from "./EthiopianMotif";

const rituals = [
  {
    icon: Coffee,
    title: "Buna & Conversation",
    amharic: "ቡና",
    text: "Every appointment begins the Ethiopian way — with a freshly brewed buna, served in a handleless finjal. Take a seat, take a breath.",
  },
  {
    icon: Flame,
    title: "Itan & Tradition",
    amharic: "እሳት",
    text: "Our hot towel ritual echoes the Ethiopian itan — frankincense smoke, steaming towels, and the unhurried pace of craft.",
  },
  {
    icon: Hand,
    title: "A Deliberate Touch",
    amharic: "እጅ",
    text: "Twelve years of muscle memory, applied with a hand that knows when to lead and when to listen. This is what one barber, focused, can do.",
  },
  {
    icon: Sparkles,
    title: "Tibeb Finish",
    amharic: "ጥበብ",
    text: "We finish every cut the way a weaver finishes a tibeb — with a small, considered detail that elevates everything that came before it.",
  },
];

export default function Heritage() {
  return (
    <section
      id="heritage"
      className="relative py-20 sm:py-24 lg:py-32 overflow-hidden bg-charcoal/30"
    >
      {/* Top divider */}
      <div className="absolute top-0 left-0 right-0 h-px divider-gold" />

      {/* Background lattice */}
      <div className="absolute inset-0 habesha-lattice opacity-50 pointer-events-none" />

      {/* Warm corner glows */}
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-berbere/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-gold/10 blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center mb-4 sm:mb-5"
          >
            <EthiopianCross size={32} animated className="text-gold" />
          </motion.div>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="inline-block text-xs font-semibold uppercase tracking-[0.3em] text-gold mb-3 sm:mb-4"
          >
            The Ambachew Ritual
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="font-serif text-3xl sm:text-4xl lg:text-6xl text-soft-white leading-[1.1]"
          >
            Rooted in Habesha
            <br />
            <span className="gold-gradient italic">tradition.</span>
          </motion.h2>
        </div>

        {/* Ritual grid */}
        <div className="mt-14 sm:mt-16 grid sm:grid-cols-2 gap-4 sm:gap-5">
          {rituals.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="group relative"
            >
              <div className="relative h-full rounded-3xl glass overflow-hidden p-6 sm:p-8 transition-all duration-500 hover:border-gold/40 hover:-translate-y-1">
                {/* Decorative number / Amharic label corner */}
                <div className="absolute top-5 right-5 sm:top-6 sm:right-6 font-ethiopic text-2xl sm:text-3xl text-gold/15 group-hover:text-gold/30 transition-colors">
                  {r.amharic}
                </div>

                <div className="relative flex items-start gap-4 sm:gap-5">
                  <div className="relative flex-shrink-0">
                    <div className="absolute inset-0 gold-bg-gradient blur-md opacity-30 group-hover:opacity-60 transition-opacity" />
                    <div className="relative flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl gold-bg-gradient">
                      <r.icon
                        className="h-5 w-5 sm:h-6 sm:w-6 text-matte-black"
                        strokeWidth={2.2}
                      />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-serif text-xl sm:text-2xl text-soft-white">
                      {r.title}
                    </h3>
                    <p className="mt-2 text-soft-gray text-sm leading-relaxed">
                      {r.text}
                    </p>
                  </div>
                </div>

                {/* Bottom kemis stripe accent */}
                <div className="absolute bottom-0 left-0 right-0 kemis-stripe h-[2px] opacity-30 group-hover:opacity-70 transition-opacity" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quote banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-12 sm:mt-16 relative rounded-3xl overflow-hidden"
        >
          <div className="absolute inset-0 gold-bg-gradient opacity-[0.06]" />
          <div className="absolute inset-0 bunna-gradient opacity-10" />
          <div className="relative rounded-3xl border border-gold/20 p-8 sm:p-12 text-center">
            <p className="font-ethiopic text-lg sm:text-xl text-gold/90 leading-relaxed">
              "ጥበብ በትዕግስት ይገኛል።"
            </p>
            <p className="mt-3 text-soft-white font-serif text-xl sm:text-2xl italic">
              "Mastery is found in patience."
            </p>
            <p className="mt-4 text-[10px] sm:text-xs uppercase tracking-[0.3em] text-soft-gray">
              — Ethiopian Proverb
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
