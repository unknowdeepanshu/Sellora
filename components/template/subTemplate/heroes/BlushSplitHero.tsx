import { cn } from "cn";
import { HeroCopy, HeroPhoto, type StorefrontHeroProps } from "./HeroParts";

export default function BlushSplitHero({ template, compact }: StorefrontHeroProps) {
    return (
        <section className={cn("grid items-center gap-4 rounded-3xl p-3 sm:p-5", compact ? "grid-cols-[1fr_1fr]" : "grid-cols-1 md:grid-cols-[1fr_1fr]")} style={{ backgroundColor: template.palette.secondary }}>
            <HeroPhoto template={template} className={compact ? "aspect-square rounded-2xl" : "aspect-[4/5] rounded-[2rem]"} />
            <div className={compact ? "p-2" : "p-3 sm:p-8"}>
                <HeroCopy template={template} compact={compact} />
            </div>
        </section>
    );
}
