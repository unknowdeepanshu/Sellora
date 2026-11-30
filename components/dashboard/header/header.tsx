
import { Button } from "@/components/ui/button";
import { cn } from "cn";
import { ReactNode } from "react";
import { SidebarTrigger } from "@/components/ui/sidebar";

type DashboardHeaderAction = {
    string?: string;
    class?: string;
    icon?: ReactNode;
    action?: () => void;
    disabled?: boolean;
    "aria-label"?: string;
    variant?: "clay" | "clayRing";
    "aria-pressed"?: boolean;
};
export type DashboardHeaderProps = {
    Title: string;
    Description: string;
    BackbuttonText?: DashboardHeaderAction;
    buttonText?: DashboardHeaderAction;
    OutlinebuttonText?: DashboardHeaderAction;
    className?: string;
}
function DashboardHeader({ Data
}: { Data: DashboardHeaderProps }) {
    return (<>
        <header className={cn("flex flex-col sm:flex-row shrink-0 gap-7 p-5 md:p-7  justify-between transition-[width,height] ease-linear", Data.className)}>
            <div className="flex gap-2 md:items-center flex-col md:flex-row">
                <div className="flex items-center">
                    <SidebarTrigger className="md:hidden" />
                    {Data.BackbuttonText ? (<Button variant={Data.BackbuttonText.variant ?? "clay"} aria-label={Data.BackbuttonText["aria-label"]} onClick={Data.BackbuttonText.action}
                        disabled={Data.BackbuttonText.disabled}
                        className={cn("rounded-full px-3 flex size-11 shrink-0 items-center justify-center  bg-[#f7e6d8] text-muted-clay transition hover:bg-[#f0dac8]", Data.BackbuttonText.class)}>
                        {Data.BackbuttonText.icon} {Data.BackbuttonText.string}
                    </Button>) : null}
                </div>
                <div className="flex flex-col">
                    <h1 className="text-4xl font-bold"> {Data.Title}</h1>
                    <p>{Data.Description} </p>
                </div>
            </div>
            <div className="flex items-center gap-2 ">
                {Data.OutlinebuttonText ? (<Button variant={Data.OutlinebuttonText.variant ?? "clayRing"} aria-pressed={Data.OutlinebuttonText["aria-pressed"]} onClick={Data.OutlinebuttonText.action} disabled={Data.OutlinebuttonText.disabled} className={cn("rounded-lg", Data.OutlinebuttonText.class)}>
                    {Data.OutlinebuttonText.icon} {Data.OutlinebuttonText.string}
                </Button>) : null}
                {Data.buttonText ? (<Button variant={Data.buttonText.variant ?? "clay"} aria-pressed={Data.buttonText["aria-pressed"]} onClick={Data.buttonText.action} disabled={Data.buttonText.disabled} className={cn("rounded-lg ", Data.buttonText.class)}>
                    {Data.buttonText.icon} {Data.buttonText.string}
                </Button>) : null}
            </div>
        </header >
    </>);
}

export default DashboardHeader;