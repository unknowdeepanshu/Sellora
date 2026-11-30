import type { StoreProduct } from "@/components/card/StoreProductCard";

export function getStorefrontPriceInCents(product: StoreProduct) {
    const match = /^\$(\d+(?:\.\d{1,2})?)$/.exec(product.price);
    if (!match) {
        throw new Error(`Invalid price for product "${product.id}": ${product.price}`);
    }

    return Math.round(Number(match[1]) * 100);
}

export function formatStorefrontPrice(amountInCents: number) {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    }).format(amountInCents / 100);
}
