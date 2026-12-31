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
        playRound(userChoice);
});
scissorBtn.addEventListener("click", function(){
    playRound(userChoice);
});

paperBtn.addEventListener("click", function(){
    playRound(userChoice);
});

function playRound(userChoice){
    let randomNumber = Math.floor(Math.random() * 3);
    let computerChoice = choice[randomNumber];

    if(userChoice === rockBtn) {
        console.log("You have clicked the ROCK Computer picked: " + computerChoice);
    }
    else if(userChoice === paperBtn){
        console.log("You have clicked the PAPER Computer picked: " + computerChoice);
    }
    else {
        console.log("You have clicked the SCISSOR Computer picked: " + computerChoice);
    }
}
