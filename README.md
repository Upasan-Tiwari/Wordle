# Word Masters

A browser-based Wordle-style word guessing game built with HTML, CSS, and vanilla JavaScript.

## How to play

- Guess the hidden five-letter word in up to six rows.
- Type letters with your keyboard and press **Enter** to submit a complete guess.
- Press **Backspace** to edit the current row.
- Invalid dictionary words are rejected and marked with a red border flash. They can be edited without using a row.
- For a valid guess:
  - Green means the letter is in the correct position.
  - Gold means the letter appears in the answer, but in a different position.
  - Gray means the letter does not appear in the answer.
- Once a valid guess is submitted, that row cannot be edited. After solving the word, further keyboard input is ignored.

## Run locally

No dependencies or build step are required. Serve the project files from a local web server, then open the local address in your browser. For example, with Python installed:

```bash
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in your browser.

## APIs

The game uses the [Words API](https://words.dev-apis.com/) to retrieve the word of the day and validate submitted guesses. An internet connection is required to play.

## Project files

- `index.html` — game board and page structure.
- `style.css` — layout, tile colors, loading spinner, and winner animation.
- `script.js` — keyboard input, API requests, guess validation, and letter scoring.
