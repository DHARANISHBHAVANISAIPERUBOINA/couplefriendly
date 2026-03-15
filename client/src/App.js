import React, { useState, useEffect } from "react";
import io from "socket.io-client";
import LobbyScreen from "./pages/LobbyScreen";
import RoomScreen from "./pages/RoomScreen";
import "./App.css";

const BACKEND_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

function App() {
  const [currentPage, setCurrentPage] = useState("lobby"); // lobby | room
  const [socket, setSocket] = useState(null);
  const [roomData, setRoomData] = useState(null);

  useEffect(() => {
    const newSocket = io(BACKEND_URL);
    setSocket(newSocket);

    return () => newSocket.disconnect();
  }, []);

  const handleJoinRoom = (roomCode, username) => {
    if (socket) {
      socket.emit(
        "join-room",
        { roomCode, username },
        (response) => {
          if (response.error) {
            alert(response.error);
          } else {
            setRoomData({
              code: roomCode,
              username,
              ...response.roomInfo,
            });
            setCurrentPage("room");
          }
        }
      );
    }
  };

  const handleLeaveRoom = () => {
    setCurrentPage("lobby");
    setRoomData(null);
  };

  return (
    <div className="App">
      {currentPage === "lobby" ? (
        <LobbyScreen socket={socket} onJoin={handleJoinRoom} />
      ) : (
        <RoomScreen
          socket={socket}
          roomData={roomData}
          onLeave={handleLeaveRoom}
        />
      )}
    </div>
  );
}

export default App;
