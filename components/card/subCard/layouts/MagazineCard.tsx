import { cn } from "cn";
import { ProductImage, ProductInfo, type ProductCardLayoutProps } from "../ProductCardParts";

export default function MagazineCard({ product, palette, compact }: ProductCardLayoutProps) {
    return (
        <article className="min-w-0">
            <ProductImage product={product} palette={palette} className={cn(compact ? "aspect-[4/3]" : "aspect-[4/5]")} />
            <div className="relative -mt-7 ml-3 mr-3 z-10 border-l-4 px-3 pb-1 pt-2" style={{ backgroundColor: palette.surface, borderColor: palette.accent }}>
                <ProductInfo product={product} palette={palette} compact={compact} titleClassName="font-serif text-xl" action="text" />
            </div>
        </article>
    );
}
