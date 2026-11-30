import { cn } from "cn";
import Image from "next/image";
import { sampleProducts } from "@/components/card/StoreProductCard";
import type { ElectricTemplateDefinition } from "../templates/ElectricTemplate";

type StorefrontHeroProps = {
    template: ElectricTemplateDefinition;
    compact: boolean;
};

type HeroPhotoProps = {
    template: ElectricTemplateDefinition;
    productIndex?: number;
    className: string;
};

function HeroPhoto({ template, productIndex = template.heroProductIndex, className }: HeroPhotoProps) {
    const product = sampleProducts[productIndex] ?? sampleProducts[0];

    return (
        <div className={cn("relative min-h-0 overflow-hidden", className)} style={{ backgroundColor: template.palette.secondary }}>
            <Image
                src={product.image}
                alt={`${product.name} from ${template.storeName}`}
                fill
                sizes="(max-width: 640px) 100vw, 60vw"
                className="object-cover"
            />
        </div>
    );
}

export default function ElectricBrutalistHero({ template, compact }: StorefrontHeroProps) {
    return (
        <section className="relative overflow-hidden" style={{ backgroundColor: template.palette.secondary }}>
            <div className={cn("grid items-center gap-3", compact ? "grid-cols-[1fr_.8fr] p-3" : "grid-cols-1 p-5 sm:grid-cols-[1.1fr_.9fr] sm:p-10")}>
                <div>
                    <span className="mb-3 inline-block px-2 py-1 text-[8px] font-bold uppercase tracking-[0.2em]" style={{ backgroundColor: template.palette.accent, color: template.palette.buttonText }}>
                        {template.eyebrow}
                    </span>
                    <h1 className={cn("font-black uppercase leading-[.82] tracking-[-.08em]", compact ? "text-2xl" : "text-5xl sm:text-7xl")} style={{ color: template.palette.text, fontFamily: template.headingFont }}>
                        {template.headline}
                    </h1>
                    {!compact ? <p className="mt-4 max-w-sm text-sm" style={{ color: template.palette.mutedText }}>{template.story}</p> : null}
                </div>
                <HeroPhoto template={template} className={compact ? "aspect-[4/5] -rotate-2 border-4" : "aspect-[4/5] -rotate-2 border-[10px]"} />
            </div>
            <div className="h-2 w-full" style={{ backgroundColor: template.palette.accent }} />
        </section>
    );
}
