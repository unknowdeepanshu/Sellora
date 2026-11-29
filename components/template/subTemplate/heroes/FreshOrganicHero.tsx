import { cn } from "cn";
import { HeroCopy, HeroPhoto, type StorefrontHeroProps } from "./HeroParts";

export default function FreshOrganicHero({ template, compact }: StorefrontHeroProps) {
    return (
        <section className={cn("grid items-center gap-3", compact ? "grid-cols-[1fr_1fr] p-3" : "grid-cols-1 p-5 sm:grid-cols-[.9fr_1.1fr] sm:p-10")} style={{ backgroundColor: template.palette.surface }}>
            <div>
                <HeroCopy template={template} compact={compact} />
            </div>
            <div className="grid grid-cols-[1.2fr_.8fr] items-end gap-2">
                <HeroPhoto template={template} className={compact ? "aspect-square rounded-t-full" : "aspect-[4/5] rounded-t-full"} />
                <HeroPhoto template={template} productIndex={7} className={compact ? "aspect-[4/5] rounded-2xl" : "aspect-[3/4] rounded-2xl"} />
            </div>
        </section>
    );
}
