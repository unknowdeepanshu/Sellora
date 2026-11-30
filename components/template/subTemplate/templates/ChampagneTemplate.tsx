import { cn } from "cn";
import { StoreProductCard, sampleProducts } from "@/components/card/StoreProductCard";
import type { ProductCardStyle } from "@/components/card/StoreProductCard";
import type { StorefrontViewport } from "../../types";
import ChampagneArchHero from "../heroes/ChampagneArchHero";

export const champagneTemplateDefinition = {
    id: "champagne",
    name: "Champagne",
    category: "Premium & Luxury",
    description: "Warm cream, taupe, and bronze with unhurried serif-led spacing.",
    layout: "Arched hero and elegant three-column collection",
    palette: {
        primary: "#755537",
        secondary: "#e8d8c4",
        background: "#f6f0e6",
        surface: "#fffaf1",
        text: "#483d30",
        mutedText: "#8a7b68",
        border: "#e0d1bd",
        accent: "#ad7a42",
        buttonBackground: "#755537",
        buttonText: "#fffaf1",
    },
    heroLayout: "champagne-arch",
    gridLayout: "airy",
    headerLayout: "centered",
    bodyFont: "Georgia, 'Times New Roman', serif",
    headingFont: "Georgia, 'Times New Roman', serif",
    storeName: "MAISON DORE",
    navItems: ["The collection", "Our story", "Contact"],
    eyebrow: "Objects for the art of living",
    headline: "Set a softer table.",
    story: "Warm materials, useful forms, and the pleasure of a room well made.",
    promo: undefined,
    heroProductIndex: 4,
    footerNote: "A little more beauty in the everyday.",
} as const;

export type ChampagneTemplateDefinition = typeof champagneTemplateDefinition;

type ChampagneTemplateProps = {
    cardStyle: ProductCardStyle;
    viewport: StorefrontViewport;
};

export default function ChampagneTemplate({ cardStyle, viewport }: ChampagneTemplateProps) {
    const template = champagneTemplateDefinition;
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
            <header className={cn("gap-3 border-b px-1 py-3", "flex flex-col items-center text-center")} style={{ borderColor: palette.border }}>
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
                <ChampagneArchHero template={template} compact={compact} />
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
                <div className={cn("grid", mobile ? "grid-cols-1" : "grid-cols-2", "gap-5", !mobile && "md:grid-cols-3 xl:grid-cols-4")}>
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
