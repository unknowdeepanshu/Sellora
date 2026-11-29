import type { ComponentType } from "react";
import type { StorefrontHeroLayout } from "../../types";
import type { StorefrontHeroProps } from "./HeroParts";
import BlushSplitHero from "./BlushSplitHero";
import ChampagneArchHero from "./ChampagneArchHero";
import CoralEditorialHero from "./CoralEditorialHero";
import DenimCatalogHero from "./DenimCatalogHero";
import ElectricBrutalistHero from "./ElectricBrutalistHero";
import EmeraldSplitHero from "./EmeraldSplitHero";
import FreshOrganicHero from "./FreshOrganicHero";
import MonoEditorialHero from "./MonoEditorialHero";
import NaturalSplitHero from "./NaturalSplitHero";
import ObsidianCoverHero from "./ObsidianCoverHero";
import PastelCenterHero from "./PastelCenterHero";
import PopMosaicHero from "./PopMosaicHero";
import QuietHero from "./QuietHero";
import StreetPromoHero from "./StreetPromoHero";
import VogueCoverHero from "./VogueCoverHero";

const heroComponents: Record<StorefrontHeroLayout, ComponentType<StorefrontHeroProps>> = {
    quiet: QuietHero,
    "natural-split": NaturalSplitHero,
    "mono-editorial": MonoEditorialHero,
    "pastel-center": PastelCenterHero,
    "vogue-cover": VogueCoverHero,
    "street-promo": StreetPromoHero,
    "blush-split": BlushSplitHero,
    "denim-catalog": DenimCatalogHero,
    "obsidian-cover": ObsidianCoverHero,
    "emerald-split": EmeraldSplitHero,
    "champagne-arch": ChampagneArchHero,
    "pop-mosaic": PopMosaicHero,
    "coral-editorial": CoralEditorialHero,
    "fresh-organic": FreshOrganicHero,
    "electric-brutalist": ElectricBrutalistHero,
};

type StorefrontHeroSelectorProps = StorefrontHeroProps & {
    layout: StorefrontHeroLayout;
};

export default function StorefrontHero({ layout, ...props }: StorefrontHeroSelectorProps) {
    const Hero = heroComponents[layout];
    return <Hero {...props} />;
}
