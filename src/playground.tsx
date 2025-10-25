import { useEffect, useState } from "react";
import "./App.css";

type PositionsType = ["tl", "t", "tr", "l", "mid", "r", "bl", "b", "br"];
type BoxValueType = "X" | "O" | "none";
type WinnerType = "1" | "2" | "none" | "tie";
type BoxPropsType = {
  index: number;
  position: PositionsType[number];
  boxValue: BoxValueType;
  onClick: () => void;
};

export default function Playground() {
  const [turn, setTurn] = useState<"player1" | "player2">("player1");
  const [winner, setWinner] = useState<WinnerType>("none");
  const [board, setBoard] = useState<BoxValueType[]>(Array(9).fill("none"));

  const positions: PositionsType = [
    "tl",
    "t",
    "tr",
    "l",
    "mid",
    "r",
    "bl",
    "b",
    "br",
  ];

  function count(boxValues: BoxValueType[]) {
    let Xs = 0,
      Os = 0,
      nones = 0;
    for (let i = 0; i < boxValues.length; i++) {
      boxValues[i] === "X" ? Xs++ : boxValues[i] === "O" ? Os++ : nones++;
    }
    return Xs === 3 ? "1" : Os === 3 ? "2" : "none";
  }

  function findWinner(): WinnerType {
    const winners = new Array<WinnerType>(8);
    winners[0] = count([board[0], board[1], board[2]]);
    winners[1] = count([board[3], board[4], board[5]]);
    winners[2] = count([board[6], board[7], board[8]]);
    winners[3] = count([board[0], board[3], board[6]]);
    winners[4] = count([board[1], board[4], board[7]]);
    winners[5] = count([board[2], board[5], board[8]]);
    winners[6] = count([board[0], board[4], board[8]]);
    winners[7] = count([board[2], board[4], board[6]]);
    for (let i = 0; i < winners.length; i++) {
      if (winners[i] !== "none") return winners[i];
    }
    if (board.every((b) => b !== "none")) {
      return "tie";
    }
    return "none";
  }

  useEffect(() => {
    const _winner = findWinner();
    if (_winner !== "none") {
      setWinner(_winner);
      return;
    }
    return;
  }, [board]);

  return (
    <main className="flex flex-col gap-14 justify-center items-center">
      {winner == "none" && (
        <section className="flex justify-center ml-4">
          {turn === "player1" ? (
            <p className="text-3xl text-red-400 tracking-wide">
              Player 1's turn !
            </p>
          ) : (
            <p className="text-3xl text-blue-400 tracking-wide">
              Player 2's turn !
            </p>
          )}
        </section>
      )}
      <section className="h-42 w-42 flex flex-wrap">
        {board.map((boxValue, index) => {
          return (
            <Box
              index={index}
              position={positions[index]}
              boxValue={boxValue}
              onClick={() => {
                if (board[index] !== "none" || winner !== "none") return;
                const newBoard = [...board];
                newBoard[index] = turn === "player1" ? "X" : "O";
                setBoard(newBoard);
                setTurn(turn === "player1" ? "player2" : "player1");
              }}
            />
          );
        })}
      </section>
      {winner !== "none" && (
        <section className="flex gap-4">
          <p className="text-2xl text-cyan-300">
            {winner === "tie"
              ? "Draw !"
              : `Winner of this match is Player ${winner} !`}
          </p>
          <button
            className="p-2 bg-green-300 cursor-pointer"
            onClick={() => {
              setTurn("player1");
              setWinner("none");
              setBoard(new Array(9).fill("none"));
            }}
          >
            Restart
          </button>
        </section>
      )}
    </main>
  );
}

function Box({ index, position, boxValue, onClick }: BoxPropsType) {
  const baseStyles =
    "w-14 h-14 border-2 border-white cursor-pointer flex justify-center items-center outline-none hover:bg-black ";
  const specificStyles = {
    tl: "border-t-black/0 border-l-black/0 ",
    t: "border-t-black/0 ",
    tr: "border-t-black/0 border-r-black/0 ",
    l: "border-l-black/0 ",
    mid: " ",
    r: "border-r-black/0 ",
    bl: "border-b-black/0 border-l-black/0 ",
    b: "border-b-black/0 ",
    br: "border-b-black/0 border-r-black/0 ",
  };
  const styles = baseStyles + specificStyles[position];

  return (
    <div key={index} className={styles} onClick={onClick}>
      {boxValue === "X" && <Cross />}
      {boxValue === "O" && <Circle />}
    </div>
  );
}

function Cross() {
  return <div className="text-red-300 font-semibold text-2xl">X</div>;
}

function Circle() {
  return <div className="text-blue-300 font-semibold text-2xl">O</div>;
}
