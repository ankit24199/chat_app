const express = require("express");
const app = express();
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");
const mongoose = require("mongoose");
const Message = require("./models/Message");
const User = require("./models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

app.use(cors());
app.use(express.json());

const JWT_SECRET = "supersecretchatappkey_for_demo_purposes";

// Auth Routes
app.post("/api/auth/register", async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ error: "Username and password required" });
    
    const existingUser = await User.findOne({ username });
    if (existingUser) return res.status(400).json({ error: "Username already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ username, password: hashedPassword });
    await newUser.save();

    res.status(201).json({ message: "User created successfully" });
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
});

app.post("/api/auth/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user) return res.status(400).json({ error: "Invalid username or password" });

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) return res.status(400).json({ error: "Invalid username or password" });

    const token = jwt.sign({ username: user.username, id: user._id }, JWT_SECRET, { expiresIn: "24h" });
    res.json({ token, username: user.username });
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
});

// Connect to MongoDB
mongoose
  .connect("mongodb://localhost:27017/chatapp", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  console.log(` User connected:${socket.id}`);

  socket.on("join_room", async (data) => {
    const { room, username } = data;
    socket.join(room);
    console.log(`User ${username} joined room:${room}`);

    socket.to(room).emit("receive_message", {
      room: room,
      author: "System",
      message: `${username} joined the chat`,
      time: new Date(Date.now()).getHours() + ":" + new Date(Date.now()).getMinutes(),
      isSystem: true
    });

    try {
      const messages = await Message.find({ room: room }).sort({
        createdAt: 1,
      });
      socket.emit("load_messages", messages);
    } catch (err) {
      console.error("Error loading messages:", err);
    }
  });

  socket.on("send_message", async (data) => {
    try {
      const newMessage = new Message({
        room: data.room,
        author: data.author,
        message: data.message, // Note: fixing typo from 'massage' to 'message'
        time: data.time,
      });
      await newMessage.save();
      socket.to(data.room).emit("receive_message", data);
    } catch (err) {
      console.error("Error saving message:", err);
    }
  });

  socket.on("typing", (data) => {
    socket.to(data.room).emit("user_typing", { username: data.username });
  });

  socket.on("stop_typing", (data) => {
    socket.to(data.room).emit("user_stop_typing", { username: data.username });
  });

  socket.on("disconnect", () => {
    console.log("User Disconnected", socket.id);
  });
});

server.listen(3001, () => {
  console.log("Server Running");
});
