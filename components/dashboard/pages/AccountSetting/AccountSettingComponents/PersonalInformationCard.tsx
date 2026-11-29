"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Camera, Mail, Pencil, UserRound } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

type PersonalInformationCardProps = {
    fullName: string;
    email: string;
    onSave: (fullName: string, email: string) => string | null;
};

export default function PersonalInformationCard({
    fullName,
    email,
    onSave,
}: PersonalInformationCardProps) {
    const [draftName, setDraftName] = useState(fullName);
    const [draftEmail, setDraftEmail] = useState(email);
    const [avatar, setAvatar] = useState<string>();
    const [isEditing, setIsEditing] = useState(false);
    const [feedback, setFeedback] = useState("");
    const fileInputRef = useRef<HTMLInputElement>(null);

    const initials = fullName
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0])
        .join("")
        .toUpperCase();

    const handlePhotoChange = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        if (!file.type.startsWith("image/")) {
            setFeedback("Choose an image file to update your profile photo.");
            event.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setFeedback("Choose an image smaller than 5 MB.");
            event.target.value = "";
            return;
        }

        const reader = new FileReader();
        reader.onload = () => {
            if (typeof reader.result !== "string") {
                setFeedback("The selected image could not be loaded.");
                return;
            }

            setAvatar(reader.result);
            setFeedback("Profile photo updated for this session.");
        };
        reader.onerror = () => setFeedback("The selected image could not be loaded.");
        reader.readAsDataURL(file);
        event.target.value = "";
    };

    const handleSave = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const nextName = draftName.trim();
        const nextEmail = draftEmail.trim();
        if (!nextName || !nextEmail) {
            setFeedback("Enter both your name and email address.");
            return;
        }

        const saveError = onSave(nextName, nextEmail);
        if (saveError) {
            setFeedback(saveError);
            return;
        }

        setIsEditing(false);
        setFeedback("Profile details saved on this device.");
    };

    const handleCancel = () => {
        setDraftName(fullName);
        setDraftEmail(email);
        setIsEditing(false);
        setFeedback("");
    };

    return (
        <section className="relative overflow-hidden rounded-2xl border border-sand bg-white/80 shadow-sm">
            <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-16 size-56 rounded-full bg-clay-ring/20 blur-3xl" />
            <div className="relative flex items-center justify-between gap-4 border-b border-sand/80 px-5 py-5 sm:px-7">
                <div className="flex items-center gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-clay-ring/30 text-charcoal">
                        <UserRound className="size-5" />
                    </div>
                    <div>
                        <h2 className="font-semibold text-charcoal">Personal Information</h2>
                        <p className="text-sm text-muted-foreground">Update your profile details</p>
                    </div>
                </div>
                {isEditing ? (
                    <div className="flex gap-2">
                        <Button type="button" variant="clayRing" onClick={handleCancel} className="rounded-full">
                            Cancel
                        </Button>
                        <Button type="submit" form="account-profile-form" variant="clay" className="rounded-full">
                            Save
                        </Button>
                    </div>
                ) : (
                    <Button
                        type="button"
                        variant="clayRing"
                        onClick={() => {
                            setDraftName(fullName);
                            setDraftEmail(email);
                            setIsEditing(true);
                            setFeedback("");
                        }}
                        className="rounded-full px-4"
                    >
                        <Pencil className="mr-1 size-4" />
                        Edit
                    </Button>
                )}
            </div>

            <div className="relative flex flex-col gap-6 p-5 sm:flex-row sm:items-center sm:px-7 sm:py-6">
                <div className="relative mx-auto sm:mx-0">
                    <Avatar className="size-24 bg-[#e7e2dc] ring-4 ring-white sm:size-28">
                        <AvatarImage src={avatar} alt={`${fullName} profile`} />
                        <AvatarFallback className="bg-[#e7e2dc] text-2xl font-semibold text-charcoal">
                            {initials || "U"}
                        </AvatarFallback>
                    </Avatar>
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        aria-label="Choose a profile photo"
                        onChange={handlePhotoChange}
                    />
                    <Button
                        type="button"
                        variant="clayRing"
                        size="icon"
                        className="absolute -bottom-1 -right-1 size-9 rounded-full border-2 border-white bg-white text-charcoal"
                        aria-label="Change profile photo"
                        title="Choose an image up to 5 MB"
                        onClick={() => fileInputRef.current?.click()}
                    >
                        <Camera className="size-4" />
                    </Button>
                </div>

                {isEditing ? (
                    <form id="account-profile-form" onSubmit={handleSave} className="grid min-w-0 flex-1 gap-4 sm:grid-cols-2">
                        <label className="min-w-0">
                            <span className="mb-1 block text-sm text-muted-foreground">Full Name</span>
                            <input
                                type="text"
                                required
                                autoComplete="name"
                                value={draftName}
                                onChange={(event) => setDraftName(event.target.value)}
                                className="w-full rounded-lg border border-sand bg-white px-3 py-2 text-sm text-charcoal outline-none focus:border-muted-clay focus:ring-2 focus:ring-muted-clay/20"
                            />
                        </label>
                        <label className="min-w-0">
                            <span className="mb-1 block text-sm text-muted-foreground">Email Address</span>
                            <input
                                type="email"
                                required
                                autoComplete="email"
                                value={draftEmail}
                                onChange={(event) => setDraftEmail(event.target.value)}
                                className="w-full rounded-lg border border-sand bg-white px-3 py-2 text-sm text-charcoal outline-none focus:border-muted-clay focus:ring-2 focus:ring-muted-clay/20"
                            />
                        </label>
                    </form>
                ) : (
                    <dl className="grid min-w-0 flex-1 gap-4 sm:grid-cols-2 sm:gap-8">
                        <div className="min-w-0 border-b border-sand/70 pb-3 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-6">
                            <dt className="text-sm text-muted-foreground">Full Name</dt>
                            <dd className="mt-1 truncate font-semibold text-charcoal">{fullName}</dd>
                        </div>
                        <div className="min-w-0">
                            <dt className="text-sm text-muted-foreground">Email Address</dt>
                            <dd className="mt-1 flex min-w-0 items-center gap-2 font-medium text-charcoal">
                                <Mail className="size-4 shrink-0 text-muted-clay" />
                                <span className="truncate">{email}</span>
                            </dd>
                        </div>
                    </dl>
                )}
            </div>
            {feedback ? (
                <p role="status" className="relative px-5 pb-4 text-sm text-muted-foreground sm:px-7">
                    {feedback}
                </p>
            ) : null}
        </section>
    );
}
