import { useState } from "react";
import "./App.css";

function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);

  const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  const calculateWinner = () => {
    for (const [a, b, c] of winningCombinations) {
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return board[a];
      }
    }
    return null;
  };

  const winner = calculateWinner();
  const isDraw = !winner && board.every((cell) => cell !== null);

  const handleClick = (index) => {
    if (board[index] || winner || isDraw) return;

    const updatedBoard = [...board];
    updatedBoard[index] = isXNext ? "X" : "O";

    setBoard(updatedBoard);
    setIsXNext(!isXNext);
  };

  const restartGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
  };

  const getStatus = () => {
    if (winner) return `Player ${winner} Wins!`;
    if (isDraw) return "It's a Draw!";
    return `Player ${isXNext ? "X" : "O"}'s Turn`;
  };

  return (
    <div className="game-container">
      <div className="game-card">
        <h1>Tic-Tac-Toe</h1>
        <p className="subtitle">Challenge Your Friend!</p>

        <div className="status">{getStatus()}</div>

        <div className="board">
          {board.map((cell, index) => (
            <button
              key={index}
              className={`cell ${cell ? `cell-${cell}` : ""}`}
              onClick={() => handleClick(index)}
              disabled={Boolean(cell || winner || isDraw)}
            >
              {cell}
            </button>
          ))}
        </div>

        <div className="player-info">
          <div className={isXNext && !winner && !isDraw ? "active" : ""}>
            <span className="player-x">X</span>
            Player X
          </div>

          <div className={!isXNext && !winner && !isDraw ? "active" : ""}>
            <span className="player-o">O</span>
            Player O
          </div>
        </div>

        <button className="restart-btn" onClick={restartGame}>
          ↻ Restart Game
        </button>
      </div>
    </div>
  );
}

export default App;