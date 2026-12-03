// Q12. Quiz app   [HARD | APPLY]
// Topics: Several pieces of state working together, Event handlers,
//         Lists with map(), Conditions in JSX
//
// TASK:
// 1. Make 4 state variables:
//      currentIndex   : starts as 0      (which question is showing)
//      selectedOption : starts as null   (option the student clicked)
//      score          : starts as 0
//      isFinished     : starts as false
// 2. While the quiz is NOT finished, show:
//      a) a <p>:   Question <currentIndex + 1> of <total questions>
//      b) an <h3> with the question text
//      c) one <button> per option (use map(), key = the option text).
//         Clicking an option saves it in selectedOption.
//         The selected option's button gets className "selected", others get "".
//         The student may change the selection before moving on.
//      d) a "Next" button. On the LAST question its text must be "Finish".
//         It is disabled while selectedOption is null.
// 3. When Next / Finish is clicked:
//      a) if selectedOption equals the question's answer, add 1 to score
//      b) if it was the last question, set isFinished to true
//      c) otherwise go to the next question and set selectedOption back to null
// 4. When the quiz IS finished, show ONLY:
//      a) an <h3>:   You scored <score> out of <total>
//      b) a <p> with a message:
//           full marks   : "Perfect score!"
//           0            : "Keep practising!"
//           anything else: "Good effort!"
//      c) a "Restart" button that puts all 4 states back to their start values.
//
// THINK: inside handleNext, score still holds the OLD value even after you call
//        setScore(score + 1). So pick the result message while rendering the
//        result screen, not inside handleNext.
//
// EXPECTED BEHAVIOUR:
//   Answer all 3 correctly        : "You scored 3 out of 3", "Perfect score!"
//   Answer only the 1st correctly : "You scored 1 out of 3", "Good effort!"

import { useState } from "react";

const questions = [
  {
    id: 1,
    question: "Which hook is used to add state to a component?",
    options: ["useEffect", "useState", "useRef", "useMemo"],
    answer: "useState",
  },
  {
    id: 2,
    question: "Which attribute should every item in a list have?",
    options: ["id", "name", "key", "index"],
    answer: "key",
  },
  {
    id: 3,
    question: "How do you pass data from a parent to a child component?",
    options: ["state", "props", "events", "classes"],
    answer: "props",
  },
];

function QuizApp() {
  // TODO: create the 4 state variables here

  // TODO: handleNext() and handleRestart()

  return (
    <div>
      {/* TODO: question screen OR result screen */}
      <p>Not done yet</p>
    </div>
  );
}

export default QuizApp;
