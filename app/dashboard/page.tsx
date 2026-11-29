"use client"
import { AppSidebar } from "@/components/app-sidebar"
import { Overview, Products, Category, Appearance } from "@/components/dashboard/pages"
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { useState } from "react"

export default function Page() {
  const [page, Setpage] = useState("Overview")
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

        return
      case "Account":

        return
      case "Account Setting":

        return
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
