let playerScore = 0;
let computerScore = 0;
let roundsPlayed = 0;
const maxRounds = 5;

function playGame(playerChoice) {
  if (roundsPlayed >= maxRounds) return;

  const choices = ['rock', 'paper', 'scissors'];
  const handIcons = {
    rock: '✊',
    paper: '🖐',
    scissors: '✌'
  };

  const computerChoice = choices[Math.floor(Math.random() * 3)];

  // Show hands
  document.getElementById('player-move').innerText = handIcons[playerChoice];
  document.getElementById('computer-move').innerText = handIcons[computerChoice];

  let result = '';

  if (playerChoice === computerChoice) {
    result = `🤝 It's a draw! You both chose ${handIcons[playerChoice]}`;
  } else if (
    (playerChoice === 'rock' && computerChoice === 'scissors') ||
    (playerChoice === 'paper' && computerChoice === 'rock') ||
    (playerChoice === 'scissors' && computerChoice === 'paper')
  ) {
    result = `✅ You Win! ${handIcons[playerChoice]} beats ${handIcons[computerChoice]}`;
    playerScore++;
  } else {
    result = `❌ You Lose! ${handIcons[computerChoice]} beats ${handIcons[playerChoice]}`;
    computerScore++;
  }

  roundsPlayed++;

  document.getElementById('result').innerText = result;
  document.getElementById('player-score').innerText = playerScore;
  document.getElementById('computer-score').innerText = computerScore;

  if (roundsPlayed === maxRounds) {
    let finalResult = '';
    if (playerScore > computerScore) {
      finalResult = '🎉 You Win!';
    } else if (playerScore < computerScore) {
      finalResult = '😢 Computer Wins!';
    } else {
      finalResult = "🤝 It's a Tie!";
    }

    // Save result to localStorage
    localStorage.setItem('gameResult', finalResult);
    setTimeout(() => {
      window.location.href = 'result.html';
    }, 1500); // wait 1.5 seconds then redirect
  }
}

function resetGame() {
  playerScore = 0;
  computerScore = 0;
  roundsPlayed = 0;

  document.getElementById('player-score').innerText = '0';
  document.getElementById('computer-score').innerText = '0';
  document.getElementById('player-move').innerText = '❔';
  document.getElementById('computer-move').innerText = '❔';
  document.getElementById('result').innerText = 'Make your move!';
}
