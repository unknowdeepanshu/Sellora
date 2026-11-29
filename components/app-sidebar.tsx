"use client"

import * as React from "react"

import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import {
  Command,
} from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader, SidebarMenuItem, SidebarMenu, SidebarMenuButton,
  SidebarRail,
} from "@/components/ui/sidebar"
import { House, Box, Tag, Palette, Settings, CreditCard, User } from "lucide-react"
import { Separator } from "./ui/separator"

// This is sample data.
const data = {
  user: {
    name: "Dipanshu",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  worKspace: {
    header: "Workspace", data: [
      {
        title: "Overview",
        url: "#",
        icon: (
          <House
          />
        ),
        isActive: true,

      },
      {
        title: "Products",
        url: "#",
        icon: (
          <Box />
        ),
      },
      {
        title: "Categories",
        url: "#",
        icon: (
          <Tag />
        ),
      },

    ]
  },
  myStore: {
    headers: "My store", data: [
      {
        title: "Appearance",
        url: "#",
        isActive: true,
        icon: (
          <Palette />
        ),
      },
      {
        title: "Setting",
        url: "#",
        icon: (
          <Settings />
        ),
      },

    ]
  },
  account: {
    headers: "Account"
    , data: [
      {
        title: "Billing",
        url: "#",
        isActive: true,
        icon: (<CreditCard />
        ),
      },
      {
        title: "Account Setting",
        url: "#",
        icon: (
          <User />
        ),
      },

    ]
  }
}
type AppSidebarProps = React.ComponentProps<typeof Sidebar> & {
  page: string; SetPage: (string: string) => void,

}

export function AppSidebar({ SetPage, page, ...props }: AppSidebarProps) {
  return (
    <Sidebar collapsible="icon" {...props} className="bg-charcoal text-white">
      <SidebarHeader >
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" className="hover:bg-clay-hover hover:text-white" render={<a href="#" />} >

              <div className="flex aspect-square size-8  
              items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                <Command className="size-4" />
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">Acme Inc</span>
                <span className="truncate text-xs">Enterprise</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.worKspace.data} header={data.worKspace.header} page={page} SetPage={SetPage} />
        <div className="flex justify-center items-center group-data-[state=expanded]:hidden">
          <SidebarMenuButton
            className="hover:bg-muted-clay/70 hover:text-white active:text-white active:bg-muted-clay/70"
          >
            <Separator className="bg-muted-clay/70" />
          </SidebarMenuButton>
        </div>
        <NavMain items={data.myStore.data} header={data.myStore.headers} page={page} SetPage={SetPage} />

        <div className="flex justify-center items-center group-data-[state=expanded]:hidden">
          <SidebarMenuButton
            className="hover:bg-muted-clay/70 hover:text-white active:text-white active:bg-muted-clay/70"
          >
            <Separator className="bg-muted-clay/70" />
          </SidebarMenuButton>
        </div>
        <NavMain items={data.account.data} header={data.account.headers} page={page} SetPage={SetPage} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
