"use client"
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { cn } from "cn";
import type { ProductCardStyle } from "@/components/card/StoreProductCard";
import {
    storefrontTemplateComponents,
    storefrontTemplates,
    type StorefrontTemplate,
} from "./subTemplate/templates/registry";
import type { StorefrontViewport } from "./types";

export type { StorefrontTemplate } from "./subTemplate/templates/registry";
export type { StorefrontViewport } from "./types";

type StorefrontCanvasProps = {
    template: StorefrontTemplate;
    cardStyle: ProductCardStyle;
    viewport: StorefrontViewport;
};

export function StorefrontCanvas({ template, cardStyle, viewport }: StorefrontCanvasProps) {
    const definition = storefrontTemplates[template];
    const Template = storefrontTemplateComponents[template];
    const [frameDocument, setFrameDocument] = useState<Document | null>(null);
    const [frameHeight, setFrameHeight] = useState(1);

    useEffect(() => {
        if (!frameDocument) return;

        document.head.querySelectorAll('style, link[rel="stylesheet"]').forEach((node) => {
            const copy = node.cloneNode(true) as HTMLElement;
            if (copy instanceof HTMLLinkElement) copy.href = (node as HTMLLinkElement).href;
            frameDocument.head.appendChild(copy);
        });

        const resizeFrame = () => {
            setFrameHeight(Math.max(
                frameDocument.documentElement.scrollHeight,
                frameDocument.body.scrollHeight,
            ));
        };
        const observer = new ResizeObserver(resizeFrame);
        observer.observe(frameDocument.documentElement);
        observer.observe(frameDocument.body);
        resizeFrame();

        return () => observer.disconnect();
    }, [frameDocument]);

    return (
        <iframe
            title="Storefront preview"
            srcDoc='<!doctype html><html><head><meta name="viewport" content="width=device-width, initial-scale=1"><style>html,body{margin:0}body{overflow:hidden}</style></head><body></body></html>'
            className="block w-full min-w-0 border-0"
            style={{ height: `${frameHeight}px` }}
            onLoad={(event) => setFrameDocument(event.currentTarget.contentDocument)}
        >
            {frameDocument?.body &&
                createPortal(
                    <div
                        className={cn("min-w-0", viewport === "thumbnail" ? "p-3" : "p-4 sm:p-7")}
                        style={{
                            backgroundColor: definition.palette.background,
                            color: definition.palette.text,
                            fontFamily: definition.bodyFont,
                        }}
                    >
                        <Template cardStyle={cardStyle} viewport={viewport} />
                    </div>,
                    frameDocument.body,
                )}
        </iframe>
    );
}
