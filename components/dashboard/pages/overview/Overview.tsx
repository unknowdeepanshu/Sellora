import DashboardHeader from "../../header/header";
import { SectionCards } from "./OverviewComponents/section-cards";
import { ChartAreaInteractive } from "./OverviewComponents/chart-area-interactive";
import QuickAction from "./OverviewComponents/QuickAction";
import RecentActivity from "./OverviewComponents/recentlyActive";

const Header = {
    Title: "Good Morning, Dipanshu",
    Description: "Here what happening with your store",
    buttonText: { string: "View Store" },
    outlineButtonText: { string: "View Store" }
}
function Overview() {
    return (<>
        <div className="flex min-w-0 flex-1 flex-col bg-warm-white p-4">
            <DashboardHeader Data={Header} />
            <div className="flex min-w-0 flex-1 flex-col">
                <div className="@container/main flex min-w-0 flex-1 flex-col gap-2">
                    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
                        <SectionCards />
                        <div className="px-4 lg:px-6">
                            <ChartAreaInteractive />
                        </div>
                        <div className="grid min-w-0 grid-cols-1 gap-4 px-4 lg:grid-cols-2 lg:px-6">
                            <RecentActivity />
                            <QuickAction />
                        </div>
                    </div>
                </div>
            </div>
            {/* <div className="min-h-screen flex-1 rounded-xl bg-muted/50 md:min-h-min" /> */}
        </div>
    </>);
}

export default Overview;