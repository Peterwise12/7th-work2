function rollDice() {
  // Generate random numbers between 1 and 6 for both players
  var randomNumber1 = Math.floor(Math.random() * 6) + 1;
  var randomNumber2 = Math.floor(Math.random() * 6) + 1;

  // Update Player 1 dice face class
  var die1 = document.getElementById("die1");
  die1.className = "die die-" + randomNumber1;

  // Update Player 2 dice face class
  var die2 = document.getElementById("die2");
  die2.className = "die die-" + randomNumber2;

  // Determine the winner and update the heading text
  var title = document.getElementById("title");

  if (randomNumber1 > randomNumber2) {
    title.innerHTML = "🚩 Player 1 Wins!";
  } else if (randomNumber2 > randomNumber1) {
    title.innerHTML = "Player 2 Wins! 🚩";
  } else {
    title.innerHTML = "Draw! Roll Again!";
  }
}

// Run the function automatically whenever the page loads/refreshes
window.onload = rollDice;