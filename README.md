# Tic Tac Toe

A responsive browser-based Tic Tac Toe game built with HTML, CSS, and JavaScript.

## How to run

1. Open `landing.html` in a browser.
2. Click **Let's Get Started**.
3. Choose who plays first: **X** or **O**.
4. Play the game on the 3×3 grid.

## Features

- Landing page with game description and first-player selection
- Game board with click-to-fill support for X and O
- Win/draw detection using predefined winning patterns
- Result overlay when the game ends
- `Reset` preserves the initial first-player choice
- `New Game` returns to the landing selection screen

## Files

- `landing.html` — landing page and first-player selection UI
- `index.html` — game board page and result overlay
- `style.css` — shared styling for both pages
- `script.js` — game logic, turn state, winner detection, and navigation

## Notes

- The selected first player is stored in `localStorage`, so the board uses the same starter choice on reset.
- New games always return the player to the landing choice screen.
