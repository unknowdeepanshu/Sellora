import { cn } from "cn";
import { StoreProductCard, sampleProducts } from "@/components/card/StoreProductCard";
import type { ProductCardStyle } from "@/components/card/StoreProductCard";
import type { StorefrontViewport } from "../../types";
import MonoEditorialHero from "../heroes/MonoEditorialHero";

export const monoStudioTemplateDefinition = {
    id: "mono-studio",
    name: "Mono Studio",
    category: "Minimal & Modern",
    description: "Black-and-white contrast with oversized type and a gallery-like rhythm.",
    layout: "High-contrast editorial feature",
    palette: {
        primary: "#050505",
        secondary: "#eeeeec",
        background: "#f7f7f5",
        surface: "#ffffff",
        text: "#080808",
        mutedText: "#666666",
        border: "#bdbdbb",
        accent: "#111111",
        buttonBackground: "#050505",
        buttonText: "#ffffff",
    },
    heroLayout: "mono-editorial",
    gridLayout: "editorial",
    headerLayout: "editorial",
    bodyFont: "Arial, Helvetica, sans-serif",
    headingFont: "Impact, Haettenschweiler, sans-serif",
    storeName: "MONO / STUDIO",
    navItems: ["Collection 01", "Studio", "Index"],
    eyebrow: "Objects in focus / 001",
    headline: "Less, but with intent.",
    story: "A tightly edited collection where shape, texture, and utility do the talking.",
    promo: undefined,
    heroProductIndex: 2,
    footerNote: "Independent objects. Clear point of view.",
} as const;

export type MonoStudioTemplateDefinition = typeof monoStudioTemplateDefinition;

type MonoStudioTemplateProps = {
    cardStyle: ProductCardStyle;
    viewport: StorefrontViewport;
};

export default function MonoStudioTemplate({ cardStyle, viewport }: MonoStudioTemplateProps) {
    const template = monoStudioTemplateDefinition;
    const compact = viewport === "thumbnail";
    const mobile = viewport === "mobile";
    const products = sampleProducts.slice(0, compact ? 2 : sampleProducts.length);
    const palette = template.palette;
    const hasShopLink: boolean = true;

    return (
        <div
            id="top"
            className="min-w-0 overflow-hidden"
            style={{ backgroundColor: palette.background, color: palette.text, fontFamily: template.bodyFont }}
        >
            {template.promo ? (
                <div className="px-3 py-2 text-center text-[9px] font-bold uppercase tracking-[0.16em]" style={{ backgroundColor: palette.accent, color: palette.buttonText }}>
                    {template.promo}
                </div>
            ) : null}
            <header className={cn("gap-3 border-b px-1 py-3", "flex flex-col items-center sm:grid sm:grid-cols-[1fr_auto_1fr] sm:items-center")} style={{ borderColor: palette.border }}>
                <a href="#top" className="min-w-0 font-bold tracking-[0.16em]" style={{ color: palette.primary, fontFamily: template.headingFont, fontSize: compact ? "10px" : "14px" }}>
                    {template.storeName}
                </a>
                <nav aria-label="Store navigation" className={cn("flex flex-wrap items-center gap-3", "justify-center")}>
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
                {hasShopLink ? (
                    <a
                        href="#collection"
                        className={cn("text-[9px] font-semibold uppercase tracking-[0.1em]", "self-center sm:justify-self-end")}
                        style={{ color: palette.primary }}
                    >
                        Shop
                    </a>
                ) : null}
            </header>

            <div className={compact ? "mt-3" : "mt-5 sm:mt-7"}>
                <MonoEditorialHero template={template} compact={compact} />
            </div>

            <section id="collection" className={cn(compact ? "mt-4" : "mt-8 sm:mt-12")}>
                <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                    <div>
                        <p className={cn("uppercase tracking-[0.18em]", compact ? "text-[8px]" : "text-[10px]")} style={{ color: palette.accent }}>
                            {compact ? "The collection" : "Discover the collection"}
                        </p>
                        <h2 className={cn("mt-1 font-semibold", compact ? "text-sm" : "text-xl sm:text-2xl")} style={{ color: palette.text, fontFamily: template.headingFont }}>
                            {"Considered for you"}
                        </h2>
                    </div>
                    {!compact ? (
                        <a href="#top" className="text-xs underline underline-offset-4" style={{ color: palette.mutedText }}>
                            View all products
                        </a>
                    ) : null}
                </div>
                <div className={cn("grid", mobile ? "grid-cols-1" : "grid-cols-2", "gap-6", !mobile && "md:grid-cols-3")}>
                    {products.map((product) => (
                        <div
                            key={product.id}
                        >
                            <StoreProductCard product={product} style={cardStyle} palette={palette} compact={compact} href={`/shop/${template.id}/products/${product.id}?cardStyle=${encodeURIComponent(cardStyle)}`} />

                        </div>
                    ))}
                </div>
            </section>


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
