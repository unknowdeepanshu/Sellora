import { useState } from "react"
import DashboardHeader from "../../header/header"

import { IconPlus } from '@tabler/icons-react';
import CatagoryCard from "./catagoryComponents/catagoryCard";
import AddCategoryPage from "./catagoryComponents/Addcatagory";

function Category() {
    const [ShowProducts, SetshowProducts] = useState("")
    const HandleAddcatagory = () => {
        SetshowProducts("Category")
    }
    const HandleBackcatagory = () => {
        console.log("this is back", ShowProducts)
        SetshowProducts("")
    }
    const Header = {
        Title: "Category",
        Description: "organize your products with categories",
        buttonText: { string: "Add Category", icon: <IconPlus />, class: "rounded-full cursor-pointer", action: HandleAddcatagory },
    }
    return ShowProducts !== "Category" ? (<>
        <div className="flex min-w-0 flex-1 flex-col bg-warm-white p-4">
            <DashboardHeader Data={Header} />
            <div className="flex min-w-0 flex-1 flex-col">
                <div className="@container/main flex min-w-0 flex-1 flex-col gap-2">
                    <div className="flex flex-col px-7 gap-4 py-4s md:gap-6 md:py-0">
                        <CatagoryCard action={HandleAddcatagory} />
                    </div>
                </div>
            </div>
        </div>
    </>) : <AddCategoryPage action={HandleBackcatagory} />;
}

export default Category;