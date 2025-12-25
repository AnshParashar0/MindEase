let score = {
    player: 0,
    computer: 0,
    displayScore: function() {
      return `won: ${score.player}\nlost: ${score.computer}`;
    }
  };
  function showResult(playerChoice){
  let randomNumber = Math.floor(Math.random()*3);
  let computerChoice;
  if(randomNumber < 1) {
    computerChoice = 'stone';
  }
  else if(randomNumber < 2) {
    computerChoice = 'scissor';
  }
  else{
    computerChoice = 'paper';
  }
  let result;
  let resultColor;
  if (playerChoice === computerChoice) {
    result = 'Match Tie 🤝';
    resultColor = '#f59e0b';
  }
  else if (
    (playerChoice === 'stone' && computerChoice === 'scissor') ||
    (playerChoice === 'scissor' && computerChoice === 'paper') ||
    (playerChoice === 'paper' && computerChoice === 'stone')
  ) {
    score.player++;
    result = 'You Won! 🏆';
    resultColor = '#22c55e';
  }
  else {
    score.computer++;
    result = 'You Lose 😢';
    resultColor = '#ef4444';
  }
  const scoreBox = document.querySelector('.score-box');
  scoreBox.innerHTML =
    `<span style="color:#93c5fd;">🎮 Player Choice:</span> <span style="color:#fde68a;">${playerChoice.toUpperCase()}</span><br>` +
    `<span style="color:#93c5fd;">🖥️ Computer Choice:</span> <span style="color:#a7f3d0;">${computerChoice.toUpperCase()}</span><br>` +
    `<hr style="border:1px solid #374151;">` +
    `<span style="color:${resultColor};">🔔 Result: ${result}</span><br>` +
    `<hr style="border:1px solid #374151;">` +
    `<span style="color:#22c55e;">🏅 Won: ${score.player}</span> &nbsp; <span style="color:#ef4444;">❌ Lost: ${score.computer}</span>`;
}
 