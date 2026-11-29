import { cn } from "cn";
import { HeroCopy, HeroPhoto, type StorefrontHeroProps } from "./HeroParts";

export default function PastelCenterHero({ template, compact }: StorefrontHeroProps) {
    return (
        <section className={cn("overflow-hidden rounded-[2rem] text-center", compact ? "p-4" : "p-6 sm:p-12")} style={{ backgroundColor: template.palette.secondary }}>
            <HeroCopy template={template} compact={compact} centered />
            <div className={cn("mt-5 grid grid-cols-3 gap-2", compact && "mt-3")}>
                <HeroPhoto template={template} productIndex={7} className="aspect-square rounded-full" />
                <HeroPhoto template={template} productIndex={2} className="aspect-square rounded-full" />
                <HeroPhoto template={template} productIndex={5} className="aspect-square rounded-full" />
            </div>
        </section>
    );
}
