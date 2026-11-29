import Image from "next/image";
import { cn } from "cn";
import { sampleProducts } from "@/components/card/StoreProductCard";
import StorefrontProductGrid from "./StorefrontProductGrid";
import type { StorefrontTemplateProps } from "../types";

type HeroCopyProps = {
    template: StorefrontTemplateProps["template"];
    compact: boolean;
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
            <p
                className={cn("uppercase tracking-[0.18em]", compact ? "text-[8px]" : "text-[10px]")}
                style={{ color: light ? palette.accent : palette.primary }}
            >
                {template.eyebrow}
            </p>
            <h1
                className={cn(
                    "mt-3 font-semibold leading-[0.98] tracking-[-0.04em]",
                    compact ? "text-xl" : large ? "text-4xl sm:text-6xl lg:text-7xl" : "text-3xl sm:text-5xl",
                )}
                style={{ color: textColor, fontFamily: template.headingFont }}
            >
                {template.headline}
            </h1>
            {!compact ? (
                <p className="mt-4 max-w-xl text-sm leading-relaxed sm:text-base" style={{ color: mutedColor }}>
                    {template.story}
                </p>
            ) : null}
            {!compact ? (
                <a
                    href="#collection"
                    className="mt-5 inline-flex w-fit items-center justify-center px-5 py-3 text-xs font-semibold transition-opacity hover:opacity-85"
                    style={{
                        backgroundColor: light ? "#ffffff" : palette.buttonBackground,
                        color: light ? "#171717" : palette.buttonText,
                        borderRadius: template.heroLayout === "pastel-center" || template.heroLayout === "fresh-organic" ? "999px" : "2px",
                    }}
                >
                    Explore the collection
                </a>
            ) : null}
        </div>
    );
}

