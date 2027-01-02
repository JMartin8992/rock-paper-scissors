let scoreBoard = document.getElementById("scoreBoard");
let humanScore = document.getElementById("humanScore");
let computerScore = document.getElementById("computerScore");
let choices = document.getElementById("choices");
let rockBtn = document.getElementById("rockBtn");
let scissorBtn = document.getElementById("scissorBtn");
let paperBtn = document.getElementById("paperBtn");
let resultsPanel = document.getElementById("resultsPanel");
let resetBtn = document.getElementById("resetBtn");
let resultsParagraph = document.getElementById("resultsParagraph");
let resultsHeader = document.getElementById("resultsHeader");
resultsParagraph.textContent = "";
resultsHeader.textContent = "";
resultsHeader.style.backgroundColor = "rgb(179, 177, 177)"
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


//humanScore.textContent = "";
//computerScore.textContent = "";
let scoreHuman = 0;
let scoreComputer = 0

function playRound(userChoice){
    let randomNumber = Math.floor(Math.random() * 3);
    let computerChoice = choice[randomNumber];

    if(userChoice === computerChoice){
        resultsHeader.textContent = "DRAW";
        resultsHeader.style.backgroundColor = "blue";
    }
    else if((userChoice === "ROCK" && computerChoice === "SCISSORS") || (userChoice === "PAPER" && computerChoice === "SCISSORS") || (userChoice === "SCISSORS" && computerChoice === "ROCK")) {
        resultsHeader.textContent = "You win!";
        resultsParagraph.textContent = "You have clicked " + userChoice + ", Computer picked: " + computerChoice;
        resultsHeader.style.backgroundColor = " rgb(43, 245, 43)";
        scoreHuman++;
        humanScore.textContent = "You: " + scoreHuman;
    }
    else {
        resultsHeader.textContent = "You lose, Computer wins";
        resultsHeader.style.backgroundColor = "red";
        scoreComputer++;
        computerScore.textContent = "Computer: " + scoreComputer;
    }
}

resetBtn.addEventListener("click", function(){
    scoreHuman = 0;
    scoreComputer = 0;
    humanScore.textContent = "You: " + scoreHuman;
    computerScore.textContent = "Computer: " + scoreComputer;
    resultsParagraph.textContent = "";
    resultsHeader.textContent = "";
    resultsHeader.style.backgroundColor = "";
})
