import { Suspense, type ReactNode } from "react";
import { notFound } from "next/navigation";
import { StorefrontCartProvider } from "@/components/template/StorefrontCartProvider";
import {
    isStorefrontTemplate,
    storefrontTemplates,
} from "@/components/template/subTemplate/templates/registry";

type StorefrontLayoutProps = {
    children: ReactNode;
    params: Promise<{ templateSlug: string }>;
};

async function StorefrontLayoutContent({ children, params }: StorefrontLayoutProps) {
    const { templateSlug } = await params;
    if (!isStorefrontTemplate(templateSlug)) notFound();

    return (
        <StorefrontCartProvider template={storefrontTemplates[templateSlug]}>
            {children}
        </StorefrontCartProvider>
    );
}

export default function StorefrontLayout(props: StorefrontLayoutProps) {
    return (
        <Suspense fallback={<main className="min-h-screen" aria-busy="true" />}>
            <StorefrontLayoutContent {...props} />
        </Suspense>
    );
}
