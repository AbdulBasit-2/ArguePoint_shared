import { Search} from 'lucide-react'
import { Input } from '../ui/input'
import ThemeToggle from '../ThemeToggle'
import { SidebarTrigger } from '../ui/sidebar'
import Notifications from './Notifications'

function DashboadHeader() {
    return (
        <div>
            <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
                <div className="container mx-auto flex h-16 items-center justify-between px-4">
                    <div className="flex items-center space-x-4">
                        <SidebarTrigger />
                    </div>

                    <div className="flex-1 max-w-md mx-4">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search topics, people, or debates..."
                                className="pl-10 text-xs md:text-sm"
                            />
                        </div>
                    </div>

                    <div className="flex items-center space-x-2">
                        <ThemeToggle />
                        <Notifications />
                    </div>
                </div>
            </header>
        </div>
    )
}

export default DashboadHeader