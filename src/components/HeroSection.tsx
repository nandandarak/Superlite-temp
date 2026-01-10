const HeroSection = () => {
  return (
    <section className="relative border-b border-border-dark overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-[0.2] pointer-events-none"></div>
      <div className="scan-line"></div>
      <div className="relative px-6 py-20 lg:px-12 lg:py-32 flex flex-col gap-10 max-w-5xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="font-mono text-xs text-primary-orange tracking-widest uppercase">
            Private. Scalable. Distributed.
          </span>
        </div>
        <div className="flex flex-col gap-6">
          <h1 className="text-5xl lg:text-7xl font-bold tracking-tighter leading-[1.1] text-white font-display">
            Vertical Intelligence.<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-orange to-orange-200">
              Edge Native.
            </span>
          </h1>
          <p className="text-lg lg:text-xl text-text-dim max-w-2xl font-light leading-relaxed">
            Purpose-built AI models for highly specific tasks—engineered to excel in real-world use-cases, and tuned for robust, reliable reasoning in each domain.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 pt-4">
          {/* <a href="#models" className="flex items-center justify-center rounded-lg h-12 px-6 bg-white text-background-dark text-sm font-bold uppercase tracking-wider hover:bg-gray-200 transition-colors duration-150">
            View Documentation
          </a> */}
          <a href="/mathllm" className="flex items-center justify-center rounded-lg h-12 px-6 bg-transparent border border-border-dark text-white text-sm font-bold uppercase tracking-wider hover:border-primary-orange hover:text-primary-orange transition-colors duration-150 group">
            <span className="mr-2">Explore Models</span>
            <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">
              arrow_forward
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

