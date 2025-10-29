import { useEffect } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ValuePillars from "@/components/ValuePillars";
import SuperLiteDifference from "@/components/SuperLiteDifference";
import UseCases from "@/components/UseCases";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import { useAnalytics } from "@/hooks/use-analytics";

const Index = () => {
  const { logPageView } = useAnalytics();

  useEffect(() => {
    logPageView("Home Page");
  }, [logPageView]);

  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <ValuePillars />
      <SuperLiteDifference />
      <UseCases />
      <FinalCTA />
      <Footer />
    </div>
  );
};

export default Index;
