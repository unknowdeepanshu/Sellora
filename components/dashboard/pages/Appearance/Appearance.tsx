"use client";

import { useEffect, useState } from "react";
import DashboardHeader from "../../header/header";
import { Button } from "@/components/ui/button";
import ProductCardStyles from "@/components/card/ProductCardStyles";
import { isProductCardStyle } from "@/components/card/subCard";
import type { ProductCardStyle } from "@/components/card/StoreProductCard";
import TemplateShowcase from "@/components/template/TemplateShowcase";
import {
    isStorefrontTemplate,
    type StorefrontTemplate,
} from "@/components/template/subTemplate/templates/registry";

const appearanceStorageKey = "sellora:store-appearance";

function getSavedTemplate(value: unknown): StorefrontTemplate | null {
    if (isStorefrontTemplate(value)) return value;
    if (value === "minimal") return "pure-minimal";
    if (value === "rounded") return "soft-pastel";
    if (value === "editorial") return "vogue";
    return null;
}

function getSavedCardStyle(value: unknown): ProductCardStyle | null {
    if (isProductCardStyle(value)) return value;
    if (value === "minimal") return "clean-image";
    if (value === "rounded") return "rounded";
    if (value === "editorial") return "editorial";
    return null;
}

function parseSavedAppearance(
    value: unknown,
): { template: StorefrontTemplate; cardStyle: ProductCardStyle } | null {
    if (typeof value !== "object" || value === null || !("template" in value) || !("cardStyle" in value)) {
        return null;
    }

    const template = getSavedTemplate(value.template);
    const cardStyle = getSavedCardStyle(value.cardStyle);

    return template && cardStyle ? { template, cardStyle } : null;
}

function Appearance() {
    const [activePanel, setActivePanel] = useState<"template" | "card">("template");
    const [selectedTemplate, setSelectedTemplate] = useState<StorefrontTemplate>("pure-minimal");
    const [selectedCardStyle, setSelectedCardStyle] = useState<ProductCardStyle>("clean-image");
    const [saveError, setSaveError] = useState("");
    const [isSavedOnDevice, setIsSavedOnDevice] = useState(false);
    const [appliedAppearance, setAppliedAppearance] = useState<{
        template: StorefrontTemplate;
        cardStyle: ProductCardStyle;
    }>({
        template: "pure-minimal",
        cardStyle: "clean-image",
    });

    useEffect(() => {
        let isCancelled = false;

        queueMicrotask(() => {
            if (isCancelled) return;

            try {
                const storedAppearance = window.localStorage.getItem(appearanceStorageKey);
                if (!storedAppearance) return;

                const parsedAppearance: unknown = JSON.parse(storedAppearance);
                const savedAppearance = parseSavedAppearance(parsedAppearance);
                if (!savedAppearance) {
                    setSaveError("Saved appearance settings were not recognized.");
                    return;
                }

                setSelectedTemplate(savedAppearance.template);
                setSelectedCardStyle(savedAppearance.cardStyle);
                setAppliedAppearance(savedAppearance);
                setIsSavedOnDevice(true);
            } catch {
                setSaveError("Could not load saved appearance settings from this browser.");
            }
        });

        return () => {
            isCancelled = true;
        };
    }, []);

    const hasUnappliedChanges =
        selectedTemplate !== appliedAppearance.template ||
        selectedCardStyle !== appliedAppearance.cardStyle;

    const handleApply = () => {
        const nextAppearance = {
            template: selectedTemplate,
            cardStyle: selectedCardStyle,
        };

        try {
            window.localStorage.setItem(appearanceStorageKey, JSON.stringify(nextAppearance));
            setAppliedAppearance(nextAppearance);
            setIsSavedOnDevice(true);
            setSaveError("");
        } catch {
            setSaveError("Unable to save appearance settings in this browser.");
        }
    };

    const Header = {
        Title: "Store Appearance",
        Description: "Customize how customers see your storefront and products.",
        OutlinebuttonText: {
            string: "Template",
            class: "rounded-full",
            variant: (activePanel === "template" ? "clay" : "clayRing") as "clay" | "clayRing",
            "aria-pressed": activePanel === "template",
            action: () => setActivePanel("template"),
        },
        buttonText: {
            string: "Card",
            class: "rounded-full px-7 py-2",
            variant: (activePanel === "card" ? "clay" : "clayRing") as "clay" | "clayRing",
            "aria-pressed": activePanel === "card",
            action: () => setActivePanel("card"),
        },
    };

    return (
        <div className="flex min-w-0 flex-1 flex-col bg-warm-white p-4">
            <DashboardHeader Data={Header} />
            <main className="flex min-w-0 flex-1 flex-col gap-6 px-4 pb-8 sm:px-7">
                {activePanel === "template" ? (
                    <TemplateShowcase
                        selectedTemplate={selectedTemplate}
                        selectedCardStyle={selectedCardStyle}
                        onSelect={setSelectedTemplate}
                    />
                ) : (
                    <ProductCardStyles
                        selectedStyle={selectedCardStyle}
                        onSelect={setSelectedCardStyle}
                    />
                )}
                <div className="flex flex-col gap-3 border-t border-sand pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <p aria-live="polite" className="text-sm text-muted-foreground">
                        {saveError ||
                            (hasUnappliedChanges
                                ? "You have appearance changes ready to save."
                                : isSavedOnDevice
                                    ? "Your appearance is saved on this device."
                                    : "Your default appearance is active. Save it to keep it on this device.")}
                    </p>
                    <Button
                        type="button"
                        variant="clay"
                        disabled={!hasUnappliedChanges && isSavedOnDevice && !saveError}
                        onClick={handleApply}
                        className="w-full rounded-full sm:w-auto"
                    >
                        {hasUnappliedChanges || saveError || !isSavedOnDevice ? "Save changes" : "Changes saved"}
                    </Button>
                </div>
            </main>
        </div>
    );
}

export default Appearance;
