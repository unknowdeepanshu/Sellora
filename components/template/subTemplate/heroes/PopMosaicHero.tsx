import { cn } from "cn";
import { HeroCopy, HeroPhoto, type StorefrontHeroProps } from "./HeroParts";

export default function PopMosaicHero({ template, compact }: StorefrontHeroProps) {
    return (
        <section className={cn("grid grid-cols-2 gap-2", compact ? "min-h-32" : "min-h-72 gap-3")}>
            <div className={cn("flex flex-col justify-center", compact ? "p-3" : "p-5 sm:p-8")} style={{ backgroundColor: template.palette.secondary }}>
                <HeroCopy template={template} compact={compact} />
            </div>
            <div className="grid grid-rows-2 gap-2">
                <HeroPhoto template={template} productIndex={3} className="h-full min-h-0" />
                <HeroPhoto template={template} productIndex={5} className="h-full min-h-0" />
            </div>
        </section>
    );
}
