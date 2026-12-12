const letterTiles = document.querySelectorAll('.scoreboard-letter');
let index = 0;
let worldOfTheDay = '';

document.addEventListener('keydown', (event) => {
    if (/^[a-z]$/i.test(event.key) && index < letterTiles.length) {
        letterTiles[index].textContent = event.key.toUpperCase();
        index++;
    } else if (event.key === 'Backspace' && index > 0) {
        index--;
        letterTiles[index].textContent = '';
    }
});


async function wordOfTheDay() {
    const promise = await fetch(' https://words.dev-apis.com/word-of-the-day');
    wordOfTheDay = await promise.json();
}

wordOfTheDay();

