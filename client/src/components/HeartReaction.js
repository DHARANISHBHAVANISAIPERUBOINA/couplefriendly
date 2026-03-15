import React from "react";
import "../styles/HeartReaction.css";

function HeartReaction({ onSendHeart }) {
  const handleHeartClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    onSendHeart(x, y);
  };

  return (
    <button
      className="heart-button"
      onClick={handleHeartClick}
      title="Send a heart to your partner"
    >
      <span className="heart-icon">💕</span>
      <span className="heart-text">Send Love</span>
    </button>
  );
}

export default HeartReaction;
