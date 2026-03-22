import { Loader2 } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { useSubscribeNewsletter } from "../hooks/useQueries";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const { mutate: subscribe, isPending } = useSubscribeNewsletter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    subscribe(email, {
      onSuccess: (success) => {
        if (success) {
          toast.success("You're in! Welcome to the Honeycrest Circle.");
          setEmail("");
        } else {
          toast.error("This email is already subscribed.");
        }
      },
      onError: () => toast.error("Something went wrong. Please try again."),
    });
  };

  return (
    <section
      className="py-24 md:py-32"
      style={{ backgroundColor: "oklch(0.68 0.115 75)" }}
      ref={ref}
    >
      <div className="max-w-3xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            role="img"
            aria-label="Bee icon"
            className="mx-auto mb-5 text-white/80"
          >
            <title>Bee</title>
            <ellipse
              cx="12"
              cy="13"
              rx="6"
              ry="8"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="currentColor"
              fillOpacity="0.15"
            />
            <path
              d="M8 8 Q12 2 16 8"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="none"
            />
            <line
              x1="6"
              y1="11"
              x2="2"
              y2="9"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <line
              x1="18"
              y1="11"
              x2="22"
              y2="9"
              stroke="currentColor"
              strokeWidth="1.2"
            />
          </svg>
          <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-wide uppercase text-white mb-4">
            Join the Honeycrest Circle
          </h2>
          <p className="font-sans text-white/80 text-sm leading-relaxed mb-10 max-w-lg mx-auto">
            Be the first to know about seasonal forest harvests, Ayurvedic honey
            guides, and stories from our tribal beekeeper partners across India.
            Subscribers receive 10% off their first order.
          </p>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-0 max-w-md mx-auto"
            data-ocid="newsletter.form"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              required
              data-ocid="newsletter.email.input"
              className="flex-1 px-5 py-4 font-sans text-sm text-foreground placeholder:text-muted-foreground bg-white focus:outline-none"
            />
            <button
              type="submit"
              disabled={isPending}
              data-ocid="newsletter.subscribe.submit_button"
              className="flex items-center justify-center gap-2 bg-olive hover:bg-olive-mid text-white font-sans text-xs font-medium tracking-[0.2em] uppercase px-8 py-4 transition-colors duration-200 disabled:opacity-70"
            >
              {isPending && <Loader2 size={14} className="animate-spin" />}
              Subscribe
            </button>
          </form>

          <p className="text-white/60 text-xs font-sans mt-4 tracking-wide">
            No spam, ever. Unsubscribe at any time.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
