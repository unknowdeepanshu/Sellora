import { ProductImage, ProductInfo, type ProductCardLayoutProps } from "../ProductCardParts";

export default function SplitCard({ product, palette, compact }: ProductCardLayoutProps) {
    return (
        <article className="grid min-w-0 grid-cols-[0.82fr_1.18fr] items-stretch gap-3">
            <ProductImage product={product} palette={palette} className="min-h-36 aspect-[4/5]" />
            <ProductInfo product={product} palette={palette} compact={compact} className="justify-center py-2" action="outline" />
        </article>
    );
}
