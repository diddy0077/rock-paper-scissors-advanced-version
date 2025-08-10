# Rock Paper Scissors Game

A simple Rock Paper Scissors game built with React and Vite. Play against the computer in a best-of-5 match, choose your difficulty, and race against the timer!

## Features

- **Best of 5 rounds**: First to win 3 rounds wins the match.
- **Difficulty levels**: Choose between Easy (random computer moves) and Hard (computer tries to counter your choice).
- **Countdown timer**: Make your move before time runs out, or the computer wins the round!
- **Scoreboard**: Track your wins, losses, and ties.
- **Game history**: See the results of each round.
- **Play again & clear history**: Easily restart the match or clear your game history.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or newer recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1. Clone the repository:
   ```sh
   git clone <your-repo-url>
   cd todo-list-app
   ```
2. Install dependencies:
   ```sh
   npm install
   ```

### Running the App

Start the development server:
```sh
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### Building for Production

```sh
npm run build
```

## Project Structure

```
todo-list-app/
  ├── src/
  │   ├── App.jsx         # Main game logic and UI
  │   ├── main.jsx        # Entry point
  │   ├── index.css       # Styles (TailwindCSS)
  │   └── assets/
  ├── index.html
  ├── package.json
  ├── vite.config.js
  └── README.md
```

## Customization

- Change styles in [`src/index.css`](src/index.css)
- Modify game logic in [`src/App.jsx`](src/App.jsx)

## License

MIT

---

Made with ❤️ using React + Vite by Daniel Udeh