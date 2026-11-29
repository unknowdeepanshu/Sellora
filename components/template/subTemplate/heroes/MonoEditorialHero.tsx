import { cn } from "cn";
import { HeroCopy, HeroPhoto, type StorefrontHeroProps } from "./HeroParts";

export default function MonoEditorialHero({ template, compact }: StorefrontHeroProps) {
    return (
        <section className="relative overflow-hidden bg-black">
            <HeroPhoto template={template} className={compact ? "aspect-[2/1]" : "aspect-[2/1] sm:aspect-[2.4/1]"} grayscale />
            <div className="absolute inset-0 bg-black/45" />
            <div className={cn("absolute inset-0 flex items-end", compact ? "p-3" : "p-5 sm:p-10")}>
                <HeroCopy template={template} compact={compact} light large />
            </div>
        </section>
    );
}
