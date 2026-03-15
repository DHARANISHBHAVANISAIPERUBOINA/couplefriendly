import React, { useState } from "react";
import { motion } from "framer-motion";
import "../styles/LobbyScreen.css";

const BACKEND_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

function LobbyScreen({ socket, onJoin }) {
  const [username, setUsername] = useState("");
  const [roomCode, setRoomCode] = useState("");
  const [mode, setMode] = useState("create"); // create | join
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCreateRoom = async () => {
    if (!username.trim()) {
      setError("Please enter your name, my love 💕");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch(`${BACKEND_URL}/api/rooms/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username.trim() }),
      });

      const data = await res.json();
      if (data.error) throw new Error(data.error);

      onJoin(data.roomCode, username.trim());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleJoinRoom = async () => {
    if (!username.trim()) {
      setError("Please enter your name, my love 💕");
      return;
    }
    if (!roomCode.trim()) {
      setError("Please enter the room code");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const code = roomCode.trim().toUpperCase();
      const res = await fetch(`${BACKEND_URL}/api/rooms/${code}`);
      const data = await res.json();

      if (!data.exists) throw new Error("Room not found — check the code");
      if (data.userCount >= 2) throw new Error("Room is full");

      onJoin(code, username.trim());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="lobby-container">
      {/* Animated background orbs */}
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>
      <div className="orb orb-3"></div>

      <motion.div
        className="lobby-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Header */}
        <div className="lobby-header">
          <h1 className="logo-text">💕 CoupleFriendly</h1>
          <p className="tag-line">Watch together, love together</p>
        </div>

        {/* Name Input */}
        <div className="input-group">
          <label className="input-label">Your Name</label>
          <input
            type="text"
            placeholder="Enter your name..."
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="input-field"
            disabled={loading}
            onKeyPress={(e) =>
              e.key === "Enter" &&
              (mode === "create" ? handleCreateRoom() : handleJoinRoom())
            }
          />
        </div>

        {/* Mode Toggle */}
        <div className="mode-toggle">
          <button
            className={`toggle-btn ${mode === "create" ? "active" : ""}`}
            onClick={() => setMode("create")}
            disabled={loading}
          >
            Create Room
          </button>
          <button
            className={`toggle-btn ${mode === "join" ? "active" : ""}`}
            onClick={() => setMode("join")}
            disabled={loading}
          >
            Join Room
          </button>
        </div>

        {/* Room Code Input (for join mode) */}
        {mode === "join" && (
          <motion.div
            className="input-group"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <label className="input-label">Room Code</label>
            <input
              type="text"
              placeholder="Enter 6-character code..."
              value={roomCode}
              onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
              className="input-field"
              maxLength="6"
              disabled={loading}
            />
          </motion.div>
        )}

        {/* Error Message */}
        {error && (
          <motion.div
            className="error-message"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            ⚠️ {error}
          </motion.div>
        )}

        {/* Action Button */}
        <motion.button
          className="action-btn"
          onClick={mode === "create" ? handleCreateRoom : handleJoinRoom}
          disabled={loading}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {loading ? "Loading..." : mode === "create" ? "Create Room" : "Join Room"}
        </motion.button>

        {/* Features Preview */}
        <div className="features">
          <div className="feature">
            <span className="feature-icon">🎬</span>
            <span>Watch Together</span>
          </div>
          <div className="feature">
            <span className="feature-icon">📹</span>
            <span>Video Call</span>
          </div>
          <div className="feature">
            <span className="feature-icon">💕</span>
            <span>Heart Reactions</span>
          </div>
          <div className="feature">
            <span className="feature-icon">📸</span>
            <span>Screenshot Memories</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default LobbyScreen;
