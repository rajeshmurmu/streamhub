"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Radio, Eye, Users, Clock, Share2, Square, ExternalLink, MessageCircle } from "lucide-react"

const liveStreams = [
    {
        id: 1,
        title: "Epic Gaming Marathon - Boss Battles",
        viewers: 1247,
        duration: "2:34:15",
        thumbnail: "/gaming-stream-thumbnail.png",
        status: "live",
        category: "Gaming",
        startTime: "18:30",
        chatMessages: 342,
    },
    {
        id: 2,
        title: "React Development Live Coding",
        viewers: 89,
        duration: "1:12:30",
        thumbnail: "/react-tutorial-coding.png",
        status: "live",
        category: "Programming",
        startTime: "14:00",
        chatMessages: 45,
    },
]

const recentStreams = [
    {
        id: 3,
        title: "Morning Coffee & Code Review",
        viewers: 156,
        duration: "45:22",
        thumbnail: "/coffee-chat-morning.jpg",
        status: "ended",
        category: "Discussion",
        endTime: "10:45",
    },
    {
        id: 4,
        title: "Full-Stack App Building Session",
        viewers: 203,
        duration: "3:15:45",
        thumbnail: "/fullstack-development-coding.jpg",
        status: "ended",
        category: "Tutorial",
        endTime: "Yesterday",
    },
]

export default function LivePage() {
    const [selectedStream, setSelectedStream] = useState<number | null>(null)

    const formatDuration = (duration: string) => {
        return duration
    }

    const formatViewers = (count: number) => {
        if (count >= 1000) {
            return `${(count / 1000).toFixed(1)}K`
        }
        return count.toString()
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-balance">Live Now</h1>
                    <p className="text-muted-foreground">Monitor your active streams and recent broadcasts.</p>
                </div>
                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-2 px-3 py-2 bg-red-50 text-red-700 rounded-lg">
                        <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                        <span className="text-sm font-medium">{liveStreams.length} Live</span>
                    </div>
                </div>
            </div>

            {/* Live Stats */}
            <div className="grid gap-4 md:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Active Streams</CardTitle>
                        <Radio className="h-4 w-4 text-red-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{liveStreams.length}</div>
                        <p className="text-xs text-muted-foreground">Currently broadcasting</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Viewers</CardTitle>
                        <Eye className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {formatViewers(liveStreams.reduce((sum, stream) => sum + stream.viewers, 0))}
                        </div>
                        <p className="text-xs text-muted-foreground">Watching now</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Peak Viewers</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">1.8K</div>
                        <p className="text-xs text-muted-foreground">Today&apos;s peak</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Stream Time</CardTitle>
                        <Clock className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">3.8h</div>
                        <p className="text-xs text-muted-foreground">Total today</p>
                    </CardContent>
                </Card>
            </div>

            {/* Active Streams */}
            {liveStreams.length > 0 && (
                <div className="space-y-4">
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                        <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                        Active Streams
                    </h2>

                    <div className="grid gap-4 lg:grid-cols-2">
                        {liveStreams.map((stream) => (
                            <Card key={stream.id} className="overflow-hidden border-red-200">
                                <CardContent className="p-0">
                                    <div className="relative">
                                        <img
                                            src={stream.thumbnail || "/placeholder.svg"}
                                            alt={stream.title}
                                            className="w-full h-48 object-cover"
                                        />
                                        <div className="absolute top-3 left-3">
                                            <Badge className="bg-red-500 text-white">
                                                <Radio className="w-3 h-3 mr-1" />
                                                LIVE
                                            </Badge>
                                        </div>
                                        <div className="absolute top-3 right-3 bg-black/70 text-white px-2 py-1 rounded text-sm">
                                            {formatDuration(stream.duration)}
                                        </div>
                                        <div className="absolute bottom-3 left-3 bg-black/70 text-white px-2 py-1 rounded text-sm flex items-center gap-1">
                                            <Eye className="w-3 h-3" />
                                            {formatViewers(stream.viewers)}
                                        </div>
                                    </div>

                                    <div className="p-4 space-y-3">
                                        <div>
                                            <h3 className="font-semibold text-balance">{stream.title}</h3>
                                            <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                                                <span>Started at {stream.startTime}</span>
                                                <span className="flex items-center gap-1">
                                                    <MessageCircle className="w-3 h-3" />
                                                    {stream.chatMessages} messages
                                                </span>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <Badge variant="outline">{stream.category}</Badge>
                                            <div className="flex items-center gap-2">
                                                <Button size="sm" variant="outline">
                                                    <ExternalLink className="w-3 h-3 mr-1" />
                                                    View Stream
                                                </Button>
                                                <Button size="sm" variant="outline">
                                                    <Share2 className="w-3 h-3 mr-1" />
                                                    Share
                                                </Button>
                                                <Button size="sm" variant="destructive">
                                                    <Square className="w-3 h-3 mr-1" />
                                                    End Stream
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            )}

            {/* Recent Streams */}
            <div className="space-y-4">
                <h2 className="text-xl font-semibold">Recent Streams</h2>

                <div className="grid gap-4 lg:grid-cols-2">
                    {recentStreams.map((stream) => (
                        <Card key={stream.id} className="overflow-hidden">
                            <CardContent className="p-0">
                                <div className="relative">
                                    <img
                                        src={stream.thumbnail || "/placeholder.svg"}
                                        alt={stream.title}
                                        className="w-full h-48 object-cover opacity-75"
                                    />
                                    <div className="absolute top-3 left-3">
                                        <Badge variant="secondary">ENDED</Badge>
                                    </div>
                                    <div className="absolute top-3 right-3 bg-black/70 text-white px-2 py-1 rounded text-sm">
                                        {formatDuration(stream.duration)}
                                    </div>
                                    <div className="absolute bottom-3 left-3 bg-black/70 text-white px-2 py-1 rounded text-sm flex items-center gap-1">
                                        <Eye className="w-3 h-3" />
                                        {formatViewers(stream.viewers)} peak
                                    </div>
                                </div>

                                <div className="p-4 space-y-3">
                                    <div>
                                        <h3 className="font-semibold text-balance">{stream.title}</h3>
                                        <p className="text-sm text-muted-foreground">Ended {stream.endTime}</p>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <Badge variant="outline">{stream.category}</Badge>
                                        <div className="flex items-center gap-2">
                                            <Button size="sm" variant="outline">
                                                <ExternalLink className="w-3 h-3 mr-1" />
                                                View Recording
                                            </Button>
                                            <Button size="sm" variant="outline">
                                                Analytics
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>

            {/* No Active Streams State */}
            {liveStreams.length === 0 && (
                <Card className="text-center py-12">
                    <CardContent>
                        <Radio className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                        <h3 className="text-lg font-semibold mb-2">No Active Streams</h3>
                        <p className="text-muted-foreground mb-4">You don&apos;t have any live streams at the moment.</p>
                        <Button>Start New Stream</Button>
                    </CardContent>
                </Card>
            )}
        </div>
    )
}
