"use client";

import { useEffect, useRef, useState, type DragEvent, type FormEvent, type ReactNode } from "react";
import {
    ArrowLeft,
    Bold,
    Check,
    ChevronDown,
    CircleDollarSign,
    Eye,
    FileText,
    ImagePlus,
    Info,
    Italic,
    Link2,
    List,
    ListOrdered,
    Package,
    Plus,
    Shirt,
    Underline,
    Upload,
    X,
} from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import type { Product } from "./productsTable";

type AddProductsProps = {
    action: () => void;
    onSaveProduct: (product: Product) => void;
};

type UploadedImage = {
    id: string;
    file: File;
    preview: string;
};

type ProductVariant = {
    id: string;
    name: string;
    options: string[];
};

const categories = ["Fashion", "Accessories", "Home & Living", "Beauty", "Electronics", "Shoes"];
const allowedImageTypes = ["image/jpeg", "image/png", "image/webp"];
const maxImageSize = 5 * 1024 * 1024;

function readImageAsDataUrl(file: File) {
    return new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            if (typeof reader.result === "string") {
                resolve(reader.result);
            } else {
                reject(new Error(`Could not read ${file.name}.`));
            }
        };
        reader.onerror = () => reject(new Error(`Could not read ${file.name}.`));
        reader.readAsDataURL(file);
    });
}

function renderDescriptionPreview(description: string) {
    const parts = description.split(/(\*\*[\s\S]+?\*\*|\*[\s\S]+?\*|<u>[\s\S]+?<\/u>|\[[^\]]+\]\(https:\/\/[^)\s]+\))/g);

    return parts.map((part, index) => {
        const linkMatch = /^\[([^\]]+)\]\((https:\/\/[^)\s]+)\)$/.exec(part);
        if (linkMatch) {
            return (
                <a key={index} href={linkMatch[2]} target="_blank" rel="noreferrer" className="text-muted-clay underline">
                    {linkMatch[1]}
                </a>
            );
        }
        if (part.startsWith("**") && part.endsWith("**")) {
            return <strong key={index}>{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith("<u>") && part.endsWith("</u>")) {
            return <u key={index}>{part.slice(3, -4)}</u>;
        }
        if (part.startsWith("*") && part.endsWith("*")) {
            return <em key={index}>{part.slice(1, -1)}</em>;
        }
        return part;
    });
}

function SectionHeading({ icon, title }: { icon: ReactNode; title: string }) {
    return (
        <div className="mb-4 flex items-center gap-3">
            <span className="flex size-8 items-center justify-center rounded-lg bg-clay-ring/35 text-charcoal">
                {icon}
            </span>
            <h2 className="text-base font-semibold text-charcoal">{title}</h2>
        </div>
    );
}

function formatPrice(value: string) {
    const amount = Number(value);
    if (!Number.isFinite(amount) || amount <= 0) return null;
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    }).format(amount);
}

