import { useState } from "react";
// LAN Chess offline puzzle lich-00Tmr. The four targets are the legal moves of the h6 knight.
const ranks = ["..r...rk", "......pp", "p......N", ".p.p....", "..pq....", "P......P", ".P...PP.", "....R.K."];
const moves: Record<string, string> = { f7: "Nf7#", g8: "Nxg8", g4: "Ng4", f5: "Nf5" };
const glyphs: Record<string, string> = { p: "♟", r: "♜", n: "♞", q: "♛", k: "♚" };
const pieces: Record<string, string> = { p: "pawn", r: "rook", n: "knight", q: "queen", k: "king" };


export default function KnightPuzzle() {
  const [attempt, setAttempt] = useState("");
  const [hint, setHint] = useState(false);
  const solved = attempt === "f7";
  const result = solved ? "Nf7# · Checkmate." : attempt ? moves[attempt] + " leaves the king safe. Try again." : hint ? "The knight can check the king from f7." : "White to move. Choose a landing square for the knight.";
  return (
    <div className="puzzle-surface">
      <div className="puzzle-toolbar"><span>Mate in one</span><span>White · h6</span></div>
      <details className="puzzle-position"><summary>Read board position</summary><p>
        {ranks.flatMap((rank, row) => [...rank].flatMap((piece, col) => {
          if (piece === ".") return [];
          const square = String.fromCharCode(97 + col) + (8 - row);
          return (piece === piece.toUpperCase() ? "White " : "Black ") + pieces[piece.toLowerCase()] + " on " + (solved && square === "h6" ? "f7" : square);
        })).join(", ")}.
      </p></details>
      <div className="puzzle-board" role="group" aria-label="Chess puzzle. Choose one of four legal knight moves.">
        {ranks.flatMap((rank, row) => [...rank].map((piece, col) => {
          const square = String.fromCharCode(97 + col) + (8 - row);
          const symbol = solved && square === "h6" ? "." : solved && square === "f7" ? "N" : piece;
          const cellClass = "puzzle-cell " + ((row + col) % 2 ? "cell-dark" : "cell-light") + (square === (solved ? "f7" : "h6") ? " knight-cell" : "");
          const content = <>{symbol !== "." && <span aria-hidden="true" className={symbol === symbol.toUpperCase() ? "piece-white" : "piece-black"}>{glyphs[symbol.toLowerCase()]}</span>}{col === 0 && <small className="board-rank">{8 - row}</small>}{row === 7 && <small className="board-file">{square[0]}</small>}</>;
          return moves[square] ? <button key={square} type="button" className={cellClass + (solved ? "" : " legal-cell")} aria-label={"Move knight to " + square} aria-disabled={solved} onClick={() => { if (!solved) setAttempt(square); }}>{content}</button> : <span key={square} className={cellClass}>{content}</span>;
        }))}
      </div>
      <div className="puzzle-response"><p role="status">{result}</p><button type="button" onClick={() => { if (solved) { setAttempt(""); setHint(false); } else { setHint(true); setAttempt(""); } }}>{solved ? "Reset puzzle" : "Show hint"}</button></div>
    </div>
  );
}

