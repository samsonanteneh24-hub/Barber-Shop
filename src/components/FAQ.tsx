import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { OWNER } from "../api/api";

const faqs = [
  {
    q: "Do I need an appointment or do you accept walk-ins?",
    a: `Appointments are strongly recommended — ${OWNER.name}'s is a one-chair studio, so slots fill quickly. That said, you're welcome to walk in; if the chair is open, you're in.`,
  },
  {
    q: "Will I always get the same barber?",
    a: `Yes. Always. ${OWNER.name} is the owner and the only barber at the studio. When you book, you book ${OWNER.name}.`,
  },
  {
    q: "What is your cancellation policy?",
    a: "We ask for at least 24 hours notice for cancellations or reschedules. Late cancellations may incur a 50% service fee.",
  },
  {
    q: "Do you offer services for children?",
    a: "Yes — we have a dedicated Kids Haircut service for clients aged 12 and under. Patient, gentle, and great with younger guests.",
  },
  {
    q: "What products do you use?",
    a: "We work exclusively with premium, salon-grade brands selected for performance and ingredient quality. All products are available for purchase in-studio.",
  },
  {
    q: "Is parking available?",
    a: "Yes, we offer complimentary client parking directly behind the building. Street parking is also readily available.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-20 sm:py-24 lg:py-32">
      <div className="absolute top-0 left-0 right-0 h-px divider-gold" />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-xs font-semibold uppercase tracking-[0.3em] text-gold mb-3 sm:mb-4"
          >
            FAQ
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl lg:text-6xl text-soft-white leading-[1.1]"
          >
            Questions,{" "}
            <span className="gold-gradient italic">answered.</span>
          </motion.h2>
        </div>

        <div className="mt-12 sm:mt-14 space-y-2.5 sm:space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={f.q}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.05, duration: 0.5 }}
                className={`rounded-2xl border transition-all ${
                  isOpen
                    ? "border-gold/40 bg-white/[0.04]"
                    : "border-white/10 bg-white/[0.02] hover:border-white/20"
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex items-center justify-between w-full text-left p-4 sm:p-6 active:bg-white/[0.02]"
                >
                  <span className="font-serif text-base sm:text-lg lg:text-xl text-soft-white pr-4">
                    {f.q}
                  </span>
                  <div
                    className={`flex-shrink-0 flex h-9 w-9 items-center justify-center rounded-full transition-all ${
                      isOpen
                        ? "gold-bg-gradient text-matte-black"
                        : "bg-white/5 text-soft-white"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" strokeWidth={2.5} />
                    ) : (
                      <Plus className="h-4 w-4" strokeWidth={2.5} />
                    )}
                  </div>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 sm:px-6 pb-4 sm:pb-6 text-soft-gray text-sm sm:text-base leading-relaxed">
                        {f.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
