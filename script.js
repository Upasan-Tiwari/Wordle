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
                    alert("You Win!");
                    for (let i = index - 1; i >= index - 5; i--) {
                        letterTiles[i].classList.add('correct');
                    }
                    document.querySelector('.heading').classList.add('winner');

                } else {
                    alert("Wrong Word");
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
    let spiral = document.querySelector('.info-bar');
    spiral.classList.remove('hidden');
    const promise = await fetch(' https://words.dev-apis.com/word-of-the-day');
    wordDay = await promise.json();
    spiral.classList.add('hidden');
    return (wordDay.word);
}

