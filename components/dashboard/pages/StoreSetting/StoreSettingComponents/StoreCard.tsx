import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { IconShare, IconChevronRight, IconBrush, IconBriefcase, IconLink } from "@tabler/icons-react"
import { cn } from "cn";

import { Button } from "@/components/ui/button"
import Image from "next/image";
import { ImagePlus, Trash2, Upload } from "lucide-react";
import {
    Field,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useRef, useState, type ChangeEvent } from "react";

function StoreCard() {
    const [Appearance, Setappearance] = useState(false)
    const [Business, SetBusiness] = useState(false)
    const [StoreUrl, SetStoreUrl] = useState(false)
    const [SocialMedia, SetSocialMedia] = useState(false)
    const CardData =
        [{
            Text: "Store branding assets",
            Number: "Customize your store's look and feel",
            icon: (<IconBrush />),
            class: "bg-clay-ring/70 text-charcoal",
            useStateData: { data: Appearance, actionData: () => Setappearance((prev) => !prev) },
            components: (<><StoreBranding /></>)
        }, {
            Text: "Business Information",
            Number: "Add your business details",
            icon: (<IconBriefcase />),
            class: "bg-clay-ring/70 text-charcoal",
            useStateData: { data: Business, actionData: () => SetBusiness((prev) => !prev) },
            components: (<><StoreDetails /></>)
        }, {
            Text: "Store URL",
            Number: "Set your custom store URL",
            icon: (<IconLink />),
            class: "bg-clay-ring/70 text-charcoal",
            useStateData: { data: StoreUrl, actionData: () => SetStoreUrl((prev) => !prev) },
            components: (<><StoreName /></>)
        }, {
            Text: "Social Media Links",
            Number: "Connect your social profiles",
            icon: (<IconShare />),
            class: "bg-clay-ring/70 text-charcoal",
            useStateData: { data: SocialMedia, actionData: () => SetSocialMedia((prev) => !prev) },
            components: (<><SocialMediaConnected /></>)
        },]

    return (<>
        <div className="flex w-1/2 flex-col gap-3">

            {CardData.map((card, index) => (
                <Card key={index} className="bg-warm-white @container/card ring-2 ring-clay-ring ">
                    <CardHeader>
                        <div className="flex items-center gap-4 justify-between">
                            <div className="flex items-center gap-4">
                                <div className={cn("p-3 flex  justify-center items-center bg-clay-ring/70  text-3xl rounded-[50%]", card.class)}>
                                    {card.icon}
                                </div>
                                <div className="flex flex-col">
                                    <CardTitle className=" font-semibold tabular-nums @[250px]/card:text-[1.5rem]">
                                        {card.Number}
                                    </CardTitle>
                                    <CardTitle>{card.Text}</CardTitle>
                                </div>
                            </div>
                            <div onClick={card.useStateData.actionData}>
                                <IconChevronRight className={cn(card.useStateData.data ? "rotate-90" : "rotate-0")} />
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div
                            aria-hidden={!card.useStateData.data}
                            className={cn(
                                "grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-in-out",
                                card.useStateData.data
                                    ? "grid-rows-[1fr] opacity-100"
                                    : "grid-rows-[0fr] opacity-0 pointer-events-none",
                            )}
                        >
                            <div className="min-h-0 overflow-hidden">
                                {card.components}
                            </div>
                        </div>
                    </CardContent>
                </Card>
            ))
            }
        </div>
    </>);
}

export default StoreCard;

