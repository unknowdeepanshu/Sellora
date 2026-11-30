import { cn } from "cn";
import type { ProductCardStyle } from "@/components/card/StoreProductCard";
import {
    storefrontTemplateComponents,
    storefrontTemplates,
    type StorefrontTemplate,
} from "./subTemplate/templates/registry";
import type { StorefrontViewport } from "./types";

export type { StorefrontTemplate } from "./subTemplate/templates/registry";
export type { StorefrontViewport } from "./types";

type StorefrontCanvasProps = {
    template: StorefrontTemplate;
    cardStyle: ProductCardStyle;
    viewport: StorefrontViewport;
};

export function StorefrontCanvas({ template, cardStyle, viewport }: StorefrontCanvasProps) {
    const definition = storefrontTemplates[template];
    const Template = storefrontTemplateComponents[template];

    return (
        <div
            className={cn("min-w-0", viewport === "thumbnail" ? "p-3" : "p-4 sm:p-7")}
            style={{
                backgroundColor: definition.palette.background,
                color: definition.palette.text,
                fontFamily: definition.bodyFont,
            }}
        >
            <Template cardStyle={cardStyle} viewport={viewport} />
        </div>
    );
}
