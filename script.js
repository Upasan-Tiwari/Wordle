const letterTiles = document.querySelectorAll('.scoreboard-letter');
let index = 0;


function makeUserWord() {
    let userWord = '';
    for (let i = index - 5; i < index; i++) {
        userWord += letterTiles[i].textContent;
    }
    return userWord;
}
async function init() {
    let word = await wordOfTheDay();
    document.addEventListener('keydown', (event) => {
        if (/^[a-z]$/i.test(event.key) && index < letterTiles.length) {
            letterTiles[index].textContent = event.key.toUpperCase();
            index++;
        } else if (event.key === 'Backspace' && index > 0) {
            index--;
            letterTiles[index].textContent = '';
        } else if (event.key === 'Enter') {
            if (index > 0 && index % 5 === 0) {
                if ((makeUserWord().toLowerCase() == word)) {
                    alert("You Win");
                } else {
                    alert("You Loose");
                }
            } else if (index > 0 && index % 5 !== 0) {
                alert("Enter a complete word");
            }
        }
    });
}

init();

async function wordOfTheDay() {
    let wordDay = '';
    const promise = await fetch(' https://words.dev-apis.com/word-of-the-day');
    wordDay = await promise.json();
    return (wordDay.word);
}

