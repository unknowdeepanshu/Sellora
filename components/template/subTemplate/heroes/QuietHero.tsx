import { cn } from "cn";
import { HeroCopy, HeroPhoto, type StorefrontHeroProps } from "./HeroParts";

export default function QuietHero({ template, compact }: StorefrontHeroProps) {
    return (
        <section className={cn("grid items-center gap-5", compact ? "grid-cols-[1.05fr_.95fr] p-3" : "grid-cols-1 p-5 sm:grid-cols-[1fr_.85fr] sm:p-10")} style={{ backgroundColor: template.palette.surface }}>
            <HeroCopy template={template} compact={compact} />
            <HeroPhoto template={template} className={compact ? "aspect-square" : "aspect-[4/3]"} />
        </section>
    );
}
