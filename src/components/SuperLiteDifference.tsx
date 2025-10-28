import DataContainmentAnimation from "./DataContainmentAnimation";

const SuperLiteDifference = () => {
  return (
    <section className="py-24 px-6 bg-background">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-12">
          <h2 className="mb-6">The SuperLite Difference</h2>
          <div className="w-20 h-1 bg-secondary mx-auto mb-8" />
        </div>

        <DataContainmentAnimation />

        <div className="space-y-8 text-lg leading-relaxed text-foreground/90">
          <p>
            Traditional cloud-based AI solutions introduce inherent vulnerabilities: data exposure during transmission, 
            dependency on external infrastructure, unpredictable latency, and compliance challenges across jurisdictions.
          </p>

          <p>
            <strong className="text-foreground">SuperLite.AI fundamentally changes this paradigm.</strong> Our localized 
            AI architecture ensures that your sensitive data never traverses external networks. All processing occurs 
            on-device or within your controlled infrastructure, delivering instant results while maintaining absolute 
            data sovereignty.
          </p>

          <p>
            This approach is particularly critical for enterprises in regulated industries—<strong className="text-foreground">financial 
            services, healthcare, defense, and critical infrastructure</strong>—where data breaches aren't just costly, 
            they're existential threats.
          </p>

          <div className="bg-accent p-8 rounded-lg border-l-4 border-secondary mt-8">
            <p className="text-foreground font-medium mb-2">
              "With SuperLite.AI, we've achieved the impossible: enterprise-grade AI performance without 
              compromising our zero-trust security architecture."
            </p>
            <p className="text-sm text-muted-foreground">
              — CTO, Fortune 500 Financial Institution
            </p>
          </div>

          <p>
            Our SuperLite models are optimized for efficiency without sacrificing accuracy. Through advanced 
            compression techniques and intelligent model distillation, we deliver production-ready AI that runs 
            seamlessly on your existing hardware infrastructure.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SuperLiteDifference;
