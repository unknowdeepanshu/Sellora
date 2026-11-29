import { ProductImage, ProductInfo, type ProductCardLayoutProps } from "../ProductCardParts";

export default function DarkCard({ product, palette, compact }: ProductCardLayoutProps) {
    const darkPalette = { ...palette, surface: "#191919", text: "#f7f3eb", mutedText: "#c5beb2", border: "#3d3a35", buttonBackground: "#f0d8a6", buttonText: "#191919" };
    return (
        <article className="min-w-0 space-y-3 rounded-xl p-3" style={{ backgroundColor: darkPalette.surface }}>
            <ProductImage product={product} palette={darkPalette} className="aspect-[4/3] rounded-lg" />
            <ProductInfo product={product} palette={darkPalette} compact={compact} action="outline" />
        </article>
    );
}
