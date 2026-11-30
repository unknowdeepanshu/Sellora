"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { StorefrontTemplateDefinition } from "./subTemplate/templates/registry";
import { formatStorefrontPrice } from "./subTemplate/storefrontPrice";
import { useStorefrontCart, type StorefrontCart } from "./subTemplate/useStorefrontCart";

type StorefrontCartContextValue = {
    cart: StorefrontCart;
};

const StorefrontCartContext = createContext<StorefrontCartContextValue | null>(null);

export function useStorefrontCartContext() {
    const context = useContext(StorefrontCartContext);
    if (!context) {
        throw new Error("StorefrontCartProvider is required to use the storefront cart.");
    }
    return context;
}

type StorefrontCartProviderProps = {
    children: ReactNode;
    template: StorefrontTemplateDefinition;
};

export function StorefrontCartProvider({ children, template }: StorefrontCartProviderProps) {
    const cart = useStorefrontCart(template.id);
    const [isOpen, setIsOpen] = useState(false);
    const palette = template.palette;
    const openCart = () => setIsOpen(true);

    return (
        <StorefrontCartContext.Provider value={{ cart }}>
            {children}
            <button
                type="button"
                onClick={openCart}
                className="fixed bottom-5 right-5 z-40 px-5 py-3 text-sm font-semibold shadow-lg"
                style={{ backgroundColor: palette.buttonBackground, color: palette.buttonText }}
                aria-label={`Open bag, ${cart.itemCount} items`}
                aria-expanded={isOpen}
                aria-controls="storefront-cart-drawer"
            >
                Bag ({cart.itemCount})
            </button>
            <div
                aria-hidden={!isOpen}
                className={`fixed inset-0 z-50 transition-opacity duration-200 ${
                    isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
                }`}
            >
                <button
                    type="button"
                    aria-label="Close bag"
                    onClick={() => setIsOpen(false)}
                    className="absolute inset-0 size-full bg-black/40"
                />
                <aside
                    id="storefront-cart-drawer"
                    role="dialog"
                    aria-modal={isOpen}
                    aria-labelledby="storefront-cart-title"
                    className={`relative ml-auto flex h-full w-full max-w-md flex-col overflow-y-auto p-5 shadow-xl transition-transform duration-300 ease-out ${
                        isOpen ? "translate-x-0" : "translate-x-full"
                    }`}
                    style={{ backgroundColor: palette.surface, color: palette.text }}
                >
                        <header className="flex items-start justify-between gap-4 border-b pb-4" style={{ borderColor: palette.border }}>
                            <div>
                                <p className="text-xs uppercase tracking-[0.16em]" style={{ color: palette.accent }}>Checkout</p>
                                <h2 id="storefront-cart-title" className="mt-1 text-xl font-semibold">Your bag</h2>
                                <p className="mt-1 text-xs" style={{ color: palette.mutedText }}>
                                    {cart.itemCount} {cart.itemCount === 1 ? "item" : "items"}
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setIsOpen(false)}
                                className="border px-3 py-2 text-xs"
                                style={{ borderColor: palette.border, color: palette.text }}
                            >
                                Close
                            </button>
                        </header>

                        <div className="flex-1">
                            {cart.storageError ? (
                                <p role="alert" className="mt-4 border p-3 text-xs" style={{ borderColor: palette.accent }}>
                                    {cart.storageError}
                                </p>
                            ) : null}
                            {!cart.isReady ? (
                                <p className="mt-4 text-sm" style={{ color: palette.mutedText }}>Loading your saved bag...</p>
                            ) : cart.items.length > 0 ? (
                                <ul className="divide-y" style={{ borderColor: palette.border }}>
                                    {cart.items.map((item) => (
                                        <li key={item.product.id} className="flex items-center justify-between gap-3 py-4">
                                            <div className="min-w-0">
                                                <p className="truncate text-sm font-medium">{item.product.name}</p>
                                                <p className="mt-1 text-xs" style={{ color: palette.mutedText }}>
                                                    {formatStorefrontPrice(item.lineTotalCents)}
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => cart.setQuantity(item.product.id, item.quantity - 1)}
                                                    className="size-7 border text-sm"
                                                    style={{ borderColor: palette.border }}
                                                    aria-label={`Remove one ${item.product.name}`}
                                                >
                                                    -
                                                </button>
                                                <span className="min-w-4 text-center text-xs">{item.quantity}</span>
                                                <button
                                                    type="button"
                                                    onClick={() => cart.setQuantity(item.product.id, item.quantity + 1)}
                                                    className="size-7 border text-sm"
                                                    style={{ borderColor: palette.border }}
                                                    aria-label={`Add one ${item.product.name}`}
                                                >
                                                    +
                                                </button>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="mt-4 text-sm" style={{ color: palette.mutedText }}>
                                    Your bag is empty. Add a product from its details page.
                                </p>
                            )}
                        </div>

                        <div className="border-t pt-4" style={{ borderColor: palette.border }}>
                            <div className="flex justify-between text-sm font-semibold">
                                <span>Subtotal</span>
                                <span>{formatStorefrontPrice(cart.subtotalCents)}</span>
                            </div>
                            {cart.orderComplete ? (
                                <p role="status" className="mt-4 text-sm" style={{ color: palette.primary }}>
                                    Demo checkout complete. No payment was processed.
                                </p>
                            ) : null}
                            {!cart.isCheckoutOpen ? (
                                <button
                                    type="button"
                                    onClick={() => cart.setIsCheckoutOpen(true)}
                                    disabled={!cart.isReady || cart.itemCount === 0}
                                    className="mt-4 w-full px-4 py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-50"
                                    style={{ backgroundColor: palette.buttonBackground, color: palette.buttonText }}
                                >
                                    Review checkout
                                </button>
                            ) : (
                                <div className="mt-4 border-t pt-4" style={{ borderColor: palette.border }}>
                                    <h3 className="font-semibold">Order summary</h3>
                                    <ul className="mt-3 space-y-2 text-xs" style={{ color: palette.mutedText }}>
                                        {cart.items.map((item) => (
                                            <li key={item.product.id} className="flex justify-between gap-3">
                                                <span>{item.product.name} x {item.quantity}</span>
                                                <span>{formatStorefrontPrice(item.lineTotalCents)}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <p className="mt-3 text-xs leading-relaxed" style={{ color: palette.mutedText }}>
                                        Demo checkout only. No payment will be collected.
                                    </p>
                                    <div className="mt-4 grid gap-2">
                                        <button
                                            type="button"
                                            onClick={cart.completeDemoCheckout}
                                            className="w-full px-4 py-3 text-sm font-semibold"
                                            style={{ backgroundColor: palette.buttonBackground, color: palette.buttonText }}
                                        >
                                            Complete demo checkout
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => cart.setIsCheckoutOpen(false)}
                                            className="w-full border px-4 py-2 text-xs"
                                            style={{ borderColor: palette.border }}
                                        >
                                            Back to bag
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                </aside>
            </div>
        </StorefrontCartContext.Provider>
    );
}
