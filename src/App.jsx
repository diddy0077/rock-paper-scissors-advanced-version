import React, { useState, useEffect, useRef } from "react";

export default function App() {
  const [userChoice, setUserChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState(null);
  const [scores, setScores] = useState({ user: 0, computer: 0, ties: 0 });
  const [history, setHistory] = useState([]);
  const [roundsPlayed, setRoundsPlayed] = useState(0);
  const roundLimit = 5;
  const [matchOver, setMatchOver] = useState(false);
  const [matchResult, setMatchResult] = useState("");
  const [showMatchResult, setShowMatchResult] = useState(false);
  const [difficulty, setDifficulty] = useState("easy"); // NEW STATE
  const [countdown, setCountdown] = useState(5); // initial timer value
  const [timerActive, setTimerActive] = useState(false)
  const interval = useRef(null)
  const choices = ["rock", "paper", "scissors"];
  const [gameStarted, setGameStarted] = useState(false)
  
 useEffect(() => {
   if (gameStarted) {
    if (timerActive) {
    setCountdown(5); // reset timer at start

    interval.current = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(interval.current);
          setTimerActive(false); // stop timer
          return 0; // countdown stops at zero
        }
        return prev - 1;
      });
    }, 1000);
    
  } else {
    clearInterval(interval.current);
  }
   } else {
     return
  }

  return () => clearInterval(interval.current);
}, [timerActive, gameStarted]);

  
  
  useEffect(() => {
    if (gameStarted) {
      if (countdown === 0) {
     handleTimeout()
   }
    } else {
      return
    }
}, [countdown, gameStarted])



  useEffect(() => {
    if (roundsPlayed === roundLimit) {
      if (scores.user > scores.computer) {
        setMatchResult("You win the round!");
      } else if (scores.user < scores.computer) {
        setMatchResult("You lose the round!");
      } else {
        setMatchResult("It's a Tie!");
      }
      setMatchOver(true);
      setShowMatchResult(true);
      setTimeout(() => {
        setShowMatchResult(false);
      }, 3000);
    }
  }, [roundsPlayed, scores]);


  const handleTimeout = () => {
    const matchOver = (scores.user > roundLimit / 2) 
         || (scores.computer > roundLimit / 2) 
      || (roundsPlayed >= roundLimit)
    if (matchOver) {
      return;
    } else {
      setTimerActive(false)
    clearInterval(interval.current);
      setCountdown(0);
      setScores((prev) => {
        return {
          ...prev,
          computer: prev.computer + 1
        }
      })
      setRoundsPlayed((prev) => {
       return prev + 1
      })
      setShowMatchResult(true);
      setTimeout(() => {
        setShowMatchResult(false);
      }, 3000);
      setMatchResult('Computer wins by timeout')
      setHistory((prev) => {
        return [
          ...prev,
          {userChoice: 'No choice', computerChoice: "Timeout Win", result: "Computer wins by timeout"  }
        ]
      })
    }
    
  }

  const handleUserChoice = (choice) => {
    if (!gameStarted) {
       setShowMatchResult(true);
      setTimeout(() => {
        setShowMatchResult(false);
      }, 3000);
      setMatchResult('Please start the Game first!')
    } else {
      
    let roundResult = "";
    setUserChoice(choice);

    let randomChoice;

    if (difficulty === "easy") {
      
      // Pick random
      randomChoice = choices[Math.floor(Math.random() * choices.length)];
    } else if (difficulty === "hard") {
      // 70% chance to pick winning choice
      const winMap = { rock: "paper", paper: "scissors", scissors: "rock" };
      if (Math.random() < 0.7) {
        randomChoice = winMap[choice]; // Counter the user
      } else {
        randomChoice = choices[Math.floor(Math.random() * choices.length)];
      }
    }
    // setTimerActive(false)
    setCountdown(5)
    setTimerActive(true)
    setComputerChoice(randomChoice);

    if (choice === randomChoice) {
      roundResult = "Tie";
      setScores((prev) => ({ ...prev, ties: prev.ties + 1 }));
    } else if (
      (choice === "rock" && randomChoice === "scissors") ||
      (choice === "scissors" && randomChoice === "paper") ||
      (choice === "paper" && randomChoice === "rock")
    ) {
      roundResult = "You win";
      setScores((prev) => ({ ...prev, user: prev.user + 1 }));
    } else {
      roundResult = "You lose";
      setScores((prev) => ({ ...prev, computer: prev.computer + 1 }));
    }

    setResult(roundResult);
    setHistory((prev) => [
      ...prev,
      { userChoice: choice, computerChoice: randomChoice, result: roundResult }
    ]);
    setRoundsPlayed((prev) => prev + 1);
    }
   
  };

  const resetRound = () => {
    setUserChoice(null);
    setComputerChoice(null);
    setResult(null);
    setScores({ user: 0, computer: 0, ties: 0 });
    setMatchOver(false);
    setRoundsPlayed(0);
    setTimerActive(true)
  };

  function startGame() {
    setGameStarted(true);
    setScores(() => {
      return {
        user: 0, computer: 0, ties: 0 
      }
    })
    setRoundsPlayed(0)
    setMatchResult('');
    setHistory([])
    setTimerActive(true)
  }



  return (
    <div className="p-2 h-screen">
      <div className="p-6 bg-gray-800 rounded-lg shadow-lg text-white font-sans">
        {!gameStarted && <button onClick={startGame} className="bg-amber-400 text-slate-700 p-4 px-4 absolute font-bold rounded-[2rem] active:scale-[0.95] transition duration-300 cursor-pointer top-[4rem]">Start Game</button>}
        <h1 className="text-3xl font-bold mb-2 text-center">
          Rock Paper Scissors
        </h1>
        <p className="text-center font-semibold text-amber-400 mb-6 text-xl tracking-widest">
          Best Of 5
        </p>

        {/* Difficulty Selection */}
        <div className="flex justify-center items-center gap-3 mb-6">
          Difficulty Level:
          {["easy", "hard"].map((level) => (
            <button
              key={level}
              onClick={() => setDifficulty(level)}
              className={`px-4 py-2 rounded-lg font-semibold transition cursor-pointer ${
                difficulty === level
                  ? "bg-blue-500"
                  : "bg-gray-600 hover:bg-gray-700"
              }`}
            >
              {level.charAt(0).toUpperCase() + level.slice(1)}
            </button>
          ))}
        </div>

        {/* Timer Display */}
<div className="flex flex-col items-center mt-4 mb-6">
  <p className="text-lg font-semibold text-gray-200 mb-4">Time Left</p>
  <div className="w-16 h-16 flex items-center justify-center rounded-full bg-red-500 text-white text-2xl font-bold shadow-lg">
    {countdown}
  </div>
</div>

        {/* User choice buttons */}
        <div className="flex justify-center gap-6 mb-8">
          {choices.map((choice) => (
            <button
              disabled={matchOver}
              key={choice}
              onClick={() => handleUserChoice(choice)}
              className="bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 transition rounded-md px-5 py-3 text-lg font-semibold capitalize shadow-md cursor-pointer"
            >
              {choice}
            </button>
          ))}
        </div>

        {/* Display choices */}
        <div className="flex justify-around items-center mb-6 text-center">
          <div>
            <h2 className="text-xl font-semibold mb-1">Your Choice</h2>
            <p className="text-2xl">{userChoice || "–"}</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold mb-1">Computer Choice</h2>
            <p className="text-2xl">{computerChoice || "–"}</p>
          </div>
        </div>

        {/* Display result */}
        <div className="mb-8 text-center">
          {showMatchResult && (
            <p className="animate-bounce text-amber-400 text-3xl">
              {matchResult}
            </p>
          )}
          <h2 className="text-2xl font-bold">
            {result || "Make your move!"}
          </h2>
        </div>

        {/* Scoreboard */}
        <div className="flex justify-around text-center mb-8 bg-gray-700 rounded-md py-4">
          <div>
            <p className="text-lg font-semibold">You</p>
            <p className="text-xl">{scores.user}</p>
          </div>
          <div>
            <p className="text-lg font-semibold">Computer</p>
            <p className="text-xl">{scores.computer}</p>
          </div>
          <div>
            <p className="text-lg font-semibold">Ties</p>
            <p className="text-xl">{scores.ties}</p>
          </div>
        </div>

        {/* Reset round button */}
        <div className="text-center">
          <button
            onClick={resetRound}
            className="bg-red-600 hover:bg-red-700 active:bg-red-800 transition rounded-md px-6 py-3 text-lg font-semibold shadow-md cursor-pointer"
          >
            Play Again
          </button>
        </div>

        {/* Game History */}
        <div className="mt-8 bg-gray-700 rounded-lg p-4 shadow-md">
          <h2 className="text-xl font-bold mb-4 text-center">Game History</h2>
          <div className="overflow-y-auto max-h-58">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-600">
                  <th className="py-2 px-3">Round</th>
                  <th className="py-2 px-3">You</th>
                  <th className="py-2 px-3">Computer</th>
                  <th className="py-2 px-3">Result</th>
                </tr>
              </thead>
              <tbody>
                {history.map((h, i) => (
                  <tr key={i} className="border-b border-gray-600">
                    <td className="py-2 px-3">{i + 1}</td>
                    <td className="py-2 px-3 capitalize">{h.userChoice}</td>
                    <td className="py-2 px-3 capitalize">
                      {h.computerChoice}
                    </td>
                    <td
                      className={`py-2 px-3 ${
                        h.result === "You win"
                          ? "text-green-400"
                          : h.result === "You lose"
                          ? "text-red-400"
                          : "text-yellow-400"
                      }`}
                    >
                      {h.result}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Clear history button */}
          <div className="text-center mt-4">
            <button
              onClick={() => setHistory([])}
              className="bg-red-600 hover:bg-red-700 active:bg-red-800 transition rounded-md px-4 py-2 text-sm font-semibold shadow cursor-pointer"
            >
              Clear History
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
