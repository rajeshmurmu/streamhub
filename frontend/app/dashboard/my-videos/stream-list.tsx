"use client"

import React, { useEffect, useState } from 'react'
import { Card, CardContent, } from "@/components/ui/card"
import { Calendar, Clock, Edit, Trash2, Eye, LucideVideo } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from '@/components/ui/button'
import useFetch from '@/hooks/useFetch'
import { fetchStreams, startLiveNow } from '@/features/features'
import Link from 'next/link'


const getStatusColor = (status: string) => {
    switch (status) {
        case "scheduled":
            return "bg-primary text-primary-foreground"
        case "completed":
            return "bg-secondary text-secondary-foreground"
        default:
            return "bg-muted text-muted-foreground"
    }
}

const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
    })
}


interface IVideoStatus {
    isLive: boolean;
    isScheduled: boolean;
    isCompleted: boolean;
    scheduledTime?: Date;
    scheduledDate?: Date;
    streamUrl?: string;
    startedAt?: Date;
    completedAt?: Date;
}

export interface IVideo {
    _id: string;
    title: string;
    description: string;
    tags?: string[];
    thumbnailUrl?: string;
    localUrl?: string;
    status: IVideoStatus
}

export default function StreamList() {

    const [scheduledStreams, setScheduledStreams] = useState<IVideo[]>([])
    const { data: videos, loading, refetch } = useFetch(fetchStreams)
    const [streamUrl, setStreamUrl] = useState<string>("")


    const handleStartLiveStream = async ({ videoId }: { videoId: string }) => {
        const streamUrl = await startLiveNow({ videoId })
        setStreamUrl(streamUrl || "")
    }


    useEffect(() => {
        if (videos) {
            setScheduledStreams(videos)
        }
    }, [videos])

    useEffect(() => {
        if (streamUrl) {
            refetch()
        }
    }, [streamUrl])


    return (
        <>
            {/* Streams List */}
            <div className="space-y-4">
                {scheduledStreams.map((stream) => (
                    <Card key={stream._id} className="overflow-hidden">
                        <CardContent className="p-0">
                            <div className="flex gap-4 p-6">
                                {/* Thumbnail */}
                                <div className="flex-shrink-0">
                                    <img
                                        src={stream.thumbnailUrl || "/placeholder.svg"}
                                        alt={stream.title}
                                        className="w-48 h-28 object-cover rounded-lg bg-muted"
                                    />
                                </div>

                                {/* Content */}
                                <div className="flex-1 space-y-3">
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <h3 className="text-lg font-semibold text-balance">{stream.title}</h3>
                                            <p className="text-muted-foreground text-sm line-clamp-2">{stream.description}</p>
                                        </div>
                                        <Badge
                                            className={stream.status.isLive ? getStatusColor("live") : getStatusColor("scheduled")}
                                        >
                                            {stream.status.isLive ? "Live" : "Scheduled"}
                                        </Badge>
                                    </div>

                                    {/* Date and Time */}
                                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                        <div className="flex items-center gap-1">
                                            <Calendar className="h-4 w-4" />
                                            {formatDate(stream.status.scheduledDate ? stream.status.scheduledDate.toString() : "")}
                                        </div>
                                        {
                                            stream.status.isScheduled && (
                                                <div className="flex items-center gap-1">
                                                    <Clock className="h-4 w-4" />
                                                    {stream.status.scheduledTime ? stream.status.scheduledTime.toString().slice(11, 16) : ""}
                                                </div>
                                            )
                                        }
                                    </div>

                                    {/* Tags */}
                                    <div className="flex flex-wrap gap-2">
                                        {stream.tags?.map((tag) => (
                                            <Badge key={tag} variant="outline" className="text-xs">
                                                {tag}
                                            </Badge>
                                        ))}
                                    </div>

                                    {/* Actions */}
                                    <div className="flex items-center gap-2 pt-2">

                                        {stream.status.isScheduled && stream.status.isLive === false && (
                                            <>
                                                <Button size="sm" variant="outline" className="cursor-pointer">
                                                    <Edit className="mr-2 h-3 w-3" />
                                                    Edit
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    className="text-destructive hover:text-destructive bg-transparent cursor-pointer"
                                                >
                                                    <Trash2 className="mr-2 h-3 w-3" />
                                                    Delete
                                                </Button>
                                            </>
                                        )}

                                        {stream.status.isLive === false && (
                                            <>


                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    className=" bg-green-600 hover:bg-green-600/90 text-white hover:text-white cursor-pointer"

                                                    onClick={() => handleStartLiveStream({ videoId: stream._id })}
                                                >
                                                    <LucideVideo className="mr-2 h-3 w-3" />
                                                    Live Now
                                                </Button>


                                            </>
                                        )}

                                        {stream.status.isLive && streamUrl && (
                                            <Link
                                                href={"/live/?streamId=" + stream._id}
                                                className={"cursor-pointer"}
                                                target="_blank"
                                                passHref
                                            >
                                                <Button
                                                    size={"sm"}
                                                    variant="outline"
                                                    className="cursor-pointer">
                                                    <LucideVideo className="mr-2 h-3 w-3" />
                                                    View Live Stream
                                                </Button>

                                            </Link>
                                        )}

                                        {stream.status.isCompleted && (
                                            <Button size="sm" variant="outline" className="cursor-pointer">
                                                <Eye className="mr-2 h-3 w-3" />
                                                View Analytics
                                            </Button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}

                {
                    scheduledStreams.length === 0 && (
                        <div className="text-center text-muted-foreground flex items-center justify-center p-10">
                            <div>
                                No Videos or upcoming scheduled streams available.
                            </div>
                        </div>
                    )
                }
            </div>
        </>
    )
}
