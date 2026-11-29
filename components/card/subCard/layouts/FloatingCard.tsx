import { ProductImage, ProductInfo, type ProductCardLayoutProps } from "../ProductCardParts";

export default function FloatingCard({ product, palette, compact }: ProductCardLayoutProps) {
    return (
        <article className="min-w-0 rounded-2xl p-3 shadow-xl" style={{ backgroundColor: palette.surface }}>
            <ProductImage product={product} palette={palette} className="aspect-[5/4] rounded-xl" />
            <ProductInfo product={product} palette={palette} compact={compact} className="px-1 pb-1 pt-4" action="outline" />
        </article>
    );
}
