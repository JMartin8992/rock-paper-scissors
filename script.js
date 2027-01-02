let scoreBoard = document.getElementById("scoreBoard");
let humanScore = document.getElementById("humanScore");
let computerScore = document.getElementById("computerScore");
let choices = document.getElementById("choices");
let rockBtn = document.getElementById("rockBtn");
let scissorBtn = document.getElementById("scissorBtn");
let paperBtn = document.getElementById("paperBtn");
let resultsPanel = document.getElementById("resultsPanel");
let resetBtn = document.getElementById("resetBtn");

const choice = ["ROCK", "PAPER", "SCISSORS"];

rockBtn.addEventListener("click", function(){
        playRound("ROCK");
});
scissorBtn.addEventListener("click", function(){
    playRound("SCISSORS");
});

paperBtn.addEventListener("click", function(){
    playRound("PAPER");
});

function playRound(userChoice){
    let randomNumber = Math.floor(Math.random() * 3);
    let computerChoice = choice[randomNumber];

    // if(choice[randomNumber] === 0) {
    //     console.log("You have clicked " + userChoice + ", Computer picked: " + computerChoice);
    // }
    // else if(choice[randomNumber] === 1){
    //     console.log("You have clicked " + userChoice + ", Computer picked: " + computerChoice);
    // }
    // else {
          console.log("You have clicked " + userChoice + ", Computer picked: " + computerChoice);
    // }
}
