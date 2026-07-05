import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "James Whitfield",
    role: "Creative Director",
    photo:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=faces",
    rating: 5,
    text: "The best barbershop experience I've had. You can tell Ambachew is the only barber — every detail is dialed in, and the atmosphere feels personal, not transactional.",
  },
  {
    name: "Daniel Russo",
    role: "Architect",
    photo:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&h=200&fit=crop&crop=faces",
    rating: 5,
    text: "I moved across town but I still make the drive. Ambachew understands exactly what I want before I even sit down. Worth every penny.",
  },
  {
    name: "Aiden Park",
    role: "Software Engineer",
    photo:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=faces",
    rating: 5,
    text: "Premium from start to finish. The hot towel shave ritual is something I now look forward to every month. Truly a five-star experience.",
  },
  {
    name: "Liam Bennett",
    role: "Investment Banker",
    photo:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=faces",
    rating: 5,
    text: "Ambachew has completely redefined what a barbershop can be. Clean, calm, and incredibly skilled. I recommend it to every colleague.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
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
            Client Words
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl lg:text-6xl text-soft-white leading-[1.1]"
          >
            Trusted by those
            <br />
            <span className="gold-gradient italic">who notice detail.</span>
          </motion.h2>
        </div>

        <div className="mt-12 sm:mt-16 grid md:grid-cols-2 gap-4 sm:gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="group relative"
            >
              <div className="relative h-full rounded-3xl glass p-6 sm:p-8 transition-all duration-500 hover:border-gold/40 hover:-translate-y-1">
                <Quote className="absolute top-5 right-5 sm:top-6 sm:right-6 h-7 w-7 sm:h-8 sm:w-8 text-gold/20" />

                <div className="flex items-center gap-1 mb-4 sm:mb-5">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star
                      key={j}
                      className="h-3.5 w-3.5 sm:h-4 sm:w-4 fill-gold text-gold"
                    />
                  ))}
                </div>

                <p className="text-soft-white/90 leading-relaxed text-sm sm:text-base">
                  "{t.text}"
                </p>

                <div className="mt-6 sm:mt-8 flex items-center gap-3 sm:gap-4 pt-5 sm:pt-6 border-t border-white/5">
                  <img
                    src={t.photo}
                    alt={t.name}
                    className="h-10 w-10 sm:h-12 sm:w-12 rounded-full object-cover ring-2 ring-gold/20"
                    loading="lazy"
                  />
                  <div>
                    <p className="font-serif text-base sm:text-lg text-soft-white leading-none">
                      {t.name}
                    </p>
                    <p className="text-[10px] sm:text-xs uppercase tracking-widest text-gold mt-1 sm:mt-1.5">
                      {t.role}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
