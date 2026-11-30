import { Suspense } from "react";
import { notFound } from "next/navigation";
import { isProductCardStyle } from "@/components/card/subCard";
import { StorefrontCanvas } from "@/components/template/StorefrontCanvas";
import {
    isStorefrontTemplate,
    storefrontTemplateIds,
} from "@/components/template/subTemplate/templates/registry";

type ShopTemplatePageProps = {
    params: Promise<{ templateSlug: string }>;
    searchParams: Promise<{ cardStyle?: string | string[] }>;
};

export function generateStaticParams() {
    return storefrontTemplateIds.map((templateSlug) => ({ templateSlug }));
}

async function ShopTemplateContent({ params, searchParams }: ShopTemplatePageProps) {
    const [{ templateSlug }, query] = await Promise.all([params, searchParams]);
    if (!isStorefrontTemplate(templateSlug)) notFound();

    const requestedCardStyle = Array.isArray(query.cardStyle) ? query.cardStyle[0] : query.cardStyle;
    const cardStyle = isProductCardStyle(requestedCardStyle) ? requestedCardStyle : "clean-image";

    return (
        <main className="min-h-screen">
            <StorefrontCanvas template={templateSlug} cardStyle={cardStyle} viewport="desktop" />
        </main>
    );
}

export default function ShopTemplatePage(props: ShopTemplatePageProps) {
    return (
        <Suspense fallback={<main className="min-h-screen" aria-busy="true" />}>
            <ShopTemplateContent {...props} />
        </Suspense>
    );
}
