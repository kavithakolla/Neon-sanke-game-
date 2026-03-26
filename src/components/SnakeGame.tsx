import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Trophy, RotateCcw, Play } from 'lucide-react';

type Point = { x: number; y: number };
type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Direction = 'UP';

const generateFood = (snake: Point[]): Point => {
  let newFood: Point;
  while (true) {
    newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
    // eslint-disable-next-line no-loop-func
    if (!snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
      break;
    }
  }
  return newFood;
};

export function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  const directionRef = useRef(direction);
  directionRef.current = direction;

  // Calculate level and speed
  const level = Math.floor(score / 50) + 1;
  const currentSpeed = Math.max(50, 150 - (level - 1) * 15);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood(generateFood(INITIAL_SNAKE));
    setGameOver(false);
    setScore(0);
    setIsPaused(false);
    setHasStarted(true);
  };

  const handleKeyPress = useCallback((e: KeyboardEvent) => {
    // Prevent default scrolling for arrow keys
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
      e.preventDefault();
    }

    if (e.key === ' ' && hasStarted && !gameOver) {
      setIsPaused(p => !p);
      return;
    }

    if (gameOver || isPaused || !hasStarted) return;

    const currentDir = directionRef.current;
    switch (e.key) {
      case 'ArrowUp':
      case 'w':
      case 'W':
        if (currentDir !== 'DOWN') setDirection('UP');
        break;
      case 'ArrowDown':
      case 's':
      case 'S':
        if (currentDir !== 'UP') setDirection('DOWN');
        break;
      case 'ArrowLeft':
      case 'a':
      case 'A':
        if (currentDir !== 'RIGHT') setDirection('LEFT');
        break;
      case 'ArrowRight':
      case 'd':
      case 'D':
        if (currentDir !== 'LEFT') setDirection('RIGHT');
        break;
    }
  }, [gameOver, isPaused, hasStarted]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress, { passive: false });
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleKeyPress]);

  useEffect(() => {
    if (!hasStarted) {
      setFood(generateFood(INITIAL_SNAKE));
    }
  }, [hasStarted]);

  useEffect(() => {
    if (gameOver || isPaused || !hasStarted) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const newHead = { ...head };

        switch (directionRef.current) {
          case 'UP': newHead.y -= 1; break;
          case 'DOWN': newHead.y += 1; break;
          case 'LEFT': newHead.x -= 1; break;
          case 'RIGHT': newHead.x += 1; break;
        }

        // Check wall collision
        if (
          newHead.x < 0 || 
          newHead.x >= GRID_SIZE || 
          newHead.y < 0 || 
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return prevSnake;
        }

        // Check self collision
        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Check food collision
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => {
            const newScore = s + 10;
            if (newScore > highScore) setHighScore(newScore);
            return newScore;
          });
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const gameInterval = setInterval(moveSnake, currentSpeed);
    return () => clearInterval(gameInterval);
  }, [direction, food, gameOver, isPaused, hasStarted, highScore, currentSpeed]);

  return (
    <div className="flex flex-col items-center w-full max-w-lg mx-auto">
      {/* Score Header */}
      <div className="w-full flex justify-between items-center mb-6 bg-black/60 border border-cyan-500/50 rounded-xl p-4 backdrop-blur-sm shadow-[0_0_15px_rgba(6,182,212,0.2)]">
        <div className="flex flex-col">
          <span className="text-cyan-500/70 text-xs uppercase tracking-wider font-bold">Score</span>
          <span className="text-3xl font-mono font-bold text-cyan-400 neon-text-cyan">{score}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-cyan-500/70 text-xs uppercase tracking-wider font-bold flex items-center gap-1">
            <Trophy size={12} /> Highscore
          </span>
          <span className="text-xl font-mono font-bold text-cyan-200">{highScore.toString().padStart(4, '0')}</span>
        </div>
      </div>

      {/* Game Board */}
      <div className="relative bg-black/90 border-2 border-cyan-500 rounded-lg p-1 shadow-[0_0_30px_rgba(6,182,212,0.4)]">
        <div 
          className="grid bg-slate-950/50 rounded"
          style={{ 
            gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
            width: 'min(80vw, 400px)',
            height: 'min(80vw, 400px)'
          }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            
            const isSnake = snake.some(segment => segment.x === x && segment.y === y);
            const isHead = snake[0].x === x && snake[0].y === y;
            const isFood = food.x === x && food.y === y;

            return (
              <div 
                key={i} 
                className={`
                  w-full h-full border-[0.5px] border-cyan-900/20 flex items-center justify-center
                  ${isHead ? 'bg-cyan-300 shadow-[0_0_10px_#67e8f9] z-10 rounded-sm' : ''}
                  ${isSnake && !isHead ? 'bg-cyan-500/80 shadow-[0_0_5px_#06b6d4] rounded-sm' : ''}
                  ${isFood ? 'bg-fuchsia-500 shadow-[0_0_10px_#d946ef] rounded-full scale-75' : ''}
                `}
              >
                {isFood && <span className="text-[10px] sm:text-xs leading-none">🐁</span>}
              </div>
            );
          })}
        </div>

        {/* Overlays */}
        {(!hasStarted || gameOver || isPaused) && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center rounded-lg z-20">
            {!hasStarted ? (
              <div className="text-center">
                <h2 className="text-4xl font-bold text-cyan-400 neon-text-cyan mb-6">NEON PREDATOR</h2>
                <button 
                  onClick={resetGame}
                  className="flex items-center gap-2 mx-auto bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-3 px-8 rounded-full transition-all shadow-[0_0_15px_rgba(6,182,212,0.6)] hover:shadow-[0_0_25px_rgba(6,182,212,0.9)]"
                >
                  <Play size={20} /> START HUNT
                </button>
              </div>
            ) : gameOver ? (
              <div className="text-center">
                <h2 className="text-4xl font-bold text-red-500 mb-2 shadow-red-500/50 drop-shadow-[0_0_10px_rgba(239,68,68,0.8)]">SYSTEM FAILURE</h2>
                <p className="text-cyan-300 mb-6 font-mono text-lg">Final Score: {score}</p>
                <button 
                  onClick={resetGame}
                  className="flex items-center gap-2 mx-auto bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-3 px-8 rounded-full transition-all shadow-[0_0_15px_rgba(6,182,212,0.6)] hover:shadow-[0_0_25px_rgba(6,182,212,0.9)]"
                >
                  <RotateCcw size={20} /> REBOOT
                </button>
              </div>
            ) : isPaused ? (
              <div className="text-center">
                <h2 className="text-4xl font-bold text-cyan-400 neon-text-cyan mb-6">PAUSED</h2>
                <button 
                  onClick={() => setIsPaused(false)}
                  className="flex items-center gap-2 mx-auto bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-3 px-8 rounded-full transition-all shadow-[0_0_15px_rgba(6,182,212,0.6)] hover:shadow-[0_0_25px_rgba(6,182,212,0.9)]"
                >
                  <Play size={20} /> RESUME
                </button>
              </div>
            ) : null}
          </div>
        )}
      </div>
      
      {/* Levels and Controls */}
      <div className="mt-6 w-full grid grid-cols-2 gap-4">
        {/* Level Info */}
        <div className="bg-black/60 border border-fuchsia-500/30 rounded-xl p-4 backdrop-blur-sm flex flex-col justify-center items-center text-center shadow-[0_0_10px_rgba(217,70,239,0.1)]">
          <span className="text-fuchsia-500/70 text-xs uppercase tracking-wider font-bold mb-1">Current Level</span>
          <span className="text-3xl font-mono font-bold text-fuchsia-400 neon-text-magenta">{level}</span>
          <span className="text-fuchsia-500/50 text-[10px] uppercase mt-1">Speed: {currentSpeed}ms</span>
        </div>

        {/* Controls */}
        <div className="bg-black/60 border border-cyan-500/30 rounded-xl p-4 backdrop-blur-sm flex flex-col justify-center shadow-[0_0_10px_rgba(6,182,212,0.1)]">
          <span className="text-cyan-500/70 text-xs uppercase tracking-wider font-bold mb-2">Instructions</span>
          <div className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-xs sm:text-sm font-mono text-cyan-300">
            <span className="text-cyan-500">WASD/Arrows</span>
            <span>Move Predator</span>
            <span className="text-cyan-500">Space</span>
            <span>Pause/Resume</span>
            <span className="text-cyan-500">Target</span>
            <span className="text-fuchsia-400">Catch Mice 🐁</span>
          </div>
        </div>
      </div>
    </div>
  );
}
