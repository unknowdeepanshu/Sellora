import DashboardHeader from '@/components/dashboard/header/header';
import { IconFile, IconArrowNarrowLeft } from '@tabler/icons-react';

function AddProducts({ action }: { action: () => void }) {
    const Header = {
        Title: "Add Products",
        Description: "Fill in the details of your products",
        buttonText: { string: "Published", class: "rounded-full", },
        OutlinebuttonText: { string: "Save draft", class: "rounded-full", icon: <IconFile /> },
        BackbuttonText: { class: "rounded-full", icon: < IconArrowNarrowLeft />, action },
    }
    return (<>
        <div className="flex min-w-0 flex-1 flex-col bg-warm-white p-4">
            <DashboardHeader Data={Header} />
            <div className="flex min-w-0 flex-1 flex-col">
                <div className="@container/main flex min-w-0 flex-1 flex-col gap-2">
                    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
                        {/* <ProductsCardSection />
                        <div className="px-4 lg:px-6">
                            <DataTable />
                        </div> */}
                    </div>
                </div>
            </div>
        </div>
    </>);
}

export default AddProducts;