"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { LayoutDashboard, Upload, Radio, BarChart3, Settings, Play, Video } from "lucide-react"

const navigation = [
    {
        name: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        name: "Upload Video",
        href: "/dashboard/upload",
        icon: Upload,
    },
    {
        name: "My Videos",
        href: "/dashboard/my-videos",
        icon: Video,
    },
    {
        name: "Live Now",
        href: "/dashboard/live",
        icon: Radio,
    },
    {
        name: "Analytics",
        href: "/dashboard/analytics",
        icon: BarChart3,
    },
    {
        name: "Settings",
        href: "/dashboard/settings",
        icon: Settings,
    },
]

export function Sidebar() {
    const pathname = usePathname()

    return (
        <div className="flex h-full w-64 flex-col bg-sidebar border-r border-sidebar-border">
            {/* Logo and App Name */}
            <div className="flex h-16 items-center gap-3 px-6 border-b border-sidebar-border">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                    <Play className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="text-lg font-semibold text-sidebar-foreground">StreamHub</span>
            </div>

            {/* Navigation Menu */}
            <nav className="flex-1 space-y-1 p-4">
                {navigation.map((item) => {
                    const isActive = pathname === item.href
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                                isActive
                                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                            )}
                        >
                            <item.icon className="h-5 w-5" />
                            {item.name}
                        </Link>
                    )
                })}
            </nav>
        </div>
    )
}
