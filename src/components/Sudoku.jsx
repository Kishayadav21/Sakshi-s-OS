import React, { useState, useEffect, useRef } from 'react';
import { Brain, Clock, Flame, Award, RefreshCw, HelpCircle, CheckCircle } from 'lucide-react';
import { useAppState } from '../store/localStore';

// Base solved 6x6 Sudoku solution (blocks are 2x3: 2 rows, 3 columns)
const BASE_SOLUTION = [
  [1, 2, 3, 4, 5, 6],
  [4, 5, 6, 1, 2, 3],
  [2, 3, 4, 5, 6, 1],
  [5, 6, 1, 2, 3, 4],
  [3, 4, 5, 6, 1, 2],
  [6, 1, 2, 3, 4, 5]
];

// Helper to generate board by shuffling
const generateSudoku = (difficulty) => {
  // Deep clone base solution
  let solution = BASE_SOLUTION.map(row => [...row]);
  
  // Shuffle numbers (swap digit values 1 to 6)
  const digits = [1, 2, 3, 4, 5, 6];
  for (let i = 0; i < 15; i++) {
    const idx1 = Math.floor(Math.random() * 6);
    const idx2 = Math.floor(Math.random() * 6);
    const d1 = digits[idx1];
    const d2 = digits[idx2];
    
    if (d1 !== d2) {
      for (let r = 0; r < 6; r++) {
        for (let c = 0; c < 6; c++) {
          if (solution[r][c] === d1) solution[r][c] = d2;
          else if (solution[r][c] === d2) solution[r][c] = d1;
        }
      }
    }
  }

  // Shuffle rows within 2-row blocks (block 0: rows 0-1, block 1: rows 2-3, block 2: rows 4-5)
  for (let block = 0; block < 3; block++) {
    const r1 = block * 2 + Math.floor(Math.random() * 2);
    const r2 = block * 2 + Math.floor(Math.random() * 2);
    if (r1 !== r2) {
      const temp = solution[r1];
      solution[r1] = solution[r2];
      solution[r2] = temp;
    }
  }

  // Shuffle columns within 3-col blocks (block 0: cols 0-2, block 1: cols 3-5)
  for (let block = 0; block < 2; block++) {
    const c1 = block * 3 + Math.floor(Math.random() * 3);
    const c2 = block * 3 + Math.floor(Math.random() * 3);
    if (c1 !== c2) {
      for (let r = 0; r < 6; r++) {
        const temp = solution[r][c1];
        solution[r][c1] = solution[r][c2];
        solution[r][c2] = temp;
      }
    }
  }

  // Determine cells to keep (difficulty check)
  // Total cells = 36.
  // Easy: ~20 cells prefilled, Medium: ~16 cells, Hard: ~12 cells
  let cellsToKeep = 20;
  if (difficulty === 'Medium') cellsToKeep = 16;
  if (difficulty === 'Hard') cellsToKeep = 12;
  if (difficulty === 'Daily') cellsToKeep = 15;

  let currentBoard = solution.map(row => row.map(() => 0));
  let count = 0;
  
  while (count < cellsToKeep) {
    const r = Math.floor(Math.random() * 6);
    const c = Math.floor(Math.random() * 6);
    if (currentBoard[r][c] === 0) {
      currentBoard[r][c] = solution[r][c];
      count++;
    }
  }

  return { initial: currentBoard, solution };
};

