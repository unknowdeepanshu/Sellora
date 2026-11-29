import { AlertCircle, ShieldAlert, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DangerZoneCard() {
    return (
        <section className="rounded-2xl border border-red-200 bg-gradient-to-br from-red-50 to-[#fff7f3] shadow-sm">
            <div className="flex items-center gap-3 px-5 py-5 sm:px-7">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600">
                    <ShieldAlert className="size-5" />
                </div>
                <div>
                    <h2 className="font-semibold text-charcoal">Danger Zone</h2>
                    <p className="text-sm text-muted-foreground">These actions are irreversible. Please be careful.</p>
                </div>
            </div>

            <div className="mx-5 border-t border-red-200/80 sm:mx-7" />
            <div className="flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
                <div className="flex min-w-0 items-start gap-3">
                    <Trash2 className="ml-1 mt-0.5 size-5 shrink-0 text-charcoal" />
                    <div>
                        <h3 className="text-sm font-medium text-charcoal">Delete Account</h3>
                        <p className="text-xs text-muted-foreground">Permanently delete your account and all data</p>
                    </div>
                </div>
                <Button
                    type="button"
                    variant="clayRing"
                    disabled
                    title="Account deletion is unavailable until account management is connected."
                    className="ml-9 rounded-full border-red-300 text-red-600 ring-red-200 hover:bg-red-50 hover:text-red-700 sm:ml-0"
                >
                    <Trash2 className="mr-1 size-4" />
                    Delete Account
                </Button>
            </div>

            <div className="mx-5 mb-5 flex items-center gap-2 rounded-xl bg-red-100/70 px-4 py-3 text-xs text-red-900 sm:mx-7">
                <AlertCircle className="size-4 shrink-0" />
                <p>Account deletion is disabled until a secure account service is connected.</p>
            </div>
        </section>
    );
}
