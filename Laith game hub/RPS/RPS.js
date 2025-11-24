let userScore = 0;
let computerScore = 0;
let gameActive = true 

const userScore_span = document.getElementById("user-score");
const computerScore_span = document.getElementById("computer-score");
const scoreBoard_div = document.querySelector(".score-board");
const result_p = document.querySelector(".result > p");

const rock_div = document.getElementById("r");
const paper_div = document.getElementById("p");
const scissor_div = document.getElementById("s");

function getComputerChoice() {
    const choices = ['r', 'p', 's'];
    const randomNumber = Math.floor(Math.random() * 3);
    return choices[randomNumber];
}

function convertToWord(letter){
    if(letter === "r") return "Rock"
    if(letter === "p") return "paper"
    return "scissors"
}



function Win(userChoice,computerChoice){
   userScore++;
   userScore_span.innerHTML= userScore;
   computerScore_span.innerHTML = computerScore;

   const smallUserWord = "User".fontsize(3).sub();
   const smallCompWord = "comp".fontsize(3).sub();
   const userChoice_div = document.getElementById(userChoice)

   result_p.innerHTML = `${convertToWord(userChoice)}${smallUserWord} beats  ${convertToWord(computerChoice)}${smallCompWord}  you win`
   
   result_p.classList.add("text-green")
    setTimeout(function(){
        result_p.classList.remove("text-green");
    }, 1000);

   userChoice_div.classList.add("green-glow")
   setTimeout(function(){userChoice_div.classList.remove("green-glow")},1000)
}


function Lose(userChoice,computerChoice){
        computerScore++;
        userScore_span.innerHTML= userScore;
        computerScore_span.innerHTML = computerScore;

        const smallUserWord = "User".fontsize(3).sub();
        const smallCompWord = "comp".fontsize(3).sub();
        const userChoice_div = document.getElementById(userChoice)

        result_p.innerHTML = `${convertToWord(userChoice)}${smallUserWord} loses to  ${convertToWord(computerChoice)}${smallCompWord}  you lost`

            result_p.classList.add("text-red");
        setTimeout(function(){
            result_p.classList.remove("text-red");
        }, 1000);

        userChoice_div.classList.add("red-glow")
        setTimeout(function(){userChoice_div.classList.remove("red-glow")},1000)
}


function Draw(userChoice,computerChoice){
    const smallUserWord = "User".fontsize(3).sub();
    const smallCompWord = "comp".fontsize(3).sub();
    const userChoice_div = document.getElementById(userChoice)

    result_p.innerHTML = ` it's a Drawww `.fontsize(25) 

     result_p.classList.add("text-gray");
    setTimeout(function(){
        result_p.classList.remove("text-gray");
    }, 1000);

    userChoice_div.classList.add("gray-glow")
    setTimeout(function(){userChoice_div.classList.remove("gray-glow")},1000)
}

function endGame(winner){
    gameActive = false;
    const overly = document.getElementById("overly")
    const winnerMessage = document.getElementById("winner-message")

    if(winner === "user"){
        winnerMessage.innerHTML="🎉 You won the game!"
    }
        else{
        winnerMessage.innerHTML="💀 Computer won the game!"
        }
        overly.style.display= "flex"

}


function checkWinner(){
    if(userScore === 3){
        endGame("user")
    }else if(computerScore === 3){
        endGame("computer")
    }
}


function game(userChoice) {
    if(!gameActive) return;

    const computerChoice = getComputerChoice();
     switch(userChoice + computerChoice){
        case "rs":
        case "pr":
        case "sp":     
        Win(userChoice,computerChoice);
        break;    
        case "rp":
        case "sr":
        case "ps":   
        Lose(userChoice,computerChoice);  
        break;    
        case "rr":
        case "pp":
        case "ss":   
        Draw(userChoice,computerChoice );  
        break; 
     }
     checkWinner()
}


function main() {
    rock_div.addEventListener("click", function () {
        game("r");
    });

    paper_div.addEventListener("click", function () {
        game("p");
    });

    scissor_div.addEventListener("click", function () {
        game("s");
    });
}

main();



document.getElementById("restart-button").addEventListener("click", function () {
    userScore = 0;
    computerScore = 0;

    userScore_span.innerHTML = "0";
    computerScore_span.innerHTML = "0";

    result_p.innerHTML = "Make your move";
    result_p.classList.remove("text-green", "text-red", "text-gray");
    gameActive = true;

    document.getElementById("overly").style.display = "none";
});
