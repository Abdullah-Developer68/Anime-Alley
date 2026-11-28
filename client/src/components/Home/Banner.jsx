import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown, Sparkles } from "lucide-react";
import { setCategory } from "../../redux/Slice/shopSlice";
import assets from "../../assets/asset";

// Shortcuts into the shop, one per category the store carries
const CATEGORIES = [
  { label: "Comics", category: "comics" },
  { label: "Clothes", category: "clothes" },
  { label: "Shoes", category: "shoes" },
  { label: "Figures", category: "toys" },
];

const Banner = () => {
  const dispatch = useDispatch();
  const reduceMotion = useReducedMotion();

  // Each block of copy rises in a beat after the one above it
  const rise = (step) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay: 0.15 + step * 0.1, ease: "easeOut" },
        };

  return (
    // Top margin matches the fixed navbar; the hero fills the first screen within sensible bounds
    <section className="relative mt-[52px] flex h-[calc(100svh-52px)] min-h-[560px] max-h-[880px] w-full items-end overflow-hidden bg-ink-950 md:mt-16 md:h-[calc(100svh-64px)] md:min-h-[600px] md:items-center">
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-no-repeat bg-[position:72%_center] md:bg-center"
        style={{ backgroundImage: `url(${assets.banner})` }}
        initial={reduceMotion ? false : { scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: "easeOut" }}
      />

      {/* Phones keep the character clear at the top and darken the bottom for the copy; wider screens fade from the left */}
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-ink-950 via-ink-950/80 to-ink-950/10 md:bg-linear-to-r md:from-ink-950 md:via-ink-950/75 md:to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-ink-950 to-transparent" />
      <div className="pointer-events-none absolute -left-32 top-1/3 size-[420px] rounded-full bg-pink-500/15 blur-3xl" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-14 pt-10 md:px-10 md:py-16">
        <div className="flex max-w-xl flex-col items-start">
          <motion.span
            {...rise(0)}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-pink-400/30 bg-ink-950/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-pink-300 backdrop-blur-sm sm:text-xs sm:tracking-[0.18em]"
          >
            <Sparkles className="size-3.5" aria-hidden="true" />
            Anime merch &amp; collectibles
          </motion.span>

          <motion.h1
            {...rise(1)}
            className="mt-5 text-5xl font-extrabold leading-[0.95] tracking-tight text-white [text-shadow:0_4px_24px_rgb(0_0_0/0.5)] sm:text-6xl lg:text-8xl"
          >
            {/* The slant sits on an inner span because the entrance animation owns the heading's transform */}
            <span className="inline-block -skew-x-12">
              Anime <span className="text-pink-500">Alley</span>
            </span>
          </motion.h1>

          <motion.p {...rise(2)} className="mt-5 max-w-md text-base text-ink-200 sm:text-lg md:text-xl">
            Your one-stop shop for exclusive anime merchandise and collectibles!
          </motion.p>

          <motion.div {...rise(3)} className="mt-8">
            <Link
              to="/shop"
              className="group inline-flex -skew-x-12 items-center gap-2 rounded-lg border-2 border-pink-400 bg-pink-500 px-7 py-3 text-base font-extrabold uppercase tracking-widest text-ink-950 shadow-lg shadow-pink-500/30 transition duration-200 ease-out hover:scale-105 hover:border-yellow-300 hover:bg-yellow-400 hover:shadow-yellow-400/30 sm:px-8 sm:text-lg"
            >
              Shop Now
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </motion.div>

          <motion.nav {...rise(4)} aria-label="Shop by category" className="mt-8 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">Browse</span>
            {CATEGORIES.map((item) => (
              <Link
                key={item.category}
                to="/shop"
                onClick={() => dispatch(setCategory(item.category))}
                className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm font-medium text-ink-100 backdrop-blur-sm transition-colors hover:border-pink-400/60 hover:bg-pink-500/15 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </motion.nav>
        </div>
      </div>

      {/* Scroll hint, only where the hero fills a tall screen */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-ink-400 md:tall:flex"
        animate={reduceMotion ? undefined : { y: [0, 6, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.3em]">Scroll</span>
        <ChevronDown className="size-4" />
      </motion.div>
    </section>
  );
};

export default Banner;
