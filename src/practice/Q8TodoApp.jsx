// Q8. To-do app   [HARD | APPLY]
// Topics: State (arrays of objects), Controlled input, Form events,
//         Lists with keys, Conditions in JSX
//
// TASK:
// 1. Make 4 state variables:
//      tasks  : starts as []      (each task looks like { id, title, done })
//      text   : starts as ""      (what is typed in the input)
//      error  : starts as ""      (error message)
//      nextId : starts as 1       (id for the next new task)
// 2. The <input> is controlled by text.
// 3. Write handleSubmit(event) for the <form>:
//      a) Stop the page from reloading: event.preventDefault()
//      b) Remove spaces from both ends with text.trim()
//      c) If the trimmed text is empty, set error to "Task cannot be empty"
//         and do NOT add anything.
//      d) Otherwise add { id: nextId, title: <trimmed text>, done: false }
//         to the END of tasks, increase nextId by 1,
//         clear the input and clear the error.
// 4. If error is not empty, show it in a <p className="error"> below the form.
// 5. Show each task in an <li> (key = task.id) containing:
//      a) a checkbox: checked={task.done}, onChange calls toggleTask(task.id)
//      b) a <span> with the title. When done, give it
//         style={{ textDecoration: "line-through" }}
//      c) a "Delete" button that calls deleteTask(task.id)
// 6. If there are no tasks, show a <p> with:   No tasks yet
// 7. At the bottom show a <p> with how many tasks are NOT done:
//      "1 task left"  (singular)   or   "3 tasks left"  (plural, also for 0)
// 8. Add a "Clear completed" button that removes every done task.
//    It is disabled when no task is done.
//
// RULE: do NOT use push(), splice() or change a task object directly.
//       Always create a NEW array with [...], map() or filter().
//
// EXPECTED BEHAVIOUR:
//   Submit "   " (only spaces) : "Task cannot be empty"
//   Add "Buy milk", "Study React": "2 tasks left"
//   Tick "Buy milk"            : it gets a line through it, "1 task left"
//   Click "Clear completed"    : "Buy milk" disappears

import { useState } from "react";

function TodoApp() {
  // TODO: create the 4 state variables here

  // TODO: write handleSubmit, toggleTask(id), deleteTask(id), clearCompleted()

  return (
    <div>
      <form>
        <input placeholder="Add a task" />
        <button type="submit">Add</button>
      </form>
      {/* TODO: error message */}
      {/* TODO: "No tasks yet" OR the list of tasks */}
      {/* TODO: "X tasks left" and the "Clear completed" button */}
    </div>
  );
}

export default TodoApp;
