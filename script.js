
let targetVolume = 50;
let score = 0;
let gameInterval; 
let gameTimeout;  
let timeLeft = 10;
let countdownInterval; // This will hold our 1-second ticking clock

const retryBtn = document.getElementById('retry-btn');
const liveTimerText = document.getElementById('live-timer-text');
const timeDisplay = document.getElementById('time-display');
const slider = document.getElementById('volume-slider');
const targetDisplay = document.getElementById('target-display');
const startBtn = document.getElementById('start-btn');
const board = document.getElementById('game-board');
const cells = document.querySelectorAll('.cell');
const resultArea = document.getElementById('result-area');
const liveScoreText = document.getElementById('live-score-text');
const liveScoreNumber = document.getElementById('live-score-number');

slider.addEventListener('input', function(event) {
    targetVolume=event.target.value;
    targetDisplay.textContent=targetVolume;
});



startBtn.addEventListener('click', function() {
    startBtn.classList.add('hidden');
    board.classList.remove('hidden');
    
    score = 0;
    liveScoreText.classList.remove('hidden');
    liveTimerText.classList.remove('hidden');
    timeLeft = 10;
    timeDisplay.textContent = timeLeft;
    countdownInterval = setInterval(function() {
    timeLeft = timeLeft - 1;
    timeDisplay.textContent = timeLeft;
    }, 1000);
  
    gameInterval = setInterval(spawnMole, 750);

    gameTimeout = setTimeout(endGame, 10000);
});



cells.forEach(function(cell) {
    cell.addEventListener('click', function(){
        if (cell.classList.contains('mole')) {
            score=score+1;
            cell.classList.remove('mole')
            liveScoreNumber.textContent = score;
        }
});
});


function spawnMole() {
    cells.forEach(function(cell) {
        cell.classList.remove('mole');
    });
    let randomIndex = Math.floor(Math.random() * 9);
    cells[randomIndex].classList.add('mole');  
}



function endGame() {
    clearInterval(gameInterval);
    clearInterval(countdownInterval);
    board.classList.add('hidden');
    liveScoreText.classList.add('hidden');
    liveTimerText.classList.add('hidden');
    resultArea.classList.remove('hidden');
    
    let errorMargin = 65 - (score * 5);
    if (errorMargin < 0) {
    errorMargin = 0;
    }

    let finalVolume;
    if (parseInt(targetVolume)<=50) {
        finalVolume = parseInt(targetVolume) + (1-(Math.random())**2)*errorMargin; 
    } else {
        finalVolume = parseInt(targetVolume) - (1-(Math.random())**2)*errorMargin; 
    }
    finalVolume=Math.round(finalVolume)
    if (finalVolume > 100) {
        finalVolume = 100;
    }
    if (finalVolume < 0) {
        finalVolume = 0;
    }

    document.getElementById('score-display').textContent = score;
    document.getElementById('final-volume').textContent = finalVolume;
    }


retryBtn.addEventListener('click', function() {
  
  
  resultArea.classList.add('hidden');
  
  
  startBtn.classList.remove('hidden');
  
  
  score = 0;
  
  
  liveScoreNumber.textContent = score;
  timeDisplay.textContent = "10";
  
});