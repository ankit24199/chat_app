import "./App.css";
import io from "socket.io-client";
import { useState, useEffect } from "react";
import Chat from "./chat";
import Auth from "./Auth";

const socket = io.connect("http://localhost:3001");

function App() {
  const [username, setUsername] = useState("");
  const [room, setRoom] = useState("");
  const [showChat, setShowChat] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("chat_token");
    const storedUsername = localStorage.getItem("chat_username");
    if (token && storedUsername) {
      setIsAuthenticated(true);
      setUsername(storedUsername);
    }
  }, []);

  const handleLogin = (loggedInUsername) => {
    setIsAuthenticated(true);
    setUsername(loggedInUsername);
  };

  const handleLogout = () => {
    localStorage.removeItem("chat_token");
    localStorage.removeItem("chat_username");
    setIsAuthenticated(false);
    setShowChat(false);
    setUsername("");
    setRoom("");
  };

  const joinRoom = () => {
    if (username !== "" && room !== "") {
      socket.emit("join_room", { room, username });
      setShowChat(true);
    }
  };

  return (
    <div className="App">
      {!isAuthenticated ? (
        <Auth onLogin={handleLogin} />
      ) : !showChat ? (
        <div className="joinChatContainer">
          <div className="auth-header">
            <span>Logged in as <b>{username}</b></span>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </div>
          <h3>Join A chat</h3>
          <input
            type="text"
            placeholder="Room Id..."
            onChange={(event) => {
              setRoom(event.target.value);
            }}
          />
          <button onClick={joinRoom}>Join A Room</button>
        </div>
      ) : (
        <Chat socket={socket} username={username} room={room} />
      )}
    </div>
  );
}

export default App;
