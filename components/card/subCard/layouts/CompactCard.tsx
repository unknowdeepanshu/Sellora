import { ProductImage, ProductInfo, type ProductCardLayoutProps } from "../ProductCardParts";

export default function CompactCard({ product, palette, compact }: ProductCardLayoutProps) {
    return (
        <article className="flex min-w-0 items-center gap-3 border-b py-2" style={{ borderColor: palette.border }}>
            <ProductImage product={product} palette={palette} className="aspect-square w-24 shrink-0" />
            <ProductInfo product={product} palette={palette} compact={compact} className="flex-1" action="text" />
        </article>
    );
}
