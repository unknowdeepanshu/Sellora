import { cn } from "cn";
import { ProductImage, ProductInfo, type ProductCardLayoutProps } from "../ProductCardParts";

export default function EditorialCard({ product, palette, compact }: ProductCardLayoutProps) {
    return (
        <article className="min-w-0">
            <ProductImage product={product} palette={palette} className={cn(compact ? "aspect-[4/3]" : "aspect-[3/4]")} />
            <ProductInfo product={product} palette={palette} compact={compact} className="border-b pt-3 pb-3" titleClassName="font-serif text-lg" action="text" />
        </article>
    );
}
