import { ProductImage, ProductInfo, type ProductCardLayoutProps } from "../ProductCardParts";

export default function BoutiqueCard({ product, palette, compact }: ProductCardLayoutProps) {
    return (
        <article className="min-w-0 border p-2" style={{ backgroundColor: palette.surface, borderColor: palette.border }}>
            <ProductImage product={product} palette={palette} className="aspect-square" />
            <div className="px-2 pb-2 pt-3">
                <span className="mb-2 inline-block border px-2 py-1 text-[8px] uppercase tracking-[0.18em]" style={{ borderColor: palette.accent, color: palette.accent }}>
                    Curated
                </span>
                <ProductInfo product={product} palette={palette} compact={compact} action="outline" />
            </div>
        </article>
    );
}
