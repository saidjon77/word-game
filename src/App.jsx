import React, { useState, useEffect, useRef } from "react";
import "./App.css";

export default function App() {
  const [playerX, setPlayerX] = useState(50);
  const [blocks, setBlocks] = useState([]);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const gameRef = useRef(null);

  // Boshlang‘ich fokus
  useEffect(() => {
    gameRef.current.focus();
  }, []);

  // Bloklarni yaratish
  useEffect(() => {
    if (gameOver) return;
    const interval = setInterval(() => {
      const size = Math.random() * 10 + 5;
      const pos = Math.random() * 90;
      setBlocks((prev) => [
        ...prev,
        { id: Date.now(), left: pos, width: size, top: 0, counted: false }
      ]);
    }, 1000);
    return () => clearInterval(interval);
  }, [gameOver]);

  // Bloklarni tushirish
  useEffect(() => {
    if (gameOver) return;
    const interval = setInterval(() => {
      setBlocks((prev) =>
        prev
          .map((block) => {
            const newTop = block.top + 2;
            if (newTop > 90 && !block.counted) {
              setScore((s) => s + 1);
              return { ...block, top: newTop, counted: true };
            }
            return { ...block, top: newTop };
          })
          .filter((block) => block.top < 100)
      );
    }, 50);
    return () => clearInterval(interval);
  }, [gameOver]);

  // Urilish tekshirish
  useEffect(() => {
    blocks.forEach((block) => {
      if (
        block.top > 85 &&
        playerX + 5 > block.left &&
        playerX < block.left + block.width
      ) {
        setGameOver(true);
      }
    });
  }, [blocks, playerX]);

  const handleKeyDown = (e) => {
    if (gameOver) return;
    if (e.key === "ArrowLeft") setPlayerX((x) => Math.max(x - 5, 0));
    if (e.key === "ArrowRight") setPlayerX((x) => Math.min(x + 5, 95));
  };

  const restartGame = () => {
    setBlocks([]);
    setGameOver(false);
    setScore(0);
    setPlayerX(50);
    // Fokus qayta tiklash
    gameRef.current.focus();
  };

  return (
    <div
      className="game"
      tabIndex="0"
      ref={gameRef}
      onKeyDown={handleKeyDown}
    >
      <div className="score">Score: {score}</div>
      {blocks.map((block) => (
        <div
          key={block.id}
          className="block"
          style={{
            left: `${block.left}%`,
            top: `${block.top}%`,
            width: `${block.width}%`
          }}
        />
      ))}
      <div className="player" style={{ left: `${playerX}%` }} />
      {gameOver && (
        <div className="game-over">
          <div>GAME OVER</div>
          <h2>Your score: {score}</h2>
          <button onClick={restartGame}>Restart</button>
        </div>
      )}
    </div>
  );
}
