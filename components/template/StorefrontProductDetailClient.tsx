"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { ProductCardStyle, StoreProduct } from "@/components/card/StoreProductCard";
import type { StorefrontTemplateDefinition } from "./subTemplate/templates/registry";
import { useStorefrontCartContext } from "./StorefrontCartProvider";

type StorefrontProductDetailClientProps = {
    cardStyle: ProductCardStyle;
    product: StoreProduct;
    template: StorefrontTemplateDefinition;
};

const galleryCrops = ["center center", "left center", "right center", "center top"];

export default function StorefrontProductDetailClient({
    cardStyle,
    product,
    template,
}: StorefrontProductDetailClientProps) {
    const [selectedImage, setSelectedImage] = useState(0);
    const [quantityToAdd, setQuantityToAdd] = useState(1);
    const [addedMessage, setAddedMessage] = useState("");
    const { cart } = useStorefrontCartContext();
    const palette = template.palette;
    const shopHref = `/shop/${template.id}?cardStyle=${encodeURIComponent(cardStyle)}`;

    function addProductToCart() {
        cart.addToCart(product, quantityToAdd);
        setAddedMessage(`${quantityToAdd} ${quantityToAdd === 1 ? "item" : "items"} added to your bag.`);
    }

    return (
        <main
            className="min-h-screen"
            style={{ backgroundColor: palette.background, color: palette.text, fontFamily: template.bodyFont }}
        >
            <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
                <header className="flex flex-wrap items-center justify-between gap-4 border-b pb-4" style={{ borderColor: palette.border }}>
                    <Link href={shopHref} className="text-sm underline underline-offset-4" style={{ color: palette.primary }}>
                        Back to {template.storeName}
                    </Link>
                    <span className="font-semibold tracking-[0.14em]" style={{ color: palette.primary }}>
                        {template.storeName}
                    </span>
                </header>

                <div className="py-6">
                    <section className="min-w-0">
                        <nav aria-label="Breadcrumb" className="mb-5 text-xs" style={{ color: palette.mutedText }}>
                            <Link href={shopHref} className="underline underline-offset-4">{template.storeName}</Link>
                            <span className="px-2">/</span>
                            <span>{product.category}</span>
                        </nav>
                        <div className="flex flex-col gap-4 h-full w-full md:flex-row">

                            <div className="grid gap-3 md:w-1/2 sm:grid-cols-[5.5rem_minmax(0,1fr)]">
                                <div className="relative aspect-square min-w-0 overflow-hidden sm:order-2" style={{ backgroundColor: palette.secondary }}>
                                    <Image
                                        src={product.images[selectedImage]}
                                        alt={`${product.name}, gallery image ${selectedImage + 1}`}
                                        fill
                                        loading="eager"
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 70vw, 55vw"
                                        className="object-fill transition-transform duration-300"
                                        style={{
                                            objectPosition: galleryCrops[selectedImage],
                                            transform: `scale(${selectedImage === 0 ? 1.05 : 1.35})`,
                                        }}
                                    />
                                </div>
                                <div className="order-2 grid grid-cols-4 gap-2 h-4/5 sm:order-1 sm:grid-cols-1">
                                    {product.images.map((image, index) => (
                                        <button
                                            key={`${product.id}-gallery-${index}`}
                                            type="button"
                                            onClick={() => setSelectedImage(index)}
                                            className="relative aspect-square overflow-hidden border-2"
                                            style={{
                                                borderColor: selectedImage === index ? palette.accent : palette.border,
                                                backgroundColor: palette.secondary,
                                            }}
                                            aria-label={`Show image ${index + 1} of ${product.name}`}
                                            aria-pressed={selectedImage === index}
                                        >
                                            <Image
                                                src={image}
                                                alt=""
                                                fill
                                                sizes="(max-width: 640px) 22vw, 5.5rem"
                                                className="object-fill"
                                                style={{
                                                    objectPosition: galleryCrops[index],
                                                    transform: `scale(${index === 0 ? 1.05 : 1.35})`,
                                                }}
                                            />
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-6 md:w-1/2">
                                <p className="text-xs uppercase tracking-[0.16em]" style={{ color: palette.accent }}>
                                    {product.category}
                                </p>
                                <h1 className="mt-2 text-3xl font-semibold sm:text-4xl" style={{ color: palette.text, fontFamily: template.headingFont }}>
                                    {product.name}
                                </h1>
                                <div className="mt-3 flex flex-wrap items-baseline gap-2">
                                    <span className="text-lg font-semibold">{product.price}</span>
                                    {product.originalPrice ? (
                                        <span className="text-sm line-through" style={{ color: palette.mutedText }}>{product.originalPrice}</span>
                                    ) : null}
                                    {product.discountPercentage ? (
                                        <span className="text-xs font-semibold" style={{ color: palette.accent }}>{product.discountPercentage}% off</span>
                                    ) : null}
                                </div>
                                <p className="mt-5 text-sm leading-relaxed" style={{ color: palette.mutedText }}>{product.description}</p>
                                <p className="mt-3 text-xs" style={{ color: palette.mutedText }}>Availability: {product.availability}</p>

                                <div className="mt-6 flex flex-wrap items-center gap-3">
                                    <label className="flex items-center gap-3 border px-3 py-2 text-sm" style={{ borderColor: palette.border }}>
                                        <span>Quantity</span>
                                        <input
                                            type="number"
                                            min="1"
                                            max="99"
                                            value={quantityToAdd}
                                            onChange={(event) => {
                                                const nextQuantity = Number(event.target.value);
                                                if (Number.isSafeInteger(nextQuantity) && nextQuantity >= 1 && nextQuantity <= 99) {
                                                    setQuantityToAdd(nextQuantity);
                                                }
                                            }}
                                            className="w-14 bg-transparent text-center outline-none"
                                            aria-label="Quantity to add"
                                        />
                                    </label>
                                    <button
                                        type="button"
                                        onClick={addProductToCart}
                                        disabled={!cart.isReady || product.availability === "Sold out"}
                                        className="min-w-48 px-6 py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-50"
                                        style={{ backgroundColor: palette.buttonBackground, color: palette.buttonText }}
                                    >
                                        Add to bag
                                    </button>
                                </div>
                                {addedMessage ? (
                                    <p role="status" className="mt-3 text-sm" style={{ color: palette.primary }}>{addedMessage}</p>
                                ) : null}
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
}
