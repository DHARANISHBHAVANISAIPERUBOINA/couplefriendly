import React, { useEffect, useRef, useState } from "react";
import "../styles/VideoPlayer.css";

const VideoPlayer = React.forwardRef(({ videoUrl, socket, onScreenshot }, ref) => {
  const localRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // Use the provided ref or fall back to our local ref
  const videoRef = ref || localRef;

  useEffect(() => {
    if (!socket || !videoRef.current) return;

    const handlePlay = () => {
      setIsPlaying(true);
      socket.emit("video-play", { currentTime: videoRef.current.currentTime });
    };

    const handlePause = () => {
      setIsPlaying(false);
      socket.emit("video-pause", { currentTime: videoRef.current.currentTime });
    };

    const handleSeek = () => {
      socket.emit("video-seek", { currentTime: videoRef.current.currentTime });
    };

    const handleTimeUpdate = () => {
      setCurrentTime(videoRef.current.currentTime);
    };

    const handleLoadedMetadata = () => {
      setDuration(videoRef.current.duration);
    };

    const video = videoRef.current;
    video.addEventListener("play", handlePlay);
    video.addEventListener("pause", handlePause);
    video.addEventListener("seeked", handleSeek);
    video.addEventListener("timeupdate", handleTimeUpdate);
    video.addEventListener("loadedmetadata", handleLoadedMetadata);

    // Listen for video events from remote
    socket.on("video-play", ({ currentTime }) => {
      if (Math.abs(video.currentTime - currentTime) > 0.5) {
        video.currentTime = currentTime;
      }
      video.play();
    });

    socket.on("video-pause", ({ currentTime }) => {
      video.pause();
      if (Math.abs(video.currentTime - currentTime) > 0.5) {
        video.currentTime = currentTime;
      }
    });

    socket.on("video-seek", ({ currentTime }) => {
      if (Math.abs(video.currentTime - currentTime) > 0.5) {
        video.currentTime = currentTime;
      }
    });

    socket.on("video-load", ({ videoUrl }) => {
      video.src = videoUrl;
    });

    return () => {
      video.removeEventListener("play", handlePlay);
      video.removeEventListener("pause", handlePause);
      video.removeEventListener("seeked", handleSeek);
      video.removeEventListener("timeupdate", handleTimeUpdate);
      video.removeEventListener("loadedmetadata", handleLoadedMetadata);
      socket.off("video-play");
      socket.off("video-pause");
      socket.off("video-seek");
      socket.off("video-load");
    };
  }, [socket, videoRef]);

  const handleScreenshot = () => {
    const video = videoRef.current;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0);
    const imageData = canvas.toDataURL("image/png");
    onScreenshot(imageData);
  };

  const formatTime = (seconds) => {
    if (isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="video-player-wrapper">
      <div className="video-container">
        <video
          ref={videoRef}
          className="video-element"
          controls
          controlsList="nodownload"
        >
          {videoUrl && <source src={videoUrl} type="video/mp4" />}
          Your browser does not support the video tag.
        </video>

        {!videoUrl && (
          <div className="video-placeholder">
            <div className="placeholder-content">
              <span className="placeholder-icon">🎬</span>
              <p>Load a video to get started</p>
              <small>Paste a video URL above</small>
            </div>
          </div>
        )}
      </div>

      {/* Custom Controls */}
      <div className="video-controls">
        <div className="progress-bar">
          <input
            type="range"
            min="0"
            max={duration || 0}
            value={currentTime}
            onChange={(e) => {
              videoRef.current.currentTime = parseFloat(e.target.value);
            }}
            className="progress-slider"
          />
        </div>

        <div className="controls-bottom">
          <div className="time-display">
            {formatTime(currentTime)} / {formatTime(duration)}
          </div>

          <button className="screenshot-btn" onClick={handleScreenshot}>
            📸 Screenshot
          </button>
        </div>
      </div>
    </div>
  );
});

VideoPlayer.displayName = "VideoPlayer";
export default VideoPlayer;
