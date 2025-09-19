"use client"

import React, { use, useEffect } from 'react'
import LivePlayer from "@/components/live-player";
import ChatWindow from './chat-window';
import { useSearchParams } from 'next/navigation';
import { fetchLiveStreamUrl } from '@/features/features';


export default function LivePage() {
    const searchParams = useSearchParams()

    const [streamUrl, setStreamUrl] = React.useState<string>("")

    useEffect(() => {
        const streamId = searchParams.get("streamId")
        if (!streamId) throw new Error("Stream ID is required");
        async function fetchLiveUrl() {

            const streamUrl = await fetchLiveStreamUrl({ videoId: streamId! })

            if (!streamUrl) {
                alert("Video is not live yet.")
                return;
            }

            setStreamUrl(streamUrl)

        }

        fetchLiveUrl()
    }, [searchParams])

    return (
        <main className="min-h-screen bg-foreground p-2 md:p-8">
            <div className=" md:max-w-4xlx mx-auto">
                <h1 className="text-3xl font-bold text-foreground mb-8 text-center">Live Video Player</h1>
                <div className="relative flex flex-col xl:flex-row space-y-8 gap-x-8">
                    <div className="live_video_player_wrapper w-full">
                        <LivePlayer src={streamUrl as string} />
                        {/* <LivePlayer src="https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8" /> */}
                    </div>
                    <div className='border min-h-[85vh] max-h-[85vh] border-gray-800 xl:w-1/3  rounded-2xl overflow-hidden'>
                        <ChatWindow />
                    </div>
                </div>
            </div>
        </main>
    )
}
