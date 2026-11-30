import type { ImageProps } from "next/image";

export type StoreProduct = {
    id: string;
    name: string;
    category: string;
    description: string;
    price: string;
    originalPrice?: string;
    discountPercentage?: number;
    availability: "In stock" | "Low stock" | "Sold out";
    image: ImageProps["src"];
    images: [ImageProps["src"], ImageProps["src"], ImageProps["src"], ImageProps["src"]];
    detailsHref?: string;
};

export type ProductCardPalette = {
    primary: string;
    secondary: string;
    surface: string;
    text: string;
    mutedText: string;
    border: string;
    accent: string;
    buttonBackground: string;
    buttonText: string;
};
