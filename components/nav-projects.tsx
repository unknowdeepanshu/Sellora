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

export function NavProjects({
  projects,
  header
}: {
  header?: string,
  projects: {
    name: string
    url: string
    icon: React.ReactNode
  }[]
}) {
  return (<>

    <SidebarGroup >
      <SidebarGroupLabel className="text-white">{header !== "" ? <> {header}</> : <>
        Projects
      </>
      }</SidebarGroupLabel>
      <SidebarMenu>
        {projects.map((item) => (
          <Collapsible
            key={item.name}
            render={<SidebarMenuItem />}
          >    <SidebarMenuButton className="hover:bg-muted-clay/70 hover:text-white active:text-white active:bg-muted-clay/70"
            render={<a href={item.url} />}>
              {item.icon}
              <span>{item.name}</span>
            </SidebarMenuButton>
          </Collapsible>
        ))}

      </SidebarMenu>
    </SidebarGroup>
  </>
  )
}