function AddProducts({ action, onSaveProduct }: AddProductsProps) {
    const formRef = useRef<HTMLFormElement>(null);
    const descriptionRef = useRef<HTMLTextAreaElement>(null);
    const imageInputRef = useRef<HTMLInputElement>(null);
    const previewUrls = useRef(new Set<string>());
    const [productName, setProductName] = useState("");
    const [description, setDescription] = useState("");
    const [isPreview, setIsPreview] = useState(false);
    const [sellingPrice, setSellingPrice] = useState("");
    const [originalPrice, setOriginalPrice] = useState("");
    const [showDiscount, setShowDiscount] = useState(true);
    const [category, setCategory] = useState("Fashion");
    const [availability, setAvailability] = useState<Product["availability"]>("In stock");
    const [publicationStatus, setPublicationStatus] = useState<"Published" | "Draft">("Published");
    const [images, setImages] = useState<UploadedImage[]>([]);
    const [imageError, setImageError] = useState("");
    const [isDragging, setIsDragging] = useState(false);
    const [variants, setVariants] = useState<ProductVariant[]>([]);
    const [isAddingVariant, setIsAddingVariant] = useState(false);
    const [variantName, setVariantName] = useState("");
    const [variantOptions, setVariantOptions] = useState("");
    const [variantError, setVariantError] = useState("");
    const [formError, setFormError] = useState("");
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => () => {
        previewUrls.current.forEach((url) => URL.revokeObjectURL(url));
    }, []);

    function addImages(fileList: FileList | File[]) {
        const addedImages: UploadedImage[] = [];
        let foundInvalidFile = false;

        Array.from(fileList).forEach((file, index) => {
            if (!allowedImageTypes.includes(file.type) || file.size > maxImageSize) {
                foundInvalidFile = true;
                return;
            }

            const preview = URL.createObjectURL(file);
            previewUrls.current.add(preview);
            addedImages.push({
                id: `${file.name}-${Date.now()}-${index}`,
                file,
                preview,
            });
        });

        setImages((current) => [...current, ...addedImages]);
        setImageError(
            foundInvalidFile
                ? "Choose JPG, PNG, or WebP images that are each 5 MB or smaller."
                : "",
        );
    }

    function handleImageDrop(event: DragEvent<HTMLDivElement>) {
        event.preventDefault();
        setIsDragging(false);
        addImages(event.dataTransfer.files);
    }

    function removeImage(imageId: string) {
        const image = images.find((entry) => entry.id === imageId);
        if (image) {
            URL.revokeObjectURL(image.preview);
            previewUrls.current.delete(image.preview);
        }
        setImages((current) => current.filter((entry) => entry.id !== imageId));
    }

    function wrapDescriptionSelection(before: string, after = before) {
        const textarea = descriptionRef.current;
        if (!textarea) return;

        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const selected = description.slice(start, end) || "text";
        const nextDescription = `${description.slice(0, start)}${before}${selected}${after}${description.slice(end)}`;
        setDescription(nextDescription);
        requestAnimationFrame(() => {
            textarea.focus();
            textarea.setSelectionRange(start + before.length, start + before.length + selected.length);
        });
    }

    function insertDescriptionList(ordered: boolean) {
        const textarea = descriptionRef.current;
        if (!textarea) return;

        const start = textarea.selectionStart;
        const prefix = ordered ? "\n1. " : "\n• ";
        const nextDescription = `${description.slice(0, start)}${prefix}${description.slice(start)}`;
        setDescription(nextDescription);
        requestAnimationFrame(() => {
            textarea.focus();
            textarea.setSelectionRange(start + prefix.length, start + prefix.length);
        });
    }

    function addVariant() {
        const name = variantName.trim();
        const options = variantOptions.split(",").map((option) => option.trim()).filter(Boolean);
        if (!name || options.length === 0) {
            setVariantError("Enter an option name and at least one comma-separated value.");
            return;
        }

        setVariants((current) => [
            ...current,
            { id: `${Date.now()}-${current.length}`, name, options },
        ]);
        setVariantName("");
        setVariantOptions("");
        setVariantError("");
        setIsAddingVariant(false);
    }

    async function saveProduct(status: Product["status"]) {
        if (isSaving) return;
        setIsSaving(true);
        setFormError("");

        try {
            const image = images[0] ? await readImageAsDataUrl(images[0].file) : undefined;
            const price = Number(sellingPrice);
            onSaveProduct({
                id: Date.now(),
                image,
                name: productName.trim() || "Untitled product",
                category: category || "Uncategorized",
                price: Number.isFinite(price) ? price : 0,
                description,
                originalPrice: Number(originalPrice) > 0 ? Number(originalPrice) : undefined,
                variants: variants.map(({ name, options }) => ({ name, options })),
                availability,
                status,
                updated: new Date().toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                }),
            });
        } catch (error) {
            setFormError(error instanceof Error ? error.message : "The product could not be saved.");
            setIsSaving(false);
        }
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        void saveProduct(publicationStatus);
    }

    const sellingPriceLabel = formatPrice(sellingPrice);
    const originalPriceLabel = formatPrice(originalPrice);
    const discount = Number(originalPrice) > Number(sellingPrice) && Number(originalPrice) > 0
        ? Math.round((1 - Number(sellingPrice) / Number(originalPrice)) * 100)
        : 0;

    return (
        <div className="flex min-w-0 flex-1 flex-col bg-warm-white p-3 font-sans text-charcoal sm:p-4" style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
            <header className="mb-4 flex flex-wrap items-center justify-between gap-4 px-4 py-3 lg:flex-nowrap lg:px-7">
                <div className="flex min-w-0 items-center gap-3">
                    <SidebarTrigger className="md:hidden" />
                    <button
                        type="button"
                        onClick={action}
                        aria-label="Back to products"
                        className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#f7e6d8] text-muted-clay transition hover:bg-[#f0dac8]"
                    >
                        <ArrowLeft size={19} />
                    </button>
                    <div className="min-w-0">
                        <h1 className="text-xl font-bold leading-tight text-charcoal">Add Product</h1>
                        <p className="mt-1 text-xs text-stone-600 sm:text-sm">Fill in the details to list your product</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => void saveProduct("Draft")}
                        disabled={isSaving}
                        className="h-9 shrink-0 rounded-full border-sand bg-white/70 px-3 text-xs text-charcoal hover:bg-[#fbf0e5] sm:px-4 sm:text-sm"
                    >
                        <FileText size={16} />
                        Save Draft
                    </Button>
                    <Button
                        type="button"
                        variant="clay"
                        size="sm"
                        onClick={() => formRef.current?.requestSubmit()}
                        disabled={isSaving}
                        className="h-9 shrink-0 rounded-full px-3 text-xs sm:px-4 sm:text-sm"
                    >
                        <Plus size={17} />
                        Add Product
                    </Button>
                </div>
            </header>
            <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="mx-auto w-full max-w-375 px-4 pb-8 lg:px-7"
            >
                {formError ? (
                    <p role="alert" className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                        {formError}
                    </p>
                ) : null}
                <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.08fr)_minmax(320px,.92fr)]">
                    <div className="grid min-w-0 gap-4">
                        <section className="rounded-2xl border border-sand bg-white/70 p-4 shadow-sm sm:p-5">
                            <SectionHeading icon={<Info size={19} />} title="Product Information" />
                            <label htmlFor="product-name" className="mb-1.5 block text-sm font-medium text-charcoal">
                                Product Name <span className="text-red-600">*</span>
                            </label>
                            <input
                                id="product-name"
                                value={productName}
                                onChange={(event) => setProductName(event.target.value)}
                                placeholder="Enter product name..."
                                required
                                maxLength={120}
                                className="w-full max-w-md rounded-xl border border-sand bg-white/70 px-3 py-2.5 text-sm text-charcoal outline-none transition focus:border-muted-clay focus:ring-2 focus:ring-muted-clay/20"
                            />

                            <div className="mt-4 flex items-center justify-between gap-3">
                                <label htmlFor="product-description" className="text-sm font-medium text-charcoal">
                                    Description
                                </label>
                                <button
                                    type="button"
                                    onClick={() => setIsPreview((current) => !current)}
                                    className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium text-charcoal hover:bg-clay-ring/30"
                                    aria-pressed={isPreview}
                                >
                                    <Eye size={15} />
                                    {isPreview ? "Edit" : "Preview"}
                                </button>
                            </div>
                            <div className="mt-2 overflow-hidden rounded-xl border border-sand bg-white/70">
                                <div className="flex flex-wrap items-center gap-1 border-b border-sand bg-[#fbf0e5] px-2 py-1.5">
                                    <button type="button" title="Bold" aria-label="Bold" onClick={() => wrapDescriptionSelection("**")} disabled={isPreview} className="rounded-md p-1.5 text-charcoal hover:bg-white disabled:opacity-40">
                                        <Bold size={16} />
                                    </button>
                                    <button type="button" title="Italic" aria-label="Italic" onClick={() => wrapDescriptionSelection("*")} disabled={isPreview} className="rounded-md p-1.5 text-charcoal hover:bg-white disabled:opacity-40">
                                        <Italic size={16} />
                                    </button>
                                    <button type="button" title="Underline" aria-label="Underline" onClick={() => wrapDescriptionSelection("<u>", "</u>")} disabled={isPreview} className="rounded-md p-1.5 text-charcoal hover:bg-white disabled:opacity-40">
                                        <Underline size={16} />
                                    </button>
                                    <span className="mx-1 h-5 border-l border-sand" />
                                    <button type="button" title="Bulleted list" aria-label="Bulleted list" onClick={() => insertDescriptionList(false)} disabled={isPreview} className="rounded-md p-1.5 text-charcoal hover:bg-white disabled:opacity-40">
                                        <List size={16} />
                                    </button>
                                    <button type="button" title="Numbered list" aria-label="Numbered list" onClick={() => insertDescriptionList(true)} disabled={isPreview} className="rounded-md p-1.5 text-charcoal hover:bg-white disabled:opacity-40">
                                        <ListOrdered size={16} />
                                    </button>
                                    <button type="button" title="Insert link" aria-label="Insert link" onClick={() => wrapDescriptionSelection("[", "](https://example.com)")} disabled={isPreview} className="rounded-md p-1.5 text-charcoal hover:bg-white disabled:opacity-40">
                                        <Link2 size={16} />
                                    </button>
                                </div>
                                {isPreview ? (
                                    <div className="min-h-28 whitespace-pre-wrap px-3 py-3 text-sm leading-6 text-charcoal">
                                        {description ? renderDescriptionPreview(description) : <span className="text-stone-400">Nothing to preview yet.</span>}
                                    </div>
                                ) : (
                                    <textarea
                                        ref={descriptionRef}
                                        id="product-description"
                                        value={description}
                                        onChange={(event) => setDescription(event.target.value)}
                                        placeholder="Describe your product..."
                                        rows={4}
                                        maxLength={2000}
                                        className="w-full resize-y bg-transparent px-3 py-3 text-sm leading-6 text-charcoal outline-none placeholder:text-stone-400"
                                    />
                                )}
                            </div>
                            <p className="mt-1 text-right text-xs text-stone-500">{description.length}/2000</p>
                        </section>

                        <section className="rounded-2xl border border-sand bg-white/70 p-4 shadow-sm sm:p-5">
                            <SectionHeading icon={<CircleDollarSign size={19} />} title="Pricing" />
                            <div className="grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
                                <label className="block text-sm font-medium text-charcoal">
                                    Selling Price <span className="text-red-600">*</span>
                                    <span className="mt-1.5 flex items-center rounded-xl border border-sand bg-white/70 px-3">
                                        <span className="mr-2 text-stone-500">₹</span>
                                        <input
                                            type="number"
                                            min="0.01"
                                            step="0.01"
                                            value={sellingPrice}
                                            onChange={(event) => setSellingPrice(event.target.value)}
                                            placeholder="799"
                                            required
                                            className="w-full bg-transparent py-2.5 text-sm text-charcoal outline-none"
                                        />
                                    </span>
                                </label>
                                <label className="block text-sm font-medium text-charcoal">
                                    Original Price <span className="font-normal text-stone-500">(Optional)</span>
                                    <span className="mt-1.5 flex items-center rounded-xl border border-sand bg-white/70 px-3">
                                        <span className="mr-2 text-stone-500">₹</span>
                                        <input
                                            type="number"
                                            min="0"
                                            step="0.01"
                                            value={originalPrice}
                                            onChange={(event) => setOriginalPrice(event.target.value)}
                                            placeholder="1,099"
                                            className="w-full bg-transparent py-2.5 text-sm text-charcoal outline-none"
                                        />
                                    </span>
                                </label>
                                <div className="flex items-center justify-between gap-2 pb-2 sm:justify-start">
                                    <span className="text-xs font-medium text-charcoal">Show discount</span>
                                    <button
                                        type="button"
                                        role="switch"
                                        aria-checked={showDiscount}
                                        onClick={() => setShowDiscount((current) => !current)}
                                        className={`relative h-5 w-10 rounded-full transition-colors ${showDiscount ? "bg-muted-clay" : "bg-stone-300"}`}
                                    >
                                        <span className={`absolute top-0.5 size-4 rounded-full bg-white shadow transition-transform ${showDiscount ? "translate-x-5" : "translate-x-0.5"}`} />
                                    </button>
                                </div>
                            </div>
                            {showDiscount && discount > 0 ? (
                                <p className="mt-3 text-xs text-muted-clay">
                                    {discount}% off{sellingPriceLabel && originalPriceLabel ? ` · ${originalPriceLabel} → ${sellingPriceLabel}` : ""}
                                </p>
                            ) : null}
                        </section>

                        <section className="rounded-2xl border border-sand bg-white/70 p-4 shadow-sm sm:p-5">
                            <SectionHeading icon={<Package size={19} />} title="Product Variants (Optional)" />
                            {variants.length > 0 ? (
                                <div className="mb-3 flex flex-wrap gap-2">
                                    {variants.map((variant) => (
                                        <div key={variant.id} className="flex items-center gap-2 rounded-lg bg-[#fbf0e5] px-3 py-1.5 text-xs text-charcoal">
                                            <span className="font-semibold">{variant.name}:</span>
                                            <span>{variant.options.join(", ")}</span>
                                            <button
                                                type="button"
                                                onClick={() => setVariants((current) => current.filter((item) => item.id !== variant.id))}
                                                aria-label={`Remove ${variant.name} variant`}
                                                className="ml-1 text-stone-500 hover:text-red-600"
                                            >
                                                <X size={14} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            ) : null}
                            {!isAddingVariant ? (
                                <button
                                    type="button"
                                    onClick={() => setIsAddingVariant(true)}
                                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-clay-ring bg-[#fbf0e5] px-3 py-2.5 text-sm text-charcoal transition hover:bg-clay-ring/20"
                                >
                                    <Plus size={17} />
                                    Add options (e.g. Size, Color)
                                </button>
                            ) : (
                                <div className="grid gap-2 sm:grid-cols-[1fr_1.5fr_auto]">
                                    <input
                                        value={variantName}
                                        onChange={(event) => setVariantName(event.target.value)}
                                        placeholder="Option name"
                                        aria-label="Variant option name"
                                        className="rounded-xl border border-sand bg-white px-3 py-2 text-sm outline-none focus:border-muted-clay"
                                    />
                                    <input
                                        value={variantOptions}
                                        onChange={(event) => setVariantOptions(event.target.value)}
                                        placeholder="Values separated by commas"
                                        aria-label="Variant values"
                                        className="rounded-xl border border-sand bg-white px-3 py-2 text-sm outline-none focus:border-muted-clay"
                                    />
                                    <Button type="button" variant="clay" size="sm" onClick={addVariant} aria-label="Save variant">
                                        <Check size={16} />
                                    </Button>
                                </div>
                            )}
                            {variantError ? <p role="alert" className="mt-2 text-xs text-red-600">{variantError}</p> : null}
                        </section>

                        <section className="rounded-2xl border border-sand bg-white/70 p-4 shadow-sm sm:p-5">
                            <SectionHeading icon={<Package size={19} />} title="Stock Status" />
                            <div className="grid gap-3 sm:grid-cols-2">
                                <label className="relative">
                                    <span className="sr-only">Availability</span>
                                    <span className="pointer-events-none absolute left-3 top-1/2 size-2.5 -translate-y-1/2 rounded-full bg-green-600" />
                                    <select
                                        value={availability}
                                        onChange={(event) => setAvailability(event.target.value as Product["availability"])}
                                        className="w-full appearance-none rounded-xl border border-sand bg-white/70 py-2.5 pl-9 pr-9 text-sm text-charcoal outline-none focus:border-muted-clay"
                                    >
                                        <option value="In stock">In Stock</option>
                                        <option value="Low stock">Low Stock</option>
                                        <option value="Out of stock">Out of Stock</option>
                                    </select>
                                    <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-stone-500" />
                                </label>
                                <label className="relative">
                                    <span className="sr-only">Publication status</span>
                                    <span className={`pointer-events-none absolute left-3 top-1/2 size-2.5 -translate-y-1/2 rounded-full ${publicationStatus === "Published" ? "bg-muted-clay" : "bg-amber-500"}`} />
                                    <select
                                        value={publicationStatus}
                                        onChange={(event) => setPublicationStatus(event.target.value as "Published" | "Draft")}
                                        className="w-full appearance-none rounded-xl border border-sand bg-white/70 py-2.5 pl-9 pr-9 text-sm text-charcoal outline-none focus:border-muted-clay"
                                    >
                                        <option value="Published">Published</option>
                                        <option value="Draft">Draft</option>
                                    </select>
                                    <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-stone-500" />
                                </label>
                            </div>
                        </section>
                    </div>

                    <div className="grid min-w-0 gap-4">
                        <section className="rounded-2xl border border-sand bg-white/70 p-4 shadow-sm sm:p-5">
                            <SectionHeading icon={<ImagePlus size={19} />} title="Upload Product Images" />
                            <input
                                ref={imageInputRef}
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                multiple
                                className="sr-only"
                                onChange={(event) => {
                                    if (event.target.files) addImages(event.target.files);
                                    event.target.value = "";
                                }}
                            />
                            <div
                                role="button"
                                tabIndex={0}
                                aria-label="Upload product images"
                                onClick={() => imageInputRef.current?.click()}
                                onKeyDown={(event) => {
                                    if (event.key === "Enter" || event.key === " ") {
                                        event.preventDefault();
                                        imageInputRef.current?.click();
                                    }
                                }}
                                onDragEnter={(event) => {
                                    event.preventDefault();
                                    setIsDragging(true);
                                }}
                                onDragOver={(event) => event.preventDefault()}
                                onDragLeave={(event) => {
                                    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                                        setIsDragging(false);
                                    }
                                }}
                                onDrop={handleImageDrop}
                                className={`flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed px-4 py-5 text-center transition ${isDragging ? "border-muted-clay bg-clay-ring/25" : "border-clay-ring bg-[#fcf4ec] hover:bg-[#faeee2]"
                                    }`}
                            >
                                <Upload size={30} className="mb-2 text-charcoal" />
                                <span className="text-sm font-semibold text-charcoal">Upload Images</span>
                                <span className="mt-1 text-xs text-stone-500">Drag and drop images here or click to browse</span>
                                <span className="mt-1 text-[11px] text-stone-500">Supports JPG, PNG, WebP (Max 5 MB each)</span>
                            </div>
                            {imageError ? <p role="alert" className="mt-2 text-xs text-red-600">{imageError}</p> : null}
                            {images.length > 0 ? (
                                <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-5">
                                    {images.map((image) => (
                                        <div key={image.id} className="group relative aspect-square overflow-hidden rounded-xl bg-[#f3e7dd]">
                                            <Image
                                                src={image.preview}
                                                alt={image.file.name}
                                                width={320}
                                                height={320}
                                                unoptimized
                                                className="size-full object-cover"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => removeImage(image.id)}
                                                aria-label={`Remove ${image.file.name}`}
                                                className="absolute right-1 top-1 rounded-full bg-charcoal/80 p-1 text-white opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100"
                                            >
                                                <X size={13} />
                                            </button>
                                        </div>
                                    ))}
                                    <button
                                        type="button"
                                        onClick={() => imageInputRef.current?.click()}
                                        aria-label="Add another image"
                                        className="flex aspect-square items-center justify-center rounded-xl border border-dashed border-clay-ring text-charcoal transition hover:bg-clay-ring/20"
                                    >
                                        <Plus size={24} />
                                    </button>
                                </div>
                            ) : (
                                <button
                                    type="button"
                                    onClick={() => imageInputRef.current?.click()}
                                    className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-clay-ring py-3 text-xs text-stone-600 hover:bg-clay-ring/15"
                                >
                                    <Plus size={17} />
                                    Add images
                                </button>
                            )}
                        </section>

                        <section className="rounded-2xl border border-sand bg-white/70 p-4 shadow-sm sm:p-5">
                            <SectionHeading icon={<Shirt size={19} />} title="Category" />
                            <label htmlFor="product-category" className="sr-only">Product category</label>
                            <div className="relative">
                                <select
                                    id="product-category"
                                    value={category}
                                    onChange={(event) => setCategory(event.target.value)}
                                    className="w-full appearance-none rounded-xl border border-sand bg-[#fcf4ec] py-2.5 pl-11 pr-10 text-sm font-medium text-charcoal outline-none focus:border-muted-clay"
                                >
                                    {categories.map((item) => <option key={item} value={item}>{item}</option>)}
                                </select>
                                <Shirt className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-charcoal" />
                                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-stone-500" />
                            </div>
                            <div className="mt-3 flex gap-3 rounded-xl bg-[#fae8d9] p-3 text-xs leading-relaxed text-charcoal">
                                <Info size={18} className="mt-0.5 shrink-0" />
                                <p>Choose a category to help customers find your product.</p>
                            </div>
                        </section>
                    </div>
                </div>
            </form>
        </div>
    );
}

export default AddProducts;