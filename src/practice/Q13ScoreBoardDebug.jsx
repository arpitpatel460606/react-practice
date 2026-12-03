// Q13. Debug the score board   [HARD | ANALYZE]
// Topics: State updates, Updater functions, Event handlers, Lists with keys
//
// The ScoreBoard below RUNS, but it has 6 bugs.
// Run it, click every button, and compare what you see with the EXPECTED BEHAVIOUR.
//
// TASK:
// 1. Find and fix all 6 bugs. Keep the same variable and function names.
// 2. Above each line you fix, write a comment:
//      // FIX <n>: <what was wrong and why>
//
// EXPECTED BEHAVIOUR:
//   a) "+5" adds 5 to the score and adds an entry "+5" to the history list.
//   b) "Bonus +3" adds 3 to the score. It must keep using addOnePoint()
//      three times (do not change it to a single setScore(score + 3)).
//      It adds ONE entry "+3 (bonus)" to the history.
//   c) The history list updates on screen immediately after every click.
//   d) "Reset" sets the score to 0 AND empties the history.
//   e) "High score!" shows when score is 20 or more.
//   f) There are no warnings in the browser console.
//
// HINTS:
//   * What does onClick pass to the function you give it?
//   * What does score hold when setScore is called 3 times in one click?
//   * Does React re-render if you give it the SAME array back?
//   * The history can contain the same text twice ("+5", "+5"). What can be the key?

import { useState } from "react";

function ScoreBoardDebug() {
  const [score, setScore] = useState(0);
  const [history, setHistory] = useState([]);

  function addPoints(points) {
    setScore(score + points);
    history.push("+" + points);
    setHistory(history);
  }

  function addOnePoint() {
    setScore(score + 1);
  }

  function addBonus() {
    addOnePoint();
    addOnePoint();
    addOnePoint();
    setHistory([...history, "+3 (bonus)"]);
  }

  function reset() {
    setScore(0);
  }

  return (
    <div>
      <h3>Score: {score}</h3>
      <button onClick={addPoints}>+5</button>
      <button onClick={addBonus}>Bonus +3</button>
      <button onClick={reset}>Reset</button>

      {score > 20 && <p>High score!</p>}

      <ul>
        {history.map((entry) => (
          <li>{entry}</li>
        ))}
      </ul>
    </div>
  );
}

export default ScoreBoardDebug;
