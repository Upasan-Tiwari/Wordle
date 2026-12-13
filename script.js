const letterTiles = document.querySelectorAll('.scoreboard-letter');
let index = 0;
let firstEditableIndex = 0;
let gameWon = false;

// After user presses Enter this function is called and it makes the world entered by the user
function makeUserWord() {
    let userWord = '';
    for (let i = index - 5; i < index; i++) {
        userWord += letterTiles[i].textContent;
    }
    return userWord;
}

// This function is first called 
// It listens to the key press event and then takes the value of key pressed.
// And it display it in the user screen
async function init() {
    let word = await wordOfTheDay(); // Here the function is called which makes the API call and get the word of the day. This process happens at the beginning as soon as user loads the page.
    document.addEventListener('keydown', (event) => { // here is a event listener
        if (gameWon) {
            return;
        }
        // here are the conditions:
        // If normal key is pressed it is displayed in the screen and it prevents any other key from being pressed
        if (/^[a-z]$/i.test(event.key) && index < letterTiles.length) {
            letterTiles[index].textContent = event.key.toUpperCase();
            index++;
        } else if (event.key === 'Backspace' && index > firstEditableIndex) { // Condition for the backspace key
            index--;
            letterTiles[index].textContent = '';
        } else if (event.key === 'Enter') { // condition for the enter key
            if (index > 0 && index % 5 === 0) { // if entire row is filled then only it checks for the correct word 
                if ((makeUserWord().toLowerCase() == word)) { // Condition if the word is right
                    gameWon = true;
                    alert("You Win!");
                    for (let i = index - 1; i >= index - 5; i--) {
                        letterTiles[i].classList.add('correct');
                    }
                    document.querySelector('.heading').classList.add('winner');

                } else { // Condition if the word is wrong
                    wordCheck();
                }
            } else if (index > 0 && index % 5 !== 0) { // If user presses enter before filling a row completely
                alert("Enter a complete word");
            }
        }
    });
}

init();


// Function that makes API call and gets the word of the day and returns it
async function wordOfTheDay() {
    let wordDay = '';
    let spiral = document.querySelector('.info-bar');
    spiral.classList.remove('hidden');
    const promise = await fetch(' https://words.dev-apis.com/word-of-the-day');
    wordDay = await promise.json();
    spiral.classList.add('hidden');
    return (wordDay.word);
}

async function validateWord() {
    const res = await fetch("https://words.dev-apis.com/validate-word", {
        method: "POST",
        body: JSON.stringify({ word: makeUserWord() }),
    });
    let response = await res.json();
    return response;
}

async function wordCheck() {
    let response = await validateWord();
    if (response.validWord == false) {
        for (let i = index - 1; i >= index - 5; i--) {
            letterTiles[i].classList.add('invalid');
        }
        alert("Enter a valid word");
    } else { // this else condition is AI used rest done by myself
        firstEditableIndex = index;
        let correctWord = (await wordOfTheDay()).toLowerCase();
        let userword = makeUserWord().toLowerCase();
        let rowStart = index - 5;
        let remainingLetters = correctWord.split('');

        for (let position = 0; position < 5; position++) {
            if (userword[position] === correctWord[position]) {
                letterTiles[rowStart + position].classList.add('correct');
                remainingLetters[position] = '';
            }
        }

        for (let position = 0; position < 5; position++) {
            if (userword[position] === correctWord[position]) {
                continue;
            }

            let matchingPosition = remainingLetters.indexOf(userword[position]);
            if (matchingPosition !== -1) {
                letterTiles[rowStart + position].classList.add('close');
                remainingLetters[matchingPosition] = '';
            } else {
                letterTiles[rowStart + position].classList.add('wrong');
            }
        }
    }
}
