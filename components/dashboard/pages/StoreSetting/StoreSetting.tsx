import DashboardHeader from "../../header/header";
import { IconDeviceFloppy } from '@tabler/icons-react';
import StoreCard from "./StoreSettingComponents/StoreCard";

function StoreSetting() {
    const Header = {
        Title: "Store Setting",
        Description: "Manage your store details,branding and preferences",
        buttonText: { string: "Save Changes", class: "rounded-full", icon: <IconDeviceFloppy /> },
    }
    return (<>
        <div className="flex min-w-0 flex-1 flex-col bg-warm-white p-4">
            <DashboardHeader Data={Header} />
            <div className="flex min-w-0 flex-1 flex-col">
                <div className="@container/main flex min-w-0 flex-1 flex-col gap-2">
                    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
                        <StoreCard />
                        {/* <ProductsCardSection />
                        <div className="px-4 lg:px-6">
                            <DataTable />
                        </div> */}
                    </div>
                </div>
            </div>
        </div>
    </>
    )
}

export default StoreSetting;