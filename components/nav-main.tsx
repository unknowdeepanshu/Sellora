"use client"

import {
  Collapsible,
} from "@/components/ui/collapsible"
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

export function NavMain({
  items,
  page, SetPage,
  header }: {
    page: string;
    header?: string,

    SetPage: (string: string) => void,
    items: {
      title: string
      url: string
      icon: React.ReactNode
      isActive?: boolean
      items?: {
        title: string
        url: string
      }[]
    }[]
  }) {
  return (
    <SidebarGroup>
      <SidebarGroupLabel className="text-white">{header !== "" ? <> {header}</> : <>
        Platform
      </>
      }</SidebarGroupLabel>
      <SidebarMenu >
        {items.map((item) => (
          <Collapsible
            key={item.title}
            defaultOpen={item.isActive}
            render={<SidebarMenuItem />}
          >
            <SidebarMenuButton
              tooltip={item.title}
              isActive={page === item.title}
              onClick={() => SetPage(item.title)}
              className="hover:bg-clay-hover mt-0.5 data-active:text-white data-active:bg-clay-hover cursor-pointer hover:text-white active:text-white active:bg-clay-hover"
            >
              {item.icon}
              <span>{item.title}</span>
            </SidebarMenuButton>
          </Collapsible>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  )
}
