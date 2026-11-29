"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
    StoreProductCard,
    productCardCategories,
    productCardStyleIds,
    productCardStyles,
    sampleProducts,
    type ProductCardCategory,
    type ProductCardPalette,
    type ProductCardStyle,
} from "./StoreProductCard";

type ProductCardStylesProps = {
    selectedStyle: ProductCardStyle;
    onSelect: (style: ProductCardStyle) => void;
};

type CardFilter = "All cards" | ProductCardCategory;

const cardPreviewPalette: ProductCardPalette = {
    primary: "#242321",
    secondary: "#f1eee8",
    surface: "#ffffff",
    text: "#242321",
    mutedText: "#77736d",
    border: "#e5e0d7",
    accent: "#a77c64",
    buttonBackground: "#242321",
    buttonText: "#ffffff",
};

export default function ProductCardStyles({ selectedStyle, onSelect }: ProductCardStylesProps) {
    const [categoryFilter, setCategoryFilter] = useState<CardFilter>("All cards");
    const filteredStyleIds = productCardStyleIds.filter(
        (id) => categoryFilter === "All cards" || productCardStyles[id].category === categoryFilter,
    );

    return (
        <section aria-label="Product card styles" className="min-w-0">
            <div className="mb-5 flex flex-wrap gap-2" aria-label="Filter product cards by category">
                {(["All cards", ...productCardCategories] as CardFilter[]).map((category) => (
                    <Button
                        key={category}
                        type="button"
                        variant={categoryFilter === category ? "clay" : "clayRing"}
                        aria-pressed={categoryFilter === category}
                        onClick={() => setCategoryFilter(category)}
                        className="rounded-full px-3 py-2 text-xs"
                    >
                        {category}
                    </Button>
                ))}
            </div>
            <p className="mb-4 text-xs text-muted-foreground" aria-live="polite">
                {filteredStyleIds.length} product card {filteredStyleIds.length === 1 ? "style" : "styles"}
            </p>
            <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-2 2xl:grid-cols-3">
                {filteredStyleIds.map((styleId) => {
                    const cardStyle = productCardStyles[styleId];
                    const isSelected = selectedStyle === styleId;

                    return (
                        <article
                            key={styleId}
                            className={`flex min-w-0 flex-col rounded-2xl border bg-white p-4 transition-shadow hover:shadow-md ${
                                isSelected ? "border-muted-clay ring-2 ring-muted-clay/30" : "border-sand"
                            }`}
                        >
                            <div className="mb-4 flex items-start justify-between gap-3">
                                <div>
                                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-clay">
                                        {cardStyle.category}
                                    </span>
                                    <h3 className="mt-1 font-semibold text-charcoal">{cardStyle.name}</h3>
                                    <p className="mt-1 text-sm text-muted-foreground">{cardStyle.description}</p>
                                </div>
                                {isSelected ? (
                                    <span className="shrink-0 rounded-full bg-[#efe5dd] px-2.5 py-1 text-xs font-medium text-charcoal">
                                        Selected
                                    </span>
                                ) : null}
                            </div>

                            <div className="flex-1">
                                <StoreProductCard
                                    product={sampleProducts[cardStyle.productIndex]}
                                    style={styleId}
                                    palette={cardPreviewPalette}
                                />
                            </div>

                            <Button
                                type="button"
                                variant={isSelected ? "clay" : "clayRing"}
                                aria-pressed={isSelected}
                                onClick={() => onSelect(styleId)}
                                className="mt-4 w-full rounded-full"
                            >
                                {isSelected ? "Selected" : "Use this card style"}
                            </Button>
                        </article>
                    );
                })}
            </div>
        </section>
    );
}
