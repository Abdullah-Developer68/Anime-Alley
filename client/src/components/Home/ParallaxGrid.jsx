import PropTypes from "prop-types";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

// Each half of a column must be taller than the tilted grid, so the item list is repeated
const REPEATS_PER_HALF = 2;

// Page scroll (px) over which the columns drift apart, roughly the banner plus this section
const SCROLL_RANGE = 1400;

// Speed, direction and depth per column; deeper columns travel further, which reads as parallax.
// Columns have a fixed width and the row is centred, so narrow screens simply clip the outer ones
const COLUMNS = [
  { duration: 48, reverse: true, travel: 200, depth: 30 },
  { duration: 40, reverse: false, travel: 110, depth: 16 },
  { duration: 46, reverse: true, travel: 250, depth: 38 },
  { duration: 34, reverse: false, travel: 150, depth: 22 },
  { duration: 52, reverse: true, travel: 90, depth: 14 },
  { duration: 38, reverse: false, travel: 230, depth: 34 },
  { duration: 44, reverse: true, travel: 130, depth: 20 },
  { duration: 32, reverse: false, travel: 260, depth: 40 },
  { duration: 50, reverse: true, travel: 170, depth: 26 },
];

const ParallaxColumn = ({ items, column, index, scrollY, pointerX, pointerY }) => {
  // Start each column on a different title so neighbours never line up
  const rotated = items.map((_, i) => items[(i + index) % items.length]);
  const half = Array.from({ length: REPEATS_PER_HALF }, () => rotated).flat();
  const track = [...half, ...half];

  const y = useTransform([scrollY, pointerY], ([scroll, pointer]) => {
    const progress = Math.min(Math.max(scroll / SCROLL_RANGE, 0), 1);
    return -progress * column.travel + pointer * column.depth;
  });
  const x = useTransform(pointerX, (pointer) => pointer * column.depth);

  return (
    <motion.div className="-mt-48 w-[140px] shrink-0 sm:w-[170px] md:w-[190px] lg:w-[210px]" style={{ x, y }}>
      <div
        className="flex flex-col animate-grid-scroll hover:[animation-play-state:paused] motion-reduce:animate-none"
        style={{
          "--grid-duration": `${column.duration}s`,
          animationDirection: column.reverse ? "reverse" : "normal",
        }}
      >
        {track.map((item, i) => {
          const isClone = i >= rotated.length;
          return (
            // Padding instead of gap keeps both halves exactly the same height
            <div key={i} className="pb-4 md:pb-6" aria-hidden={isClone || undefined}>
              <figure className="group relative overflow-hidden rounded-2xl bg-ink-900 shadow-xl shadow-black/50 ring-1 ring-white/10 transition duration-300 hover:-translate-y-1 hover:ring-pink-400/60">
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={item.img}
                    alt={isClone ? "" : item.label}
                    loading="lazy"
                    draggable="false"
                    className="h-full w-full object-cover object-center brightness-75 transition duration-500 group-hover:scale-105 group-hover:brightness-100"
                  />
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink-950/90 to-transparent px-3 pb-2.5 pt-8 text-sm font-semibold tracking-wide text-white md:text-base">
                  {item.label}
                </figcaption>
              </figure>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};

const itemsShape = PropTypes.arrayOf(
  PropTypes.shape({ img: PropTypes.string.isRequired, label: PropTypes.string.isRequired }),
).isRequired;

ParallaxColumn.propTypes = {
  items: itemsShape,
  column: PropTypes.shape({
    duration: PropTypes.number.isRequired,
    reverse: PropTypes.bool.isRequired,
    travel: PropTypes.number.isRequired,
    depth: PropTypes.number.isRequired,
  }).isRequired,
  index: PropTypes.number.isRequired,
  scrollY: PropTypes.object.isRequired,
  pointerX: PropTypes.object.isRequired,
  pointerY: PropTypes.object.isRequired,
};

// A tilted wall of cards: columns loop up and down on their own and shift at different depths on scroll and mouse move
const ParallaxGrid = ({ items }) => {
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const pointerX = useSpring(rawX, { stiffness: 60, damping: 18 });
  const pointerY = useSpring(rawY, { stiffness: 60, damping: 18 });
  const stillScroll = useMotionValue(0);

  const handlePointerMove = (event) => {
    // Touch would jump the grid on every tap, so only a mouse steers it
    if (reduceMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    rawX.set((event.clientX - rect.left) / rect.width - 0.5);
    rawY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <div
      className="absolute inset-0 overflow-hidden [perspective:1400px]"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* Oversized so the tilted edges never show inside the section */}
      <div className="absolute -inset-x-[30%] -inset-y-[35%] flex rotate-x-[18deg] -rotate-z-[10deg] justify-center gap-4 md:gap-6">
        {COLUMNS.map((column, index) => (
          <ParallaxColumn
            key={index}
            items={items}
            column={column}
            index={index}
            scrollY={reduceMotion ? stillScroll : scrollY}
            pointerX={pointerX}
            pointerY={pointerY}
          />
        ))}
      </div>
    </div>
  );
};

ParallaxGrid.propTypes = { items: itemsShape };

export default ParallaxGrid;
