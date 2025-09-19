"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    LineChart,
    Line,
    PieChart,
    Pie,
    Cell,
} from "recharts"
import { TrendingUp, Eye, Clock, Users, Download } from "lucide-react"

const viewsData = [
    { name: "Mon", views: 1200, watchTime: 45 },
    { name: "Tue", views: 1900, watchTime: 67 },
    { name: "Wed", views: 800, watchTime: 32 },
    { name: "Thu", views: 2400, watchTime: 89 },
    { name: "Fri", views: 3200, watchTime: 124 },
    { name: "Sat", views: 2800, watchTime: 98 },
    { name: "Sun", views: 2100, watchTime: 76 },
]

const engagementData = [
    { name: "Jan", engagement: 65 },
    { name: "Feb", engagement: 72 },
    { name: "Mar", engagement: 68 },
    { name: "Apr", engagement: 78 },
    { name: "May", engagement: 85 },
    { name: "Jun", engagement: 82 },
]

const demographicsData = [
    { name: "18-24", value: 30, color: "#6d28d9" },
    { name: "25-34", value: 45, color: "#3b82f6" },
    { name: "35-44", value: 20, color: "#a855f7" },
    { name: "45+", value: 5, color: "#9333ea" },
]

const topVideos = [
    {
        title: "React Hooks Deep Dive Tutorial",
        views: 15420,
        watchTime: "2.3h avg",
        engagement: 89,
        thumbnail: "/react-tutorial-coding.png",
    },
    {
        title: "Epic Gaming Marathon - Boss Battles",
        views: 12850,
        watchTime: "1.8h avg",
        engagement: 76,
        thumbnail: "/gaming-stream-thumbnail.png",
    },
    {
        title: "Full-Stack App Building Session",
        views: 9340,
        watchTime: "3.1h avg",
        engagement: 82,
        thumbnail: "/fullstack-development-coding.jpg",
    },
    {
        title: "Weekly Q&A Session",
        views: 7650,
        watchTime: "45m avg",
        engagement: 94,
        thumbnail: "/qa-session-discussion.jpg",
    },
]

export default function AnalyticsPage() {
    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-balance">Analytics</h1>
                    <p className="text-muted-foreground">Track your streaming performance and audience insights.</p>
                </div>
                <div className="flex items-center gap-2">
                    <Select defaultValue="7days">
                        <SelectTrigger className="w-32">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="7days">Last 7 days</SelectItem>
                            <SelectItem value="30days">Last 30 days</SelectItem>
                            <SelectItem value="90days">Last 90 days</SelectItem>
                            <SelectItem value="1year">Last year</SelectItem>
                        </SelectContent>
                    </Select>
                    <Button variant="outline">
                        <Download className="mr-2 h-4 w-4" />
                        Export
                    </Button>
                </div>
            </div>

            {/* Key Metrics */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Views</CardTitle>
                        <Eye className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">45.2K</div>
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                            <TrendingUp className="h-3 w-3 text-green-500" />
                            +12% from last week
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Watch Time</CardTitle>
                        <Clock className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">531h</div>
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                            <TrendingUp className="h-3 w-3 text-green-500" />
                            +8% from last week
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Avg. Engagement</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">82%</div>
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                            <TrendingUp className="h-3 w-3 text-green-500" />
                            +5% from last week
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">New Followers</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">+234</div>
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                            <TrendingUp className="h-3 w-3 text-green-500" />
                            +18% from last week
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* Charts */}
            <div className="grid gap-6 lg:grid-cols-2">
                {/* Views Chart */}
                <Card>
                    <CardHeader>
                        <CardTitle>Views & Watch Time</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={viewsData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Bar dataKey="views" fill="hsl(var(--primary))" />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Engagement Chart */}
                <Card>
                    <CardHeader>
                        <CardTitle>Engagement Rate</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={engagementData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Line type="monotone" dataKey="engagement" stroke="hsl(var(--accent))" strokeWidth={2} />
                            </LineChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>

            {/* Demographics and Top Videos */}
            <div className="grid gap-6 lg:grid-cols-3">
                {/* Demographics */}
                <Card>
                    <CardHeader>
                        <CardTitle>Viewer Demographics</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={250}>
                            <PieChart>
                                <Pie
                                    data={demographicsData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={100}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {demographicsData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="space-y-2 mt-4">
                            {demographicsData.map((item) => (
                                <div key={item.name} className="flex items-center justify-between text-sm">
                                    <div className="flex items-center gap-2">
                                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                                        <span>{item.name}</span>
                                    </div>
                                    <span className="font-medium">{item.value}%</span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Top Performing Videos */}
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle>Top Performing Videos</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {topVideos.map((video, index) => (
                                <div key={index} className="flex items-center gap-4 p-3 rounded-lg bg-muted/50">
                                    <img
                                        src={video.thumbnail || "/placeholder.svg"}
                                        alt={video.title}
                                        className="w-16 h-10 object-cover rounded"
                                    />
                                    <div className="flex-1 min-w-0">
                                        <h4 className="font-medium text-sm truncate">{video.title}</h4>
                                        <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                                            <span className="flex items-center gap-1">
                                                <Eye className="w-3 h-3" />
                                                {video.views.toLocaleString()}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Clock className="w-3 h-3" />
                                                {video.watchTime}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <Badge variant="outline" className="text-xs">
                                            {video.engagement}% engagement
                                        </Badge>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
