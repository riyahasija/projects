let timer = document.querySelector('#time');
let countDown;

let words = [
  'pizza','cakes','robot','chocos','speed','times','drink','fruit',
  'scarf','brown','phone','orange','yellow','blue','green','chair',
  'table','rabbit','charge','farms','bitter','butter','pencil',
  'clips','first'
];

let displayString = '';
let randomText = document.querySelector('#random-words');
let wpm = document.querySelector('#wpm');
let inputString = document.querySelector('#input-area');

function startTimer(){
    stopTimer();
    let i = 30;
    timer.textContent = i;

    countDown = setInterval(() => {
        i--;
        timer.textContent = i;

        if (i <= 0) {
            clearInterval(countDown);
            inputString.disabled = true;
            calculateWPM();   
        }
    }, 1000);
}

function stopTimer(){
    clearInterval(countDown);
}

function stringGenerator() {
    displayString = '';
    for (let i = 0; i < 45; i++) {
        let randomIndex = Math.floor(Math.random() * words.length);
        displayString += words[randomIndex] + ' ';
    }
    randomText.textContent = displayString.trim();
}

function calculateWPM() {
    let typed = inputString.value;
    let correctChars = 0;

    for (let i = 0; i < typed.length; i++) {
        if (typed[i] === displayString[i]) {
            correctChars++;
        }
    }

    let wordsPerMin = Math.floor((correctChars / 5) * 2);
    wpm.textContent = wordsPerMin;
}

function startTyping(){
    startTimer();
    stringGenerator();
    inputString.disabled = false;
    inputString.value = '';
    wpm.textContent = 0;
}
