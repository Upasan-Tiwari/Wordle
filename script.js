const letterTiles = document.querySelectorAll('.scoreboard-letter');
let index = 0;

document.addEventListener('keydown', (event) => {
    if (/^[a-z]$/i.test(event.key) && index < letterTiles.length) {
        letterTiles[index].textContent = event.key.toUpperCase();
        index++;
    } else if (event.key === 'Backspace' && index > 0) {
        index--;
        letterTiles[index].textContent = '';
    }
});


