import type { ImageProps } from "next/image";

export type StoreProduct = {
    id: string;
    name: string;
    category: string;
    price: string;
    originalPrice?: string;
    discountPercentage?: number;
    availability: "In stock" | "Low stock" | "Sold out";
    image: ImageProps["src"];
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
