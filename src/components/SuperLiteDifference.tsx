const SuperLiteDifference = () => {
  return (
    <section className="py-24 px-6 bg-background">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-12">
          <h2 className="mb-6">The SuperLite Difference</h2>
          <div className="w-20 h-1 bg-action mx-auto mb-8" />
        </div>

        <div className="space-y-8 text-lg leading-relaxed text-foreground/90">
          <p>
            Traditional cloud-based AI solutions introduce inherent vulnerabilities: data exposure during transmission, 
            dependency on external infrastructure, unpredictable latency, and compliance challenges across jurisdictions. 
            They require constant network connectivity and create recurring subscription costs that scale with usage.
          </p>

          <p>
            <strong className="text-foreground">SuperLite.AI fundamentally changes this paradigm.</strong> We're building 
            a fleet of small language models designed for B2B use-cases, where every machine can have its own brain—independent 
            of network connectivity and fully capable offline. Our edge AI architecture ensures that your sensitive data never 
            traverses external networks. All processing occurs on-device or within your controlled infrastructure, delivering 
            instant results while maintaining absolute data sovereignty.
          </p>

          <p>
            Our first product, <strong className="text-foreground">SuperLite Mobile Assistant</strong>, demonstrates the power 
            of this approach. It showcases how modern AI assistants can run entirely on-device with zero subscription costs, 
            complete privacy, and full offline functionality. This is just the beginning of our fleet—each model optimized for 
            specific use cases and deployment scenarios.
          </p>

          {/* <div className="bg-accent p-8 rounded-lg border-l-4 border-action mt-8">
            <p className="text-foreground font-medium mb-2">
              "SuperLite.AI's fleet approach allows us to deploy specialized AI models exactly where we need them, 
              without worrying about cloud dependencies or data privacy concerns. It's the edge computing advantage we've been waiting for."
            </p>
            <p className="text-sm text-muted-foreground">
              — Enterprise Technology Leader
            </p>
          </div> */}

          <p>
            Our SuperLite models are optimized for efficiency without sacrificing accuracy. Through advanced 
            compression techniques and intelligent model distillation, we deliver production-ready AI that runs 
            seamlessly on your existing hardware infrastructure—from mobile devices to enterprise servers. Each 
            model in our fleet is designed to be private, scalable, distributed, and fully functional offline.
          </p>

          <p>
            Whether you need AI for customer service, document analysis, real-time decision making, or specialized 
            industry applications, our fleet of small language models provides the flexibility to choose the right 
            solution for each task—all while maintaining complete control over your data and operations.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SuperLiteDifference;
