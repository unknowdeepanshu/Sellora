import { cn } from "cn";
import {
    StoreProductCard,
    sampleProducts,
    type ProductCardStyle,
} from "@/components/card/StoreProductCard";
import type { StorefrontTemplateDefinition, StorefrontViewport } from "../types";

type StorefrontProductGridProps = {
    template: StorefrontTemplateDefinition;
    cardStyle: ProductCardStyle;
    viewport: StorefrontViewport;
};

const gridLayouts: Record<StorefrontTemplateDefinition["gridLayout"], { gap: string; columns: string }> = {
    airy: { gap: "gap-5", columns: "md:grid-cols-3 xl:grid-cols-4" },
    natural: { gap: "gap-4", columns: "md:grid-cols-3 xl:grid-cols-4" },
    editorial: { gap: "gap-6", columns: "md:grid-cols-3" },
    soft: { gap: "gap-4", columns: "md:grid-cols-3 xl:grid-cols-4" },
    luxury: { gap: "gap-6", columns: "md:grid-cols-3" },
    tight: { gap: "gap-2", columns: "md:grid-cols-3 xl:grid-cols-4" },
    classic: { gap: "gap-4", columns: "md:grid-cols-3 xl:grid-cols-4" },
    bento: { gap: "gap-3", columns: "md:grid-cols-4" },
    fresh: { gap: "gap-4", columns: "md:grid-cols-3" },
    electric: { gap: "gap-3", columns: "md:grid-cols-3 xl:grid-cols-4" },
};

export default function StorefrontProductGrid({
    template,
    cardStyle,
    viewport,
}: StorefrontProductGridProps) {
    const compact = viewport === "thumbnail";
    const mobile = viewport === "mobile";
    const products = sampleProducts.slice(0, compact ? 2 : sampleProducts.length);

    return (
        <section id="collection" className={cn(compact ? "mt-4" : "mt-8 sm:mt-12")}>
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                <div>
                    <p
                        className={cn("uppercase tracking-[0.18em]", compact ? "text-[8px]" : "text-[10px]")}
                        style={{ color: template.palette.accent }}
                    >
                        {compact ? "The collection" : "Discover the collection"}
                    </p>
                    <h2
                        className={cn("mt-1 font-semibold", compact ? "text-sm" : "text-xl sm:text-2xl")}
                        style={{ color: template.palette.text, fontFamily: template.headingFont }}
                    >
                        {template.category === "Fashion & Lifestyle" ? "New season, new favorites" : "Considered for you"}
                    </h2>
                </div>
                {!compact ? (
                    <a href="#top" className="text-xs underline underline-offset-4" style={{ color: template.palette.mutedText }}>
                        View all products
                    </a>
                ) : null}
            </div>
            <div
                className={cn(
                    "grid",
                    mobile ? "grid-cols-1" : "grid-cols-2",
                    gridLayouts[template.gridLayout].gap,
                    !mobile && gridLayouts[template.gridLayout].columns,
                )}
            >
                {products.map((product, index) => (
                    <div
                        key={product.id}
                        className={cn(
                            template.gridLayout === "bento" && index === 0 && !mobile && "md:col-span-2 md:row-span-2",
                        )}
                    >
                        <StoreProductCard
                            product={product}
                            style={cardStyle}
                            palette={template.palette}
                            compact={compact}
                        />
                    </div>
                ))}
            </div>
        </section>
    );
}
