import { cn } from "cn";
import { HeroCopy, HeroPhoto, type StorefrontHeroProps } from "./HeroParts";

export default function NaturalSplitHero({ template, compact }: StorefrontHeroProps) {
    return (
        <section className={cn("grid items-center gap-0 overflow-hidden", compact ? "grid-cols-[.9fr_1.1fr]" : "grid-cols-1 md:grid-cols-[.95fr_1.05fr]")} style={{ backgroundColor: template.palette.secondary }}>
            <HeroPhoto template={template} className={compact ? "aspect-[4/3]" : "aspect-[5/4]"} />
            <div className={compact ? "p-3" : "p-5 sm:p-10"}>
                <HeroCopy template={template} compact={compact} />
            </div>
        </section>
    );
}
