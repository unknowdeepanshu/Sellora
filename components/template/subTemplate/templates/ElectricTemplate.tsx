import { cn } from "cn";
import { StoreProductCard, sampleProducts } from "@/components/card/StoreProductCard";
import type { ProductCardStyle } from "@/components/card/StoreProductCard";
import type { StorefrontViewport } from "../../types";
import ElectricBrutalistHero from "../heroes/ElectricBrutalistHero";

export const electricTemplateDefinition = {
    id: "electric",
    name: "Electric",
    category: "Colorful & Creative",
    description: "Neon lime and ultraviolet collide in a bold, contemporary store.",
    layout: "Brutalist electric hero with high-contrast product tiles",
    palette: {
        primary: "#d7ff32",
        secondary: "#29264b",
        background: "#16142d",
        surface: "#211e3e",
        text: "#f6f3ff",
        mutedText: "#b6b0d7",
        border: "#39345e",
        accent: "#d7ff32",
        buttonBackground: "#d7ff32",
        buttonText: "#15132a",
    },
    heroLayout: "electric-brutalist",
    gridLayout: "electric",
    headerLayout: "editorial",
    bodyFont: "Arial, Helvetica, sans-serif",
    headingFont: "Arial Black, Arial, sans-serif",
    storeName: "CTRL / OBJECTS",
    navItems: ["Drops", "Gear", "Index"],
    eyebrow: "Signal / 2026",
    headline: "Turn the ordinary up.",
    story: "Unexpected color, sharp utility, and objects that refuse to blend in.",
    promo: "LIVE NOW / LIMITED RELEASE",
    heroProductIndex: 8,
    footerNote: "Stay curious. Stay switched on.",
} as const;

export type ElectricTemplateDefinition = typeof electricTemplateDefinition;

type ElectricTemplateProps = {
    cardStyle: ProductCardStyle;
    viewport: StorefrontViewport;
};

export default function ElectricTemplate({ cardStyle, viewport }: ElectricTemplateProps) {
    const template = electricTemplateDefinition;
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
                <ElectricBrutalistHero template={template} compact={compact} />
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
                <div className={cn("grid", mobile ? "grid-cols-1" : "grid-cols-2", "gap-3", !mobile && "md:grid-cols-3 xl:grid-cols-4")}>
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
