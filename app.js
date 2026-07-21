// Import Required Packages
const express = require("express");
const socket = require("socket.io");
const http = require("http");
const { Chess } = require("chess.js");
const path = require("path");

const app = express();

// Create HTTP Server
const server = http.createServer(app);

// Initialize Socket.IO
const io = socket(server);

// Initialize Chess Engine
const chess = new Chess();

// Store Connected Players
let players = {};
let currentPlayer = "w";

// Express Configuration
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));

// Home Route
app.get("/", (req, res) => {
    res.render("index");
});

// Socket Connection
io.on("connection", (uniquesocket) => {

    console.log("Connected");

    // Assign White Player
    if (!players.white) {
        players.white = uniquesocket.id;
        uniquesocket.emit("playerRole", "w");
    }

    // Assign Black Player
    else if (!players.black) {
        players.black = uniquesocket.id;
        uniquesocket.emit("playerRole", "b");
    }

    // Remaining Users Become Spectators
    else {
        uniquesocket.emit("spectatorRole");
    }

    // Handle Player Disconnect
    uniquesocket.on("disconnect", () => {

        if (uniquesocket.id === players.white)
            delete players.white;

        else if (uniquesocket.id === players.black)
            delete players.black;

        console.log("Disconnected");
    });

    // Handle Move Request
    uniquesocket.on("move", (move) => {
        console.log(move);
        try {

            // Allow only current player's turn
            if (chess.turn() === "w" && uniquesocket.id !== players.white) return;
            if (chess.turn() === "b" && uniquesocket.id !== players.black) return;

            // Validate Move using Chess.js
            const result = chess.move(move);
            
            if (result) {

                currentPlayer = chess.turn();

                // Send updated board
                io.emit("boardState", chess.fen());

                // Check if game is over
                if (chess.isGameOver()) {

                    let message = "Game Over";

                    if (chess.isCheckmate()) {
                        message = `${result.color === "w" ? "White" : "Black"} wins by Checkmate!`;
                    }
                    else if (chess.isDraw()) {
                        message = "Game Draw!";
                    }
                    else if (chess.isStalemate()) {
                        message = "Game Draw by Stalemate!";
                    }
                    else if (chess.isThreefoldRepetition()) {
                        message = "Draw by Threefold Repetition!";
                    }
                    else if (chess.isInsufficientMaterial()) {
                        message = "Draw by Insufficient Material!";
                    }

                    io.emit("gameOver", {
                        message
                    });

                    // Restart game after 5 seconds
                    setTimeout(() => {

                        chess.reset();
                        currentPlayer = "w";

                        io.emit("restartGame", {
                            fen: chess.fen()
                        });

                    }, 5000);
                }

            }
            else {
                console.log("Invalid move:", move);

                uniquesocket.emit("invalidMove", {
                    message: "Invalid move! Please try again."
                });
            }

        } catch (error) {
            console.log("Error processing move:", error);
            uniquesocket.emit("invalidMove", {
                message: "This move is not allowed according to the chess rules."
            });
        }

    });

});

// Start Server
server.listen(3000, () => {
    console.log("Listening on Port 3000");
});