import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Ghost } from "lucide-react";
import { setCategory } from "../../redux/Slice/shopSlice";
import assets from "../../assets/asset";

// Fan angle, sideways spread (in card steps) and lift per card: the inner pair stand taller, like a hand of cards
const FAN = [
  { image: assets.aotHoddie, label: "Hoodie", category: "clothes", angle: -16, spread: -1.5, lift: 0 },
  { image: assets.narutoShoes, label: "Shoes", category: "shoes", angle: -5, spread: -0.5, lift: 30 },
  { image: assets.jjkPants, label: "Pants", category: "clothes", angle: 5, spread: 0.5, lift: 30 },
  { image: assets.soloShoes, label: "Sneakers", category: "shoes", angle: 16, spread: 1.5, lift: 0 },
];

const ClothesSection = () => {
  const dispatch = useDispatch();
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="relative flex min-h-[690px] w-full items-center overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${assets.halloweenBackground})` }}
    >
      {/* Even dim on small screens, a left-hand fade once the copy sits beside the cards */}
      <div className="pointer-events-none absolute inset-0 bg-ink-950/60 lg:bg-transparent lg:bg-linear-to-r lg:from-ink-950/90 lg:via-ink-950/55 lg:to-ink-950/10" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-ink-950/80 to-transparent" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-6 py-16 lg:flex-row lg:gap-10 lg:px-10">
        <div className="flex max-w-md flex-col items-center text-center lg:flex-1 lg:items-start lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-yellow-400/30 bg-ink-950/60 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-yellow-300 backdrop-blur-sm">
            <Ghost className="size-3.5" aria-hidden="true" />
            Halloween drop
          </span>
          <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight text-white [text-shadow:0_2px_16px_rgb(0_0_0/0.6)] sm:text-5xl lg:text-6xl">
            <span className="text-yellow-400">Spooky</span> Fashion Collection
          </h2>
          <p className="mt-4 text-base text-ink-200 sm:text-lg">
            Anime hoodies, pants and sneakers with a darker edge. Dressed for the season, made to wear all year.
          </p>
          <Link
            to="/shop"
            onClick={() => dispatch(setCategory("clothes"))}
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-yellow-400 px-6 py-3 font-semibold text-ink-950 shadow-lg shadow-yellow-500/25 transition hover:bg-yellow-300 hover:shadow-yellow-400/40"
          >
            Shop Now!
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>

        {/* Fan of cards; the glow behind it ties the cards to the moonlit background */}
        <div className="relative h-[280px] w-full max-w-[420px] sm:h-[360px] md:h-[400px] md:max-w-[520px] lg:h-[480px] lg:max-w-none lg:flex-1">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 size-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/30 blur-3xl sm:size-[340px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[60%] size-[180px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-500/20 blur-3xl sm:size-[240px]"
          />

          {/* Zero-size anchor where the cards' pivots meet, near the bottom of the fan area */}
          <div className="absolute bottom-[10%] left-1/2 h-0 w-0">
            {FAN.map((item, index) => (
              <motion.div
                key={item.label}
                className="absolute bottom-0 left-[calc(var(--spread)*48px)] w-[112px] hover:z-10 max-[379px]:left-[calc(var(--spread)*38px)] max-[379px]:w-[92px] sm:left-[calc(var(--spread)*64px)] sm:w-[140px] md:left-[calc(var(--spread)*70px)] md:w-[160px] xl:left-[calc(var(--spread)*88px)] xl:w-[190px]"
                style={{ "--spread": item.spread, x: "-50%", transformOrigin: "50% 150%" }}
                initial={reduceMotion ? false : { rotate: 0, y: 60, opacity: 0 }}
                whileInView={{ rotate: item.angle, y: -item.lift, opacity: 1 }}
                whileHover={reduceMotion ? undefined : { rotate: item.angle * 0.4, y: -item.lift - 28, scale: 1.06 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ type: "spring", stiffness: 90, damping: 15, delay: index * 0.08 }}
              >
                <motion.div
                  style={{ transformOrigin: "50% 150%" }}
                  animate={reduceMotion ? undefined : { rotate: [0, 1.4, 0, -1.4, 0] }}
                  transition={{ duration: 6 + index, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Link
                    to="/shop"
                    onClick={() => dispatch(setCategory(item.category))}
                    className="group block overflow-hidden rounded-2xl bg-ink-900 shadow-2xl shadow-black/60 ring-1 ring-white/15 transition-shadow duration-300 hover:shadow-purple-950/80 hover:ring-2 hover:ring-yellow-400"
                  >
                    <figure className="relative">
                      <div className="aspect-[3/4] overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.label}
                          draggable="false"
                          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink-950/90 via-ink-950/50 to-transparent px-3 pb-2.5 pt-8 text-xs font-semibold tracking-wide text-yellow-300 sm:text-sm">
                        {item.label}
                      </figcaption>
                    </figure>
                  </Link>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClothesSection;
