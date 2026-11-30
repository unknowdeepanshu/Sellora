"use client";

import { useEffect, useState } from "react";
import { sampleProducts } from "@/components/card/products";
import type { StoreProduct } from "@/components/card/types";
import { getStorefrontPriceInCents } from "./storefrontPrice";

type StorefrontCartLine = {
    product: StoreProduct;
    quantity: number;
    unitPriceCents: number;
    lineTotalCents: number;
};

function parseSavedCart(value: string, products: readonly StoreProduct[]) {
    const parsed: unknown = JSON.parse(value);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
        throw new Error("Saved cart data must be an object.");
    }

    const productIds = new Set(products.map((product) => product.id));
    const quantities: Record<string, number> = {};
    for (const [productId, quantity] of Object.entries(parsed)) {
        if (
            !productIds.has(productId) ||
            typeof quantity !== "number" ||
            !Number.isSafeInteger(quantity) ||
            quantity < 1
        ) {
            throw new Error("Saved cart contains an invalid product or quantity.");
        }
        quantities[productId] = quantity;
    }

    return quantities;
}

export function useStorefrontCart(storeId: string) {
    const cartKey = `sellora:storefront-cart:${storeId}`;
    const [quantities, setQuantities] = useState<Record<string, number>>({});
    const [loadedCartKey, setLoadedCartKey] = useState<string | null>(null);
    const [storageError, setStorageError] = useState<string | null>(null);
    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
    const [orderComplete, setOrderComplete] = useState(false);
    const isReady = loadedCartKey === cartKey;

    useEffect(() => {
        let isActive = true;

        Promise.resolve().then(() => {
            try {
                const savedCart = window.localStorage.getItem(cartKey);
                if (!isActive) return;
                setQuantities(savedCart ? parseSavedCart(savedCart, sampleProducts) : {});
                setStorageError(null);
            } catch (error) {
                if (!isActive) return;
                setQuantities({});
                setStorageError(
                    error instanceof Error ? `Cart storage unavailable: ${error.message}` : "Cart storage unavailable.",
                );
            }
            if (isActive) {
                setIsCheckoutOpen(false);
                setOrderComplete(false);
                setLoadedCartKey(cartKey);
            }
        });

        return () => {
            isActive = false;
        };
    }, [cartKey]);

    function saveQuantities(nextQuantities: Record<string, number>) {
        try {
            window.localStorage.setItem(cartKey, JSON.stringify(nextQuantities));
            setStorageError(null);
        } catch (error) {
            setStorageError(
                error instanceof Error ? `Cart could not be saved: ${error.message}` : "Cart could not be saved.",
            );
        }
        setQuantities(nextQuantities);
    }

    const items: StorefrontCartLine[] = sampleProducts.flatMap((product) => {
        const quantity = quantities[product.id] ?? 0;
        if (quantity === 0) return [];

        const unitPriceCents = getStorefrontPriceInCents(product);
        return [{ product, quantity, unitPriceCents, lineTotalCents: unitPriceCents * quantity }];
    });
    const itemCount = items.reduce((total, item) => total + item.quantity, 0);
    const subtotalCents = items.reduce((total, item) => total + item.lineTotalCents, 0);

    function addToCart(product: StoreProduct, quantity = 1) {
        if (!isReady) {
            throw new Error("The saved cart is still loading.");
        }
        if (!sampleProducts.some((entry) => entry.id === product.id)) {
            throw new Error(`Unknown product "${product.id}" cannot be added to this cart.`);
        }
        if (!Number.isSafeInteger(quantity) || quantity < 1) {
            throw new RangeError("Added quantity must be a positive integer.");
        }

        saveQuantities({
            ...quantities,
            [product.id]: (quantities[product.id] ?? 0) + quantity,
        });
        setIsCheckoutOpen(false);
        setOrderComplete(false);
    }

    function setQuantity(productId: string, quantity: number) {
        if (!isReady) {
            throw new Error("The saved cart is still loading.");
        }
        if (!sampleProducts.some((product) => product.id === productId)) {
            throw new Error(`Unknown product "${productId}" cannot be updated in this cart.`);
        }
        if (!Number.isSafeInteger(quantity) || quantity < 0) {
            throw new RangeError("Cart quantity must be a non-negative integer.");
        }

        const nextQuantities = { ...quantities };
        if (quantity === 0) {
            delete nextQuantities[productId];
        } else {
            nextQuantities[productId] = quantity;
        }
        saveQuantities(nextQuantities);
        setIsCheckoutOpen(false);
        setOrderComplete(false);
    }

    function completeDemoCheckout() {
        if (!isReady) {
            throw new Error("The saved cart is still loading.");
        }
        if (itemCount === 0) {
            throw new Error("Cannot complete checkout with an empty cart.");
        }

        saveQuantities({});
        setIsCheckoutOpen(false);
        setOrderComplete(true);
    }

    return {
        items,
        itemCount,
        subtotalCents,
        isCheckoutOpen,
        orderComplete,
        storageError,
        isReady,
        addToCart,
        setQuantity,
        setIsCheckoutOpen,
        completeDemoCheckout,
    };
}

export type StorefrontCart = ReturnType<typeof useStorefrontCart>;
