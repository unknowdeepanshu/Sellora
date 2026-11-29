import { cn } from "cn";
import { HeroCopy, HeroPhoto, type StorefrontHeroProps } from "./HeroParts";

export default function VogueCoverHero({ template, compact }: StorefrontHeroProps) {
    return (
        <section className="relative overflow-hidden bg-black">
            <HeroPhoto template={template} className={compact ? "aspect-[1.7/1]" : "aspect-[2/1] sm:aspect-[2.4/1]"} />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/25 to-transparent" />
            <div className={cn("absolute inset-0 flex items-center", compact ? "p-4" : "p-6 sm:p-12")}>
                <div className="max-w-2xl">
                    <HeroCopy template={template} compact={compact} light large />
                </div>
            </div>
        </section>
    );
}
