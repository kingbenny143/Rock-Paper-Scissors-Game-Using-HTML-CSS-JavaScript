const rockbtn = document.querySelector("#rock");
const paperbtn = document.querySelector("#paper");
const scissorsbtn = document.querySelector("#scissors");
const userScore = document.querySelector("#userScore")
const compScore = document.querySelector("#compScore");
const gamebtn = document.querySelector("#game");
const result = document.querySelector("#result");   

let userScoreValue = 0;
let compScoreValue = 0;

rockbtn.addEventListener("click", () => {
    playGame("rock");
});

paperbtn.addEventListener("click", () => {
    playGame("paper");
});

scissorsbtn.addEventListener("click", () => {
    playGame("scissors");
});

const compChoiceGenerator = () => {
    let choice = ["rock", "paper" , "scissors"];
    const indx = Math.floor(Math.random() * 3);
    
    return choice[indx];
}

const updateScore = () => {

    userScore.innerText =
      `User: ${userScoreValue}`;

    compScore.innerText =
      `Computer: ${compScoreValue}`;

};

const showResult = (message) => {

    result.innerText = message;

};

const playGame = (userChoice) => {
    const compChoice = compChoiceGenerator();
    
    if(userChoice === compChoice){
        showResult("Draw");
    }
    else if(userChoice === "rock" && compChoice === "paper"){
        showResult(`You lose ${compChoice} beats your ${userChoice}`);
        compScoreValue++;
        updateScore();
        
    }
    else if(userChoice  === "rock" && compChoice === "scissors"){
        showResult(`you won! your ${userChoice} beats ${compChoice}`);
        userScoreValue++;
        updateScore();
        
    }
    else if(userChoice === "paper" && compChoice === "rock"){
        showResult(`you won! your ${userChoice} beats ${compChoice}`);
        userScoreValue++;
        updateScore();
        
    }
    else if(userChoice === "paper" && compChoice === "scissors"){
        showResult(`You lose ${compChoice} beats your ${userChoice}`);
        compScoreValue++;
        updateScore();
    }
    else if(userChoice === "scissors" && compChoice === "paper"){
        showResult(`you won! your ${userChoice} beats ${compChoice}`);
        userScoreValue++;
        updateScore();
        
    }
    else if(userChoice === "scissors" && compChoice === "rock"){
        showResult(`You lose ${compChoice} beats your ${userChoice}`);
        compScoreValue++;
        updateScore();
    }
};




