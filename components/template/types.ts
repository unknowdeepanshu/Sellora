import type { ProductCardStyle } from "@/components/card/StoreProductCard";

export type StorefrontViewport = "thumbnail" | "desktop" | "mobile";

export type StorefrontCategory =
    | "Minimal & Modern"
    | "Fashion & Lifestyle"
    | "Premium & Luxury"
    | "Colorful & Creative";

export type StorefrontPalette = {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: string;
    mutedText: string;
    border: string;
    accent: string;
    buttonBackground: string;
    buttonText: string;
};

export type StorefrontHeroLayout =
    | "quiet"
    | "natural-split"
    | "mono-editorial"
    | "pastel-center"
    | "vogue-cover"
    | "street-promo"
    | "blush-split"
    | "denim-catalog"
    | "obsidian-cover"
    | "emerald-split"
    | "champagne-arch"
    | "pop-mosaic"
    | "coral-editorial"
    | "fresh-organic"
    | "electric-brutalist";

export type StorefrontGridLayout =
    | "airy"
    | "natural"
    | "editorial"
    | "soft"
    | "luxury"
    | "tight"
    | "classic"
    | "bento"
    | "fresh"
    | "electric";

export type StorefrontTemplateDefinition = {
    name: string;
    category: StorefrontCategory;
    description: string;
    layout: string;
    palette: StorefrontPalette;
    heroLayout: StorefrontHeroLayout;
    gridLayout: StorefrontGridLayout;
    headerLayout: "spread" | "centered" | "editorial" | "stacked";
    bodyFont: string;
    headingFont: string;
    storeName: string;
    navItems: [string, string, string];
    eyebrow: string;
    headline: string;
    story: string;
    promo?: string;
    heroProductIndex: number;
    footerNote: string;
};

export type StorefrontTemplateProps = {
    template: StorefrontTemplateDefinition;
    cardStyle: ProductCardStyle;
    viewport: StorefrontViewport;
};
