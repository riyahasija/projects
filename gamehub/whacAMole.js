const hammer = document.getElementById("hammer-cursor");
let btn = document.querySelector('#start-btn');
btn.addEventListener('click', () => game());

let timer = document.querySelector('#time');
let moles = document.getElementsByClassName('mole');
let score = 0;
let mole;
let onSrScore = document.querySelector('#score');
let countDown;
let moleCountDown;

document.addEventListener("mousemove", (e) => {
  hammer.style.left = e.pageX + "px";
  hammer.style.top = e.pageY + "px";
});

function startTimer() {
  stopTimer();
  let i = 30;
  timer.textContent = i;

  countDown = setInterval(() => {
    i--;
    timer.textContent = i;
    if (i < 0) {
      clearInterval(countDown);
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(countDown);
}

function moleSelector() {
  return Math.floor(Math.random() * 9);
}

function game() {
  clearInterval(moleCountDown); 
  startTimer();

  score = 0;
  onSrScore.textContent = score;

  moleCountDown = setInterval(() => {

    if (parseInt(timer.textContent) <= 0) {
      stopTimer();
      alert("Game over, your score is: " + score);

      score = 0;
      onSrScore.textContent = score;

      for (let m of moles) {
        m.style.display = 'none';
        m.removeEventListener('click', hitMole);
      }

      clearInterval(moleCountDown);
    } 
    else {
      for (let m of moles) {
        m.style.display = 'none';
        m.removeEventListener('click', hitMole);
      }

      let moleNo = moleSelector();
      mole = moles[moleNo];
      mole.style.display = 'block';
      mole.addEventListener('click', hitMole);
    }

  }, 2000);
}


function hitMole() {
  score++;
  onSrScore.textContent = score;
  mole.style.display = 'none';
  mole.removeEventListener('click', hitMole);
}
