import { Check, LogOut, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

type SecurityCardProps = {
    emailVerified: boolean;
};

export default function SecurityCard({ emailVerified }: SecurityCardProps) {
    return (
        <section className="rounded-2xl border border-sand bg-white/80 shadow-sm">
            <div className="flex items-center gap-3 px-5 py-5 sm:px-7">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-clay-ring/30 text-charcoal">
                    <ShieldCheck className="size-5" />
                </div>
                <div>
                    <h2 className="font-semibold text-charcoal">Security</h2>
                    <p className="text-sm text-muted-foreground">Keep your account secure</p>
                </div>
            </div>

            <div className="px-5 pb-2 sm:px-7">
                <div className="flex flex-col gap-3 border-t border-sand/80 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex min-w-0 items-center gap-3">
                        <span
                            className={`flex size-8 shrink-0 items-center justify-center rounded-full ${
                                emailVerified ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                            }`}
                        >
                            {emailVerified ? <Check className="size-4" /> : <ShieldCheck className="size-4" />}
                        </span>
                        <div>
                            <h3 className="text-sm font-medium text-charcoal">Email Verification</h3>
                            <p className="text-xs text-muted-foreground">
                                {emailVerified ? "Your email is verified" : "Verify your new email address"}
                            </p>
                        </div>
                    </div>
                    <span
                        className={`ml-11 inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium sm:ml-0 ${
                            emailVerified ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
                        }`}
                    >
                        <span
                            aria-hidden="true"
                            className={`size-2 rounded-full ${emailVerified ? "bg-emerald-600" : "bg-amber-600"}`}
                        />
                        {emailVerified ? "Verified" : "Pending verification"}
                    </span>
                </div>

                <div className="flex flex-col gap-3 border-t border-sand/80 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex min-w-0 items-center gap-3">
                        <LogOut className="ml-1 size-6 shrink-0 text-charcoal" />
                        <div>
                            <h3 className="text-sm font-medium text-charcoal">Sign Out of Account</h3>
                            <p className="text-xs text-muted-foreground">Sign out from your account on this device</p>
                        </div>
                    </div>
                    <Button
                        type="button"
                        variant="clayRing"
                        disabled
                        title="Sign out is unavailable until authentication is connected."
                        className="ml-10 rounded-full sm:ml-0"
                    >
                        Sign Out <LogOut className="ml-1 size-4" />
                    </Button>
                </div>
            </div>
        </section>
    );
}
