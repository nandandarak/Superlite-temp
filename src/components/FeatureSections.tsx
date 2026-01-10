const FeatureSections = () => {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
      {/* On-Device Sovereignty Section */}
      <div className="border-b lg:border-b-0 lg:border-r border-border-dark p-8 lg:p-12 flex flex-col justify-between group relative overflow-hidden">
        <div className="absolute inset-0 bg-surface-dark opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
        <div className="relative z-10 flex flex-col gap-6">
          <div className="h-10 w-10 border border-border-dark bg-background-dark flex items-center justify-center rounded text-primary-orange mb-2">
            <span className="material-symbols-outlined">lock_person</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white font-display">On-Device Personal Assistant</h2>
          <p className="text-text-dim leading-relaxed max-w-md">
            Private-by-design mobile assistant. Data never leaves your device's local memory. Our quantized models deliver cloud-grade performance with zero external API calls.
          </p>
          <ul className="flex flex-col gap-3 pt-4">
            <li className="flex items-center gap-3 text-sm text-gray-300">
              <span className="material-symbols-outlined text-primary-orange text-[18px]">check_circle</span>
              <span>Offline-first architecture</span>
            </li>
            <li className="flex items-center gap-3 text-sm text-gray-300">
              <span className="material-symbols-outlined text-primary-orange text-[18px]">check_circle</span>
              <span>End-to-end encrypted storage</span>
            </li>
            <li className="flex items-center gap-3 text-sm text-gray-300">
              <span className="material-symbols-outlined text-primary-orange text-[18px]">check_circle</span>
              <span>Sub-100ms cold boot time</span>
            </li>
          </ul>
          <div className="pt-6">
            <a className="inline-flex items-center gap-2 text-primary-orange font-mono text-sm uppercase tracking-wider hover:text-white transition-colors" href="https://opensource.com/article/23/3/what-edge-native-application" target="_blank">
              Learn about Edge Native
              <span className="material-symbols-outlined text-[16px]">arrow_outward</span>
            </a>
          </div>
        </div>
        <div className="relative z-10 mt-12 w-full flex justify-center">
          <div className="relative w-full max-w-[320px] aspect-[9/16] bg-black border border-border-dark rounded-[2rem] p-4 shadow-2xl">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 h-6 w-32 bg-[#1a1a1a] rounded-b-xl z-20"></div>
            <div className="h-full w-full bg-[#111] rounded-[1.5rem] overflow-hidden flex flex-col relative">
              <div className="flex-1 p-6 flex flex-col justify-center items-center gap-4">
                <span className="material-symbols-outlined text-border-dark text-6xl animate-pulse">shield_lock</span>
                <div className="w-full h-1 bg-border-dark rounded overflow-hidden">
                  <div className="h-full bg-primary-orange w-2/3"></div>
                </div>
                <div className="font-mono text-[10px] text-primary-orange text-center">
                  PROCESSING LOCALLY<br/>
                  <span className="text-text-dim">OFFLINE AI ASSISTANT</span>
                </div>
              </div>
              <div className="h-16 border-t border-border-dark/50 bg-[#161616] p-4 flex justify-between items-center">
                <div className="h-2 w-8 bg-border-dark rounded"></div>
                <div className="h-8 w-8 rounded-full bg-border-dark/50"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Vision-to-Logic API Section */}
      <div className="p-8 lg:p-12 flex flex-col justify-between bg-surface-dark/30">
        <div className="flex flex-col gap-6">
          <div className="h-10 w-10 border border-border-dark bg-background-dark flex items-center justify-center rounded text-primary-orange mb-2">
            <span className="material-symbols-outlined">view_in_ar</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white font-display">Vision-to-Logic API</h2>
          <p className="text-text-dim leading-relaxed max-w-md">
            MathLLM decomposes visual mathematical problems into executable logic steps. It bridges the gap between pixel data and symbolic reasoning engines.
          </p>
          <div className="pt-2">
            <a href="/mathllm" className="flex items-center justify-center rounded-lg h-10 px-5 bg-primary-orange/10 text-primary-orange border border-primary-orange/20 text-sm font-bold uppercase tracking-wider hover:bg-primary-orange hover:text-white transition-all duration-150">
              Enter MathLLM Playground
            </a>
          </div>
        </div>
        <div className="mt-12 w-full font-mono text-xs lg:text-sm">
          <div className="w-full bg-[#0d0d0d] border border-border-dark rounded-lg overflow-hidden shadow-xl">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border-dark bg-[#141414]">
              <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
              <span className="ml-2 text-text-dim">inference_log.json</span>
            </div>
            <div className="p-6 overflow-x-auto text-gray-300 leading-relaxed">
              <div className="flex gap-4 mb-2">
                <span className="text-text-dim select-none">01</span>
                <span><span className="text-purple-400">INPUT</span>: Image&lt;Tensor[1024, 1024, 3]&gt;</span>
              </div>
              <div className="flex gap-4 mb-2">
                <span className="text-text-dim select-none">02</span>
                <span><span className="text-blue-400">DETECT</span>: "Integral from 0 to 1 of x^2 dx"</span>
              </div>
              <div className="flex gap-4 mb-2">
                <span className="text-text-dim select-none">03</span>
                <span><span className="text-yellow-400">DECOMPOSE</span>:</span>
              </div>
              <div className="flex gap-4 mb-2">
                <span className="text-text-dim select-none">04</span>
                <span className="pl-8 text-text-dim">{'{'}</span>
              </div>
              <div className="flex gap-4 mb-2">
                <span className="text-text-dim select-none">05</span>
                <span className="pl-12">"symbolic_rep": <span className="text-green-400">"∫(0,1) x^2 dx"</span>,</span>
              </div>
              <div className="flex gap-4 mb-2">
                <span className="text-text-dim select-none">06</span>
                <span className="pl-12">"solver_engine": <span className="text-green-400">"Aryabhata-Math-v1"</span>,</span>
              </div>
              <div className="flex gap-4 mb-2">
                <span className="text-text-dim select-none">07</span>
                <span className="pl-12">"confidence": <span className="text-primary-orange">0.9982</span></span>
              </div>
              <div className="flex gap-4 mb-2">
                <span className="text-text-dim select-none">08</span>
                <span className="pl-8 text-text-dim">{'}'}</span>
              </div>
              <div className="flex gap-4">
                <span className="text-text-dim select-none">09</span>
                <span className="animate-pulse">_</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureSections;

