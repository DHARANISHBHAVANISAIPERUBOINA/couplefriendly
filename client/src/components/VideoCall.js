import React, { useEffect, useRef, useState } from "react";
import "../styles/VideoCall.css";

function VideoCall({ socket, username }) {
  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const peerConnectionRef = useRef(null);
  const [localStream, setLocalStream] = useState(null);
  const [remoteStream, setRemoteStream] = useState(null);
  const [isCallActive, setIsCallActive] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(true);

  useEffect(() => {
    if (!socket) return;

    // Handle incoming offer
    socket.on("webrtc-offer", async ({ offer }) => {
      if (!peerConnectionRef.current) {
        initializePeerConnection();
      }

      try {
        await peerConnectionRef.current.setRemoteDescription(
          new RTCSessionDescription(offer)
        );

        // Create answer
        const answer = await peerConnectionRef.current.createAnswer();
        await peerConnectionRef.current.setLocalDescription(answer);

        socket.emit("webrtc-answer", { answer });
      } catch (error) {
        console.error("Error handling offer:", error);
      }
    });

    // Handle incoming answer
    socket.on("webrtc-answer", async ({ answer }) => {
      if (peerConnectionRef.current) {
        try {
          await peerConnectionRef.current.setRemoteDescription(
            new RTCSessionDescription(answer)
          );
        } catch (error) {
          console.error("Error handling answer:", error);
        }
      }
    });

    // Handle ICE candidates
    socket.on("ice-candidate", ({ candidate }) => {
      if (peerConnectionRef.current && candidate) {
        try {
          peerConnectionRef.current.addIceCandidate(new RTCIceCandidate(candidate));
        } catch (error) {
          console.error("Error adding ICE candidate:", error);
        }
      }
    });

    return () => {
      socket.off("webrtc-offer");
      socket.off("webrtc-answer");
      socket.off("ice-candidate");
    };
  }, [socket]);

  const initializePeerConnection = () => {
    const configuration = {
      iceServers: [{ urls: ["stun:stun.l.google.com:19302"] }],
    };

    const peerConnection = new RTCPeerConnection(configuration);
    peerConnectionRef.current = peerConnection;

    // Add local tracks to peer connection
    if (localStream) {
      localStream.getTracks().forEach((track) => {
        peerConnection.addTrack(track, localStream);
      });
    }

    // Handle remote stream
    peerConnection.ontrack = (event) => {
      console.log("Received remote track:", event.track.kind);
      setRemoteStream(event.streams[0]);
      if (remoteVideoRef.current) {
        remoteVideoRef.current.srcObject = event.streams[0];
      }
    };

    // Send ICE candidates
    peerConnection.onicecandidate = (event) => {
      if (event.candidate) {
        socket.emit("ice-candidate", { candidate: event.candidate });
      }
    };

    peerConnection.onconnectionstatechange = () => {
      console.log("Connection state:", peerConnection.connectionState);
    };
  };

  const startCall = async () => {
    try {
      // Get local media stream
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: true,
      });

      setLocalStream(stream);
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
      }

      // Initialize peer connection
      initializePeerConnection();

      // Create and send offer
      const offer = await peerConnectionRef.current.createOffer();
      await peerConnectionRef.current.setLocalDescription(offer);
      socket.emit("webrtc-offer", { offer });

      setIsCallActive(true);
    } catch (error) {
      console.error("Error starting call:", error);
      alert("Could not access camera/microphone. Please check permissions.");
    }
  };

  const endCall = () => {
    if (localStream) {
      localStream.getTracks().forEach((track) => track.stop());
    }

    if (peerConnectionRef.current) {
      peerConnectionRef.current.close();
      peerConnectionRef.current = null;
    }

    setLocalStream(null);
    setRemoteStream(null);
    setIsCallActive(false);
    setIsMuted(false);
    setIsVideoOn(true);
  };

  const toggleMute = () => {
    if (localStream) {
      localStream.getAudioTracks().forEach((track) => {
        track.enabled = !track.enabled;
      });
      setIsMuted(!isMuted);
    }
  };

  const toggleVideo = () => {
    if (localStream) {
      localStream.getVideoTracks().forEach((track) => {
        track.enabled = !track.enabled;
      });
      setIsVideoOn(!isVideoOn);
    }
  };

  return (
    <div className="video-call-container">
      {!isCallActive ? (
        <div className="call-start-section">
          <div className="call-start-content">
            <span className="call-icon">📹</span>
            <h2>Start a Video Call</h2>
            <p>Connect face-to-face with your partner while watching together</p>
            <button className="start-call-btn" onClick={startCall}>
              Start Call
            </button>
          </div>
        </div>
      ) : (
        <div className="call-active-section">
          <div className="videos-container">
            {/* Remote Video */}
            <div className="video-box main-video">
              <video
                ref={remoteVideoRef}
                autoPlay
                playsInline
                className="video-stream"
              />
              {!remoteStream && (
                <div className="no-stream-overlay">
                  <p>Waiting for partner to join...</p>
                </div>
              )}
            </div>

            {/* Local Video */}
            {localStream && (
              <div className="video-box local-video">
                <video
                  ref={localVideoRef}
                  autoPlay
                  playsInline
                  muted
                  className="video-stream"
                />
                <div className="local-label">You</div>
              </div>
            )}
          </div>

          {/* Call Controls */}
          <div className="call-controls">
            <button
              className={`control-btn ${isMuted ? "inactive" : ""}`}
              onClick={toggleMute}
              title={isMuted ? "Unmute" : "Mute"}
            >
              {isMuted ? "🔇" : "🎤"}
            </button>
            <button
              className={`control-btn ${!isVideoOn ? "inactive" : ""}`}
              onClick={toggleVideo}
              title={isVideoOn ? "Turn off camera" : "Turn on camera"}
            >
              {isVideoOn ? "📹" : "❌"}
            </button>
            <button
              className="control-btn end-call"
              onClick={endCall}
              title="End call"
            >
              📞 End Call
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default VideoCall;
