import { motion } from "framer-motion";
import { AtSign, Globe, Send, Award, Calendar, Heart } from "lucide-react";
import { useBarbers } from "../api/useData";
import { EthiopianCross, KemisAccent } from "./EthiopianMotif";

export default function Team() {
  const { data: barbers } = useBarbers();
  const owner = barbers[0];

  return (
    <section id="team" className="relative py-20 sm:py-24 lg:py-32">
      <div className="absolute top-0 left-0 right-0 h-px divider-gold" />
      <div className="absolute -top-20 right-1/4 h-72 w-72 rounded-full bg-gold/5 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-xs font-semibold uppercase tracking-[0.3em] text-gold mb-4"
          >
            Your Barber
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl lg:text-6xl text-soft-white leading-[1.1]"
          >
            The hand behind
            <br />
            <span className="gold-gradient italic">every cut.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-5 text-soft-gray text-base sm:text-lg max-w-xl"
          >
            No rotating staff. No last-minute swaps. When you book {owner?.name ?? "the owner"},
            you get {owner?.name ?? "the owner"} — every time.
          </motion.p>
        </div>

        {owner && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7 }}
            className="mt-12 sm:mt-16"
          >
            <div className="group relative grid lg:grid-cols-12 gap-0 rounded-3xl glass-strong overflow-hidden">
              {/* Portrait */}
              <div className="relative lg:col-span-5 aspect-[4/5] lg:aspect-auto overflow-hidden">
                <img
                  src={owner.photoUrl}
                  alt={owner.name}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-matte-black via-matte-black/20 to-transparent lg:bg-gradient-to-r" />

                {/* Experience badge */}
                <div className="absolute top-4 right-4 glass rounded-full px-3 py-1.5 text-[10px] uppercase tracking-widest text-soft-white">
                  {owner.yearsOfExperience}+ years
                </div>

                {/* Decorative cross */}
                <div className="absolute bottom-4 left-4 opacity-70">
                  <EthiopianCross size={20} />
                </div>
              </div>

              {/* Details */}
              <div className="relative lg:col-span-7 p-6 sm:p-10 lg:p-14 flex flex-col justify-center">
                <KemisAccent className="mb-4 sm:mb-5" />
                <div className="flex items-center gap-3">
                  <p className="text-[10px] sm:text-xs uppercase tracking-widest text-gold">
                    {owner.title}
                  </p>
                  <span className="font-ethiopic text-xs text-gold/70">
                    ባለቤት እና ዋና ፀጉር ሰታሪ
                  </span>
                </div>
                <h3 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-soft-white mt-2 group-hover:text-gold transition-colors">
                  {owner.name}
                </h3>
                <p className="text-sm sm:text-base text-soft-gray mt-1">
                  {owner.specialty}
                </p>

                <p className="mt-6 text-soft-gray leading-relaxed">
                  {owner.bio}
                </p>

                {/* Quick stats */}
                <div className="mt-7 grid grid-cols-3 gap-3">
                  {[
                    { icon: Award, label: "Certified", value: "Master" },
                    { icon: Calendar, label: "Founded", value: "2014" },
                    { icon: Heart, label: "Repeat", value: "85%" },
                  ].map((s) => (
                    <div
                      key={s.label}
                      className="rounded-2xl bg-white/[0.03] border border-white/5 p-3 sm:p-4"
                    >
                      <s.icon className="h-4 w-4 text-gold" />
                      <p className="font-serif text-lg sm:text-xl text-soft-white mt-2">
                        {s.value}
                      </p>
                      <p className="text-[10px] uppercase tracking-widest text-soft-gray mt-0.5">
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Socials */}
                <div className="mt-7 flex items-center gap-2">
                  <p className="text-[10px] uppercase tracking-widest text-soft-gray mr-2">
                    Follow
                  </p>
                  {owner.socials?.instagram && (
                    <a
                      href={owner.socials.instagram}
                      aria-label="Instagram"
                      className="flex h-9 w-9 items-center justify-center rounded-full glass text-soft-white hover:text-gold hover:border-gold/40 transition-all"
                    >
                      <AtSign className="h-4 w-4" />
                    </a>
                  )}
                  {owner.socials?.facebook && (
                    <a
                      href={owner.socials.facebook}
                      aria-label="Facebook"
                      className="flex h-9 w-9 items-center justify-center rounded-full glass text-soft-white hover:text-gold hover:border-gold/40 transition-all"
                    >
                      <Globe className="h-4 w-4" />
                    </a>
                  )}
                  {owner.socials?.twitter && (
                    <a
                      href={owner.socials.twitter}
                      aria-label="Twitter"
                      className="flex h-9 w-9 items-center justify-center rounded-full glass text-soft-white hover:text-gold hover:border-gold/40 transition-all"
                    >
                      <Send className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