function SocialMediaConnected() {
    const socialMediaApplications = [
        { name: "Facebook", placeholder: "facebook.com/your-store" },
        { name: "Instagram", placeholder: "instagram.com/your-store" },
        { name: "TikTok", placeholder: "tiktok.com/@your-store" },
        { name: "LinkedIn", placeholder: "linkedin.com/company/your-store" },
    ]

    return (
        <FieldGroup>
            {socialMediaApplications.map((socialMedia) => (
                <Field key={socialMedia.name}>
                    <FieldLabel htmlFor={`fieldgroup-${socialMedia.name.toLowerCase()}`}>
                        {socialMedia.name}
                    </FieldLabel>
                    <Input
                        id={`fieldgroup-${socialMedia.name.toLowerCase()}`}
                        placeholder={socialMedia.placeholder}
                    />
                </Field>
            ))}
            <Field orientation="horizontal">
                <Button type="submit" variant="clay" className="rounded-full px-6">Submit</Button>
            </Field>
        </FieldGroup>
    )
}
function StoreName() {
    const socialMediaApplications = [
        { name: "Change name of store", placeholder: "sellora/CheckOut" },
    ]
    return (
        <FieldGroup>
            {socialMediaApplications.map((socialMedia) => (
                <Field key={socialMedia.name}>
                    <FieldLabel htmlFor={`fieldgroup-${socialMedia.name.toLowerCase()}`}>
                        {socialMedia.name}
                    </FieldLabel>
                    <Input
                        disabled
                        value={socialMedia.placeholder}
                        id={`fieldgroup-${socialMedia.name.toLowerCase()}`}
                    />
                </Field>
            ))}
        </FieldGroup>
    )
}
function StoreDetails() {
    const socialMediaApplications = [
        { name: "Store name", placeholder: "Store name" },
        { name: "Business category", placeholder: "Business category" },
        { name: "Store description", placeholder: "Store description" },
        { name: "Country", placeholder: "Country" },
        { name: "Currency", placeholder: "Currency" },
    ]

    return (
        <FieldGroup>
            {socialMediaApplications.map((socialMedia) => (
                <Field key={socialMedia.name}>
                    <FieldLabel htmlFor={`fieldgroup-${socialMedia.name.toLowerCase()}`}>
                        {socialMedia.name}
                    </FieldLabel>
                    <Input
                        id={`fieldgroup-${socialMedia.name.toLowerCase()}`}
                        placeholder={socialMedia.placeholder}
                    />
                </Field>
            ))}
            <Field orientation="horizontal">
                <Button type="submit" variant="clay" className="rounded-full px-6">Submit</Button>
            </Field>
        </FieldGroup>
    )
}
function StoreBranding() {
    return (
        <div className="space-y-5">
            <div className="flex flex-col gap-5 ">
                <StoreImageUpload
                    title="Store logo"
                    description="Upload a square logo for your storefront."
                    aspectClass="aspect-square"
                    fit="object-contain"
                />
                <StoreImageUpload
                    title="Banner / cover image"
                    description="Upload a wide image for the top of your storefront."
                    aspectClass="aspect-[3/1]"
                    fit="object-cover"
                />
            </div>
            <p className="text-sm text-muted-foreground">
                Images preview in this page. Connect image storage to save them permanently.
            </p>
        </div>
    )
}

type StoreImageUploadProps = {
    title: string;
    description: string;
    aspectClass: string;
    fit: "object-contain" | "object-cover";
};

function StoreImageUpload({ title, description, aspectClass, fit }: StoreImageUploadProps) {
    const [preview, setPreview] = useState<string | null>(null);
    const [fileName, setFileName] = useState("");
    const [error, setError] = useState("");
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        if (!file.type.startsWith("image/")) {
            setError("Choose an image file.");
            event.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError("Choose an image smaller than 5 MB.");
            event.target.value = "";
            return;
        }

        const reader = new FileReader();
        reader.onload = () => {
            if (typeof reader.result !== "string") {
                setError("The selected image could not be previewed.");
                return;
            }

            setPreview(reader.result);
            setFileName(file.name);
            setError("");
        };
        reader.onerror = () => setError("The selected image could not be previewed.");
        reader.readAsDataURL(file);
        event.target.value = "";
    };

    const removeImage = () => {
        setPreview(null);
        setFileName("");
        setError("");
        if (fileInputRef.current) fileInputRef.current.value = "";
    };

    return (
        <section className="min-w-0 space-y-3 rounded-xl border border-sand bg-white/70 p-4">
            <div>
                <h3 className="font-medium text-charcoal">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{description}</p>
            </div>
            <div className={cn("relative flex w-full items-center justify-center overflow-hidden rounded-lg border border-dashed border-clay-ring/70 bg-warm-white", aspectClass)}>
                {preview ? (
                    <Image
                        src={preview}
                        alt={`${title} preview`}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        unoptimized
                        className={cn(fit, fit === "object-contain" && "p-4")}
                    />
                ) : (
                    <div className="flex flex-col items-center gap-2 px-4 text-center text-muted-foreground">
                        <ImagePlus className="size-8 text-muted-clay" />
                        <span className="text-sm">Image preview will appear here</span>
                    </div>
                )}
            </div>
            {fileName ? <p className="truncate text-xs text-muted-foreground">{fileName}</p> : null}
            <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="sr-only"
                aria-label={`Choose ${title.toLowerCase()}`}
                onChange={handleImageChange}
            />
            <div className="flex flex-wrap gap-2">
                <Button
                    type="button"
                    variant="clay"
                    className="rounded-full"
                    onClick={() => fileInputRef.current?.click()}
                >
                    <Upload className="size-4" />
                    {preview ? "Replace image" : "Upload image"}
                </Button>
                {preview ? (
                    <Button type="button" variant="clayRing" className="rounded-full" onClick={removeImage}>
                        <Trash2 className="size-4" />
                        Remove image
                    </Button>
                ) : null}
            </div>
            {error ? <p role="alert" className="text-sm text-red-700">{error}</p> : null}
        </section>
    );
}