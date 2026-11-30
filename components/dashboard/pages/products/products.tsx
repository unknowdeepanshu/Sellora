import { useState } from "react";
import DashboardHeader from "../../header/header";
import ProductsCardSection from "./productComponents/ProductSectionCards";
import { DataTable } from "./productComponents/productsTable";
import { IconPlus } from '@tabler/icons-react';
import type { Product } from "./productComponents/productsTable";
import AddProducts from "./productComponents/addProducts";

function Products() {
    const [ShowProducts, SetshowProducts] = useState("")
    const [createdProducts, setCreatedProducts] = useState<Product[]>([])
    const HandleShowProducts = () => {
        SetshowProducts("Products")
    }
    const HandleSaveProduct = (product: Product) => {
        setCreatedProducts((current) => [product, ...current])
        SetshowProducts("")
    }
    const Header = {
        Title: "Products",
        Description: "Manage your products catalogue",
        buttonText: { string: "Add Products", class: "rounded-full", icon: <IconPlus />, action: HandleShowProducts },
    }
    return ShowProducts !== "Products" ? (<>
        <div className="flex min-w-0 flex-1 flex-col bg-warm-white p-4">
            <DashboardHeader Data={Header} />
            <div className="flex min-w-0 flex-1 flex-col">
                <div className="@container/main flex min-w-0 flex-1 flex-col gap-2">
                    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
                        <ProductsCardSection additionalProducts={createdProducts} />
                        <div className="px-4 lg:px-6">
                            <DataTable additionalProducts={createdProducts} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </>
    ) : (
        <AddProducts
            action={() => SetshowProducts("")}
            onSaveProduct={HandleSaveProduct}
        />
    )

}

export default Products;