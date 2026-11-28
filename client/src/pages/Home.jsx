import { LazyMotion } from "framer-motion";
import Banner from "../components/Home/Banner";
import ComicsSection from "../components/Home/ComicsSection";
import ClothesSection from "../components/Home/ClothesSection";
import ActionFigureSection from "../components/Home/ActionFigureSection";
import useStickyOffset from "../Hooks/useStickyOffset";

const loadMotionFeatures = () =>
  import("../utils/motionFeatures").then((mod) => mod.default);

const Home = () => {
  const [comicsRef, comicsTop] = useStickyOffset("comics");
  const [clothesRef, clothesTop] = useStickyOffset("clothes");
  const [actionFiguresRef, actionFiguresTop] = useStickyOffset("actionFigures");

  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <Banner />

      <div className="h-1 w-full bg-pink-500" />

      {/* Later sections sit higher in the stack so they slide over the earlier ones */}
      <div ref={comicsRef} className="sticky z-10" style={{ top: comicsTop }}>
        <ComicsSection />
      </div>

      <div ref={clothesRef} className="sticky z-20" style={{ top: clothesTop }}>
        <ClothesSection />
      </div>

      <hr />

      <div ref={actionFiguresRef} className="sticky z-30" style={{ top: actionFiguresTop }}>
        <ActionFigureSection />
      </div>
    </LazyMotion>
  );
};

export default Home;
