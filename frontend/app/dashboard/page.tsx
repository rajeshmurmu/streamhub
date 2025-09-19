import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Upload, Eye, TrendingUp, Clock } from "lucide-react"

export default function DashboardPage() {
    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-balance">Dashboard Overview</h1>
                    <p className="text-muted-foreground">Welcome back! Here&apos;s what&apos;s happening with your streams.</p>
                </div>
                <Button className="bg-primary hover:bg-primary/90">
                    <Upload className="mr-2 h-4 w-4" />
                    Upload Video
                </Button>
            </div>

            {/* Quick Stats Cards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Videos</CardTitle>
                        <Upload className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">24</div>
                        <p className="text-xs text-muted-foreground">+2 from last week</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Upcoming Streams</CardTitle>
                        <Clock className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">3</div>
                        <p className="text-xs text-muted-foreground">Next in 2 hours</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Live Now</CardTitle>
                        <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">1</div>
                        <p className="text-xs text-muted-foreground">Gaming stream active</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Viewers</CardTitle>
                        <Eye className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">12.5K</div>
                        <p className="text-xs text-muted-foreground">+15% from last month</p>
                    </CardContent>
                </Card>
            </div>

            {/* Calendar and Recent Activity */}
            <div className="grid gap-6 md:grid-cols-2">
                {/* Calendar Widget */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Calendar className="h-5 w-5" />
                            Scheduled Streams
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                                <div>
                                    <p className="font-medium">Gaming Session #5</p>
                                    <p className="text-sm text-muted-foreground">Today, 8:00 PM</p>
                                </div>
                                <div className="h-2 w-2 rounded-full bg-primary" />
                            </div>
                            <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                                <div>
                                    <p className="font-medium">Tutorial: React Hooks</p>
                                    <p className="text-sm text-muted-foreground">Tomorrow, 2:00 PM</p>
                                </div>
                                <div className="h-2 w-2 rounded-full bg-accent" />
                            </div>
                            <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                                <div>
                                    <p className="font-medium">Q&A Session</p>
                                    <p className="text-sm text-muted-foreground">Friday, 6:00 PM</p>
                                </div>
                                <div className="h-2 w-2 rounded-full bg-secondary" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Recent Activity */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <TrendingUp className="h-5 w-5" />
                            Recent Activity
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            <div className="flex items-start gap-3">
                                <div className="h-2 w-2 rounded-full bg-green-500 mt-2" />
                                <div>
                                    <p className="text-sm font-medium">Video uploaded successfully</p>
                                    <p className="text-xs text-muted-foreground">React Tutorial Part 3 - 2 hours ago</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="h-2 w-2 rounded-full bg-blue-500 mt-2" />
                                <div>
                                    <p className="text-sm font-medium">Stream scheduled</p>
                                    <p className="text-xs text-muted-foreground">Gaming Session #5 - 4 hours ago</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="h-2 w-2 rounded-full bg-purple-500 mt-2" />
                                <div>
                                    <p className="text-sm font-medium">Stream ended</p>
                                    <p className="text-xs text-muted-foreground">Morning Coffee Chat - 6 hours ago</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="h-2 w-2 rounded-full bg-orange-500 mt-2" />
                                <div>
                                    <p className="text-sm font-medium">New follower milestone</p>
                                    <p className="text-xs text-muted-foreground">Reached 1,000 followers - 1 day ago</p>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
