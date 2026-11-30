import Image from "next/image";
import Link from "next/link";
import { cn } from "cn";
import AvailabilityBadge from "../AvailabilityBadge";
import type { ProductCardPalette, StoreProduct } from "../types";

export type ProductCardLayoutProps = {
    product: StoreProduct;
    palette: ProductCardPalette;
    compact: boolean;
};

export const defaultProductCardPalette: ProductCardPalette = {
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

export function ProductImage({ product, palette, className, badge = true }: ProductImageProps) {
    const image = (
        <div className={cn("relative min-w-0 overflow-hidden", className)} style={{ backgroundColor: palette.secondary }}>
            <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 640px) 90vw, (max-width: 1200px) 40vw, 25vw"
                className="object-fill"
            />
            {badge ? (
                <div className="absolute left-2 top-2 z-10">
                    <AvailabilityBadge availability={product.availability} palette={palette} />
                </div>
            ) : null}
        </div>
    );

    return product.detailsHref ? (
        <Link href={product.detailsHref} aria-label={`View ${product.name} details`} className="block">
            {image}
        </Link>
    ) : image;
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

export function ProductInfo({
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
    const actionClassName = cn(
        "mt-1 w-full px-3 py-2 text-xs font-medium transition-opacity hover:opacity-85",
        action === "filled" && "border",
        action === "outline" && "border bg-transparent",
        action === "text" && "w-fit border-0 px-0 underline underline-offset-4",
    );
    const actionStyle = {
        backgroundColor: action === "filled" ? (inverted ? "#ffffff" : palette.buttonBackground) : "transparent",
        borderColor: inverted ? "rgba(255,255,255,.55)" : palette.border,
        color: action === "text" ? textColor : inverted && action === "filled" ? "#171717" : action === "outline" ? textColor : palette.buttonText,
        borderRadius: action === "filled" ? "999px" : "2px",
    };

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
                {product.detailsHref ? <Link href={product.detailsHref}>{product.name}</Link> : product.name}
            </h3>
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className={cn("font-semibold", compact ? "text-[10px]" : "text-sm")} style={{ color: textColor }}>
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
                product.detailsHref ? (
                    <Link href={product.detailsHref} className={actionClassName} style={actionStyle}>
                        View details
                    </Link>
                ) : (
                    <button type="button" className={actionClassName} style={actionStyle}>
                        View details
                    </button>
                )
            ) : null}
        </div>
    );
}
