let scoreBoard = document.getElementById("scoreBoard");
let humanScore = document.getElementById("humanScore");
let computerScore = document.getElementById("computerScore");
let choices = document.getElementById("choices");
let rockBtn = document.getElementById("rockBtn");
let scissorBtn = document.getElementById("scissorBtn");
let paperBtn = document.getElementById("paperBtn");
let resultsPanel = document.getElementById("resultsPanel");
let resetBtn = document.getElementById("resetBtn");
let resultsParagraph = document.getElementById("resultsParagraphs");
let resultsHeader = document.getElementById("resultsHeader");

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
resultsParagraph.textContent = "";
resultsHeader.textContent = "";
function playRound(userChoice){
    let randomNumber = Math.floor(Math.random() * 3);
    let computerChoice = choice[randomNumber];

          console.log("You have clicked " + userChoice + ", Computer picked: " + computerChoice);
    
    if(userChoice === computerChoice){
        console.log("Draw");
    }
    else if((userChoice === "ROCK" && computerChoice === "SCISSORS") || (userChoice === "PAPER" && computerChoice === "SCISSORS") || (userChoice === "SCISSORS" && computerChoice === "ROCK")) {
        console.log("You win!");
    }
    else {
        console.log("Computer Win!!")
    }
}
