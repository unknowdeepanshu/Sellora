import { cn } from "cn";
import { HeroCopy, HeroPhoto, type StorefrontHeroProps } from "./HeroParts";

export default function StreetPromoHero({ template, compact }: StorefrontHeroProps) {
    return (
        <section className={cn("grid overflow-hidden", compact ? "grid-cols-[1fr_1fr]" : "grid-cols-1 md:grid-cols-[.85fr_1.15fr]")} style={{ backgroundColor: template.palette.surface }}>
            <div className={cn("flex flex-col justify-center", compact ? "p-3" : "p-5 sm:p-10")}>
                <HeroCopy template={template} compact={compact} />
            </div>
            <HeroPhoto template={template} className={compact ? "aspect-[4/3]" : "aspect-[4/3] md:aspect-auto md:min-h-96"} />
        </section>
    );
}
