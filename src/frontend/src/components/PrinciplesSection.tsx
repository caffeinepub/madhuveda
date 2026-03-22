import { motion, useInView } from "motion/react";
import { useRef } from "react";

const principles = [
  {
    icon: (
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        role="img"
        aria-label="Single origin honey droplet"
      >
        <title>Honey droplet icon</title>
        <circle
          cx="18"
          cy="18"
          r="16"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M18 8 Q22 14 22 18 Q22 24 18 28 Q14 24 14 18 Q14 14 18 8Z"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="currentColor"
          fillOpacity="0.1"
        />
        <path
          d="M10 14 Q14 14 18 18"
          stroke="currentColor"
          strokeWidth="1.2"
          fill="none"
        />
        <path
          d="M26 14 Q22 14 18 18"
          stroke="currentColor"
          strokeWidth="1.2"
          fill="none"
        />
      </svg>
    ),
    title: "Single-Origin Indian Forests",
    description:
      "Every jar is sourced from one specific Indian forest region — Himalayan foothills, Sundarbans mangroves, or Nilgiri Hills — so you taste exactly where it came from.",
  },
  {
    icon: (
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        role="img"
        aria-label="Ayurveda star"
      >
        <title>Star icon</title>
        <path
          d="M18 4 L20 12 L28 12 L22 18 L24 26 L18 22 L12 26 L14 18 L8 12 L16 12 Z"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="currentColor"
          fillOpacity="0.1"
        />
      </svg>
    ),
    title: "Ayurveda-Aligned Raw",
    description:
      "We never heat above 37°C — preserving natural enzymes and live pollens as recommended in Ayurvedic texts. No pasteurisation, no refinement, just pure madhu.",
  },
  {
    icon: (
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        role="img"
        aria-label="Tribal beekeeping leaf"
      >
        <title>Leaf icon</title>
        <path
          d="M8 28 Q8 18 18 10 Q28 18 28 28"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
        />
        <circle
          cx="18"
          cy="22"
          r="4"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="currentColor"
          fillOpacity="0.1"
        />
        <path
          d="M14 10 Q18 6 22 10"
          stroke="currentColor"
          strokeWidth="1.2"
          fill="none"
        />
      </svg>
    ),
    title: "Tribal Beekeeper Partnership",
    description:
      "We work directly with indigenous beehunting communities across India — ensuring fair wages, preserving centuries-old harvesting traditions, and protecting forest biodiversity.",
  },
];

export default function PrinciplesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 md:py-32 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <p className="text-gold text-xs font-sans tracking-[0.3em] uppercase mb-3">
            The Madhuveda Way
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-wide uppercase text-foreground">
            Our Guiding Principles
          </h2>
          <div className="mt-5 mx-auto w-16 h-px bg-gold" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
          {principles.map((principle, i) => (
            <motion.div
              key={principle.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 * i }}
              className="text-center flex flex-col items-center"
            >
              <div className="text-gold mb-6">{principle.icon}</div>
              <h3 className="font-serif text-lg font-semibold tracking-wide mb-4 text-foreground">
                {principle.title}
              </h3>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                {principle.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
