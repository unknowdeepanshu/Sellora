import { cn } from "cn";
import { HeroCopy, HeroPhoto, type StorefrontHeroProps } from "./HeroParts";

export default function ChampagneArchHero({ template, compact }: StorefrontHeroProps) {
    return (
        <section className={cn("text-center", compact ? "px-4 py-4" : "px-5 py-8 sm:px-10 sm:py-12")}>
            <HeroCopy template={template} compact={compact} centered />
            <div className={cn("mx-auto mt-5 w-4/5 overflow-hidden rounded-t-[999px]", compact ? "h-28" : "h-44 sm:h-72")}>
                <HeroPhoto template={template} className="h-full w-full" />
            </div>
        </section>
    );
}
