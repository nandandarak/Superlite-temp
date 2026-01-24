import { Card } from "@/components/ui/card";

const PricingCard = ({ title, price, unit }: { title: string; price: string; unit: string }) => (
    <Card className="bg-background-dark/50 border-white/10 p-4 flex flex-col gap-1 items-center justify-center text-center hover:border-white/20 transition-colors">
        <span className="text-primary-orange font-bold text-xl">{price}</span>
        <span className="text-xs text-muted-foreground uppercase tracking-wider font-medium">{title}</span>
        <span className="text-[10px] text-muted-foreground/60">{unit}</span>
    </Card>
);

const ModelPricing = () => {
    return (
        <div className="w-full">
            <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">Pricing</h4>
            <div className="grid grid-cols-3 gap-3">
                <PricingCard title="Input" price="$0.10" unit="/ 1M TOKENS" />
                <PricingCard title="Cached" price="$0.05" unit="/ 1M TOKENS" />
                <PricingCard title="Output" price="$0.40" unit="/ 1M TOKENS" />
            </div>
        </div>
    );
};

export default ModelPricing;
