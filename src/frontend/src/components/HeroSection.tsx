import { motion } from "motion/react";

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/uploads/Gemini_Generated_Image_wjk493wjk493wjk4-1.png')",
        }}
      />
      {/* Dark gradient overlay left → center */}
      <div className="absolute inset-0 bg-gradient-to-r from-olive/90 via-olive/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-olive/50 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20 md:pt-40">
        <div className="max-w-xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-gold-light text-xs font-sans tracking-[0.3em] uppercase mb-4"
          >
            100% Pure · Raw · Unfiltered · Made in India
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="font-serif text-white text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight mb-6"
          >
            Honeycrest Farm
            <br />
            <span className="italic text-gold-light">Organic Raw</span> Honey
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="text-white/75 font-sans text-base md:text-lg leading-relaxed mb-10 max-w-md"
          >
            Sourced from the pristine forests of the Himalayas, Sundarbans, and
            Nilgiri Hills — every jar of Honeycrest Farm carries the ancient
            wisdom of Indian beekeeping, raw, wild, and alive with nature's
            goodness.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#products"
              data-ocid="hero.shop_all.primary_button"
              className="inline-block bg-gold hover:bg-gold-dark text-white font-sans text-xs font-medium tracking-[0.2em] uppercase px-8 py-4 transition-colors duration-200"
            >
              Shop All Honey
            </a>
            <a
              href="#story"
              data-ocid="hero.our_story.secondary_button"
              className="inline-block border border-white/70 hover:border-white text-white hover:bg-white/10 font-sans text-xs font-medium tracking-[0.2em] uppercase px-8 py-4 transition-all duration-200"
            >
              Our Heritage
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.85 }}
            className="flex gap-10 mt-14 pt-10 border-t border-white/20"
          >
            {[
              { value: "15+", label: "Years of Beekeeping" },
              { value: "6", label: "Indian Forest Origins" },
              { value: "100%", label: "Organic Certified" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-serif text-white text-2xl font-bold">
                  {stat.value}
                </div>
                <div className="text-white/60 text-xs tracking-wider mt-0.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
