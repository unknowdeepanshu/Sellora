import { cn } from "cn";
import StorefrontProductGrid from "./StorefrontProductGrid";
import StorefrontHero from "./heroes/StorefrontHero";
import type { StorefrontTemplateProps } from "../types";

type StorefrontRendererProps = StorefrontTemplateProps;

export default function StorefrontRenderer({ template, cardStyle, viewport }: StorefrontRendererProps) {
    const compact = viewport === "thumbnail";
    const palette = template.palette;
    const headerStyles = {
        spread: "flex flex-col items-start sm:flex-row sm:items-center sm:justify-between",
        centered: "flex flex-col items-center text-center",
        editorial: "flex flex-col items-center sm:grid sm:grid-cols-[1fr_auto_1fr] sm:items-center",
        stacked: "flex flex-col items-start",
    };

    return (
        <div id="top" className="min-w-0 overflow-hidden" style={{ backgroundColor: palette.background, color: palette.text, fontFamily: template.bodyFont }}>
            {template.promo ? (
                <div className="px-3 py-2 text-center text-[9px] font-bold uppercase tracking-[0.16em]" style={{ backgroundColor: palette.accent, color: palette.buttonText }}>
                    {template.promo}
                </div>
            ) : null}
            <header className={cn("gap-3 border-b px-1 py-3", headerStyles[template.headerLayout])} style={{ borderColor: palette.border }}>
                <a href="#top" className="min-w-0 font-bold tracking-[0.16em]" style={{ color: palette.primary, fontFamily: template.headingFont, fontSize: compact ? "10px" : "14px" }}>
                    {template.storeName}
                </a>
                <nav aria-label="Store navigation" className={cn("flex flex-wrap items-center gap-3", template.headerLayout === "editorial" ? "justify-center" : "", template.headerLayout === "centered" ? "justify-center" : "")}>
                    {template.navItems.map((item) => (
                        <a
                            key={item}
                            href="#collection"
                            className={cn("whitespace-nowrap transition-opacity hover:opacity-70", compact ? "text-[8px]" : "text-[11px]")}
                            style={{ color: palette.mutedText }}
                        >
                            {item}
                        </a>
                    ))}
                </nav>
                {template.headerLayout !== "stacked" ? (
                    <a
                        href="#collection"
                        className={cn(
                            "text-[9px] font-semibold uppercase tracking-[0.1em]",
                            template.headerLayout === "spread" ? "self-end sm:justify-self-end" : "self-center sm:justify-self-end",
                        )}
                        style={{ color: palette.primary }}
                    >
                        Shop
                    </a>
                ) : null}
            </header>

            <div className={compact ? "mt-3" : "mt-5 sm:mt-7"}>
                <StorefrontHero layout={template.heroLayout} template={template} compact={compact} />
            </div>

            <StorefrontProductGrid template={template} cardStyle={cardStyle} viewport={viewport} />

            <footer className={cn("mt-8 border-t", compact ? "px-2 py-3" : "px-2 py-6")} style={{ borderColor: palette.border, color: palette.mutedText }}>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <span className="font-semibold tracking-[0.14em]" style={{ color: palette.primary }}>{template.storeName}</span>
                    <p className="text-[10px]">{template.footerNote}</p>
                    {!compact ? (
                        <nav aria-label="Footer navigation" className="flex gap-3 text-[10px]">
                            <a href="#top">Contact</a><a href="#top">Shipping</a><a href="#top">Instagram</a>
                        </nav>
                    ) : null}
                </div>
            </footer>
        </div>
    );
}
