import "../assets/css/keyboard.css";
import clsx from "clsx";

export default function InbuiltKeybaord({
  letter,
  handleClick,
  guessLetters,
  wrongLetters,
  isGameOver,
}) {
  return (
    <button
      className={clsx(
        "letters",
        guessLetters && "correct",
        wrongLetters && "wrong"
      )}
      onClick={handleClick}
      disabled={isGameOver}
    >
      {letter}
    </button>
  );
}
