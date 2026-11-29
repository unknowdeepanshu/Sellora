import Image from "next/image";
import { cn } from "cn";
import AvailabilityBadge from "../AvailabilityBadge";
import type { ProductCardPalette, StoreProduct } from "../types";
import { productCardStyles, type ProductCardStyle } from ".";

type StoreProductCardProps = {
    product: StoreProduct;
    style: ProductCardStyle;
    palette?: ProductCardPalette;
    compact?: boolean;
};

const defaultPalette: ProductCardPalette = {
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

type ProductImageProps = {
    product: StoreProduct;
    palette: ProductCardPalette;
    className: string;
    badge?: boolean;
};

function ProductImage({ product, palette, className, badge = true }: ProductImageProps) {
    return (
        <div className={cn("relative min-w-0 overflow-hidden", className)} style={{ backgroundColor: palette.secondary }}>
            <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 640px) 90vw, (max-width: 1200px) 40vw, 25vw"
                className="object-cover"
            />
            {badge ? (
                <div className="absolute left-2 top-2 z-10">
                    <AvailabilityBadge availability={product.availability} palette={palette} />
                </div>
            ) : null}
        </div>
    );
}

type ProductInfoProps = {
    product: StoreProduct;
    palette: ProductCardPalette;
    compact?: boolean;
    className?: string;
    titleClassName?: string;
    action?: "filled" | "outline" | "text";
    inverted?: boolean;
    showCategory?: boolean;
};

function ProductInfo({
    product,
    palette,
    compact = false,
    className,
    titleClassName,
    action = "filled",
    inverted = false,
    showCategory = true,
}: ProductInfoProps) {
    const textColor = inverted ? "#ffffff" : palette.text;
    const mutedColor = inverted ? "rgba(255,255,255,.72)" : palette.mutedText;
    const discount = product.discountPercentage;

    return (
        <div className={cn("flex min-w-0 flex-col gap-2", compact ? "gap-1" : "gap-2.5", className)}>
            {showCategory ? (
                <p
                    className={cn(
                        "uppercase tracking-[0.14em]",
                        compact ? "text-[8px]" : "text-[10px]",
                    )}
                    style={{ color: mutedColor }}
                >
                    {product.category}
                </p>
            ) : null}
            <h3
                className={cn(
                    "min-w-0 font-medium leading-snug",
                    compact ? "line-clamp-1 text-[10px]" : "line-clamp-2 text-sm sm:text-base",
                    titleClassName,
                )}
                style={{ color: textColor }}
            >
                {product.name}
            </h3>
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className={cn("font-semibold", compact ? "text-[10px]" : "text-sm") } style={{ color: textColor }}>
                    {product.price}
                </span>
                {product.originalPrice ? (
                    <span
                        className={cn("line-through", compact ? "text-[9px]" : "text-xs")}
                        style={{ color: mutedColor }}
                    >
                        {product.originalPrice}
                    </span>
                ) : null}
                {discount ? (
                    <span
                        className="text-[9px] font-semibold"
                        style={{ color: inverted ? "#ffe0a6" : palette.accent }}
                    >
                        {discount}% off
                    </span>
                ) : null}
            </div>
            {!compact ? (
                <button
                    type="button"
                    className={cn(
                        "mt-1 w-full px-3 py-2 text-xs font-medium transition-opacity hover:opacity-85",
                        action === "filled" && "border",
                        action === "outline" && "border bg-transparent",
                        action === "text" && "w-fit border-0 px-0 underline underline-offset-4",
                    )}
                    style={{
                        backgroundColor: action === "filled" ? (inverted ? "#ffffff" : palette.buttonBackground) : "transparent",
                        borderColor: inverted ? "rgba(255,255,255,.55)" : palette.border,
                        color: action === "text" ? textColor : inverted && action === "filled" ? "#171717" : action === "outline" ? textColor : palette.buttonText,
                        borderRadius: action === "filled" ? "999px" : "2px",
                    }}
                >
                    View details
                </button>
            ) : null}
        </div>
    );
}

