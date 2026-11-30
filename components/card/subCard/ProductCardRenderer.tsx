import type { ProductCardPalette, StoreProduct } from "../types";
import { productCardLayoutComponents } from "./layouts";
import { productCardStyles, type ProductCardStyle } from ".";
import { defaultProductCardPalette } from "./ProductCardParts";

type StoreProductCardProps = {
    product: StoreProduct;
    style: ProductCardStyle;
    palette?: ProductCardPalette;
    compact?: boolean;
    href?: string;
};

export default function ProductCardRenderer({
    product,
    style,
    palette = defaultProductCardPalette,
    compact = false,
    href,
}: StoreProductCardProps) {
    const Layout = productCardLayoutComponents[productCardStyles[style].layout];
    const cardProduct = href ? { ...product, detailsHref: href } : product;

    return <Layout product={cardProduct} palette={palette} compact={compact} />;
}
