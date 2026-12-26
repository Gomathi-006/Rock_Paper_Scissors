let play = confirm("Shall we play rock,paper,scissors");
if (play) {
  let playerChoice = prompt("Enter your choice (Rock/Paper/Scissors)");
  if (playerChoice!=null) {
    let playerOne = playerChoice.trim().toLowerCase();
    if (
      playerOne == "rock" ||
      playerOne == "scissors" ||
      playerOne == "paper"
    ) {
      let computerChoice = Math.floor(Math.random() * 3) + 1;
      let computer =
        computerChoice == 1
          ? "rock"
          : computerChoice == 2
            ? "paper"
            : "scissors";
      let result =
        playerOne === computer
          ? "Tie Game!!"
          : playerOne == "rock" && computer == "paper"
            ? `PlayerOne :${playerOne}\n Computer: ${computer}\n Computer Wins!!`
            : playerOne == "paper" && computer == "scissors"
              ? `PlayerOne :${playerOne}\n Computer: ${computer}\n Computer Wins!!`
              : playerOne == "scissors" && computer == "rock"
                ? `PlayerOne :${playerOne}\n Computer: ${computer}\n Computer Wins!!`
                : `${playerOne}\n Computer: ${computer}\n PlayerOne wins!!`;
      alert(result);
      let playAgain = confirm("Play Again");
      playAgain ? location.reload() : alert("Ok!Thanks for playing!!");
    } else {
      alert("Enter anything rock/paper/scissors");
    }
  } else {
    alert("I think you have changed you mind! May be next time!");
  }
} else {
  alert("Ok! May be next time!!");
}
