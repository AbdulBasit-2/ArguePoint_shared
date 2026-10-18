import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
    Bell,
    Check,
    MessageSquare,
    Trophy,
    AlertCircle,
    Trash2,
    Clock,
    Filter,
    MoreHorizontal,
} from 'lucide-react'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

// --- Types & Dummy Data ---
type NotificationType = 'challenge' | 'achievement' | 'mention';

interface Notification {
    id: number;
    title: string;
    description: string;
    time: string;
    read: boolean;
    type: NotificationType;
}

const initialNotifications: Notification[] = [
    {
        id: 1,
        title: "New Debate Challenge",
        description: "User @AlexM challenged you to 'AI Ethics' debate. Accept to start.",
        time: "2 min ago",
        read: false,
        type: "challenge"
    },
    {
        id: 2,
        title: "Badge Unlocked: Rising Star",
        description: "Congratulations! You earned the 'Rising Star' badge for winning 5 debates.",
        time: "1 hour ago",
        read: false,
        type: "achievement"
    },
    {
        id: 4,
        title: "New Mention",
        description: "@SarahJ mentioned you in 'Economic Policy' discussion.",
        time: "1 day ago",
        read: true,
        type: "mention"
    },
    {
        id: 5,
        title: "Debate Result",
        description: "Your debate on 'Space Exploration' has ended. Check the results.",
        time: "2 days ago",
        read: true,
        type: "challenge"
    }
]

export default function NotificationsPage() {
    const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
    const [activeTab, setActiveTab] = useState("all");

    // --- Helpers ---

    const getIcon = (type: NotificationType) => {
        switch (type) {
            case 'challenge': return <MessageSquare className="h-5 w-5 text-blue-500" />;
            case 'achievement': return <Trophy className="h-5 w-5 text-amber-500" />;
            case 'mention': return <Bell className="h-5 w-5 text-purple-500" />;
            default: return <AlertCircle className="h-5 w-5 text-slate-500" />;
        }
    };

    const deleteNotification = (id: number) => {
        setNotifications(notifications.filter(n => n.id !== id));
    };

    const markAsRead = (id: number) => {
        setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
    };

    const markAllRead = () => {
        setNotifications(notifications.map(n => ({ ...n, read: true })));
    };

    const clearAll = () => {
        if (window.confirm("Are you sure you want to clear all notifications?")) {
            setNotifications([]);
        }
    };

    // --- Filter Logic ---
    const filteredNotifications = notifications.filter(n => {
        if (activeTab === "all") return true;
        if (activeTab === "unread") return !n.read;
        return n.type === activeTab; // "challenge", etc.
    });

    const unreadCount = notifications.filter(n => !n.read).length;

    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl min-h-screen">

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold flex items-center gap-3">
                        Notifications
                        {unreadCount > 0 && (
                            <Badge variant="destructive" className="rounded-full px-2 text-sm">
                                {unreadCount}
                            </Badge>
                        )}
                    </h1>
                    <p className="text-muted-foreground mt-1">Stay updated with your debate activity and rewards.</p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" onClick={markAllRead} disabled={unreadCount === 0}>
                        <Check className="h-4 w-4 mr-2" />
                        Mark all read
                    </Button>
                    <Button variant="outline" size="sm" onClick={clearAll} disabled={notifications.length === 0} className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20">
                        <Trash2 className="h-4 w-4 mr-2" />
                        Clear all
                    </Button>
                </div>
            </div>

            {/* Main Content */}
            <Card className="min-h-125">
                <CardHeader className="border-b px-6 py-4">
                    <Tabs defaultValue="all" className="w-full" onValueChange={setActiveTab}>
                        <div className="flex items-center justify-between overflow-x-auto">
                            <TabsList>
                                <TabsTrigger value="all">All</TabsTrigger>
                                <TabsTrigger value="unread">Unread</TabsTrigger>
                                <TabsTrigger value="challenge">Debates</TabsTrigger>
                                <TabsTrigger value="achievement">Awards</TabsTrigger>
                            </TabsList>

                            {/* Mobile Filter Dropdown (Optional, shown here as a static filter icon for simplicity) */}
                            <div className="md:hidden">
                                <Button variant="ghost" size="icon"><Filter className="h-4 w-4" /></Button>
                            </div>
                        </div>
                    </Tabs>
                </CardHeader>

                <CardContent className="p-0">
                    {filteredNotifications.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-20 text-center">
                            <div className="h-16 w-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4">
                                <Bell className="h-8 w-8 text-slate-400" />
                            </div>
                            <h3 className="text-lg font-semibold">No notifications found</h3>
                            <p className="text-muted-foreground max-w-sm mt-2">
                                You're all caught up! Check back later for new updates.
                            </p>
                        </div>
                    ) : (
                        <div className="divide-y">
                            {filteredNotifications.map((notification) => (
                                <div
                                    key={notification.id}
                                    className={`group flex items-start gap-4 p-4 transition-all hover:bg-slate-50 dark:hover:bg-slate-900/50 ${!notification.read ? 'bg-blue-50/50 dark:bg-blue-900/10' : ''}`}
                                >
                                    {/* Icon Column */}
                                    <div className={`mt-1 h-10 w-10 rounded-full flex items-center justify-center border ${!notification.read ? 'bg-white dark:bg-slate-900 border-blue-200' : 'bg-slate-100 dark:bg-slate-800 border-transparent'}`}>
                                        {getIcon(notification.type)}
                                    </div>

                                    {/* Content Column */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between gap-2 mb-1">
                                            <p className={`text-base ${!notification.read ? 'font-semibold text-slate-900 dark:text-white' : 'font-medium text-slate-700 dark:text-slate-300'}`}>
                                                {notification.title}
                                            </p>
                                            <span className="text-xs text-muted-foreground whitespace-nowrap flex items-center gap-1">
                                                <Clock className="h-3 w-3" />
                                                {notification.time}
                                            </span>
                                        </div>
                                        <p className="text-sm text-muted-foreground leading-relaxed">
                                            {notification.description}
                                        </p>

                                        {/* Action Buttons (Visible on Hover/Unread) */}
                                        <div className="flex items-center gap-2 mt-3 opacity-0 group-hover:opacity-100 transition-opacity md:translate-x-0 -translate-x-2">
                                            {!notification.read && (
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => markAsRead(notification.id)}
                                                    className="h-8 px-2 text-xs"
                                                >
                                                    Mark as read
                                                </Button>
                                            )}
                                            {/* Mobile Menu Trigger or Desktop Buttons */}
                                            <div className="hidden md:flex gap-2">
                                                {notification.type === 'challenge' && (
                                                    <Button size="sm" variant="outline" className="h-8 text-xs">
                                                        View Details
                                                    </Button>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Right Actions Menu */}
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 opacity-100 md:opacity-0 group-hover:opacity-100">
                                                <MoreHorizontal className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem onClick={() => markAsRead(notification.id)} disabled={notification.read}>
                                                <Check className="h-4 w-4 mr-2" /> Mark as read
                                            </DropdownMenuItem>
                                            <DropdownMenuItem onClick={() => deleteNotification(notification.id)} className="text-red-500 focus:text-red-600">
                                                <Trash2 className="h-4 w-4 mr-2" /> Delete
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>

                                    {/* Unread Indicator Dot */}
                                    {!notification.read && (
                                        <div className="absolute left-2 top-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-blue-600 md:hidden" />
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}