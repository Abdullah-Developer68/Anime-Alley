import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Swords } from "lucide-react";
import { setCategory } from "../../redux/Slice/shopSlice";
import assets from "../../assets/asset";

// One idle cycle; the figure and its floor shadow share it so the shadow shrinks as he rises
const FLOAT = { duration: 4.5, repeat: Infinity, ease: "easeInOut" };

const ActionFigureSection = () => {
  const dispatch = useDispatch();
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="relative flex min-h-[690px] w-full items-center overflow-hidden bg-cover bg-center bg-no-repeat lg:min-h-[760px]"
      style={{ backgroundImage: `url(${assets.battleGround})` }}
    >
      {/* Even dim on small screens, a left-hand fade once the copy sits beside the figure */}
      <div className="pointer-events-none absolute inset-0 bg-ink-950/75 lg:bg-transparent lg:bg-linear-to-r lg:from-ink-950/95 lg:via-ink-950/80 lg:to-ink-950/60" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-linear-to-t from-ink-950 to-transparent" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center gap-4 px-6 py-16 lg:flex-row lg:gap-10 lg:px-10">
        <motion.div
          className="flex max-w-md flex-col items-center text-center lg:flex-1 lg:items-start lg:text-left"
          initial={reduceMotion ? false : { opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-pink-400/30 bg-ink-950/60 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-pink-300 backdrop-blur-sm">
            <Swords className="size-3.5" aria-hidden="true" />
            Collector&apos;s corner
          </span>
          <h2 className="mt-5 font-display text-5xl font-bold leading-[1.02] tracking-tight text-white [text-shadow:0_2px_16px_rgb(0_0_0/0.6)] sm:text-6xl lg:text-7xl">
            Action <span className="text-pink-500">Heroes</span>
          </h2>
          <p className="mt-4 text-base text-ink-200 sm:text-lg">
            Figures of the fighters you love, perfectly crafted for the ultimate collector.
          </p>
          <Link
            to="/shop"
            onClick={() => dispatch(setCategory("toys"))}
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-pink-500 px-6 py-3 font-semibold text-ink-950 shadow-lg shadow-pink-500/30 transition hover:bg-pink-400 hover:shadow-pink-400/40"
          >
            Explore Now
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </motion.div>

        {/* The stage: outlined word and spotlight behind, a glowing display stand beneath */}
        <div className="relative flex h-[400px] w-full max-w-[460px] items-end justify-center sm:h-[480px] lg:h-[620px] lg:max-w-none lg:flex-1">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[6%] -translate-x-1/2 select-none font-display text-[7.5rem] font-black uppercase leading-none tracking-tighter text-transparent opacity-50 [-webkit-text-stroke:2px_var(--color-pink-500)] sm:text-[9.5rem] lg:text-[13rem]"
          >
            Hero
          </span>
          <div aria-hidden="true" className="pointer-events-none absolute bottom-[8%] left-1/2 size-[300px] -translate-x-1/2 rounded-full bg-pink-500/35 blur-3xl sm:size-[380px] lg:size-[460px]" />

          <div
            aria-hidden="true"
            className="absolute bottom-0 left-1/2 h-12 w-60 -translate-x-1/2 rounded-[50%] border-2 border-pink-500/70 bg-linear-to-b from-pink-500/25 to-ink-950/80 shadow-[0_0_40px_-4px_var(--color-pink-500)] sm:w-72 lg:h-16 lg:w-96"
          />
          <motion.div
            aria-hidden="true"
            className="absolute bottom-3 left-1/2 h-5 w-40 -translate-x-1/2 rounded-[50%] bg-black/80 blur-md sm:w-48 lg:bottom-4 lg:w-60"
            animate={reduceMotion ? undefined : { scaleX: [1, 0.82, 1], opacity: [0.85, 0.55, 0.85] }}
            transition={FLOAT}
          />

          <motion.img
            src={assets.jin}
            alt="Action figure of a martial arts fighter"
            draggable="false"
            className="relative mb-2 h-full max-h-full w-auto object-contain drop-shadow-[0_20px_30px_rgb(0_0_0/0.6)] lg:mb-3"
            initial={reduceMotion ? false : { opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            animate={reduceMotion ? undefined : { y: [0, -14, 0] }}
            transition={{ opacity: { duration: 0.7 }, x: { duration: 0.7, ease: "easeOut" }, y: FLOAT }}
          />
        </div>
      </div>
    </section>
  );
};

export default ActionFigureSection;
