import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ModelCard from "@/components/ModelCard";
import { useAnalytics } from "@/hooks/use-analytics";

const Models = () => {
    const { logPageView } = useAnalytics();
    const [expandedModel, setExpandedModel] = useState<string | null>(null);

    useEffect(() => {
        logPageView("Models Page");
    }, [logPageView]);

    const models = [
        {
            name: "Ramanujan-v1-Instruct",
            description: "A fast, instruction-tuned large language model optimized for precise responses, structured outputs, and real-world task execution.",
            tags: ["Chat", "Instruct", "Reasoning"],
            isNew: true,
            contextWindow: "224K",
            capabilities: ["Tool calls", "JSON mode", "Function calling"],
            pricing: { input: "$0.7", cached: "$0.3", output: "$0.7" }
        },
        {
            name: "Ramanujan-v1-Thinking",
            description: "A deep-reasoning language model designed for step-by-step thinking, complex problem solving, and analytical tasks.",
            tags: ["Chat", "Reasoning", "Thinking"],
            isNew: true,
            contextWindow: "224K",
            capabilities: ["Chain of thought", "Complex reasoning", "Math"],
            pricing: { input: "$0.7", cached: "$0.3", output: "$0.7" }
        },
    ];

    return (
        <div className="min-h-screen flex flex-col w-full bg-background-dark relative">
            <Header />

            {/* Background Elements */}
            <div className="absolute inset-0 grid-bg opacity-[0.2] pointer-events-none fixed" />
            <div className="scan-line fixed" />

            <main className="flex-grow pt-32 pb-20 px-6 lg:px-12 relative z-10">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-12 text-center">
                        <h1 className="text-4xl lg:text-5xl font-bold tracking-tighter text-white mb-4 font-display">
                            Explore <span className="text-primary-orange">Models</span>
                        </h1>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                            Discover our specialized, edge-native AI models designed for privacy, speed, and intelligence.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto items-start">
                        {models.map((model) => (
                            <ModelCard
                                key={model.name}
                                {...model}
                                isOpen={expandedModel === model.name}
                                onToggle={() => setExpandedModel(expandedModel === model.name ? null : model.name)}
                            />
                        ))}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Models;
