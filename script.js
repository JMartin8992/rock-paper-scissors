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

    console.log("You have clicked the ROCK COMPUTER PICKED: " + computerChoice);
});
scissorBtn.addEventListener("click", function(){
    console.log("You have clicked the choice");
});

paperBtn.addEventListener("click", function(){
    console.log("You have clicked the choice");
});

function playAround(userChoice){
    let randomNumber = Math.floor(Math.random() * 3);
    let computerChoice = choice[randomNumber];
}

// if(randomNumber === 0) {
    
//     console.log(choice[0]);
// }
// else if(randomNumber === 1){
//     console.log(choice[1]);
// }
// else {
//     console.log(choice[2]);
// }