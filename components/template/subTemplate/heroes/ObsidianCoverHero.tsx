import { cn } from "cn";
import { HeroCopy, HeroPhoto, type StorefrontHeroProps } from "./HeroParts";

export default function ObsidianCoverHero({ template, compact }: StorefrontHeroProps) {
    return (
        <section className="relative overflow-hidden bg-black">
            <HeroPhoto template={template} className={compact ? "aspect-[1.8/1]" : "aspect-[2/1] sm:aspect-[2.5/1]"} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/10" />
            <div className={cn("absolute inset-0 flex items-end", compact ? "p-3" : "p-5 sm:p-10")}>
                <HeroCopy template={template} compact={compact} light large />
            </div>
        </section>
    );
}
