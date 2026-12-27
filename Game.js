const initGame=()=>{
  const startGame=confirm("Shall we play Rock,Papers and Scissors");
  startGame?playGame():alert("Its ok may be next time we shall play!");
}
const playGame=()=>{
  while(true){
    let playerChoice=getPlayerChoice();
    playerChoice=formatPlayerChoice(playerChoice);
    if(playerChoice===""){
      invalidChoice();
      continue;
    }
    if(!playerChoice){
      decideNotToPlay();
      break;
    }
    playerChoice=evaluatePlayerChoice(playerChoice);
    const computerChoice=getComputerChoice();
    const result=decideWinner(playerChoice,computerChoice);
    displayResult(result);
    if(playAgain()){
      continue;
    }
    else{
      thanksForPlaying();
      break;
    }
  }
}
const getPlayerChoice=()=>{
  return prompt("Enter Rock/Paper/Scissors");
}
const formatPlayerChoice=(playerChoice)=>{
  if(playerChoice||playerChoice===""){
    return playerChoice.trim().toLowerCase();
  }
}
const invalidChoice=()=>{
  return alert("Enter anything from Rock/Paper/Scissors");
}
const decideNotToPlay=()=>{
  return alert("Its ok ! Lets play Next Time:)")
}
const evaluatePlayerChoice=(playerChoice)=>{
  if(playerChoice==="rock"||playerChoice==="paper"||playerChoice==="scissors"){
    return playerChoice;
  }
  else{
    return false;
  }
}
const getComputerChoice=()=>{
  const computerChoice=Math.floor(Math.random()*3);
  choices=['rock','paper','scissors'];
  return choices[computerChoice];
}
const decideWinner=(playerChoice,computerChoice)=>{
  let winner=
  playerChoice===computerChoice?"Tie Game!"
  :playerChoice==="rock" && computerChoice==="paper"?
  `player : ${playerChoice}\n Computer : ${computerChoice}\n Computer Wins!`
  :playerChoice==="paper" && computerChoice==="scissors"?
  `player : ${playerChoice}\n Computer : ${computerChoice}\n Computer Wins!`
  :playerChoice==="scissors" && computerChoice==="rock"?
  `player : ${playerChoice}\n Computer : ${computerChoice}\n Computer Wins!`
  : `player : ${playerChoice}\n Computer : ${computerChoice}\n Player Wins!`;

  return winner;
}
const displayResult=(result)=>{
  return alert(result);
}
const playAgain=()=>{
  return confirm("Play Again");
}
const thanksForPlaying=()=>{
  return alert("Thank you for playing with us!:)")
}

initGame();