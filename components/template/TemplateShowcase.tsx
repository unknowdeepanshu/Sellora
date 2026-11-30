"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { StorefrontCanvas } from "./StorefrontCanvas";
import {
    storefrontCategories,
    storefrontTemplateIds,
    storefrontTemplates,
    type StorefrontCategory,
    type StorefrontTemplate,
} from "./subTemplate/templates/registry";
import type { ProductCardStyle } from "@/components/card/StoreProductCard";
import TemplatePreviewModal from "./TemplatePreviewModal";

type TemplateShowcaseProps = {
    selectedTemplate: StorefrontTemplate;
    selectedCardStyle: ProductCardStyle;
    onSelect: (template: StorefrontTemplate) => void;
};

type TemplateFilter = "All templates" | StorefrontCategory;

export default function TemplateShowcase({
    selectedTemplate,
    selectedCardStyle,
    onSelect,
}: TemplateShowcaseProps) {
    const [previewTemplate, setPreviewTemplate] = useState<StorefrontTemplate | null>(null);
    const [categoryFilter, setCategoryFilter] = useState<TemplateFilter>("All templates");
    const [search, setSearch] = useState("");

    const searchTerm = search.trim().toLowerCase();
    const filteredTemplateIds = storefrontTemplateIds.filter((id) => {
        const template = storefrontTemplates[id];
        const matchesCategory = categoryFilter === "All templates" || template.category === categoryFilter;
        const matchesSearch =
            !searchTerm ||
            `${template.name} ${template.description} ${template.category} ${template.layout}`
                .toLowerCase()
                .includes(searchTerm);
        return matchesCategory && matchesSearch;
    });

    const activeTemplate = previewTemplate ? storefrontTemplates[previewTemplate] : null;
    const previewIndex = previewTemplate ? storefrontTemplateIds.indexOf(previewTemplate) : -1;
    const navigatePreview = (direction: -1 | 1) => {
        const nextIndex = (previewIndex + direction + storefrontTemplateIds.length) % storefrontTemplateIds.length;
        setPreviewTemplate(storefrontTemplateIds[nextIndex]);
    };

    return (
        <section aria-label="Storefront templates" className="min-w-0">
            <div className="mb-5 flex flex-col gap-4">
                <label className="relative block">
                    <span className="sr-only">Search storefront templates</span>
                    <input
                        type="search"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search templates..."
                        className="w-full rounded-xl border border-sand bg-white px-4 py-3 text-sm text-charcoal outline-none transition focus:border-muted-clay focus:ring-2 focus:ring-muted-clay/20 sm:max-w-md"
                    />
                </label>
                <div className="flex flex-wrap gap-2" aria-label="Filter templates by category">
                    {(["All templates", ...storefrontCategories] as TemplateFilter[]).map((category) => (
                        <Button
                            key={category}
                            type="button"
                            variant={categoryFilter === category ? "clay" : "clayRing"}
                            aria-pressed={categoryFilter === category}
                            onClick={() => setCategoryFilter(category)}
                            className="rounded-full px-3 py-2 text-xs"
                        >
                            {category}
                        </Button>
                    ))}
                </div>
                <p className="text-xs text-muted-foreground" aria-live="polite">
                    {filteredTemplateIds.length} storefront {filteredTemplateIds.length === 1 ? "template" : "templates"}
                </p>
            </div>

            {filteredTemplateIds.length > 0 ? (
                <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-2 2xl:grid-cols-3">
                    {filteredTemplateIds.map((id) => {
                        const template = storefrontTemplates[id];
                        const isSelected = selectedTemplate === id;
                        const paletteSwatches = [
                            template.palette.primary,
                            template.palette.secondary,
                            template.palette.background,
                            template.palette.accent,
                            template.palette.buttonBackground,
                        ];

                        return (
                            <article
                                key={id}
                                className={`min-w-0 overflow-hidden rounded-2xl border bg-white transition-shadow hover:shadow-lg ${
                                    isSelected ? "border-muted-clay ring-2 ring-muted-clay/30" : "border-sand"
                                }`}
                            >
                                <div className="h-56 overflow-hidden border-b border-sand sm:h-64">
                                    <StorefrontCanvas template={id} cardStyle={selectedCardStyle} viewport="thumbnail" />
                                </div>
                                <div className="space-y-4 p-4">
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="min-w-0">
                                            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-clay">
                                                {template.category}
                                            </span>
                                            <h3 className="mt-1 text-lg font-semibold text-charcoal">{template.name}</h3>
                                            <p className="mt-1 text-sm text-muted-foreground">{template.description}</p>
                                            <p className="mt-2 text-xs text-muted-foreground">{template.layout}</p>
                                        </div>
                                        <span
                                            className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${
                                                isSelected ? "bg-[#efe5dd] text-charcoal" : "bg-warm-white text-muted-foreground"
                                            }`}
                                        >
                                            {isSelected ? "Selected" : "Not selected"}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-1.5" aria-label={`${template.name} theme colors`}>
                                        {paletteSwatches.map((color, index) => (
                                            <span
                                                key={`${color}-${index}`}
                                                className="size-5 rounded-full border border-black/10"
                                                style={{ backgroundColor: color }}
                                                title={color}
                                            />
                                        ))}
                                    </div>
                                    <div className="flex flex-col gap-2 sm:flex-row">
                                        <Button
                                            type="button"
                                            variant="clayRing"
                                            onClick={() => setPreviewTemplate(id)}
                                            className="w-full rounded-full sm:flex-1"
                                        >
                                            Preview
                                        </Button>
                                        <Button
                                            type="button"
                                            variant={isSelected ? "clay" : "clayRing"}
                                            aria-pressed={isSelected}
                                            onClick={() => onSelect(id)}
                                            className="w-full rounded-full sm:flex-1"
                                        >
                                            {isSelected ? "Selected" : "Use template"}
                                        </Button>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            ) : (
                <div className="rounded-2xl border border-dashed border-sand bg-white px-5 py-12 text-center">
                    <p className="font-medium text-charcoal">No templates match your search.</p>
                    <p className="mt-1 text-sm text-muted-foreground">Try another name or choose a different category.</p>
                </div>
            )}

            {activeTemplate && previewTemplate ? (
                <TemplatePreviewModal
                    template={previewTemplate}
                    templateDefinition={activeTemplate}
                    cardStyle={selectedCardStyle}
                    selected={selectedTemplate === previewTemplate}
                    onClose={() => setPreviewTemplate(null)}
                    onNavigate={navigatePreview}
                    onSelect={() => {
                        onSelect(previewTemplate);
                        setPreviewTemplate(null);
                    }}
                />
            ) : null}
        </section>
    );
}
