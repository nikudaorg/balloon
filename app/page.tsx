import {
  Stars,
  Navigation,
  Hero,
  WhySection,
  BuildGuide,
  Specs,
  Disclaimer,
  Footer,
} from "@/components";

const Home = () => {
  return (
    <>
      <div className="gradient-bg" />
      <Stars />
      <Navigation />
      <main>
        <Hero />
        <WhySection />
        <BuildGuide />
        <Specs />
        <Disclaimer />
      </main>
      <Footer />
    </>
  );
};

export default Home;
