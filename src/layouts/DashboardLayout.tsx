import DashboadHeader from "@/components/dashboard/DashboadHeader"
import DashboardSidebar from "@/components/dashboard/DashboardSidebar"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { Outlet } from "react-router"

export default function DashboardLayout() {
  return (
    <SidebarProvider defaultOpen={true}>
      <SidebarInset>
        <div className="min-h-screen flex w-full">
          <DashboardSidebar />

          <main className="flex-1">
            <DashboadHeader />
            <Outlet />
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
