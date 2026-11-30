import { cn } from "cn";
import Image from "next/image";
import { sampleProducts } from "@/components/card/StoreProductCard";
import type { CoralTemplateDefinition } from "../templates/CoralTemplate";

type StorefrontHeroProps = {
    template: CoralTemplateDefinition;
    compact: boolean;
};

type HeroCopyProps = StorefrontHeroProps & {
    light?: boolean;
    centered?: boolean;
    large?: boolean;
};

function HeroCopy({ template, compact, light = false, centered = false, large = false }: HeroCopyProps) {
    const palette = template.palette;
    const textColor = light ? "#ffffff" : palette.text;
    const mutedColor = light ? "rgba(255,255,255,.82)" : palette.mutedText;

    return (
        <div className={cn("relative z-10 flex min-w-0 flex-col", centered && "items-center text-center")}>
            <p className={cn("uppercase tracking-[0.18em]", compact ? "text-[8px]" : "text-[10px]")} style={{ color: light ? palette.accent : palette.primary }}>
                {template.eyebrow}
            </p>
            <h1
                className={cn("mt-3 font-semibold leading-[0.98] tracking-[-0.04em]", compact ? "text-xl" : large ? "text-4xl sm:text-6xl lg:text-7xl" : "text-3xl sm:text-5xl")}
                style={{ color: textColor, fontFamily: template.headingFont }}
            >
                {template.headline}
            </h1>
            {!compact ? <p className="mt-4 max-w-xl text-sm leading-relaxed sm:text-base" style={{ color: mutedColor }}>{template.story}</p> : null}
            {!compact ? (
                <a
                    href="#collection"
                    className="mt-5 inline-flex w-fit items-center justify-center px-5 py-3 text-xs font-semibold transition-opacity hover:opacity-85"
                    style={{
                        backgroundColor: light ? "#ffffff" : palette.buttonBackground,
                        color: light ? "#171717" : palette.buttonText,
                        borderRadius: "2px",
                    }}
                >
                    Explore the collection
                </a>
            ) : null}
        </div>
    );
}

type HeroPhotoProps = {
    template: CoralTemplateDefinition;
    productIndex?: number;
    className: string;
    grayscale?: boolean;
};

function HeroPhoto({ template, productIndex = template.heroProductIndex, className, grayscale = false }: HeroPhotoProps) {
    const product = sampleProducts[productIndex] ?? sampleProducts[0];

    return (
        <div className={cn("relative min-h-0 overflow-hidden", className)} style={{ backgroundColor: template.palette.secondary }}>
            <Image
                src={product.image}
                alt={`${product.name} from ${template.storeName}`}
                fill
                sizes="(max-width: 640px) 100vw, 60vw"
                className={cn("object-cover", grayscale && "grayscale")}
            />
        </div>
    );
}

export default function CoralEditorialHero({ template, compact }: StorefrontHeroProps) {
    return (
        <section className={cn("overflow-hidden", compact ? "p-3" : "p-5 sm:p-10")} style={{ backgroundColor: template.palette.secondary }}>
            <div className={cn("grid items-end gap-4", compact ? "grid-cols-[1fr_.8fr]" : "grid-cols-1 md:grid-cols-[.8fr_1.2fr]")}>
                <HeroCopy template={template} compact={compact} />
                <HeroPhoto template={template} className={compact ? "aspect-[4/3] rounded-t-full" : "aspect-[4/3] rounded-t-[12rem]"} />
            </div>
        </section>
    );
}
