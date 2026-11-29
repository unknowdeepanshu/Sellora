import { CalendarDays, Check, Crown, History, Package } from "lucide-react";
import DashboardHeader from "../../header/header";
import { Button } from "@/components/ui/button";

const plans = [
    {
        name: "Starter",
        description: "Perfect for getting started",
        price: "499",
        features: ["1 Product", "Basic Templates", "Email Support"],
    },
    {
        name: "Growth",
        description: "For growing businesses",
        price: "999",
        features: ["Up to 100 Products", "Premium Templates", "Priority Support"],
    },
    {
        name: "Pro",
        description: "For professionals & agencies",
        price: "1,999",
        features: ["Unlimited Products", "Advanced Features", "Dedicated Support"],
    },
];

const payments = [
    { date: "01 Nov 2026", description: "Growth plan", amount: "₹999", status: "Paid" },
    { date: "01 Oct 2026", description: "Growth plan", amount: "₹999", status: "Paid" },
];

function CurrentSubscriptionCard() {
    return (
        <section className="relative overflow-hidden rounded-2xl border border-sand bg-white/80 p-5 shadow-sm sm:p-6">
            <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-16 size-56 rounded-full bg-clay-ring/20 blur-3xl" />
            <div className="relative">
                <div className="mb-5 flex items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-full bg-clay-ring/30 text-clay">
                        <Crown className="size-5" />
                    </span>
                    <h2 className="font-semibold text-charcoal">Current Subscription</h2>
                </div>

                <div className="grid gap-5 md:grid-cols-[1.2fr_0.9fr_0.9fr] md:items-center">
                    <div className="flex items-center gap-4">
                        <span className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-clay-ring/20 text-clay shadow-sm">
                            <span className="text-3xl font-semibold">S</span>
                        </span>
                        <div className="min-w-0">
                            <h3 className="text-lg font-semibold text-charcoal">Growth Plan</h3>
                            <div className="mt-1 flex flex-wrap items-center gap-2">
                                <span className="font-medium text-charcoal">₹999 / month</span>
                                <span className="rounded-full bg-sand/70 px-3 py-1 text-xs text-charcoal">Monthly</span>
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-800">
                                    <span aria-hidden="true" className="size-2 rounded-full bg-emerald-600" />
                                    Active
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 border-t border-sand pt-4 text-charcoal md:border-l md:border-t-0 md:pl-6 md:pt-0">
                        <CalendarDays className="size-5 shrink-0 text-muted-clay" />
                        <div>
                            <p className="text-xs text-muted-foreground">Renews on</p>
                            <p className="font-medium">01 Dec, 2026</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 border-t border-sand pt-4 text-charcoal md:border-l md:border-t-0 md:pl-6 md:pt-0">
                        <Package className="size-5 shrink-0 text-muted-clay" />
                        <div>
                            <p className="text-xs text-muted-foreground">Product Limit</p>
                            <p className="font-medium">100 Projects</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function PlanCard({
    name,
    description,
    price,
    features,
}: (typeof plans)[number]) {
    const isCurrentPlan = name === "Growth";

    return (
        <article
            className={`relative flex flex-col rounded-2xl border p-5 shadow-sm ${isCurrentPlan
                ? "border-clay bg-clay-ring/10 pt-7"
                : "border-sand bg-white/80"
                }`}
        >
            {isCurrentPlan ? (
                <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-clay px-4 py-1 text-xs font-medium text-white">
                    Current Plan
                </span>
            ) : null}
            <h3 className="font-semibold text-charcoal">{name}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{description}</p>
            <p className="mt-4 text-2xl font-semibold text-charcoal">
                ₹{price}<span className="ml-1 text-sm font-normal text-muted-foreground">/ month</span>
            </p>
            <ul className="mt-4 flex-1 space-y-2">
                {features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-charcoal">
                        <Check className="size-4 shrink-0 text-muted-clay" />
                        {feature}
                    </li>
                ))}
            </ul>
            <Button
                type="button"
                variant={isCurrentPlan ? "clay" : "clayRing"}
                disabled
                aria-describedby="billing-actions-note"
                className="mt-5 w-full rounded-xl"
                title="Plan changes are unavailable until billing is connected."
            >
                {isCurrentPlan ? "Current Plan" : `Upgrade to ${name}`}
            </Button>
        </article>
    );
}

function PaymentHistory() {
    return (
        <section className="rounded-2xl border border-sand bg-white/80 p-5 shadow-sm sm:p-6">
            <div className="mb-4 flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-full bg-clay-ring/30 text-charcoal">
                    <History className="size-5" />
                </span>
                <h2 className="font-semibold text-charcoal">Payment History</h2>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full  text-left text-sm">
                    <thead>
                        <tr className="bg-sand/40 text-xs text-muted-foreground">
                            <th scope="col" className="rounded-l-lg px-3 py-2 font-medium">Date</th>
                            <th scope="col" className="px-3 py-2 font-medium">Description</th>
                            <th scope="col" className="px-3 py-2 font-medium">Amount</th>
                            <th scope="col" className="rounded-r-lg px-3 py-2 font-medium">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {payments.map((payment) => (
                            <tr key={payment.date} className="border-b border-sand/70 last:border-0">
                                <td className="px-3 py-3 text-charcoal">{payment.date}</td>
                                <td className="px-3 py-3 text-charcoal">{payment.description}</td>
                                <td className="px-3 py-3 font-medium text-charcoal">{payment.amount}</td>
                                <td className="px-3 py-3">
                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-800">
                                        <span aria-hidden="true" className="size-2 rounded-full bg-emerald-600" />
                                        {payment.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}

export default function Billing() {
    const Header = {
        Title: "Billing",
        Description: "Manage your subscription and billing details",
    };

    return (
        <div className="flex min-w-0 flex-1 flex-col bg-warm-white p-4">
            <DashboardHeader Data={Header} />
            <main className="flex w-full  flex-col gap-5 px-2 pb-6 sm:px-4">
                <CurrentSubscriptionCard />

                <section aria-labelledby="available-plans-heading">
                    <div className="mb-3 flex items-center gap-3">
                        <span className="flex size-9 items-center justify-center rounded-full bg-clay-ring/30 text-charcoal">
                            <Package className="size-5" />
                        </span>
                        <h2 id="available-plans-heading" className="font-semibold text-charcoal">Available Plans</h2>
                    </div>
                    <div className="grid gap-4 md:grid-cols-3">
                        {plans.map((plan) => <PlanCard key={plan.name} {...plan} />)}
                    </div>
                </section>

                <p id="billing-actions-note" className="text-sm text-muted-foreground">
                    Plan changes and payment management will be available once billing is connected.
                </p>

                <div>
                    <PaymentHistory />
                </div>
            </main>
        </div>
    );
}
