let userScore = 0;
let compScore = 0;

let rock = document.querySelector("#rock");
let paper = document.querySelector("#paper");
let scissor = document.querySelector("#scissor");
let msg = document.querySelector("#msg");
let winningmsg = document.querySelector(".winning-msg");
let ypoints = document.querySelector("#ypoints");
let cpoints = document.querySelector("#cpoints");
let reset = document.querySelector(".reset");

let genCompChoice = () => {
  let options = ["rock", "paper", "scissor"];
  let randonIdx = Math.floor(Math.random() * 3);
  return options[randonIdx];
};

let playgame = (userChoice) => {
  const compChoice = genCompChoice();

  if (userChoice === compChoice) {
    msg.innerText = "Draw!";
    winningmsg.style.backgroundColor = "black";

    return;
  }
  let userWin = true;
  if (userChoice === "rock") {
    userWin = compChoice === "paper" ? false : true;
  } else if (userChoice === "paper") {
    userWin = compChoice === "scissor" ? false : true;
  } else if (userChoice === "scissor") {
    userWin = compChoice === "rock" ? false : true;
  }

  if (userWin === true) {
    userScore++;
    ypoints.innerText = userScore;
    msg.innerText = `You Win! ${userChoice} beats ${compChoice}`;
    winningmsg.style.backgroundColor = "green";
  } else {
    compScore++;
    cpoints.innerText = compScore;
    msg.innerText = `You Lost! ${compChoice} beats ${userChoice}`;
    winningmsg.style.backgroundColor = "red";
  }
};

rock.addEventListener("click", () => {
  playgame("rock");
});
paper.addEventListener("click", () => {
  playgame("paper");
});
scissor.addEventListener("click", () => {
  playgame("scissor");
});

reset.addEventListener("click", () => {
  userScore = 0;
  compScore = 0;
  ypoints.innerText = userScore;
  cpoints.innerText = compScore;
  winningmsg.style.backgroundColor = "black";
  msg.innerText = "Pick Your Move";
});
