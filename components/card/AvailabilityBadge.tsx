import { cn } from "cn";
import type { StoreProduct } from "./types";
import type { ProductCardPalette } from "./types";

export default function AvailabilityBadge({
    availability,
    palette,
}: {
    availability: StoreProduct["availability"];
    palette: ProductCardPalette;
}) {
    return (
        <span
            className={cn(
                "rounded-full border px-2.5 py-1 text-[10px] font-medium",
                availability === "Sold out" && "opacity-80",
            )}
            style={{
                backgroundColor: availability === "Low stock" ? palette.secondary : palette.surface,
                borderColor: palette.border,
                color: palette.text,
            }}
        >
            {availability}
        </span>
    );
}
