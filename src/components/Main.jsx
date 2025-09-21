import "../assets/css/main.css";
import { languages } from "../../data/languages";
import InbuiltKeybaord from "./Keyboard";
import { useState } from "react";
import Confetti from "react-confetti";
import { getFarewellText, generateWords } from "../../data/utils";

export default function MainContent() {
  const [currentWord, setCurrentWord] = useState(() => generateWords());
  const [guessLetters, setGuessedLetters] = useState([]);
  const [wrongLetters, setWrongLetters] = useState([]);
  const [wrongGuess, setWrongGuess] = useState(0);
  const [count, setCount] = useState(8);

  const isGameWon = currentWord
    .split("")
    .every((letter) => guessLetters.includes(letter));
  const isGameLost = count === 0;
  const isGameOver = isGameWon || isGameLost;
  // Determine game state : win || lost
  const gameState = isGameOver ? isGameWon : isGameLost;

  const layout = {
    default: ["abcdefghijklmnopqrstuvwxyz"],
  };

  const word = currentWord.split("").map((item, index) => (
    <span key={index} className="words">
      {guessLetters.includes(item) ? item : "_"}
    </span>
  ));

  const keyboard = layout.default.map((item, index) => (
    <div key={index} className="keyboardContainer">
      {item.split("").map((letter) => (
        <InbuiltKeybaord
          key={letter}
          letter={letter.toUpperCase()}
          handleClick={() => handleClick(letter)}
          guessLetters={guessLetters.includes(letter)}
          wrongLetters={wrongLetters.includes(letter)}
          isGameOver={isGameOver}
        />
      ))}
    </div>
  ));

  const langName = languages.slice(0, wrongGuess).map((lang) => lang.name);
  console.log(langName);

  function refreshGame() {
    if (isGameOver) {
      setCount(8);
      setCurrentWord(generateWords());
      setGuessedLetters([]);
      setWrongLetters([]);
      setWrongGuess(0);
    }
  }

  function handleClick(index) {
    const look = currentWord.split("").map((item) => item);

    try {
      if (look.includes(index)) {
        setGuessedLetters((prev) =>
          prev.includes(index) ? prev : [...prev, index]
        );
      } else {
        setWrongLetters((prev) =>
          prev.includes(index) ? prev : [...prev, index]
        );

        setWrongGuess((prev) => {
          if (prev < languages.length - 1) {
            return prev + 1;
          }
          return prev;
        });

        setCount((prev) => {
          if (prev > 0) {
            return prev - 1;
          }
          return 0;
        });
      }
    } catch (error) {
      console.error("Error", error);
    }
  }
  const fillWords = isGameLost ? currentWord : null;

  console.log(fillWords);

  return (
    <main className="mainContent">
      <header>
        <h2>Assembly: Endgame</h2>

        <p className="gameInstruction">
          Guess the word with {count} attempts to keep the programming world
          safe from Assembly?
        </p>
      </header>
      {isGameWon && <Confetti recycle={false} numberOfPieces={1000} />}
      <div aria-live="polite" role="status" className="resultContainer">
        {gameState ? (
          <div className="gameWon">
            {" "}
            <p>Game Won!</p>
            <p>Well done</p>
          </div>
        ) : (
          <div className="gameLost" style={{ opacity: isGameOver ? "1" : "0" }}>
            <p>Game Over!</p>
            <p>
              You better start learning {languages[languages.length - 1].name}
            </p>
          </div>
        )}
      </div>
      {/* Display farewell message to the eliminated language */}

      <p className="fareWell">
        {wrongGuess ? getFarewellText(languages[wrongGuess - 1].name) : null}
      </p>

      {/* Displays the list of languages */}
      <div className="language">
        {languages.map((lang, i) => (
          <p
            key={i}
            className={i < wrongGuess ? "eliminate" : "progLan"}
            style={{ background: lang.backgroundColor, color: lang.color }}
          >
            {" "}
            {lang.name}
          </p>
        ))}
      </div>

      {isGameLost ? (
        <div className="randWords">
          {currentWord.split("").map((item, i) => (
            <span key={i} className="words redTag">
              {item}
            </span>
          ))}
        </div>
      ) : (
        <div className="randWords">{word}</div>
      )}
      <div className="sr-only" aria-live="polite" role="status">
        {" "}
        <p>
          {guessLetters.includes(currentWord)
            ? `correct ${word}`
            : `Wrong ${word} not in the word`}
        </p>
        <p>
          {" "}
          Current Word:{" "}
          {currentWord
            .split("")
            .map((letter) =>
              guessLetters.includes(letter) ? letter + "." : "blank."
            )
            .join(" ")}
        </p>
      </div>
      <div>{keyboard}</div>
      {/* New game button */}
      {isGameOver && (
        <button className="newGame" onClick={() => refreshGame()}>
          New Game
        </button>
      )}
    </main>
  );
}
{
  /*  <div className="keyboardContainer">
        <button>
          <Keyboard layout={layout} />
        </button>
      </div> */
}