const Sudoku = ({ sudoku, completeSudoku }) => {
  const [difficulty, setDifficulty] = useState('Easy');
  const [board, setBoard] = useState(null); // current cells grid
  const [initialBoard, setInitialBoard] = useState(null); // original clues grid
  const [solutionBoard, setSolutionBoard] = useState(null); // complete target grid
  
  const [selectedCell, setSelectedCell] = useState(null); // { r, c }
  const [timer, setTimer] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [errors, setErrors] = useState([]); // Array of string coordinates "r,c"
  const [gameWon, setGameWon] = useState(false);

  const timerRef = useRef(null);

  const getCellStyle = (r, c) => {
    const style = {};
    
    // Vertical block divider (after col 3, which is index 2)
    if (c === 2) {
      style.borderRight = '3px solid var(--text-primary)';
    } else if (c !== 5) {
      style.borderRight = '1px solid var(--border-light)';
    }
    
    // Horizontal block dividers (after row 2 [index 1] and row 4 [index 3])
    if (r === 1 || r === 3) {
      style.borderBottom = '3px solid var(--text-primary)';
    } else if (r !== 5) {
      style.borderBottom = '1px solid var(--border-light)';
    }
    
    // Use accent color for user entered values to distinguish them
    if (initialBoard && initialBoard[r] && initialBoard[r][c] === 0 && board && board[r] && board[r][c] !== 0) {
      style.color = 'var(--accent)';
    }
    
    return style;
  };

  // Setup / Reset board
  const startNewGame = (diff = difficulty) => {
    const { initial, solution } = generateSudoku(diff);
    setBoard(initial);
    setInitialBoard(initial.map(row => [...row]));
    setSolutionBoard(solution);
    setSelectedCell(null);
    setErrors([]);
    setGameWon(false);
    setTimer(0);
    setIsPlaying(true);
  };

  useEffect(() => {
    startNewGame();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // Force-reset board if HMR has preserved an old 9x9 state
  useEffect(() => {
    if (board && board.length !== 6) {
      startNewGame();
    }
  }, [board]);

  // Timer logic
  useEffect(() => {
    if (isPlaying && !gameWon) {
      timerRef.current = setInterval(() => {
        setTimer(prev => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, gameWon]);

  // Keyboard support for cells
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedCell || gameWon) return;
      const { r, c } = selectedCell;
      if (initialBoard[r][c] !== 0) return; // Clue cells are locked

      const val = parseInt(e.key);
      if (val >= 1 && val <= 6) {
        updateCell(r, c, val);
      } else if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0') {
        updateCell(r, c, 0);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCell, initialBoard, gameWon, board]);

  const updateCell = (r, c, val) => {
    if (initialBoard[r][c] !== 0) return; // Clue cell

    const newBoard = board.map((row, ri) => 
      row.map((valCell, ci) => ri === r && ci === c ? val : valCell)
    );
    setBoard(newBoard);

    // Validate board conflicts
    validateBoard(newBoard);

    // Check for win
    checkWinCondition(newBoard);
  };

  const validateBoard = (currentBoard) => {
    const newErrors = [];
    
    // Check rows, columns, and 2x3 blocks for duplicates
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 6; c++) {
        const val = currentBoard[r][c];
        if (val === 0) continue;

        let conflict = false;

        // Check row
        for (let col = 0; col < 6; col++) {
          if (col !== c && currentBoard[r][col] === val) conflict = true;
        }

        // Check col
        for (let row = 0; row < 6; row++) {
          if (row !== r && currentBoard[row][c] === val) conflict = true;
        }

        // Check 2x3 block (rows grouped by 2, cols grouped by 3)
        const blockRow = Math.floor(r / 2) * 2;
        const blockCol = Math.floor(c / 3) * 3;
        for (let br = blockRow; br < blockRow + 2; br++) {
          for (let bc = blockCol; bc < blockCol + 3; bc++) {
            if ((br !== r || bc !== c) && currentBoard[br][bc] === val) conflict = true;
          }
        }

        if (conflict) {
          newErrors.push(`${r},${c}`);
        }
      }
    }
    setErrors(newErrors);
  };

  const checkWinCondition = (currentBoard) => {
    // Check if grid is full and completely matches solution
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 6; c++) {
        if (currentBoard[r][c] === 0 || currentBoard[r][c] !== solutionBoard[r][c]) {
          return; // not won
        }
      }
    }
    
    // Won!
    setGameWon(true);
    setIsPlaying(false);
    completeSudoku(timer);
  };

  const formatTimer = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  if (!board) return null;

  return (
    <div className="animate-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Top Banner */}
      <div className="glass-panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', margin: 0, fontWeight: 800 }}>Brain Gym // Sudoku</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
            Sharpen concentration, pattern recognition, and working memory. Keep your brain agile.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <select 
            value={difficulty} 
            onChange={(e) => {
              setDifficulty(e.target.value);
              startNewGame(e.target.value);
            }} 
            className="glass-input glass-select"
            style={{ width: 'auto', paddingRight: '35px', fontWeight: 600 }}
          >
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
            <option value="Daily">Daily Challenge</option>
          </select>
          <button 
            onClick={() => startNewGame()} 
            className="glass-button" 
            style={{ padding: '10px 16px', borderRadius: '12px' }}
          >
            <RefreshCw size={16} /> New Grid
          </button>
        </div>
      </div>

      {/* Info Stats Cards */}
      <div className="stats-grid">
        <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '16px' }}>
          <Clock size={28} style={{ color: 'var(--accent)' }} />
          <div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'monospace' }}>{formatTimer(timer)}</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Time Elapsed</div>
          </div>
        </div>

        <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '16px' }}>
          <Flame size={28} style={{ color: 'var(--accent-orange)' }} />
          <div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800 }}>{sudoku.streak} Days</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Sudoku Streak</div>
          </div>
        </div>

        <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '16px' }}>
          <Award size={28} style={{ color: 'var(--accent-yellow)' }} />
          <div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800 }}>{sudoku.score} XP</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Sudoku Score</div>
          </div>
        </div>
      </div>

      {/* Main Play Area */}
      <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px', padding: '30px' }}>
        
        {gameWon && (
          <div 
            className="glass-panel animate-fade-in" 
            style={{ 
              background: 'rgba(125, 190, 122, 0.12)', 
              borderColor: 'var(--accent-green)', 
              color: 'var(--accent-green)',
              width: '100%', 
              maxWidth: '400px',
              textAlign: 'center',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              padding: '12px 20px',
              fontWeight: 600
            }}
          >
            <CheckCircle size={20} /> Puzzle Solved! +100 XP added.
          </div>
        )}

        {/* 6x6 Sudoku Grid */}
        <div className="sudoku-grid">
          {board.map((row, r) => 
            row.map((val, c) => {
              const isPrefilled = initialBoard[r][c] !== 0;
              const isSelected = selectedCell && selectedCell.r === r && selectedCell.c === c;
              const isWrong = errors.includes(`${r},${c}`);
              const isSameVal = selectedCell && board[selectedCell.r][selectedCell.c] !== 0 && board[selectedCell.r][selectedCell.c] === val;
              const isShaded = (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 1;

              let cellClass = "sudoku-cell";
              if (isShaded) cellClass += " sudoku-cell-shaded";
              if (isPrefilled) cellClass += " sudoku-cell-prefilled";
              if (isSelected) cellClass += " sudoku-cell-selected";
              if (isWrong) cellClass += " sudoku-cell-wrong";
              if (isSameVal && !isSelected) cellClass += " sudoku-cell-same-val";

              return (
                <button
                  key={`${r}-${c}`}
                  className={cellClass}
                  onClick={() => setSelectedCell({ r, c })}
                  disabled={gameWon}
                  style={getCellStyle(r, c)}
                >
                  {val === 0 ? '' : val}
                </button>
              );
            })
          )}
        </div>

        {/* Keypad Selector */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '100%', maxWidth: '400px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '6px' }}>
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <button
                key={num}
                onClick={() => {
                  if (selectedCell && !gameWon) {
                    updateCell(selectedCell.r, selectedCell.c, num);
                  }
                }}
                className="glass-button glass-button-secondary"
                style={{
                  padding: '12px 0',
                  borderRadius: '10px',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontSize: '1.1rem'
                }}
              >
                {num}
              </button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '6px' }}>
            <button
              onClick={() => {
                if (selectedCell && !gameWon) {
                  updateCell(selectedCell.r, selectedCell.c, 0); // Clear cell
                }
              }}
              className="glass-button glass-button-secondary"
              style={{
                borderRadius: '10px',
                fontSize: '0.9rem',
                justifyContent: 'center',
                padding: '10px 0',
                color: 'var(--accent-red)'
              }}
            >
              Clear
            </button>
            <button
              onClick={() => {
                if (selectedCell && !gameWon) {
                  // Autofill correct cell helper
                  const { r, c } = selectedCell;
                  updateCell(r, c, solutionBoard[r][c]);
                }
              }}
              className="glass-button glass-button-secondary"
              style={{
                borderRadius: '10px',
                fontSize: '0.9rem',
                justifyContent: 'center',
                padding: '10px 0',
                color: 'var(--accent-yellow)'
              }}
            >
              Solve Cell
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Sudoku;
