import { ProductImage, ProductInfo, type ProductCardLayoutProps } from "../ProductCardParts";

export default function RoundedCard({ product, palette, compact }: ProductCardLayoutProps) {
    return (
        <article className="min-w-0 overflow-hidden rounded-3xl border p-3" style={{ backgroundColor: palette.surface, borderColor: palette.border }}>
            <ProductImage product={product} palette={palette} className="aspect-[4/3] rounded-2xl" />
            <ProductInfo product={product} palette={palette} compact={compact} className="px-1 pt-3" />
        </article>
    );
}
