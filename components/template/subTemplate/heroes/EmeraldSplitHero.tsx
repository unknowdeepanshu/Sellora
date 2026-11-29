import { cn } from "cn";
import { HeroCopy, HeroPhoto, type StorefrontHeroProps } from "./HeroParts";

export default function EmeraldSplitHero({ template, compact }: StorefrontHeroProps) {
    return (
        <section className={cn("grid items-stretch overflow-hidden", compact ? "grid-cols-[1fr_1fr]" : "grid-cols-1 md:grid-cols-[1fr_1.2fr]")} style={{ backgroundColor: template.palette.surface }}>
            <div className={cn("flex flex-col justify-center", compact ? "p-3" : "p-5 sm:p-10")}>
                <HeroCopy template={template} compact={compact} />
                {!compact ? <p className="mt-6 border-t pt-3 text-[10px] uppercase tracking-[0.2em]" style={{ borderColor: template.palette.accent, color: template.palette.accent }}>Small batch / hand finished</p> : null}
            </div>
            <HeroPhoto template={template} className={compact ? "aspect-[4/3]" : "aspect-[4/3] md:aspect-auto md:min-h-96"} />
        </section>
    );
}
