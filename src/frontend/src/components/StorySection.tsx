import { motion, useInView } from "motion/react";
import { useRef } from "react";

export default function StorySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="story" className="py-0 bg-white overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row">
        {/* Left photo */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="md:w-1/2 min-h-[480px] md:min-h-[600px] relative overflow-hidden"
        >
          <img
            src="/assets/uploads/Gemini_Generated_Image_wjk493wjk493wjk4-1.png"
            alt="Honeycrest Farm organic honey jar surrounded by Indian wildflowers"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/20" />
        </motion.div>

        {/* Right copy */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="md:w-1/2 flex flex-col justify-center px-8 md:px-16 lg:px-20 py-16 md:py-24"
        >
          <p className="text-gold text-xs font-sans tracking-[0.3em] uppercase mb-4">
            Our Heritage
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-wide uppercase text-foreground mb-6">
            Why Honeycrest Farm
            <br />
            <span className="italic font-normal text-gold">
              Organic Raw Honey?
            </span>
          </h2>
          <div className="w-12 h-px bg-gold mb-8" />
          <p className="font-sans text-sm text-muted-foreground leading-loose mb-5">
            Honeycrest Farm Organic Raw Honey was born from a deep reverence for
            India&rsquo;s ancient beekeeping traditions. Our founder grew up
            watching their grandfather tend hives in the Uttarakhand hills, a
            craft passed down through three generations.
          </p>
          <p className="font-sans text-sm text-muted-foreground leading-loose mb-8">
            We partner with tribal beehunters across the Himalayas, Sundarbans,
            and Nilgiri Hills — preserving indigenous harvesting methods that
            protect both the bee colonies and the forest ecosystems they call
            home. Every jar is cold-extracted, Ayurveda-aligned, and certified
            free of pesticides and adulterants.
          </p>
          <div className="flex flex-col sm:flex-row gap-10 mb-10">
            {[
              { number: "6", label: "Indian Forest Origins" },
              { number: "15+", label: "Tribal Beekeeper Partners" },
              { number: "0", label: "Additives or Fillers" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-serif text-2xl font-bold text-gold">
                  {stat.number}
                </div>
                <div className="text-xs font-sans text-muted-foreground tracking-wide mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
          <a
            href="/"
            data-ocid="story.read_more.link"
            className="self-start text-xs font-sans font-medium tracking-[0.2em] uppercase text-gold border-b border-gold pb-0.5 hover:text-gold-dark hover:border-gold-dark transition-colors"
          >
            Read Our Full Story &rarr;
          </a>
        </motion.div>
      </div>
    </section>
  );
}
