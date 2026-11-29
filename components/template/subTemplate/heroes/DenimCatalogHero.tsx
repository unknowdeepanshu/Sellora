import { cn } from "cn";
import { HeroCopy, HeroPhoto, type StorefrontHeroProps } from "./HeroParts";

export default function DenimCatalogHero({ template, compact }: StorefrontHeroProps) {
    return (
        <section className="overflow-hidden border-y-2" style={{ borderColor: template.palette.primary, backgroundColor: template.palette.surface }}>
            <div className={cn("grid items-center gap-4", compact ? "grid-cols-[1fr_.7fr] p-3" : "grid-cols-1 p-5 sm:grid-cols-[1.15fr_.85fr] sm:p-10")}>
                <HeroCopy template={template} compact={compact} />
                <HeroPhoto template={template} className={compact ? "aspect-square" : "aspect-[4/3]"} />
            </div>
            <div className="flex items-center justify-between border-t px-3 py-2 text-[9px] uppercase tracking-[0.16em] sm:px-5" style={{ borderColor: template.palette.border, color: template.palette.mutedText }}>
                <span>Independent denim</span><span>Fit / fabric / finish</span>
            </div>
        </section>
    );
}
