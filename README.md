# 💬 Real-Time Chat Application

A full-stack real-time chat application built with **Socket.IO**, **React**, **Express**, and **MongoDB**. Features user authentication, room-based messaging, emoji picker, typing indicators, theme toggling, and system notifications.

## ✨ Features

- 🔐 **User Authentication** — Register and login with JWT-based authentication
- 💬 **Real-Time Messaging** — Instant message delivery using Socket.IO
- 🚪 **Room-Based Chats** — Join any room by ID to start chatting
- 😄 **Emoji Picker** — Express yourself with emojis
- 👤 **Dynamic Avatars** — Each user gets a unique avatar via DiceBear API
- ⌨️ **Typing Indicators** — See when others are typing
- 🎨 **Theme Toggler** — Switch between Light, Dark, and Gradient themes
- 🔔 **System Messages** — Notifications when users join or leave
- 🔊 **Message Sound** — Audio alert on new messages
- 📱 **Responsive Design** — Works on desktop and mobile devices

## 🛠️ Tech Stack

| Layer        | Technology                     |
| ------------ | ------------------------------ |
| **Frontend** | React 18, Socket.IO Client     |
| **Backend**  | Node.js, Express, Socket.IO    |
| **Database** | MongoDB with Mongoose ODM      |
| **Auth**     | JWT (JSON Web Tokens), bcryptjs |
| **Other**    | Emoji Picker, DiceBear Avatars |

## 📋 Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- [MongoDB](https://www.mongodb.com/) (running locally or a cloud instance)
- A terminal / command prompt

## 🚀 Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/ankit24199/chat_app.git
cd chat_app
```

### 2. Set up the Server

```bash
cd server
npm install
```

Start the server:

```bash
npm start
```

The server will start on **http://localhost:3001**.

> **Note:** The server connects to MongoDB at `mongodb://localhost:27017/chatapp`. Make sure MongoDB is running locally.

### 3. Set up the Client

Open a **new terminal** and navigate to the client directory:

```bash
cd client
npm install
```

Start the React development server:

```bash
npm start
```

The client will start on **http://localhost:3000**.

### 4. Open the App

Visit **http://localhost:3000** in your browser. Register a new account, create or join a room, and start chatting!

## 📁 Project Structure

```
chatapp/
├── client/                  # React frontend
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── App.js           # Main app with routing & room joining
│   │   ├── App.css          # Styles with theme support
│   │   ├── Auth.js          # Login & Register component
│   │   ├── chat.js          # Real-time chat interface
│   │   └── index.js         # React entry point
│   └── package.json
├── server/                  # Express backend
│   ├── models/
│   │   ├── Message.js       # Message schema (room, author, content)
│   │   └── User.js          # User schema (username, password)
│   ├── index.js             # Server entry point with Socket.IO
│   └── package.json
└── README.md
```

## 🎮 Usage

1. **Register** a new account or **Login** with existing credentials
2. Enter a **Room ID** (any string) and click **Join A Room**
3. Start sending messages — they are delivered in real-time
4. Click the **emoji button** 😃 to open the emoji picker
5. Toggle between **Light ☀️**, **Dark 🌙**, and **Gradient 🌈** themes
6. See typing indicators when other users are typing

## 🔌 API Endpoints

| Method | Endpoint               | Description          |
| ------ | ---------------------- | -------------------- |
| POST   | `/api/auth/register`   | Register a new user  |
| POST   | `/api/auth/login`      | Login existing user  |

### Socket.IO Events

| Event             | Direction         | Description                  |
| ----------------- | ----------------- | ---------------------------- |
| `join_room`       | Client → Server   | Join a chat room             |
| `send_message`    | Client → Server   | Send a message               |
| `receive_message` | Server → Client   | Receive a message            |
| `load_messages`   | Server → Client   | Load chat history            |
| `typing`          | Client → Server   | User is typing               |
| `stop_typing`     | Client → Server   | User stopped typing          |
| `user_typing`     | Server → Client   | Notify others of typing      |
| `user_stop_typing`| Server → Client   | Notify others stopped typing |

## 📸 Screenshots

*Coming soon — add your own screenshots here!*

## 🤝 Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request.

## 📄 License

This project is for educational/demo purposes.

---

Built with ❤️ using React, Socket.IO, Express & MongoDB

