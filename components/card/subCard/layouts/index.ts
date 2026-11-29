import type { ComponentType } from "react";
import type { ProductCardLayout } from "..";
import type { ProductCardLayoutProps } from "../ProductCardParts";
import AsymmetricCard from "./AsymmetricCard";
import BorderlessCard from "./BorderlessCard";
import BoutiqueCard from "./BoutiqueCard";
import CleanImageCard from "./CleanImageCard";
import ColorBlockCard from "./ColorBlockCard";
import CompactCard from "./CompactCard";
import DarkCard from "./DarkCard";
import EditorialCard from "./EditorialCard";
import FloatingCard from "./FloatingCard";
import LuxuryCard from "./LuxuryCard";
import MagazineCard from "./MagazineCard";
import OverlayCard from "./OverlayCard";
import RoundedCard from "./RoundedCard";
import SoftBackgroundCard from "./SoftBackgroundCard";
import SplitCard from "./SplitCard";

export const productCardLayoutComponents: Record<ProductCardLayout, ComponentType<ProductCardLayoutProps>> = {
    "clean-image": CleanImageCard,
    borderless: BorderlessCard,
    split: SplitCard,
    compact: CompactCard,
    rounded: RoundedCard,
    floating: FloatingCard,
    overlay: OverlayCard,
    "soft-background": SoftBackgroundCard,
    luxury: LuxuryCard,
    editorial: EditorialCard,
    dark: DarkCard,
    boutique: BoutiqueCard,
    "color-block": ColorBlockCard,
    asymmetric: AsymmetricCard,
    magazine: MagazineCard,
};