export default function ProductCardRenderer({ product, style, palette = defaultPalette, compact = false }: StoreProductCardProps) {
    const layout = productCardStyles[style].layout;

    switch (layout) {
        case "clean-image":
            return (
                <article className="min-w-0">
                    <ProductImage product={product} palette={palette} className="aspect-[4/3] bg-white" />
                    <ProductInfo product={product} palette={palette} compact={compact} className="pt-3" action="text" />
                </article>
            );
        case "borderless":
            return (
                <article className="min-w-0">
                    <ProductImage product={product} palette={palette} className={cn(compact ? "aspect-square" : "aspect-[4/5]")} />
                    <ProductInfo product={product} palette={palette} compact={compact} className="pt-3" action="text" />
                </article>
            );
        case "split":
            return (
                <article className="grid min-w-0 grid-cols-[0.82fr_1.18fr] items-stretch gap-3">
                    <ProductImage product={product} palette={palette} className="min-h-36 aspect-[4/5]" />
                    <ProductInfo product={product} palette={palette} compact={compact} className="justify-center py-2" action="outline" />
                </article>
            );
        case "compact":
            return (
                <article className="flex min-w-0 items-center gap-3 border-b py-2" style={{ borderColor: palette.border }}>
                    <ProductImage product={product} palette={palette} className="aspect-square w-24 shrink-0" />
                    <ProductInfo product={product} palette={palette} compact={compact} className="flex-1" action="text" />
                </article>
            );
        case "rounded":
            return (
                <article className="min-w-0 overflow-hidden rounded-3xl border p-3" style={{ backgroundColor: palette.surface, borderColor: palette.border }}>
                    <ProductImage product={product} palette={palette} className="aspect-[4/3] rounded-2xl" />
                    <ProductInfo product={product} palette={palette} compact={compact} className="px-1 pt-3" />
                </article>
            );
        case "floating":
            return (
                <article className="min-w-0 rounded-2xl p-3 shadow-xl" style={{ backgroundColor: palette.surface }}>
                    <ProductImage product={product} palette={palette} className="aspect-[5/4] rounded-xl" />
                    <ProductInfo product={product} palette={palette} compact={compact} className="px-1 pb-1 pt-4" action="outline" />
                </article>
            );
        case "overlay":
            return (
                <article className="min-w-0 w-full">
                    <div className={cn("relative overflow-hidden", compact ? "aspect-[4/3]" : "aspect-[4/5]")}>
                        <ProductImage product={product} palette={palette} className="absolute inset-0 h-full w-full" />
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                        <ProductInfo
                            product={product}
                            palette={palette}
                            compact={compact}
                            className="absolute inset-x-3 bottom-3 z-10"
                            inverted
                        />
                    </div>
                </article>
            );
        case "soft-background":
            return (
                <article className="min-w-0 space-y-3 rounded-2xl p-3" style={{ backgroundColor: palette.secondary }}>
                    <ProductImage product={product} palette={palette} className="aspect-[4/3] rounded-xl" />
                    <ProductInfo product={product} palette={palette} compact={compact} />
                </article>
            );
        case "luxury":
            return (
                <article className="min-w-0 border px-3 py-3" style={{ backgroundColor: palette.surface, borderColor: palette.accent }}>
                    <ProductImage product={product} palette={palette} className={cn(compact ? "aspect-[4/3]" : "aspect-[4/5]")} />
                    <ProductInfo product={product} palette={palette} compact={compact} className="items-center px-1 pt-4 text-center" titleClassName="font-serif text-lg" action="outline" />
                </article>
            );
        case "editorial":
            return (
                <article className="min-w-0">
                    <ProductImage product={product} palette={palette} className={cn(compact ? "aspect-[4/3]" : "aspect-[3/4]")} />
                    <ProductInfo product={product} palette={palette} compact={compact} className="border-b pt-3 pb-3" titleClassName="font-serif text-lg" action="text" />
                </article>
            );
        case "dark": {
            const darkPalette = { ...palette, surface: "#191919", text: "#f7f3eb", mutedText: "#c5beb2", border: "#3d3a35", buttonBackground: "#f0d8a6", buttonText: "#191919" };
            return (
                <article className="min-w-0 space-y-3 rounded-xl p-3" style={{ backgroundColor: darkPalette.surface }}>
                    <ProductImage product={product} palette={darkPalette} className="aspect-[4/3] rounded-lg" />
                    <ProductInfo product={product} palette={darkPalette} compact={compact} action="outline" />
                </article>
            );
        }
        case "boutique":
            return (
                <article className="min-w-0 border p-2" style={{ backgroundColor: palette.surface, borderColor: palette.border }}>
                    <ProductImage product={product} palette={palette} className="aspect-square" />
                    <div className="px-2 pb-2 pt-3">
                        <span className="mb-2 inline-block border px-2 py-1 text-[8px] uppercase tracking-[0.18em]" style={{ borderColor: palette.accent, color: palette.accent }}>
                            Curated
                        </span>
                        <ProductInfo product={product} palette={palette} compact={compact} action="outline" />
                    </div>
                </article>
            );
        case "color-block":
            return (
                <article className="min-w-0 overflow-hidden" style={{ backgroundColor: palette.secondary }}>
                    <div className="flex items-center justify-between gap-2 px-3 py-2" style={{ backgroundColor: palette.accent, color: palette.buttonText }}>
                        <span className="text-[9px] font-bold uppercase tracking-[0.16em]">{product.category}</span>
                        {product.discountPercentage ? <span className="text-[9px] font-bold">-{product.discountPercentage}%</span> : null}
                    </div>
                    <ProductImage product={product} palette={palette} className="aspect-[4/3]" />
                    <ProductInfo product={product} palette={palette} compact={compact} className="p-3" showCategory={false} />
                </article>
            );
        case "asymmetric":
            return (
                <article className="grid min-w-0 grid-cols-[1.25fr_0.75fr] items-end gap-2">
                    <ProductImage product={product} palette={palette} className="aspect-[3/4]" />
                    <div className="relative z-10 -ml-6 mb-3 rounded-lg p-3 shadow-lg" style={{ backgroundColor: palette.surface }}>
                        <ProductInfo product={product} palette={palette} compact={compact} />
                    </div>
                </article>
            );
        case "magazine":
            return (
                <article className="min-w-0">
                    <ProductImage product={product} palette={palette} className={cn(compact ? "aspect-[4/3]" : "aspect-[4/5]")} />
                    <div className="relative -mt-7 ml-3 mr-3 z-10 border-l-4 px-3 pb-1 pt-2" style={{ backgroundColor: palette.surface, borderColor: palette.accent }}>
                        <ProductInfo product={product} palette={palette} compact={compact} titleClassName="font-serif text-xl" action="text" />
                    </div>
                </article>
            );
    }
}
