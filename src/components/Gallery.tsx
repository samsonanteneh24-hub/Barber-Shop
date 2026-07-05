import { motion } from "framer-motion";
import { useState } from "react";
import { X } from "lucide-react";

const images = [
  {
    src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&h=1000&fit=crop",
    alt: "Signature haircut",
    span: "row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=800&h=600&fit=crop",
    alt: "Classic tools",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=800&h=600&fit=crop",
    alt: "Hot towel close-up",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=800&h=1000&fit=crop",
    alt: "Studio interior",
    span: "row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&h=600&fit=crop",
    alt: "Beard grooming",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1604881991720-f91add269bed?w=800&h=600&fit=crop",
    alt: "Studio details",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=800&h=600&fit=crop",
    alt: "At the chair",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1493256338651-d82f7acb2b38?w=800&h=600&fit=crop",
    alt: "Styling finish",
    span: "",
  },
];

export default function Gallery() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="gallery" className="relative py-20 sm:py-24 lg:py-32 bg-charcoal/30">
      <div className="absolute top-0 left-0 right-0 h-px divider-gold" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-gold mb-3 sm:mb-4"
          >
            <span>The Gallery</span>
            <span className="text-gold/50">·</span>
            <span className="font-ethiopic normal-case tracking-normal text-sm">
              ሥነ ጥበብ
            </span>
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl lg:text-6xl text-soft-white leading-[1.1]"
          >
            A glimpse into the
            <br />
            <span className="gold-gradient italic">studio.</span>
          </motion.h2>
        </div>

        <div className="mt-12 sm:mt-16 grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4 auto-rows-[140px] sm:auto-rows-[200px] md:auto-rows-[220px]">
          {images.map((img, i) => (
            <motion.button
              key={img.src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              onClick={() => setActive(img.src)}
              className={`group relative overflow-hidden rounded-xl sm:rounded-2xl ${img.span}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 group-active:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-matte-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <p className="text-[10px] sm:text-xs uppercase tracking-widest text-gold">
                  {img.alt}
                </p>
              </div>
              <div className="absolute inset-0 ring-1 ring-inset ring-white/0 group-hover:ring-gold/40 transition-all duration-500 rounded-xl sm:rounded-2xl" />
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {active && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setActive(null)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-matte-black/90 backdrop-blur-md p-4"
        >
          <button
            onClick={() => setActive(null)}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 flex h-11 w-11 items-center justify-center rounded-full glass-strong text-soft-white hover:text-gold transition-colors z-10"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
          <motion.img
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            src={active}
            alt=""
            className="max-h-[88vh] max-w-[92vw] rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </motion.div>
      )}
    </section>
  );
}
