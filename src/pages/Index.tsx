import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ValuePillars from "@/components/ValuePillars";
import SuperLiteDifference from "@/components/SuperLiteDifference";
import UseCases from "@/components/UseCases";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

const Index = () => {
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
