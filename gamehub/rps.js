let choices=["Rock🪨","Scissors✂️","Paper📄"];
var score =0
var count=0
var computerScore = 0
let displayresultuser = document.querySelector('#score-result');
let displayresultcomputer = document.querySelector('#computer-score-result');
let result = document.querySelector('.result');
let finalResult = document.querySelector("#final-result");
let mainContainer = document.querySelector("#main-container");

function getComputerChoice(){
    let x = Math.floor(Math.random()*3);
    return  choices[x];
}
let counter = document.querySelector('#counter');
let countDown;
function startTimer(){
    let i =9;
    counter.textContent = 0;
    countDown=setInterval(()=>{
        counter.textContent = i--;
        if(i<0){
            clearInterval(countDown);
            finalResult.textContent = "You ran out of time to think, try again!";
            mainContainer.style.opacity = "0.5";
            finalResult.style.display = "block";
            finalResult.style.opacity = "1";

            setTimeout(() => {
                finalResult.style.display = "none";
                finalResult.style.opacity = "0";
                mainContainer.style.opacity = "1";
            }, 5000);

            score = 0;
            count = 0;
            computerScore = 0;
            displayresultuser.textContent=score;
            displayresultcomputer.textContent=computerScore;
            result.textContent="";
            disableOptions();

        }
    },1000);
}

startTimer();
function stopTimer(){
    clearInterval(countDown);
    counter.textContent=0;
}


function disableOptions() {
      document.querySelectorAll(".options").forEach(btn => {
        btn.setAttribute("disabled", "true");
      });
}


function enableOptions() {
    score = 0;
    count = 0;
    computerScore = 0;
    displayresultuser.textContent=score;
    displayresultcomputer.textContent=computerScore;
    result.textContent="";
    document.querySelectorAll(".options").forEach(btn => {
    btn.removeAttribute("disabled"); 
    });
    startTimer();
}


function decisionMaking(value){

    stopTimer();
    let Userwins = '<h2>You win</h2>';
    let computerwins = '<h2>Computer wins</h2>';
    let draw = '<h2>Its a draw</h2>';
    let computer= getComputerChoice();
    let computerChoice = document.querySelector('#computer-div');
    let userChoice = document.querySelector('#user-div');
    computerChoice.textContent = computer;
    userChoice.textContent = value;
    let buttonsSelected = document.querySelector('.options');
    
    if(value == computer){
        result.innerHTML=draw;
        count++;
        startTimer();
    }
    else if((computer == "Rock🪨" && value == "Paper📄") || (computer == "Paper📄" && value =="Scissors✂️") || (computer =="Scissors✂️" && value =="Rock🪨")){
        result.innerHTML=Userwins;
        score++;
        count++;
        displayresultuser.textContent=score;
        startTimer();
    }
    else{
        result.innerHTML=computerwins;
        computerScore++;
        count++;
        displayresultcomputer.textContent=computerScore;
        startTimer();
    }
    if(count==5){
        stopTimer();
        if(score==computerScore){
            finalResult.textContent = "Final result: It's a draw";
            mainContainer.style.opacity = "0.5";
            finalResult.style.display = "block";
            finalResult.style.opacity = "1";

            setTimeout(() => {
                finalResult.style.display = "none";
                finalResult.style.opacity = "0";
                mainContainer.style.opacity = "1";
            }, 5000);

        }
        else if(score>computerScore){
            finalResult.textContent = "Final result: Congratulations, you win, Play again";
            mainContainer.style.opacity = "0.5";
            finalResult.style.display = "block";
            finalResult.style.opacity = "1";

            setTimeout(() => {
                finalResult.style.display = "none";
                finalResult.style.opacity = "0";
                mainContainer.style.opacity = "1";
            }, 5000);
        }
        else{
            finalResult.textContent = "Final result: Bad luck! You lose, try again!";
            mainContainer.style.opacity = "0.5";
            finalResult.style.display = "block";
            finalResult.style.opacity = "1";

            setTimeout(() => {
                finalResult.style.display = "none";
                finalResult.style.opacity = "0";
                mainContainer.style.opacity = "1";
            }, 5000);
        }
        score = 0;
        count = 0;
        computerScore = 0;
        displayresultuser.textContent=score;
        displayresultcomputer.textContent=computerScore;
        result.textContent="";
        disableOptions();
    }
}