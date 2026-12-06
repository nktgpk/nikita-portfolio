
"use client";

import { useRef, useState, useEffect } from "react";

type VideoPlayerProps = {
  src: string;
  poster?: string;
};

export default function VideoPlayer({ src, poster }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const playerRef = useRef<HTMLDivElement>(null);

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [aspectRatio, setAspectRatio] = useState<number | null>(null);
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const updateProgress = () => {
      if (video.duration) {
        setProgress((video.currentTime / video.duration) * 100);
      }
    };

    const updateAspectRatio = () => {
      if (video.videoWidth && video.videoHeight) {
        setAspectRatio(video.videoWidth / video.videoHeight);
      }
    };

    const updatePlay = () => setPlaying(true);
    const updatePause = () => setPlaying(false);

    const updateFullscreen = () => {
      setFullscreen(document.fullscreenElement === playerRef.current);
    };

    video.addEventListener("timeupdate", updateProgress);
    video.addEventListener("loadedmetadata", updateAspectRatio);
    video.addEventListener("play", updatePlay);
    video.addEventListener("pause", updatePause);
    document.addEventListener("fullscreenchange", updateFullscreen);

    return () => {
      video.removeEventListener("timeupdate", updateProgress);
      video.removeEventListener("loadedmetadata", updateAspectRatio);
      video.removeEventListener("play", updatePlay);
      video.removeEventListener("pause", updatePause);
      document.removeEventListener("fullscreenchange", updateFullscreen);
    };
  }, []);

  const togglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      try {
        await video.play();
      } catch (error) {
        console.error("Video playback failed:", error);
      }
    } else {
      video.pause();
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = !video.muted;
    setMuted(video.muted);
  };

  const toggleFullscreen = async () => {
    const player = playerRef.current;
    if (!player) return;

    try {
      if (!document.fullscreenElement) {
        await player.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (error) {
      console.error("Fullscreen failed:", error);
    }
  };

  return (
    <div
      ref={playerRef}
      className={`custom-video-player ${fullscreen ? "is-fullscreen" : ""}`}
      style={
        fullscreen
          ? {
              width: "100vw",
              height: "100dvh",
              maxWidth: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#000",
              padding: 0,
              margin: 0,
            }
          : {
              width: aspectRatio
                ? `min(100%, ${aspectRatio * 60}vh)`
                : "100%",
            }
      }
    >
      <div
        className="custom-video-frame"
        style={{
          aspectRatio: aspectRatio ? `${aspectRatio}` : "16 / 9",
          ...(fullscreen
            ? {
                width: aspectRatio
                  ? `min(100vw, ${aspectRatio * 100}dvh)`
                  : "100vw",
                maxWidth: "100vw",
                maxHeight: "100dvh",
                flex: "none",
              }
            : {}),
        }}
      >
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          playsInline
          preload="auto"
          className="custom-video"
          style={
            fullscreen
              ? {
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                }
              : undefined
          }
        />

        <div className="custom-video-controls">
          <button
            type="button"
            className="player-icon"
            onClick={togglePlay}
            aria-label={playing ? "Pause" : "Play"}
          >
            {playing ? "Ⅱ" : "▶"}
          </button>

          <div className="player-right-controls">
            <button
              type="button"
              className="player-icon"
              onClick={toggleMute}
              aria-label={muted ? "Unmute" : "Mute"}
            >
              {muted ? "×" : "♪"}
            </button>

            <button
              type="button"
              className="player-icon"
              onClick={toggleFullscreen}
              aria-label={fullscreen ? "Exit fullscreen" : "Fullscreen"}
            >
              {fullscreen ? "↙" : "⛶"}
            </button>
          </div>
        </div>

        <div className="player-progress">
          <div
            className="player-progress-filled"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
