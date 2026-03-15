import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import VideoPlayer from "../components/VideoPlayer";
import VideoCall from "../components/VideoCall";
import HeartReaction from "../components/HeartReaction";
import ScreenshotGallery from "../components/ScreenshotGallery";
import UserPanel from "../components/UserPanel";
import "../styles/RoomScreen.css";

function RoomScreen({ socket, roomData, onLeave }) {
  const [users, setUsers] = useState(roomData?.users || []);
  const [videoUrl, setVideoUrl] = useState("");
  const [urlInput, setUrlInput] = useState("");
  const [hearts, setHearts] = useState([]);
  const [screenshots, setScreenshots] = useState([]);
  const [activeTab, setActiveTab] = useState("watch"); // watch | call | memories
  const videoRef = useRef(null);

  useEffect(() => {
    if (!socket) return;

    // User events
    socket.on("user-joined", ({ user, users: userList }) => {
      setUsers(userList);
    });

    socket.on("user-left", ({ users: userList }) => {
      setUsers(userList);
    });

    // Heart reactions
    socket.on("receive-heart", ({ from, x, y }) => {
      const heartId = Math.random().toString(36).slice(2);
      setHearts((prev) => [...prev, { id: heartId, x, y, from }]);
      setTimeout(() => {
        setHearts((prev) => prev.filter((h) => h.id !== heartId));
      }, 2000);
    });

    // Screenshots
    socket.on("new-screenshot", ({ from, image, timestamp }) => {
      setScreenshots((prev) => [
        ...prev,
        { id: Math.random().toString(36).slice(2), from, image, timestamp },
      ]);
    });

    return () => {
      socket.off("user-joined");
      socket.off("user-left");
      socket.off("receive-heart");
      socket.off("new-screenshot");
    };
  }, [socket]);

  const handleVideoLoad = (url) => {
    setVideoUrl(url);
    if (socket) {
      socket.emit("video-load", { videoUrl: url });
    }
  };

  const handleLoadUrl = () => {
    if (urlInput.trim()) {
      handleVideoLoad(urlInput.trim());
      setUrlInput("");
    }
  };

  const handleSendHeart = (x, y) => {
    if (socket) {
      socket.emit("send-heart", { x, y });
    }
  };

  const handleScreenshot = (imageData) => {
    setScreenshots((prev) => [
      ...prev,
      {
        id: Math.random().toString(36).slice(2),
        from: roomData.username,
        image: imageData,
        timestamp: new Date(),
      },
    ]);

    if (socket) {
      socket.emit("save-screenshot", {
        image: imageData,
        timestamp: new Date(),
      });
    }
  };

  return (
    <div className="room-container">
      <motion.div
        className="room-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="header-left">
          <h1 className="room-title">💕 {roomData.code}</h1>
          <p className="room-subtitle">Your Private Room</p>
        </div>
        <div className="header-right">
          <button className="copy-code-btn" onClick={() => {
            navigator.clipboard.writeText(roomData.code);
            alert("Room code copied!");
          }}>
            📋 Copy Code
          </button>
          <button className="leave-btn" onClick={onLeave}>
            🚪 Leave
          </button>
        </div>
      </motion.div>

      {/* Tab Navigation */}
      <div className="tab-navigation">
        <button
          className={`tab-btn ${activeTab === "watch" ? "active" : ""}`}
          onClick={() => setActiveTab("watch")}
        >
          🎬 Watch Together
        </button>
        <button
          className={`tab-btn ${activeTab === "call" ? "active" : ""}`}
          onClick={() => setActiveTab("call")}
        >
          📹 Video Call
        </button>
        <button
          className={`tab-btn ${activeTab === "memories" ? "active" : ""}`}
          onClick={() => setActiveTab("memories")}
        >
          📸 Memories ({screenshots.length})
        </button>
      </div>

      {/* Main Content */}
      <div className="room-content">
        {activeTab === "watch" && (
          <div className="watch-section">
            <div className="video-section">
              <VideoPlayer
                ref={videoRef}
                videoUrl={videoUrl}
                socket={socket}
                onScreenshot={handleScreenshot}
              />

              {/* Hearts overlay */}
              <div className="hearts-container">
                {hearts.map((heart) => (
                  <motion.div
                    key={heart.id}
                    className="heart-float"
                    style={{
                      left: `${heart.x}px`,
                      top: `${heart.y}px`,
                    }}
                    initial={{ opacity: 1, y: 0, scale: 1 }}
                    animate={{ opacity: 0, y: -100, scale: 0.5 }}
                    transition={{ duration: 2, ease: "easeOut" }}
                  >
                    ❤️
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Video URL Input */}
            <div className="url-input-section">
              <div className="url-input-group">
                <input
                  type="text"
                  placeholder="Paste video URL (MP4, WebM, etc.)..."
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  className="url-input"
                  onKeyPress={(e) =>
                    e.key === "Enter" && handleLoadUrl()
                  }
                />
                <button className="submit-url-btn" onClick={handleLoadUrl}>
                  Load Video
                </button>
              </div>
            </div>

            {/* Heart Button and Info */}
            <div className="interaction-section">
              <HeartReaction onSendHeart={handleSendHeart} />
              <UserPanel users={users} currentUsername={roomData.username} />
            </div>
          </div>
        )}

        {activeTab === "call" && (
          <div className="call-section">
            <VideoCall socket={socket} username={roomData.username} />
          </div>
        )}

        {activeTab === "memories" && (
          <div className="memories-section">
            <ScreenshotGallery screenshots={screenshots} />
          </div>
        )}
      </div>
    </div>
  );
}

export default RoomScreen;
