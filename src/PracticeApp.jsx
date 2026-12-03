// You don't need to change this file.
// Solve each question in its own file inside src/practice/
//
// To see these questions, open src/main.jsx and change
//   import App from "./App.jsx";
// to
//   import App from "./PracticeApp.jsx";

import Q1 from "./practice/Q1ProductList";
import Q2 from "./practice/Q2MarksReport";
import Q3 from "./practice/Q3LimitedCounter";
import Q4 from "./practice/Q4Tabs";
import Q5 from "./practice/Q5BioCounter";
import Q6 from "./practice/Q6TemperatureConverter";
import Q7 from "./practice/Q7FaqAccordion";
import Q8 from "./practice/Q8TodoApp";
import Q9 from "./practice/Q9ShoppingCart";
import Q10 from "./practice/Q10StudentDirectory";
import Q11 from "./practice/Q11SignupForm";
import Q12 from "./practice/Q12QuizApp";
import Q13 from "./practice/Q13ScoreBoardDebug";
import Q14 from "./practice/Q14GroceryListDebug";
import Q15 from "./practice/Q15MovieRatings";

const questions = [
  { number: 1, title: "Product list with stock badge [MEDIUM]", file: "Q1ProductList.jsx", Component: Q1 },
  { number: 2, title: "Marks report with a pass mark prop [MEDIUM]", file: "Q2MarksReport.jsx", Component: Q2 },
  { number: 3, title: "Counter with limits [MEDIUM]", file: "Q3LimitedCounter.jsx", Component: Q3 },
  { number: 4, title: "Tabs [MEDIUM]", file: "Q4Tabs.jsx", Component: Q4 },
  { number: 5, title: "Bio with a character limit [MEDIUM]", file: "Q5BioCounter.jsx", Component: Q5 },
  { number: 6, title: "Temperature converter (lifting state up) [MEDIUM]", file: "Q6TemperatureConverter.jsx", Component: Q6 },
  { number: 7, title: "FAQ accordion [MEDIUM]", file: "Q7FaqAccordion.jsx", Component: Q7 },
  { number: 8, title: "To-do app [HARD]", file: "Q8TodoApp.jsx", Component: Q8 },
  { number: 9, title: "Shopping cart [HARD]", file: "Q9ShoppingCart.jsx", Component: Q9 },
  { number: 10, title: "Search, filter and sort a list [HARD]", file: "Q10StudentDirectory.jsx", Component: Q10 },
  { number: 11, title: "Signup form with validation [HARD]", file: "Q11SignupForm.jsx", Component: Q11 },
  { number: 12, title: "Quiz app [HARD]", file: "Q12QuizApp.jsx", Component: Q12 },
  { number: 13, title: "Debug the score board [HARD]", file: "Q13ScoreBoardDebug.jsx", Component: Q13 },
  { number: 14, title: "Debug the grocery list [HARD]", file: "Q14GroceryListDebug.jsx", Component: Q14 },
  { number: 15, title: "Reusable star rating [HARD]", file: "Q15MovieRatings.jsx", Component: Q15 },
];

function PracticeApp() {
  return (
    <div className="app">
      <h1>React practice questions (medium to hard)</h1>
      <p className="intro">
        Open each file in src/practice. The full task is written at the top of the file.
      </p>

      {questions.map(({ number, title, file, Component }) => (
        <div className="question" key={number}>
          <h2>Q{number}. {title}</h2>
          <div className="file">Edit: src/practice/{file}</div>
          <p className="task">Read the TASK comment at the top of the file.</p>
          <div className="output">
            <p className="output-label">Your output:</p>
            <Component />
          </div>
        </div>
      ))}
    </div>
  );
}

export default PracticeApp;
