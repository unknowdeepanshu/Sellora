"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { StorefrontCanvas, type StorefrontTemplate, type StorefrontViewport } from "./StorefrontCanvas";
import type { ProductCardStyle } from "@/components/card/StoreProductCard";
import type { StorefrontTemplateDefinition } from "./subTemplate/templates/registry";
import { IconDeviceDesktop, IconDeviceMobile } from '@tabler/icons-react';
type TemplatePreviewModalProps = {
    template: StorefrontTemplate;
    templateDefinition: StorefrontTemplateDefinition;
    cardStyle: ProductCardStyle;
    selected: boolean;
    onClose: () => void;
    onNavigate: (direction: -1 | 1) => void;
    onSelect: () => void;
};

export default function TemplatePreviewModal({
    template,
    templateDefinition,
    cardStyle,
    selected,
    onClose,
    onNavigate,
    onSelect,
}: TemplatePreviewModalProps) {
    const [viewport, setViewport] = useState<Exclude<StorefrontViewport, "thumbnail">>("desktop");
    const paletteEntries: [string, string][] = [
        ["Primary", templateDefinition.palette.primary],
        ["Secondary", templateDefinition.palette.secondary],
        ["Background", templateDefinition.palette.background],
        ["Surface", templateDefinition.palette.surface],
        ["Text", templateDefinition.palette.text],
        ["Muted text", templateDefinition.palette.mutedText],
        ["Border", templateDefinition.palette.border],
        ["Accent", templateDefinition.palette.accent],
        ["Button", templateDefinition.palette.buttonBackground],
        ["Button text", templateDefinition.palette.buttonText],
    ];

    useEffect(() => {
        const previousOverflow = document.body.style.overflow;
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") onClose();
        };

        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [onClose]);

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-charcoal/60 p-2 sm:p-6"
            onClick={onClose}
        >
            <section
                role="dialog"
                aria-modal="true"
                aria-labelledby="template-preview-title"
                className="my-auto flex max-h-[96vh] w-full max-w-[96vw] flex-col overflow-hidden rounded-2xl bg-warm-white shadow-2xl"
                onClick={(event) => event.stopPropagation()}
            >
                <header className="flex flex-wrap items-center justify-between gap-3 border-b border-sand px-4 py-3 sm:px-6">
                    <div>
                        <p className="text-xs uppercase tracking-[0.16em] text-muted-clay">Live storefront preview / {templateDefinition.category}</p>
                        <h2 id="template-preview-title" className="font-semibold text-charcoal">{templateDefinition.name}</h2>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                        <Button type="button" variant="clayRing" onClick={() => onNavigate(-1)} className="rounded-full px-3 py-2">
                            Previous
                        </Button>
                        <Button type="button" variant="clayRing" onClick={() => onNavigate(1)} className="rounded-full px-3 py-2">
                            Next
                        </Button>

                        <Button type="button" variant="ghost" onClick={onClose} aria-label="Close preview">
                            Close
                        </Button>
                    </div>
                </header>

                <div className="flex shrink-0 flex-wrap gap-x-3 gap-y-2 border-b border-sand px-4 py-2 sm:px-6" aria-label="Template color palette">
                    {paletteEntries.map(([label, color]) => (
                        <span key={label} className="flex items-center gap-1.5" title={`${label}: ${color}`}>
                            <span className="size-3 rounded-sm border border-black/10" style={{ backgroundColor: color }} />
                            <span className="text-[9px] text-muted-foreground">{label}</span>
                        </span>
                    ))}
                </div>

                <div className="min-h-0 flex-1 overflow-y-auto p-3 sm:p-5">
                    <div className="w-full justify-end flex ">
                        <Button
                            type="button"
                            variant={viewport === "desktop" ? "clay" : "clayRing"}
                            aria-pressed={viewport === "desktop"}
                            onClick={() => setViewport("desktop")}
                            className="rounded-full ring-0 p-4 mb-4"
                        >
                            <IconDeviceDesktop />
                        </Button>
                        <Button
                            type="button"
                            variant={viewport === "mobile" ? "clay" : "clayRing"}
                            aria-pressed={viewport === "mobile"}
                            onClick={() => setViewport("mobile")}
                            className="rounded-full ring-0 p-4 mb-4"
                        >
                            <IconDeviceMobile />
                        </Button></div>
                    <div className={viewport === "mobile" ? "mx-auto w-full max-w-97.5 overflow-hidden rounded-[2rem] border-8 border-charcoal bg-warm-white" : "mx-auto w-full ring-4 overflow-hidden rounded-xl border border-sand"}>
                        <StorefrontCanvas template={template} cardStyle={cardStyle} viewport={viewport} />
                    </div>
                </div>

                <footer className="flex flex-col-reverse gap-3 border-t border-sand px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                    <p className="text-sm text-muted-foreground">
                        {selected ? "This is your currently selected template." : "Preview this customer-facing layout before applying it."}
                    </p>
                    <div className="flex justify-end gap-2">
                        <Link
                            href={`/shop/${template}?cardStyle=${encodeURIComponent(cardStyle)}`}
                            className={buttonVariants({ variant: "clayRing", className: "rounded-full px-4 py-2" })}
                            aria-label={`Open shop preview for ${templateDefinition.name}`}
                        >
                            Open storefront
                        </Link>
                        <Button type="button" variant="clayRing" onClick={onClose} className="rounded-full">
                            Keep browsing
                        </Button>
                        <Button type="button" variant="clay" onClick={onSelect} className="rounded-full">
                            {selected ? "Template selected" : "Select template"}
                        </Button>
                    </div>
                </footer>
            </section>
        </div>
    );
}
