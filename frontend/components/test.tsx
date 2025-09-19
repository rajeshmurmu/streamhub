"use client"

import React, { useEffect, useRef, useState } from "react";
import videojs from "video.js";
import Player from "video.js/dist/types/player";
import "video.js/dist/video-js.css"; // needed if bundling via npm




const LivePlayer = ({ src }: { src: string }) => {
    const videoRef = useRef(null);
    const playerRef = useRef<Player | null>(null);

    const [latency, setLatency] = useState("—");
    const [atLive, setAtLive] = useState(true);

    // Setup player
    useEffect(() => {
        if (!videoRef.current) return;

        const player = videojs(videoRef.current, {
            html5: {
                vhs: {
                    // lowLatencyMode: true, // enable if your server supports LL-HLS
                    // maxBufferLength: 30,
                },
            },
            autoplay: true,
            muted: false,
            preload: "auto",
            fluid: true,
            liveui: true,
            controls: true,
        });

        playerRef.current = player;

        // Load source
        player.src({ src, type: "application/x-mpegURL" });



        // Update UI state
        const updateStatus = () => {
            try {
                const seekable = player.seekable();
                if (seekable && seekable.length) {
                    const end = seekable.end(seekable.length - 1);
                    const current = player.currentTime();
                    if (typeof current === "number") {
                        const isLive = end - current < 3;
                        setAtLive(isLive);
                        setLatency((end - current).toFixed(1) + "s");
                    } else {
                        setAtLive(false);
                        setLatency("—");
                    }
                }
            } catch {
                setLatency("—");
            }
        };

        player.on("timeupdate", updateStatus);
        player.on("loadedmetadata", updateStatus);

        // Handle network errors: retry
        player.on("error", () => {
            const err = player.error();
            console.warn("Player error", err);
            if (err?.code === 2) {
                setTimeout(() => {
                    player.src({ src, type: "application/x-mpegURL" });
                    player.load();
                    player.play()?.catch(() => { });
                }, 1500);
            }
        });

        return () => {
            if (player) {
                player.dispose();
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

    return (
        <div className="player-wrapper" style={{ maxWidth: 900, margin: "auto" }}>
            <video
                ref={videoRef}
                className="video-js vjs-big-play-centered"
                playsInline
            />

            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    marginTop: "8px",
                    color: "white",
                }}
            >
                {atLive && (
                    <span
                        style={{
                            background: "linear-gradient(90deg,#ff4d4d,#ff7a7a)",
                            padding: "4px 8px",
                            borderRadius: "12px",
                            fontWeight: 700,
                            fontSize: "0.85rem",
                        }}
                    >
                        LIVE
                    </span>
                )}
                <button
                    onClick={goLive}
                    style={{
                        background: "#111827",
                        color: "white",
                        border: "1px solid rgba(255,255,255,0.2)",
                        borderRadius: "8px",
                        padding: "6px 10px",
                    }}
                >
                    Go to Live ▶
                </button>
                <span style={{ marginLeft: "auto", opacity: 0.8, fontSize: "0.9rem" }}>
                    Latency: {latency}
                </span>
            </div>
        </div>
    );
};

export default LivePlayer;
