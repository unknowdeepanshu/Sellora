import { Suspense } from "react";
import { notFound } from "next/navigation";
import {
    isProductCardStyle,
} from "@/components/card/subCard";
import { sampleProducts } from "@/components/card/products";
import StorefrontProductDetailClient from "@/components/template/StorefrontProductDetailClient";
import {
    isStorefrontTemplate,
    storefrontTemplateIds,
    storefrontTemplates,
} from "@/components/template/subTemplate/templates/registry";

type StorefrontProductPageProps = {
    params: Promise<{ templateSlug: string; productId: string }>;
    searchParams: Promise<{ cardStyle?: string | string[] }>;
};

export function generateStaticParams() {
    return storefrontTemplateIds.flatMap((templateSlug) =>
        sampleProducts.map((product) => ({ templateSlug, productId: product.id })),
    );
}

async function StorefrontProductContent({
    params,
    searchParams,
}: StorefrontProductPageProps) {
    const [{ templateSlug, productId }, query] = await Promise.all([params, searchParams]);
    if (!isStorefrontTemplate(templateSlug)) notFound();

    const product = sampleProducts.find((entry) => entry.id === productId);
    if (!product) notFound();

    const requestedCardStyle = Array.isArray(query.cardStyle) ? query.cardStyle[0] : query.cardStyle;
    const cardStyle = isProductCardStyle(requestedCardStyle) ? requestedCardStyle : "clean-image";

    return (
        <StorefrontProductDetailClient
            cardStyle={cardStyle}
            product={product}
            template={storefrontTemplates[templateSlug]}
        />
    );
}

export default function StorefrontProductPage(props: StorefrontProductPageProps) {
    return (
        <Suspense fallback={<main className="min-h-screen" aria-busy="true" />}>
            <StorefrontProductContent {...props} />
        </Suspense>
    );
}
