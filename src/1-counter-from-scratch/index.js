const buttonIncrement = document.querySelector('#increment');
const count = document.querySelector('#count');
const reset = document.querySelector('#reset');
const timer = document.querySelector('#timer');
const highscore = document.querySelector('#highscore');

let inCount = 0;
let isGameRunning;
let secTimer = 0;

const startGame = () => {
    setTimeout(() => {
    }, 10000);
    isGameRunning = false;
}

buttonIncrement.addEventListener('click', () => {
    isGameRunning = true;
    if (isGameRunning) {
        inCount += 1;
        count.textContent = inCount;
    }
    startGame();
});

reset.addEventListener('click', () => {
    inCount = 0;
    count.textContent = 0;
    isGameRunning = false;

});
