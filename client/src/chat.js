import React, { useEffect, useState } from "react";
import ScrollToBottom from "react-scroll-to-bottom";
import EmojiPicker from 'emoji-picker-react';

var audio = new Audio("/Message Tone.mp3");

function Chat({ socket, username, room }) {
  const [currentMessage, setCurrentMessage] = useState("");
  const [messageList, setMessageList] = useState([]);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  
  const [typingUsers, setTypingUsers] = useState([]);
  const [typingTimeout, setTypingTimeout] = useState(null);
  const [theme, setTheme] = useState("gradient");

  useEffect(() => {
    document.body.className = `theme-${theme}`;
  }, [theme]);

  const handleTyping = (e) => {
    setCurrentMessage(e.target.value);
    
    socket.emit("typing", { room, username });
    
    if (typingTimeout) clearTimeout(typingTimeout);
    
    const timeout = setTimeout(() => {
      socket.emit("stop_typing", { room, username });
    }, 2000);
    setTypingTimeout(timeout);
  };

  const sendMessage = async () => {
    if (currentMessage !== "") {
      const messageData = {
        room: room,
        author: username,
        message: currentMessage,
        time:
          new Date(Date.now()).getHours() +
          ":" +
          (new Date(Date.now()).getMinutes() < 10 ? '0' : '') + new Date(Date.now()).getMinutes(),
      };

      await socket.emit("send_message", messageData);
      socket.emit("stop_typing", { room, username });
      
      audio.play();
      setMessageList((list) => [...list, messageData]);
      setCurrentMessage("");
      setShowEmojiPicker(false);
    }
  };

  const onEmojiClick = (emojiObject) => {
    setCurrentMessage((prevInput) => prevInput + emojiObject.emoji);
  };

  useEffect(() => {
    socket.on("receive_message", (data) => {
      setMessageList((list) => [...list, data]);
    });

    socket.on("load_messages", (messages) => {
      setMessageList(messages);
    });

    socket.on("user_typing", (data) => {
      setTypingUsers((prev) => {
        if (!prev.includes(data.username)) return [...prev, data.username];
        return prev;
      });
    });

    socket.on("user_stop_typing", (data) => {
      setTypingUsers((prev) => prev.filter((u) => u !== data.username));
    });

    return () => {
      socket.off("receive_message");
      socket.off("load_messages");
      socket.off("user_typing");
      socket.off("user_stop_typing");
    }
  }, [socket]);

  return (
    <div className={`chat-window theme-${theme}`}>
      <div className="chat-header">
        <p>Live Chat</p>
        <div className="theme-toggler">
          <span onClick={() => setTheme("light")} title="Light Mode">☀️</span>
          <span onClick={() => setTheme("dark")} title="Dark Mode">🌙</span>
          <span onClick={() => setTheme("gradient")} title="Gradient Mode">🌈</span>
        </div>
      </div>
      <div className="chat-body">
        <ScrollToBottom className="message-container">
          {messageList.map((messageContent, index) => {
            if (messageContent.isSystem) {
              return (
                <div className="message system-message" key={index}>
                  <p>{messageContent.message}</p>
                </div>
              );
            }

            const avatarUrl = `https://api.dicebear.com/7.x/adventurer/svg?seed=${messageContent.author}`;

            return (
              <div
                className="message"
                key={index}
                id={username === messageContent.author ? "you" : "other"}
              >
                {username !== messageContent.author && (
                  <img src={avatarUrl} alt="avatar" className="message-avatar" />
                )}
                <div>
                  <div className="message-content">
                    <p>{messageContent.message}</p>
                  </div>
                  <div className="message-meta">
                    <p id="time">{messageContent.time}</p>
                    <p id="author">{messageContent.author}</p>
                  </div>
                </div>
                {username === messageContent.author && (
                  <img src={avatarUrl} alt="avatar" className="message-avatar" />
                )}
              </div>
            );
          })}
          {typingUsers.length > 0 && (
            <div className="typing-indicator-container">
              <p className="typing-text">{typingUsers.join(", ")} {typingUsers.length === 1 ? 'is' : 'are'} typing</p>
              <div className="typing-indicator">
                <span></span><span></span><span></span>
              </div>
            </div>
          )}
        </ScrollToBottom>
      </div>
      <div className="chat-footer">
        {showEmojiPicker && (
          <div className="emoji-picker-container">
            <EmojiPicker onEmojiClick={onEmojiClick} theme={theme === 'light' ? 'light' : 'dark'} />
          </div>
        )}
        <button className="emoji-btn" onClick={() => setShowEmojiPicker(!showEmojiPicker)}>
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <path d="M8 14s1.5 2 4 2 4-2 4-2"></path>
            <line x1="9" y1="9" x2="9.01" y2="9"></line>
            <line x1="15" y1="9" x2="15.01" y2="9"></line>
          </svg>
        </button>
        <input
          type="text"
          value={currentMessage}
          placeholder="Hey...."
          onChange={handleTyping}
          onKeyPress={(event) => {
            event.key === "Enter" && sendMessage();
          }}
        />
        <button className="send-btn" onClick={sendMessage}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="22" y1="2" x2="11" y2="13"></line>
            <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
          </svg>
        </button>
      </div>
    </div>
  );
}

export default Chat;
