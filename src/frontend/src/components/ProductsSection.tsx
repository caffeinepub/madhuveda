import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { toast } from "sonner";
import { useGetProducts } from "../hooks/useQueries";

const USER_IMAGE =
  "/assets/uploads/Gemini_Generated_Image_wjk493wjk493wjk4-1.png";

const FALLBACK_PRODUCTS = [
  {
    name: "Himalayan Wild Honey",
    description:
      "Harvested by cliff-side beehunters in the Himalayan foothills. Bold, dark, and deeply aromatic.",
    badge: "Bestseller",
    price: "\u20B9699/500g",
    image: USER_IMAGE,
  },
  {
    name: "Sundarbans Forest Honey",
    description:
      "Wild honey from the mangrove forests of the Sundarbans. Rare, earthy, with a slight saline finish.",
    badge: "Rare",
    price: "\u20B9849/500g",
    image: USER_IMAGE,
  },
  {
    name: "Kashmir Acacia Honey",
    description:
      "Light and crystal-clear honey from the acacia blooms of the Kashmir Valley. Delicate floral sweetness.",
    badge: "Premium",
    price: "\u20B9999/500g",
    image: USER_IMAGE,
  },
  {
    name: "Nilgiri Hills Honey",
    description:
      "From the misty blue hills of Tamil Nadu. Multi-floral with cardamom and coffee blossom notes.",
    badge: "New Harvest",
    price: "\u20B9749/500g",
    image: USER_IMAGE,
  },
];

const PRODUCT_IMAGES: Record<string, string> = {
  "Himalayan Wild Honey": USER_IMAGE,
  "Sundarbans Forest Honey": USER_IMAGE,
  "Kashmir Acacia Honey": USER_IMAGE,
  "Nilgiri Hills Honey": USER_IMAGE,
  "Raw Beeswax Comb": USER_IMAGE,
  "Ajwain Flower Honey": USER_IMAGE,
  "Jamun Blossom Honey": USER_IMAGE,
};

export default function ProductsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const { data: backendProducts, isLoading } = useGetProducts();

  const products =
    backendProducts && backendProducts.length > 0
      ? backendProducts.map((p) => ({
          ...p,
          image: PRODUCT_IMAGES[p.name] ?? USER_IMAGE,
        }))
      : FALLBACK_PRODUCTS;

  return (
    <section id="products" className="py-24 md:py-32 bg-honey-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-gold text-xs font-sans tracking-[0.3em] uppercase mb-3">
            Forest-Sourced Collection
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-wide uppercase text-foreground">
            From Indian Forests to Your Home
          </h2>
          <div className="mt-5 mx-auto w-16 h-px bg-gold" />
        </motion.div>

        {isLoading ? (
          <div
            data-ocid="products.loading_state"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white animate-pulse">
                <div className="aspect-square bg-honey-200" />
                <div className="p-5 space-y-3">
                  <div className="h-4 bg-honey-200 rounded w-3/4" />
                  <div className="h-3 bg-honey-100 rounded w-full" />
                  <div className="h-3 bg-honey-100 rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
            data-ocid="products.list"
          >
            {products.map((product, i) => (
              <motion.div
                key={product.name}
                data-ocid={`products.item.${i + 1}`}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.1 * i }}
                className="group bg-white"
              >
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {product.badge && (
                    <span className="absolute top-3 left-3 bg-gold text-white text-[10px] font-sans font-medium tracking-widest px-3 py-1 uppercase">
                      {product.badge}
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-base font-semibold text-foreground mb-1">
                    {product.name}
                  </h3>
                  <p className="text-muted-foreground font-sans text-xs leading-relaxed mb-3">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-base font-bold text-gold">
                      {product.price}
                    </span>
                    <button
                      type="button"
                      data-ocid={`products.add_to_cart.button.${i + 1}`}
                      onClick={() =>
                        toast.success(`${product.name} added to cart`)
                      }
                      className="text-[10px] font-sans font-medium tracking-[0.18em] uppercase border border-foreground text-foreground hover:bg-foreground hover:text-white px-4 py-2 transition-colors duration-200"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
