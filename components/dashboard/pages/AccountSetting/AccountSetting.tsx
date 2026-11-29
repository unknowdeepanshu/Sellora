"use client";

import { useSyncExternalStore } from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import DangerZoneCard from "./AccountSettingComponents/DangerZoneCard";
import PersonalInformationCard from "./AccountSettingComponents/PersonalInformationCard";
import SecurityCard from "./AccountSettingComponents/SecurityCard";
import DashboardHeader from "../../header/header";

const profileStorageKey = "sellora:account-profile";

type AccountProfile = {
    fullName: string;
    email: string;
    emailVerified: boolean;
};

const defaultProfile: AccountProfile = {
    fullName: "Dipanshu",
    email: "m@example.com",
    emailVerified: true,
};

const storageReadErrorSnapshot = "\u0000sellora:account-profile:error";
const profileChangeEvent = "sellora:account-profile-change";

function getProfileSnapshot() {
    try {
        return window.localStorage.getItem(profileStorageKey);
    } catch {
        return storageReadErrorSnapshot;
    }
}

function subscribeToProfile(listener: () => void) {
    window.addEventListener("storage", listener);
    window.addEventListener(profileChangeEvent, listener);

    return () => {
        window.removeEventListener("storage", listener);
        window.removeEventListener(profileChangeEvent, listener);
    };
}

function parseProfileSnapshot(snapshot: string | null): { profile: AccountProfile; error?: string } {
    if (snapshot === null) return { profile: defaultProfile };
    if (snapshot === storageReadErrorSnapshot) {
        return { profile: defaultProfile, error: "Could not load saved account details from this browser." };
    }

    try {
        const parsedProfile: unknown = JSON.parse(snapshot);
        if (
            typeof parsedProfile !== "object" ||
            parsedProfile === null ||
            !("fullName" in parsedProfile) ||
            typeof parsedProfile.fullName !== "string" ||
            !("email" in parsedProfile) ||
            typeof parsedProfile.email !== "string" ||
            !("emailVerified" in parsedProfile) ||
            typeof parsedProfile.emailVerified !== "boolean"
        ) {
            return { profile: defaultProfile, error: "Saved account details were not recognized." };
        }

        return {
            profile: {
                fullName: parsedProfile.fullName,
                email: parsedProfile.email,
                emailVerified: parsedProfile.emailVerified,
            },
        };
    } catch {
        return { profile: defaultProfile, error: "Could not read saved account details from this browser." };
    }
}

type AccountSettingProps = {
    onBack: () => void;
};

export default function AccountSetting({ onBack }: AccountSettingProps) {
    const storedProfile = useSyncExternalStore(subscribeToProfile, getProfileSnapshot, () => null);
    const { profile, error: profileError } = parseProfileSnapshot(storedProfile);

    const saveProfile = (fullName: string, email: string) => {
        const nextProfile = {
            fullName,
            email: email.trim(),
            emailVerified: email === profile.email ? profile.emailVerified : false,
        };

        try {
            window.localStorage.setItem(profileStorageKey, JSON.stringify(nextProfile));
            window.dispatchEvent(new Event(profileChangeEvent));
            return null;
        } catch {
            return "Could not save account details in this browser.";
        }
    };
    const Header = {
        Title: "Account Settings",
        Description: "Manage your account settings and preferences"
    };
    return (
        <div className="flex min-w-0 flex-1 flex-col bg-warm-white p-4 sm:p-6">
            <DashboardHeader Data={Header} />
            <main className="flex w-full  flex-col gap-5">
                {profileError ? (
                    <p role="status" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                        {profileError}
                    </p>
                ) : null}
                <PersonalInformationCard
                    fullName={profile.fullName}
                    email={profile.email}
                    onSave={saveProfile}
                />
                <SecurityCard emailVerified={profile.emailVerified} />
                <DangerZoneCard />
            </main>
        </div>
    );
}
