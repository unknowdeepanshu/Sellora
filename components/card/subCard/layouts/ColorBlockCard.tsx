import { ProductImage, ProductInfo, type ProductCardLayoutProps } from "../ProductCardParts";

export default function ColorBlockCard({ product, palette, compact }: ProductCardLayoutProps) {
    return (
        <article className="min-w-0 overflow-hidden" style={{ backgroundColor: palette.secondary }}>
            <div className="flex items-center justify-between gap-2 px-3 py-2" style={{ backgroundColor: palette.accent, color: palette.buttonText }}>
                <span className="text-[9px] font-bold uppercase tracking-[0.16em]">{product.category}</span>
                {product.discountPercentage ? <span className="text-[9px] font-bold">-{product.discountPercentage}%</span> : null}
            </div>
            <ProductImage product={product} palette={palette} className="aspect-[4/3]" />
            <ProductInfo product={product} palette={palette} compact={compact} className="p-3" showCategory={false} />
        </article>
    );
}
