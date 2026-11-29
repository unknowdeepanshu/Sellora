import { cn } from "cn";
import { ProductImage, ProductInfo, type ProductCardLayoutProps } from "../ProductCardParts";

export default function BorderlessCard({ product, palette, compact }: ProductCardLayoutProps) {
    return (
        <article className="min-w-0">
            <ProductImage product={product} palette={palette} className={cn(compact ? "aspect-square" : "aspect-[4/5]")} />
            <ProductInfo product={product} palette={palette} compact={compact} className="pt-3" action="text" />
        </article>
    );
}
