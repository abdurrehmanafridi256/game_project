let userScore = 0;
let compScore = 0;

let choices = document.querySelectorAll("img");
let msg = document.querySelector("#msg");

const userSorePara = document.querySelector("#user-board");
const compSorePara = document.querySelector("#comp-board");
// generate computer choice made for to get option randomlly from arry {option }
const genCompchoice = () => {
  let options = ["paper", "rock", "scissors"];
  const indxId = Math.floor(Math.random() * 3);
  return options[indxId];
};
// Show Winner function is made for to check the condition b/w user and computer who's win the game.
const showWinner = (userWin, userChoice, compchoice) => {
  if (userWin) {
    userScore++;
    userSorePara.innerHTML = userScore;
    msg.innerHTML = `YOU win! Your ${userChoice} beats ${compchoice}`;
    msg.style.backgroundColor = "Green";
  } else {
    compScore++;
    compSorePara.innerHTML = compScore;
    console.log("You lose the game");
    msg.innerHTML = `YOU Lose! ${compchoice} beats your ${userChoice}`;
    msg.style.backgroundColor = "red";
  }
};
// drow Game function call when both user and computer select same conditions.
const drowGame = () => {
  console.log("Game is drow");
  msg.innerHTML = "Game was Drow Play again.";
  msg.style.backgroundColor = "yellowgreen";
};
// playgame function is made for to select user thair choice by won self.
// we also call generate computer choice to choice computer thair choice with help of math.random() function which select value automatically.
let playgame = (userChoice) => {
  console.log("User clicked to ", userChoice);

  // let generate the computer option
  const compchoice = genCompchoice();
  console.log("computer clicked to ", compchoice);

  // let start conditions
  //  this is another condtition which b/w user and computer comparision who's select which option.
  if (userChoice === compchoice) {
    drowGame();
  } else {
    let userWin = true;
    if (userChoice === "rock") {
      // comp choice is sessors or paper
      userWin = compchoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      userWin = compchoice === "scissors" ? false : true;
    } else {
      userWin = compchoice === "rock" ? false : true;
    }
    showWinner(userWin, userChoice, compchoice);
  }
};
// forEach method function is used to get value from the querrySelector . and qurrey Selector is used to get value from html .
choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    // console.log("you was clicked",userChoice)
    playgame(userChoice);
  });
});
