import type { ComponentType } from "react";
import PureMinimalTemplate, { pureMinimalTemplateDefinition } from "./PureMinimalTemplate";
import NordicTemplate, { nordicTemplateDefinition } from "./NordicTemplate";
import MonoStudioTemplate, { monoStudioTemplateDefinition } from "./MonoStudioTemplate";
import SoftPastelTemplate, { softPastelTemplateDefinition } from "./SoftPastelTemplate";
import VogueTemplate, { vogueTemplateDefinition } from "./VogueTemplate";
import StreetwearTemplate, { streetwearTemplateDefinition } from "./StreetwearTemplate";
import BlushTemplate, { blushTemplateDefinition } from "./BlushTemplate";
import DenimTemplate, { denimTemplateDefinition } from "./DenimTemplate";
import ObsidianTemplate, { obsidianTemplateDefinition } from "./ObsidianTemplate";
import EmeraldTemplate, { emeraldTemplateDefinition } from "./EmeraldTemplate";
import ChampagneTemplate, { champagneTemplateDefinition } from "./ChampagneTemplate";
import PopTemplate, { popTemplateDefinition } from "./PopTemplate";
import CoralTemplate, { coralTemplateDefinition } from "./CoralTemplate";
import FreshTemplate, { freshTemplateDefinition } from "./FreshTemplate";
import ElectricTemplate, { electricTemplateDefinition } from "./ElectricTemplate";
import type { ProductCardStyle } from "@/components/card/StoreProductCard";
import type { StorefrontViewport } from "../../types";

type StorefrontTemplateProps = {
    cardStyle: ProductCardStyle;
    viewport: StorefrontViewport;
};

export const storefrontTemplateModules = {
    "pure-minimal": { definition: pureMinimalTemplateDefinition, component: PureMinimalTemplate },
    "nordic": { definition: nordicTemplateDefinition, component: NordicTemplate },
    "mono-studio": { definition: monoStudioTemplateDefinition, component: MonoStudioTemplate },
    "soft-pastel": { definition: softPastelTemplateDefinition, component: SoftPastelTemplate },
    "vogue": { definition: vogueTemplateDefinition, component: VogueTemplate },
    "streetwear": { definition: streetwearTemplateDefinition, component: StreetwearTemplate },
    "blush": { definition: blushTemplateDefinition, component: BlushTemplate },
    "denim": { definition: denimTemplateDefinition, component: DenimTemplate },
    "obsidian": { definition: obsidianTemplateDefinition, component: ObsidianTemplate },
    "emerald": { definition: emeraldTemplateDefinition, component: EmeraldTemplate },
    "champagne": { definition: champagneTemplateDefinition, component: ChampagneTemplate },
    "pop": { definition: popTemplateDefinition, component: PopTemplate },
    "coral": { definition: coralTemplateDefinition, component: CoralTemplate },
    "fresh": { definition: freshTemplateDefinition, component: FreshTemplate },
    "electric": { definition: electricTemplateDefinition, component: ElectricTemplate },
} as const;

export type StorefrontTemplate = keyof typeof storefrontTemplateModules;
export type StorefrontTemplateDefinition = (typeof storefrontTemplateModules)[StorefrontTemplate]["definition"];
export type StorefrontCategory = StorefrontTemplateDefinition["category"];

export const storefrontTemplates = Object.fromEntries(
    Object.entries(storefrontTemplateModules).map(([id, module]) => [id, module.definition]),
) as { [Id in StorefrontTemplate]: Extract<StorefrontTemplateDefinition, { id: Id }> };

export const storefrontTemplateIds = Object.keys(storefrontTemplateModules) as StorefrontTemplate[];
export const storefrontCategories = Array.from(new Set(storefrontTemplateIds.map((id) => storefrontTemplateModules[id].definition.category))) as StorefrontCategory[];

export const storefrontTemplateComponents = Object.fromEntries(
    Object.entries(storefrontTemplateModules).map(([id, module]) => [id, module.component]),
) as { [Id in StorefrontTemplate]: ComponentType<StorefrontTemplateProps> };

export function isStorefrontTemplate(value: unknown): value is StorefrontTemplate {
    return typeof value === "string" && Object.prototype.hasOwnProperty.call(storefrontTemplateModules, value);
}
