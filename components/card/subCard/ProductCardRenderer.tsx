import type { ProductCardPalette, StoreProduct } from "../types";
import { productCardLayoutComponents } from "./layouts";
import { productCardStyles, type ProductCardStyle } from ".";
import { defaultProductCardPalette } from "./ProductCardParts";

type StoreProductCardProps = {
    product: StoreProduct;
    style: ProductCardStyle;
    palette?: ProductCardPalette;
    compact?: boolean;
};

export default function ProductCardRenderer({
    product,
    style,
    palette = defaultProductCardPalette,
    compact = false,
}: StoreProductCardProps) {
    const Layout = productCardLayoutComponents[productCardStyles[style].layout];

    return <Layout product={product} palette={palette} compact={compact} />;
}
