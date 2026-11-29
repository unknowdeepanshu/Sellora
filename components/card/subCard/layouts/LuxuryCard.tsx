import { cn } from "cn";
import { ProductImage, ProductInfo, type ProductCardLayoutProps } from "../ProductCardParts";

export default function LuxuryCard({ product, palette, compact }: ProductCardLayoutProps) {
    return (
        <article className="min-w-0 border px-3 py-3" style={{ backgroundColor: palette.surface, borderColor: palette.accent }}>
            <ProductImage product={product} palette={palette} className={cn(compact ? "aspect-[4/3]" : "aspect-[4/5]")} />
            <ProductInfo product={product} palette={palette} compact={compact} className="items-center px-1 pt-4 text-center" titleClassName="font-serif text-lg" action="outline" />
        </article>
    );
}
