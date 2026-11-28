import Banner from "../components/Home/Banner";
import ComicsSection from "../components/Home/ComicsSection";
import ClothesSection from "../components/Home/ClothesSection";
import ActionFigureSection from "../components/Home/ActionFigureSection";
import StickySection from "../components/Home/StickySection";

const Home = () => {
  return (
    <>
      <Banner />

      <div className="h-1 w-full bg-pink-500" />

      <StickySection className="z-10">
        <ComicsSection />
      </StickySection>

      <StickySection className="z-20">
        <ClothesSection />
      </StickySection>

      <hr />

      <StickySection className="z-30">
        <ActionFigureSection />
      </StickySection>
    </>
  );
};

export default Home;
