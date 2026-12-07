import { SidebarNavigation } from "@/components/dashboard/sidebar/SidebarNavigation";
import { ReactNode } from "react";
import { DashboardMobileNavbar } from "@/components/dashboard/mobile-navbar/DashboardMobileNavbar";
import { DashboardContentContainer } from "@/components/dashboard/DashboardContentContainer";

export default function Layout({children}: {children: ReactNode}) {
  return (
    <div className="w-full h-svh flex flex-col overflow-hidden lg:flex-row">
      <DashboardMobileNavbar/>
      <SidebarNavigation/>
      <div className="flex flex-col w-full h-full overflow-hidden">
        <DashboardContentContainer>
          {children}
        </DashboardContentContainer>
      </div>
    </div>
  )
}
