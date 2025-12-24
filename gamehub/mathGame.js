let num1 = document.querySelector('#num1');
let num2 = document.querySelector('#num2');
let op = document.querySelector('#op');
let options = document.getElementsByClassName('option');
let score = 0;
let timer = document.querySelector('#timer');
let countDown;
let answer;
let onScScore = document.querySelector('#score');

function startTimer(){
    clearInterval(countDown);
    let i = 30;
    timer.textContent = i;

    countDown = setInterval(()=>{
        if(i < 0){
            stopTimer();
            alert("Game over! Your score is: " + score);
        } else {
            timer.textContent = i;
            i--;
        }
    },1000);
}

function stopTimer(){
    clearInterval(countDown);
    for(let i = 0; i < 4; i++){
        options[i].disabled = true;
    }
}

function generateRandom(){
    return Math.floor(Math.random() * 10);
}

function generateOperator(){
    let ops = ['+','-','*','/'];
    return ops[Math.floor(Math.random()*4)];
}

function generateAnsPosition(){
    return Math.floor(Math.random()*4);
}

function game(){
    let m = generateRandom();
    let operator = generateOperator();
    let n = generateRandom();

    if(operator === '/' && n === 0){
        n = generateRandom() + 1;
    }

    num1.textContent = m;
    num2.textContent = n;
    op.textContent = operator;

    switch(operator){
        case '+': answer = m + n; break;
        case '-': answer = m - n; break;
        case '*': answer = m * n; break;
        case '/': answer = (m / n).toFixed(1); break;
    }

    let ansPosition = generateAnsPosition();
    options[ansPosition].textContent = answer;

    for(let i = 0; i < 4; i++){
        if(i !== ansPosition){
            options[i].textContent = generateRandom();
        }
        options[i].style.backgroundColor = '';
        options[i].disabled = false;
    }
}

function startGame(){
    score = 0;
    onScScore.textContent = score;
    startTimer();
    game();

    for(let i = 0; i < 4; i++){
        options[i].onclick = () => {
            if(parseInt(timer.textContent) < 0) return;

            if(options[i].textContent == answer){
                options[i].style.backgroundColor = 'green';
                score++;
                onScScore.textContent = score;

                for(let j = 0; j < 4; j++){
                    options[j].disabled = true;
                }

                setTimeout(game, 500);
            } else {
                options[i].style.backgroundColor = 'red';
            }
        };
    }
}
