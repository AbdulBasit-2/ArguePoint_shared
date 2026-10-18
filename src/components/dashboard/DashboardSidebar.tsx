import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '../ui/sidebar'
import { Bell, LayoutDashboard, LogOut, Trophy, Users } from 'lucide-react'
import { useNavigate, useLocation } from 'react-router';
import { useAuth } from '@/context/AuthContext';

const navItems = [
    {
        title: "Dashboard",
        url: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        title: "Leaderboard",
        url: "/dashboard/leaderboard",
        icon: Trophy,
    },
    {
        title: "Profile",
        url: "/dashboard/profile",
        icon: Users,
    },
    {
        title: "Notifications",
        url: "/dashboard/notifications",
        icon: Bell,
    },
]

function DashboardSidebar() {
    const navigate = useNavigate();
    const location = useLocation(); 
    const { logout } = useAuth();

    return (
        <Sidebar collapsible="icon">
            {/* Added py-4 for top/bottom padding inside header */}
            <SidebarHeader className="py-4">
                <div className="flex items-center gap-2 px-2 group-data-[collapsible=icon]:px-0 duration-200 ease-in-out">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-br from-blue-600 to-teal-600">
                        <span className="text-white">A</span>
                    </div>
                    <div className="flex flex-col group-data-[collapsible=icon]:hidden">
                        <span className="text-slate-900 dark:text-white font-semibold">
                            <span className="text-blue-600 dark:text-blue-400">Argue</span>Point
                        </span>
                    </div>
                </div>
            </SidebarHeader>

            <SidebarContent>
                {/* Added 'gap-2' for spacing between items 
                   Added 'px-2' for horizontal padding so items don't touch edges
                */}
                <SidebarMenu className="gap-2 px-2 mt-2">
                    {navItems.map((item) => (
                        <SidebarMenuItem key={item.title}>
                            <SidebarMenuButton
                                onClick={() => navigate(item.url)}
                                tooltip={item.title}
                                isActive={location.pathname === item.url}
                                // Added 'h-10' to make buttons slightly taller/comfortable
                                className="h-10 transition-all hover:text-blue-600 hover:cursor-pointer hover:translate-x-1" 
                            >
                                <item.icon className="w-4 h-4" />
                                <span className="font-medium">{item.title}</span>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    ))}
                </SidebarMenu>
            </SidebarContent>

            <SidebarFooter>
                {/* Added padding here as well for consistency */}
                <SidebarMenu className="p-2">
                    <SidebarMenuItem>
                        <SidebarMenuButton 
                            onClick={logout} 
                            tooltip="Logout"
                            className="h-10 text-red-500 hover:bg-red-50 cursor-pointer dark:hover:bg-red-950/20 hover:text-red-600"
                        >
                            <LogOut className="w-4 h-4" />
                            <span>Logout</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>
    )
}

export default DashboardSidebar