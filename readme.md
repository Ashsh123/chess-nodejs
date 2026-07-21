# ♟️ Real-Time Multiplayer Chess Game

<p align="center">

![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js)
![Socket.IO](https://img.shields.io/badge/Socket.IO-RealTime-black?logo=socketdotio)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?logo=javascript)
![Chess.js](https://img.shields.io/badge/Chess.js-v1.4-blue)
![EJS](https://img.shields.io/badge/EJS-Template-success)
![License](https://img.shields.io/badge/License-MIT-success)

</p>

---

# 📌 Overview

This is a **Real-Time Multiplayer Chess Game** built using **Node.js**, **Express.js**, **Socket.IO**, **Chess.js**, and **EJS**.

The application allows **two players** to play chess online in real time while additional users automatically join as **spectators** and can watch the game live.

The project demonstrates real-time communication using WebSockets, server-side game validation, and synchronized board updates across all connected clients.

---

# 📸 Screenshots

## ♟️ Chess Board

![Chess Board](assets/chess-board.png)

---

## ♟️ Multiplayer Chess

![Multiplayer Chess](assets/multiplayer.png)

---

## 🎮 Gameplay

![Gameplay](assets/gameplay.png)

---

## 🎮 Invalid Move

![Gameplay](assets/invalidmove.png)

---
## 🎮 Winner Move

![Gameplay](assets/winner.png)

---
## 🎮 Server logs, error and debugs

![Gameplay](assets/serverlogs.png)

---

# 🚀 Features

## ♟️ Multiplayer Chess

- Real-time multiplayer gameplay
- Automatic White & Black player assignment
- Unlimited spectators
- Live board synchronization

---

## ⚡ Real-Time Communication

- Socket.IO integration
- Instant move synchronization
- Live board updates
- Connected player management

---

## 🎯 Chess Rules

Powered by **Chess.js**

- Legal move validation
- Illegal move prevention
- Turn management
- Complete FEN board synchronization

---

## 🖱️ Drag & Drop Interface

- Drag & Drop chess pieces
- Unicode chess pieces
- Smooth gameplay
- Automatic board rotation for Black player

---

## 👀 Spectator Mode

When both player slots are occupied:

- New users automatically become spectators
- Live game viewing
- Board updates in real time

---

# 🛠 Tech Stack

## Frontend

- HTML5
- CSS3
- JavaScript (ES6)
- Tailwind CSS
- EJS

---

## Backend

- Node.js
- Express.js
- Socket.IO

---

## Game Engine

- Chess.js

---

# 📁 Project Structure

```text
chess/

├── public/
│   ├── css/
│   └── js/
│       └── chessgame.js
│
├── views/
│   └── index.ejs
│
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/yourusername/chess.git
```

---

## Move into Project

```bash
cd chess
```

---

## Install Dependencies

```bash
npm install
```

---

## Run the Project

```bash
npm start
```

or

```bash
node app.js
```

---

Open your browser:

```
http://localhost:3000
```

---

# 🎮 How It Works

```
Player 1 Connects
        │
        ▼
Assigned White Pieces
        │
        ▼
Player 2 Connects
        │
        ▼
Assigned Black Pieces
        │
        ▼
Additional Users
        │
        ▼
Become Spectators
        │
        ▼
Players Make Moves
        │
        ▼
Server Validates Moves
        │
        ▼
Chess.js Updates Game State
        │
        ▼
Socket.IO Broadcasts Updates
        │
        ▼
All Clients Receive Updated Board
```

---

# 📦 NPM Packages

- express
- socket.io
- chess.js
- ejs
- nodemon

---

# 📚 Learning Outcomes

This project helped me understand:

- WebSocket Communication
- Socket.IO Events
- Multiplayer Application Development
- Server-side Game Validation
- Chess.js Integration
- Drag & Drop APIs
- Real-time State Synchronization
- Express.js Fundamentals

---

# 🚀 Future Improvements

- User Authentication
- Matchmaking
- Game Timer
- Chat Between Players
- Move History
- Undo Feature
- Check & Checkmate Notifications
- Responsive Mobile Design
- Game Replay
- Player Profiles

---

# 👨‍💻 Author

**Ashish Rathor**

Full Stack Developer

### Skills

- Next.js
- React.js
- Node.js
- Express.js
- MongoDB
- Socket.IO
- Laravel
- MySQL

---

# ⭐ Support

If you found this project useful, please consider giving it a ⭐ on GitHub.

It motivates me to build more real-world projects.

---

# 📄 License

This project is licensed under the **MIT License**.