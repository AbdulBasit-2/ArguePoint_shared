import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Bell, Check, MessageSquare, Trophy, AlertCircle } from 'lucide-react'
import { useNavigate } from 'react-router'

// 1. Initial Dummy Data
const initialNotifications = [
    {
        id: 1,
        title: "New Debate Challenge",
        description: "User @AlexM challenged you to 'AI Ethics'",
        time: "2 min ago",
        read: false,
        type: "challenge"
    },
    {
        id: 2,
        title: "Badge Unlocked",
        description: "You earned the 'Rising Star' badge!",
        time: "1 hour ago",
        read: false,
        type: "achievement"
    },
    {
        id: 3,
        title: "System Maintenance",
        description: "Servers will be down at midnight.",
        time: "5 hours ago",
        read: true,
        type: "system"
    },
]

function Notifications() {
    const navigate = useNavigate();
    const [notifications, setNotifications] = useState(initialNotifications)

    // Calculate unread count based on state
    const unreadCount = notifications.filter(n => !n.read).length

    // Function to mark all as read
    const markAllAsRead = () => {
        setNotifications(notifications.map(n => ({ ...n, read: true })))
    }

    // Function to get icon based on type
    const getIcon = (type: string) => {
        switch (type) {
            case 'challenge': return <MessageSquare className="h-4 w-4 text-blue-500" />;
            case 'achievement': return <Trophy className="h-4 w-4 text-yellow-500" />;
            default: return <AlertCircle className="h-4 w-4 text-slate-500" />;
        }
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                    <Bell className="h-5 w-5" />
                    {unreadCount > 0 && (
                        <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-600 animate-pulse" />
                    )}
                </Button>
            </DropdownMenuTrigger>
            
            <DropdownMenuContent align="end" className="w-80 p-0">
                <div className="flex items-center justify-between p-4 border-b">
                    <h4 className="font-semibold text-sm">Notifications</h4>
                    {unreadCount > 0 && (
                        <Button 
                            variant="ghost" 
                            size="sm" 
                            className="text-xs h-auto py-1 px-2 text-muted-foreground"
                            onClick={markAllAsRead}
                        >
                            <Check className="mr-1 h-3 w-3" />
                            Mark all read
                        </Button>
                    )}
                </div>

                <div className="max-h-75 overflow-y-auto">
                    {notifications.length === 0 ? (
                        <div className="p-4 text-center text-sm text-muted-foreground">
                            No new notifications
                        </div>
                    ) : (
                        notifications.map((notification) => (
                            <DropdownMenuItem 
                                key={notification.id} 
                                className={`p-4 cursor-pointer flex items-start gap-3 border-b last:border-0 ${!notification.read ? 'bg-muted/40' : ''}`}
                            >
                                <div className="mt-1 bg-background p-2 rounded-full border">
                                    {getIcon(notification.type)}
                                </div>
                                <div className="flex-1 space-y-1">
                                    <p className={`text-sm leading-none ${!notification.read ? 'font-semibold' : 'font-medium'}`}>
                                        {notification.title}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        {notification.description}
                                    </p>
                                    <p className="text-[10px] text-muted-foreground pt-1">
                                        {notification.time}
                                    </p>
                                </div>
                                {!notification.read && (
                                    <div className="h-2 w-2 bg-blue-600 rounded-full mt-2" />
                                )}
                            </DropdownMenuItem>
                        ))
                    )}
                </div>
                
                <div className="p-2 border-t bg-muted/20">
                    <Button variant="outline" className="w-full h-8 text-xs" onClick={()=> navigate('/dashboard/notifications')}>
                        View All
                    </Button>
                </div>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

export default Notifications