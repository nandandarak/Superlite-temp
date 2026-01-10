import { useEffect } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import FeatureSections from "@/components/FeatureSections";
import Footer from "@/components/Footer";
import { useAnalytics } from "@/hooks/use-analytics";

const Index = () => {
  const { logPageView } = useAnalytics();

  useEffect(() => {
    logPageView("Home Page");
  }, [logPageView]);

  return (
    <div className="min-h-screen flex flex-col w-full bg-background-dark relative">
      <Header />
      <HeroSection />
      <FeatureSections />
      <Footer />
    </div>
  );
};

export default Index;
