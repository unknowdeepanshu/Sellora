import { cn } from "cn";
import { HeroCopy, HeroPhoto, type StorefrontHeroProps } from "./HeroParts";

export default function CoralEditorialHero({ template, compact }: StorefrontHeroProps) {
    return (
        <section className={cn("overflow-hidden", compact ? "p-3" : "p-5 sm:p-10")} style={{ backgroundColor: template.palette.secondary }}>
            <div className={cn("grid items-end gap-4", compact ? "grid-cols-[1fr_.8fr]" : "grid-cols-1 md:grid-cols-[.8fr_1.2fr]")}>
                <HeroCopy template={template} compact={compact} />
                <HeroPhoto template={template} className={compact ? "aspect-[4/3] rounded-t-full" : "aspect-[4/3] rounded-t-[12rem]"} />
            </div>
        </section>
    );
}
