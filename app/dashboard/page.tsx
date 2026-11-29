"use client"
import { AppSidebar } from "@/components/app-sidebar"
import { Overview, Products, Category, Appearance, StoreSetting, AccountSetting, Billing } from "@/components/dashboard/pages"
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { useState } from "react"

export default function Page() {
  const [page, Setpage] = useState("Billing")
  function ShowPage() {
    switch (page) {
      case "Overview":
        return <Overview />
      case "Products":

        return <Products />
      case "Categories":

        return <Category />
      case "Appearance":

        return <Appearance />
      case "Setting":

        return <StoreSetting />
      case "Account":

        return
      case "Billing":

        return <Billing />
      case "Account Setting":

        return <AccountSetting onBack={() => Setpage("Overview")} />
      default:
        break;
    }

  }
  return (
    <SidebarProvider>
      <AppSidebar page={page} SetPage={Setpage} />
      <SidebarInset className="min-w-0 bg-warm-white">
        {ShowPage()}
      </SidebarInset>
    </SidebarProvider>
  )
}
