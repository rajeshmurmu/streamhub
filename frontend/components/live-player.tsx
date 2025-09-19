"use client"

import React, { useEffect, useRef, useState } from "react";
import videojs from "video.js";
import Player from "video.js/dist/types/player";
import "video.js/dist/video-js.css"; // needed if bundling via npm


const LivePlayer = ({ src }: { src: string }) => {
    const videoRef = useRef(null);
    const playerRef = useRef<Player | null>(null);
    const [showUnmute, setShowUnmute] = useState(false);

    const [latency, setLatency] = useState("—");
    const [atLive, setAtLive] = useState(true);

    // Setup player
    useEffect(() => {
        if (!videoRef.current || !src) return;

        // Only initialize once
        if (!playerRef.current) {
            const player = videojs(videoRef.current, {
                autoplay: "muted",
                muted: false,
                preload: "none",
                fluid: true,
                liveui: true,
                controls: true,
                fill: true,
                responsive: true,
            });

            playerRef.current = player;

            // Try autoplay
            if (player) {
                player.play()?.catch(() => {
                    console.warn("Autoplay blocked by browser");
                    setShowUnmute(true); // show button if autoplay fails
                });
            }

            // UI updates
            const updateStatus = () => {
                try {
                    const seekable = player.seekable();
                    if (seekable && seekable.length) {
                        const end = seekable.end(seekable.length - 1);
                        const current = player.currentTime();
                        const isLive = end - current! < 3;
                        setAtLive(isLive);
                        setLatency((end - current!).toFixed(1) + "s");
                    }
                } catch {
                    setLatency("—");
                }
            };

            player.on("play", updateStatus);
            player.on("seeked", updateStatus);
            player.on("timeupdate", updateStatus);
            player.on("loadedmetadata", updateStatus);

            // Handle errors
            player.on("error", () => {
                const err = player.error();
                console.warn("Player error", err);
                if (err?.code === 2) {
                    setTimeout(() => {
                        player.src({ src, type: "application/x-mpegURL", withCredentials: false });
                        player.load();
                        player.play()?.catch(() => { });
                    }, 1500);
                }
            });

            // When user manually plays/unmutes, hide button
            player.on("volumechange", () => {
                if (!player.muted()) {
                    setShowUnmute(false);
                }
            });
        }

        // Always update source if it changes
        if (playerRef.current) {
            playerRef.current.src({ src, type: "application/x-mpegURL", withCredentials: false });
            playerRef.current?.play()?.catch(() => { });
        }



        return () => {
            if (playerRef.current) {
                playerRef.current.dispose();
                playerRef.current = null;
            }
        };
    }, [src]);

    // Jump to live edge
    const goLive = () => {
        const player = playerRef.current;
        if (!player) return;
        try {
            const seekable = player.seekable();
            if (seekable && seekable.length) {
                const livePos = seekable.end(seekable.length - 1);
                player.currentTime(livePos - 0.2);
                player.play();
            }
        } catch (err) {
            console.error("Go live failed", err);
        }
    };

    // Handle unmute click
    const handleUnmute = () => {
        if (playerRef.current) {
            playerRef.current.muted(false);
            playerRef.current.volume(1.0);
            playerRef.current?.play()?.catch(() => { });
        }
        setShowUnmute(false);
    };

    return (
        <div className="relative player-wrapper xl:w-4/5 mx-auto">
            <video
                ref={videoRef}
                className="video-js vjs-big-play-centered"
                playsInline
                preload="none"
            />
            {/* Show unmute button */}
            {showUnmute && (
                <button
                    onClick={handleUnmute}
                    className="absolute inset-0 h-full flex items-center justify-center bg-black/40 text-muted text-lg font-bold px-6 py-3 rounded-lg hover:bg-black/60 transition cursor-pointer"
                >
                    🔊 Click to Unmute
                </button>
            )}

        </div>
    );
};

export default LivePlayer;
