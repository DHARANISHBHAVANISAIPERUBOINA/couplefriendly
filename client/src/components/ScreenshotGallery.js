import React, { useState } from "react";
import "../styles/ScreenshotGallery.css";

function ScreenshotGallery({ screenshots }) {
  const [selectedImage, setSelectedImage] = useState(null);

  const downloadScreenshot = (image, from) => {
    const link = document.createElement("a");
    link.href = image;
    link.download = `memory-${from}-${Date.now()}.png`;
    link.click();
  };

  return (
    <div className="screenshot-gallery">
      {screenshots.length === 0 ? (
        <div className="empty-gallery">
          <div className="empty-content">
            <span className="empty-icon">📸</span>
            <h3>No memories yet</h3>
            <p>Take a screenshot during the movie to create lasting memories!</p>
          </div>
        </div>
      ) : (
        <>
          <h2 className="gallery-title">💕 Your Memories</h2>
          <div className="gallery-grid">
            {screenshots.map((screenshot) => (
              <div
                key={screenshot.id}
                className="gallery-item"
                onClick={() => setSelectedImage(screenshot)}
              >
                <img
                  src={screenshot.image}
                  alt={`Memory from ${screenshot.from}`}
                  className="thumbnail"
                />
                <div className="item-info">
                  <span className="from-label">{screenshot.from}</span>
                  <span className="time-label">
                    {new Date(screenshot.timestamp).toLocaleTimeString()}
                  </span>
                </div>
                <div className="item-hover">
                  <button
                    className="view-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedImage(screenshot);
                    }}
                  >
                    View
                  </button>
                  <button
                    className="download-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      downloadScreenshot(screenshot.image, screenshot.from);
                    }}
                  >
                    Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Lightbox */}
      {selectedImage && (
        <div className="lightbox" onClick={() => setSelectedImage(null)}>
          <div className="lightbox-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="lightbox-close"
              onClick={() => setSelectedImage(null)}
            >
              ✕
            </button>
            <img src={selectedImage.image} alt="Memory" className="lightbox-image" />
            <div className="lightbox-controls">
              <span className="lightbox-info">
                {selectedImage.from} at{" "}
                {new Date(selectedImage.timestamp).toLocaleTimeString()}
              </span>
              <button
                className="lightbox-download"
                onClick={() =>
                  downloadScreenshot(selectedImage.image, selectedImage.from)
                }
              >
                ⬇️ Download
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ScreenshotGallery;
