import { ProductImage, ProductInfo, type ProductCardLayoutProps } from "../ProductCardParts";

export default function CleanImageCard({ product, palette, compact }: ProductCardLayoutProps) {
    return (
        <article className="min-w-0">
            <ProductImage product={product} palette={palette} className="aspect-[4/3] bg-white" />
            <ProductInfo product={product} palette={palette} compact={compact} className="pt-3" action="text" />
        </article>
    );
}
