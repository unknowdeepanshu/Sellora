import { ProductImage, ProductInfo, type ProductCardLayoutProps } from "../ProductCardParts";

export default function SoftBackgroundCard({ product, palette, compact }: ProductCardLayoutProps) {
    return (
        <article className="min-w-0 space-y-3 rounded-2xl p-3" style={{ backgroundColor: palette.secondary }}>
            <ProductImage product={product} palette={palette} className="aspect-[4/3] rounded-xl" />
            <ProductInfo product={product} palette={palette} compact={compact} />
        </article>
    );
}
