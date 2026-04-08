import { useState } from 'react'

function App() {
  const choices = [
    { name: "Rock", emoji: "✊" },
    { name: "Paper", emoji: "🖐" },
    { name: "Scissors", emoji: "✌️" }
  ]

  const [userMove, setUserMove] = useState("")
  const [computerMove, setComputerMove] = useState("")
  const [result, setResult] = useState("")
  const [userScore, setUserScore] = useState(0)
  const [computerScore, setComputerScore] = useState(0)

  const playGame = (userChoice) => {
    setUserMove(userChoice.name)
    const compChoice = choices[Math.floor(Math.random() * 3)]
    setComputerMove(compChoice.name)

    if (userChoice.name === compChoice.name) {
      setResult("It's a Tie!")
    } else if (
      (userChoice.name === "Rock" && compChoice.name === "Scissors") ||
      (userChoice.name === "Paper" && compChoice.name === "Rock") ||
      (userChoice.name === "Scissors" && compChoice.name === "Paper")
    ) {
      setResult("You Win!")
      setUserScore(userScore + 1)
    } else {
      setResult("Computer Wins!")
      setComputerScore(computerScore + 1)
    }
  }

  const resetGame = () => {
    setUserMove("")
    setComputerMove("")
    setResult("")
    setUserScore(0)
    setComputerScore(0)
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Rock Paper Scissors</h1>
      <h2>Score: You {userScore} : {computerScore} Computer</h2>

      <div>
        {choices.map((choice) => (
          <button
            key={choice.name}
            onClick={() => playGame(choice)}
            style={{ margin: "10px", fontSize: "24px", padding: "10px 20px" }}
          >
            {choice.emoji} {choice.name}
          </button>
        ))}
      </div>

      {userMove && (
        <div style={{ marginTop: "20px", fontSize: "20px" }}>
          <p>Your move: {userMove}</p>
          <p>Computer move: {computerMove}</p>
          <h3>{result}</h3>
        </div>
      )}

      {/* Play Again button at the bottom */}
      <div style={{ marginTop: "30px" }}>
        <button
          onClick={resetGame}
          style={{ padding: "10px 20px", fontSize: "18px", cursor: "pointer" }}
        >
          Play Again
        </button>
      </div>
    </div>
  )
}

export default App