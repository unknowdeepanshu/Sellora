import { cn } from "cn";
import { ProductImage, ProductInfo, type ProductCardLayoutProps } from "../ProductCardParts";

export default function OverlayCard({ product, palette, compact }: ProductCardLayoutProps) {
    return (
        <article className="min-w-0 w-full">
            <div className={cn("relative overflow-hidden", compact ? "aspect-[4/3]" : "aspect-[4/5]")}>
                <ProductImage product={product} palette={palette} className="absolute inset-0 h-full w-full" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <ProductInfo
                    product={product}
                    palette={palette}
                    compact={compact}
                    className="absolute inset-x-3 bottom-3 z-10"
                    inverted
                />
            </div>
        </article>
    );
}
