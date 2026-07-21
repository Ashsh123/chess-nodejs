// Initialize Socket.IO Client
const socket = io();

// Initialize Chess Engine
const chess = new Chess();

// Chessboard Element
const boardElement = document.querySelector(".chessboard");

// Game Variables
let draggedPiece = null;
let sourceSquare = null;
let playerRole = null;
let gameOver = false;

// Render Chessboard
const renderBoard = () => {

    const board = chess.board();

    // Clear Existing Board
    boardElement.innerHTML = "";

    board.forEach((row, rowIndex) => {

        row.forEach((square, squareIndex) => {

            // Create Square
            const squareElement = document.createElement("div");

            squareElement.classList.add(
                "square",
                (rowIndex + squareIndex) % 2 === 0 ? "light" : "dark"
            );

            squareElement.dataset.row = rowIndex;
            squareElement.dataset.col = squareIndex;

            // Render Chess Piece
            if (square) {

                const pieceElement = document.createElement("div");

                pieceElement.classList.add(
                    "piece",
                    square.color === "w" ? "white" : "black"
                );

                pieceElement.innerText = getPieceUnicode(square);

                // Only Current Player Can Drag Own Pieces
                pieceElement.draggable = playerRole === square.color;

                // Start Dragging
                pieceElement.addEventListener("dragstart", (e) => {

                    if (gameOver) {
                        e.preventDefault();
                        return;
                    }

                    draggedPiece = pieceElement;

                    sourceSquare = {
                        row: rowIndex,
                        col: squareIndex
                    };

                    e.dataTransfer.setData("text/plain", "");
                });
                // Reset Drag Variables
                pieceElement.addEventListener("dragend", () => {

                    draggedPiece = null;
                    sourceSquare = null;

                });

                squareElement.appendChild(pieceElement);
            }

            // Allow Drop
            squareElement.addEventListener("dragover", (e) => {
                e.preventDefault();
            });

            // Handle Piece Drop
            squareElement.addEventListener("drop", (e) => {

                e.preventDefault();

                if (!draggedPiece) return;

                const target = {
                    row: parseInt(squareElement.dataset.row),
                    col: parseInt(squareElement.dataset.col)
                };

                handleMove(sourceSquare, target);

            });

            boardElement.appendChild(squareElement);

        });

    });

    // Rotate Board for Black Player
    if (playerRole === "b")
        boardElement.classList.add("flipped");
    else
        boardElement.classList.remove("flipped");
};

// Send Move to Server
const handleMove = (source, target) => {

    if (gameOver) return;
    const move = {

        from: `${String.fromCharCode(97 + source.col)}${8 - source.row}`,
        to: `${String.fromCharCode(97 + target.col)}${8 - target.row}`,
        promotion: "q"

    };

    socket.emit("move", move);
};

// Unicode Mapping for Chess Pieces
const getPieceUnicode = (piece) => {

    const unicodePieces = {
        p: "♙",
        r: "♜",
        n: "♞",
        b: "♝",
        q: "♛",
        k: "♚",

        P: "♙",
        R: "♖",
        N: "♘",
        B: "♗",
        Q: "♕",
        K: "♔",
    };

    return unicodePieces[piece.type] || "";
};

// Receive Assigned Player Role
socket.on("playerRole", (role) => {

    playerRole = role;

    renderBoard();

});

// Receive Spectator Role
socket.on("spectatorRole", () => {

    playerRole = null;

    renderBoard();

});

// Receive Updated Board
socket.on("boardState", (fen) => {

    chess.load(fen);

    renderBoard();

});

// // Receive Opponent Move

socket.on("invalidMove", ({ message }) => {

    Swal.fire({
        icon: "warning",
        title: "Illegal Move",
        text: message,
        timer: 2000,
        showConfirmButton: false
    });

});


socket.on("gameOver", ({ message }) => {

    gameOver = true;

    Swal.fire({
        icon: "success",
        title: "Game Over",
        text: message,
        timer: 5000,
        timerProgressBar: true,
        showConfirmButton: false
    });

});


socket.on("restartGame", ({ fen }) => {

    gameOver = false;

    chess.load(fen);

    renderBoard();

    Swal.fire({
        icon: "info",
        title: "New Game Started",
        text: "The board has been reset.",
        timer: 2000,
        showConfirmButton: false
    });

});

// Initial Board Render
renderBoard();