type HeroPhotoProps = {
    template: StorefrontTemplateProps["template"];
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

type HeroProps = {
    template: StorefrontTemplateProps["template"];
    compact: boolean;
};

function StorefrontHero({ template, compact }: HeroProps) {
    const palette = template.palette;
    const heroCopy = <HeroCopy template={template} compact={compact} />;
    const photo = (className: string, productIndex?: number, grayscale?: boolean) => (
        <HeroPhoto template={template} productIndex={productIndex} className={className} grayscale={grayscale} />
    );

    switch (template.heroLayout) {
        case "quiet":
            return (
                <section className={cn("grid items-center gap-5", compact ? "grid-cols-[1.05fr_.95fr] p-3" : "grid-cols-1 p-5 sm:grid-cols-[1fr_.85fr] sm:p-10")} style={{ backgroundColor: palette.surface }}>
                    {heroCopy}
                    {photo(compact ? "aspect-square" : "aspect-[4/3]")}
                </section>
            );
        case "natural-split":
            return (
                <section className={cn("grid items-center gap-0 overflow-hidden", compact ? "grid-cols-[.9fr_1.1fr]" : "grid-cols-1 md:grid-cols-[.95fr_1.05fr]")} style={{ backgroundColor: palette.secondary }}>
                    {photo(compact ? "aspect-[4/3]" : "aspect-[5/4]")}
                    <div className={compact ? "p-3" : "p-5 sm:p-10"}>{heroCopy}</div>
                </section>
            );
        case "mono-editorial":
            return (
                <section className="relative overflow-hidden bg-black">
                    {photo(compact ? "aspect-[2/1]" : "aspect-[2/1] sm:aspect-[2.4/1]", undefined, true)}
                    <div className="absolute inset-0 bg-black/45" />
                    <div className={cn("absolute inset-0 flex items-end", compact ? "p-3" : "p-5 sm:p-10")}>
                        <HeroCopy template={template} compact={compact} light large />
                    </div>
                </section>
            );
        case "pastel-center":
            return (
                <section className={cn("overflow-hidden rounded-[2rem] text-center", compact ? "p-4" : "p-6 sm:p-12")} style={{ backgroundColor: palette.secondary }}>
                    <HeroCopy template={template} compact={compact} centered />
                    <div className={cn("mt-5 grid grid-cols-3 gap-2", compact && "mt-3")}>
                        {photo("aspect-square rounded-full", 7)}
                        {photo("aspect-square rounded-full", 2)}
                        {photo("aspect-square rounded-full", 5)}
                    </div>
                </section>
            );
        case "vogue-cover":
            return (
                <section className="relative overflow-hidden bg-black">
                    {photo(compact ? "aspect-[1.7/1]" : "aspect-[2/1] sm:aspect-[2.4/1]")}
                    <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/25 to-transparent" />
                    <div className={cn("absolute inset-0 flex items-center", compact ? "p-4" : "p-6 sm:p-12")}>
                        <div className="max-w-2xl">
                            <HeroCopy template={template} compact={compact} light large />
                        </div>
                    </div>
                </section>
            );
        case "street-promo":
            return (
                <section className={cn("grid overflow-hidden", compact ? "grid-cols-[1fr_1fr]" : "grid-cols-1 md:grid-cols-[.85fr_1.15fr]")} style={{ backgroundColor: palette.surface }}>
                    <div className={cn("flex flex-col justify-center", compact ? "p-3" : "p-5 sm:p-10")}>
                        {heroCopy}
                    </div>
                    {photo(compact ? "aspect-[4/3]" : "aspect-[4/3] md:aspect-auto md:min-h-96")}
                </section>
            );
        case "blush-split":
            return (
                <section className={cn("grid items-center gap-4 rounded-3xl p-3 sm:p-5", compact ? "grid-cols-[1fr_1fr]" : "grid-cols-1 md:grid-cols-[1fr_1fr]")} style={{ backgroundColor: palette.secondary }}>
                    {photo(compact ? "aspect-square rounded-2xl" : "aspect-[4/5] rounded-[2rem]")}
                    <div className={compact ? "p-2" : "p-3 sm:p-8"}>{heroCopy}</div>
                </section>
            );
        case "denim-catalog":
            return (
                <section className="overflow-hidden border-y-2" style={{ borderColor: palette.primary, backgroundColor: palette.surface }}>
                    <div className={cn("grid items-center gap-4", compact ? "grid-cols-[1fr_.7fr] p-3" : "grid-cols-1 p-5 sm:grid-cols-[1.15fr_.85fr] sm:p-10")}>
                        {heroCopy}
                        {photo(compact ? "aspect-square" : "aspect-[4/3]")}
                    </div>
                    <div className="flex items-center justify-between border-t px-3 py-2 text-[9px] uppercase tracking-[0.16em] sm:px-5" style={{ borderColor: palette.border, color: palette.mutedText }}>
                        <span>Independent denim</span><span>Fit / fabric / finish</span>
                    </div>
                </section>
            );
        case "obsidian-cover":
            return (
                <section className="relative overflow-hidden bg-black">
                    {photo(compact ? "aspect-[1.8/1]" : "aspect-[2/1] sm:aspect-[2.5/1]")}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/10" />
                    <div className={cn("absolute inset-0 flex items-end", compact ? "p-3" : "p-5 sm:p-10")}>
                        <HeroCopy template={template} compact={compact} light large />
                    </div>
                </section>
            );
        case "emerald-split":
            return (
                <section className={cn("grid items-stretch overflow-hidden", compact ? "grid-cols-[1fr_1fr]" : "grid-cols-1 md:grid-cols-[1fr_1.2fr]")} style={{ backgroundColor: palette.surface }}>
                    <div className={cn("flex flex-col justify-center", compact ? "p-3" : "p-5 sm:p-10")}>
                        {heroCopy}
                        {!compact ? <p className="mt-6 border-t pt-3 text-[10px] uppercase tracking-[0.2em]" style={{ borderColor: palette.accent, color: palette.accent }}>Small batch / hand finished</p> : null}
                    </div>
                    {photo(compact ? "aspect-[4/3]" : "aspect-[4/3] md:aspect-auto md:min-h-96")}
                </section>
            );
        case "champagne-arch":
            return (
                <section className={cn("text-center", compact ? "px-4 py-4" : "px-5 py-8 sm:px-10 sm:py-12")}>
                    <HeroCopy template={template} compact={compact} centered />
                    <div className={cn("mx-auto mt-5 w-4/5 overflow-hidden rounded-t-[999px]", compact ? "h-28" : "h-44 sm:h-72")}>
                        {photo("h-full w-full")}
                    </div>
                </section>
            );
        case "pop-mosaic":
            return (
                <section className={cn("grid grid-cols-2 gap-2", compact ? "min-h-32" : "min-h-72 gap-3")}>
                    <div className={cn("flex flex-col justify-center", compact ? "p-3" : "p-5 sm:p-8")} style={{ backgroundColor: palette.secondary }}>
                        <HeroCopy template={template} compact={compact} />
                    </div>
                    <div className="grid grid-rows-2 gap-2">
                        {photo("h-full min-h-0", 3)}
                        {photo("h-full min-h-0", 5)}
                    </div>
                </section>
            );
        case "coral-editorial":
            return (
                <section className={cn("overflow-hidden", compact ? "p-3" : "p-5 sm:p-10")} style={{ backgroundColor: palette.secondary }}>
                    <div className={cn("grid items-end gap-4", compact ? "grid-cols-[1fr_.8fr]" : "grid-cols-1 md:grid-cols-[.8fr_1.2fr]")}>
                        <HeroCopy template={template} compact={compact} />
                        {photo(compact ? "aspect-[4/3] rounded-t-full" : "aspect-[4/3] rounded-t-[12rem]")}
                    </div>
                </section>
            );
        case "fresh-organic":
            return (
                <section className={cn("grid items-center gap-3", compact ? "grid-cols-[1fr_1fr] p-3" : "grid-cols-1 p-5 sm:grid-cols-[.9fr_1.1fr] sm:p-10")} style={{ backgroundColor: palette.surface }}>
                    <div>{heroCopy}</div>
                    <div className="grid grid-cols-[1.2fr_.8fr] items-end gap-2">
                        {photo(compact ? "aspect-square rounded-t-full" : "aspect-[4/5] rounded-t-full")}
                        {photo(compact ? "aspect-[4/5] rounded-2xl" : "aspect-[3/4] rounded-2xl", 7)}
                    </div>
                </section>
            );
        case "electric-brutalist":
            return (
                <section className="relative overflow-hidden" style={{ backgroundColor: palette.secondary }}>
                    <div className={cn("grid items-center gap-3", compact ? "grid-cols-[1fr_.8fr] p-3" : "grid-cols-1 p-5 sm:grid-cols-[1.1fr_.9fr] sm:p-10")}>
                        <div>
                            <span className="mb-3 inline-block px-2 py-1 text-[8px] font-bold uppercase tracking-[0.2em]" style={{ backgroundColor: palette.accent, color: palette.buttonText }}>
                                {template.eyebrow}
                            </span>
                            <h1 className={cn("font-black uppercase leading-[.82] tracking-[-.08em]", compact ? "text-2xl" : "text-5xl sm:text-7xl")} style={{ color: palette.text, fontFamily: template.headingFont }}>
                                {template.headline}
                            </h1>
                            {!compact ? <p className="mt-4 max-w-sm text-sm" style={{ color: palette.mutedText }}>{template.story}</p> : null}
                        </div>
                        {photo(compact ? "aspect-[4/5] -rotate-2 border-4" : "aspect-[4/5] -rotate-2 border-[10px]")}
                    </div>
                    <div className="h-2 w-full" style={{ backgroundColor: palette.accent }} />
                </section>
            );
    }

    return null;
}

type StorefrontRendererProps = StorefrontTemplateProps;

export default function StorefrontRenderer({ template, cardStyle, viewport }: StorefrontRendererProps) {
    const compact = viewport === "thumbnail";
    const palette = template.palette;
    const headerStyles = {
        spread: "flex flex-col items-start sm:flex-row sm:items-center sm:justify-between",
        centered: "flex flex-col items-center text-center",
        editorial: "flex flex-col items-center sm:grid sm:grid-cols-[1fr_auto_1fr] sm:items-center",
        stacked: "flex flex-col items-start",
    };

    return (
        <div id="top" className="min-w-0 overflow-hidden" style={{ backgroundColor: palette.background, color: palette.text, fontFamily: template.bodyFont }}>
            {template.promo ? (
                <div className="px-3 py-2 text-center text-[9px] font-bold uppercase tracking-[0.16em]" style={{ backgroundColor: palette.accent, color: palette.buttonText }}>
                    {template.promo}
                </div>
            ) : null}
            <header className={cn("gap-3 border-b px-1 py-3", headerStyles[template.headerLayout])} style={{ borderColor: palette.border }}>
                <a href="#top" className="min-w-0 font-bold tracking-[0.16em]" style={{ color: palette.primary, fontFamily: template.headingFont, fontSize: compact ? "10px" : "14px" }}>
                    {template.storeName}
                </a>
                <nav aria-label="Store navigation" className={cn("flex flex-wrap items-center gap-3", template.headerLayout === "editorial" ? "justify-center" : "", template.headerLayout === "centered" ? "justify-center" : "")}>
                    {template.navItems.map((item) => (
                        <a
                            key={item}
                            href="#collection"
                            className={cn("whitespace-nowrap transition-opacity hover:opacity-70", compact ? "text-[8px]" : "text-[11px]")}
                            style={{ color: palette.mutedText }}
                        >
                            {item}
                        </a>
                    ))}
                </nav>
                {template.headerLayout !== "stacked" ? (
                    <a
                        href="#collection"
                        className={cn(
                            "text-[9px] font-semibold uppercase tracking-[0.1em]",
                            template.headerLayout === "spread" ? "self-end sm:justify-self-end" : "self-center sm:justify-self-end",
                        )}
                        style={{ color: palette.primary }}
                    >
                        Shop
                    </a>
                ) : null}
            </header>

            <div className={compact ? "mt-3" : "mt-5 sm:mt-7"}>
                <StorefrontHero template={template} compact={compact} />
            </div>

            <StorefrontProductGrid template={template} cardStyle={cardStyle} viewport={viewport} />

            <footer className={cn("mt-8 border-t", compact ? "px-2 py-3" : "px-2 py-6")} style={{ borderColor: palette.border, color: palette.mutedText }}>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <span className="font-semibold tracking-[0.14em]" style={{ color: palette.primary }}>{template.storeName}</span>
                    <p className="text-[10px]">{template.footerNote}</p>
                    {!compact ? (
                        <nav aria-label="Footer navigation" className="flex gap-3 text-[10px]">
                            <a href="#top">Contact</a><a href="#top">Shipping</a><a href="#top">Instagram</a>
                        </nav>
                    ) : null}
                </div>
            </footer>
        </div>
    );
}
