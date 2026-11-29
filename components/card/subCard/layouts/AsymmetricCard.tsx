import { ProductImage, ProductInfo, type ProductCardLayoutProps } from "../ProductCardParts";

export default function AsymmetricCard({ product, palette, compact }: ProductCardLayoutProps) {
    return (
        <article className="grid min-w-0 grid-cols-[1.25fr_0.75fr] items-end gap-2">
            <ProductImage product={product} palette={palette} className="aspect-[3/4]" />
            <div className="relative z-10 -ml-6 mb-3 rounded-lg p-3 shadow-lg" style={{ backgroundColor: palette.surface }}>
                <ProductInfo product={product} palette={palette} compact={compact} />
            </div>
        </article>
    );
}
