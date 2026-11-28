import ParallaxGrid from "./ParallaxGrid";
import assets from "../../assets/asset";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setCategory } from "../../redux/Slice/shopSlice";

const COMICS = [
  { img: assets.dragonBallComic, label: "Dragon Ball Z" },
  { img: assets.narutoComic, label: "Naruto" },
  { img: assets.pokemonComic, label: "Pokemon" },
  { img: assets.saoComic, label: "SAO" },
];

const ComicsSection = () => {
  const dispatch = useDispatch();
  return (
    <section className="relative flex h-[560px] w-full items-center justify-center overflow-hidden bg-ink-950 sm:h-[620px] md:h-[690px]">
      <ParallaxGrid items={COMICS} />

      {/* Edge fades and a centre vignette keep the heading readable over the moving cards */}
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-ink-950 via-transparent to-ink-950" />
      <div className="pointer-events-none absolute inset-0 bg-radial from-ink-950/85 via-ink-950/35 to-transparent to-70%" />

      {/* Only the button takes clicks so the cards behind stay hoverable */}
      <div className="pointer-events-none relative z-10 flex flex-col items-center px-4 text-center">
        <h2 className="font-display text-4xl font-bold tracking-tight text-white [text-shadow:0_2px_16px_rgb(0_0_0/0.7)] md:text-5xl">
          Buy Comics
        </h2>
        <Link to="/shop" className="pointer-events-auto mt-6">
          <span
            className="block cursor-pointer rounded-full bg-pink-500 px-6 py-2.5 font-semibold text-ink-950 shadow-lg shadow-black/40 transition-colors hover:bg-pink-400"
            onClick={() => dispatch(setCategory("comics"))}
          >
            Checkout
          </span>
        </Link>
      </div>
    </section>
  );
};

export default ComicsSection;
