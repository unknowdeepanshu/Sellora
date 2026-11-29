export type ProductCardCategory =
    | "Minimal Cards"
    | "Modern Cards"
    | "Premium Cards"
    | "Creative Cards";

export type ProductCardLayout =
    | "clean-image"
    | "borderless"
    | "split"
    | "compact"
    | "rounded"
    | "floating"
    | "overlay"
    | "soft-background"
    | "luxury"
    | "editorial"
    | "dark"
    | "boutique"
    | "color-block"
    | "asymmetric"
    | "magazine";

type ProductCardStyleDefinition = {
    name: string;
    description: string;
    category: ProductCardCategory;
    productIndex: number;
    layout: ProductCardLayout;
};

export const productCardStyles = {
    "clean-image": {
        name: "Clean Image Card",
        description: "A crisp product image with a quiet name and price.",
        category: "Minimal Cards",
        productIndex: 0,
        layout: "clean-image",
    },
    borderless: {
        name: "Borderless Card",
        description: "An image-led layout with no enclosing frame.",
        category: "Minimal Cards",
        productIndex: 1,
        layout: "borderless",
    },
    split: {
        name: "Split Card",
        description: "A compact side-by-side image and product summary.",
        category: "Minimal Cards",
        productIndex: 2,
        layout: "split",
    },
    compact: {
        name: "Compact Card",
        description: "Condensed details for dense storefront collections.",
        category: "Minimal Cards",
        productIndex: 3,
        layout: "compact",
    },
    rounded: {
        name: "Rounded Card",
        description: "Soft corners and a comfortable, friendly surface.",
        category: "Modern Cards",
        productIndex: 5,
        layout: "rounded",
    },
    floating: {
        name: "Floating Card",
        description: "A softly lifted card with a generous image area.",
        category: "Modern Cards",
        productIndex: 6,
        layout: "floating",
    },
    overlay: {
        name: "Overlay Card",
        description: "High-impact product details layered over the image.",
        category: "Modern Cards",
        productIndex: 7,
        layout: "overlay",
    },
    "soft-background": {
        name: "Soft Background Card",
        description: "A warm tinted surface frames a softly rounded image.",
        category: "Modern Cards",
        productIndex: 4,
        layout: "soft-background",
    },
    luxury: {
        name: "Luxury Card",
        description: "Serif lettering and precise, premium product details.",
        category: "Premium Cards",
        productIndex: 6,
        layout: "luxury",
    },
    editorial: {
        name: "Editorial Card",
        description: "Portrait photography with restrained catalogue details.",
        category: "Premium Cards",
        productIndex: 1,
        layout: "editorial",
    },
    dark: {
        name: "Dark Card",
        description: "A deep surface contrasts with bright product imagery.",
        category: "Premium Cards",
        productIndex: 8,
        layout: "dark",
    },
    boutique: {
        name: "Boutique Card",
        description: "Refined labels, subtle dividers, and a tailored action.",
        category: "Premium Cards",
        productIndex: 2,
        layout: "boutique",
    },
    "color-block": {
        name: "Color Block Card",
        description: "Graphic color panels bring energy to the catalogue.",
        category: "Creative Cards",
        productIndex: 5,
        layout: "color-block",
    },
    asymmetric: {
        name: "Asymmetric Card",
        description: "An off-balance image and information split.",
        category: "Creative Cards",
        productIndex: 7,
        layout: "asymmetric",
    },
    magazine: {
        name: "Magazine Card",
        description: "Large photography and bold editorial typography.",
        category: "Creative Cards",
        productIndex: 0,
        layout: "magazine",
    },
} satisfies Record<string, ProductCardStyleDefinition>;

export type ProductCardStyle = keyof typeof productCardStyles;

export const productCardStyleIds = Object.keys(productCardStyles) as ProductCardStyle[];

export const productCardCategories: ProductCardCategory[] = [
    "Minimal Cards",
    "Modern Cards",
    "Premium Cards",
    "Creative Cards",
];

export function isProductCardStyle(value: unknown): value is ProductCardStyle {
    return typeof value === "string" && Object.prototype.hasOwnProperty.call(productCardStyles, value);
}
