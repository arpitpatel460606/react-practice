// Q10. Search, filter and sort a list   [HARD | APPLY]
// Topics: State, Controlled inputs (input + select), filter(), map(), Conditions
//
// TASK:
// 1. Make 3 state variables:
//      search    : starts as ""      (text in the search box)
//      branch    : starts as "All"   (value of the branch dropdown)
//      sortOrder : starts as "none"  (value of the sort dropdown)
// 2. Make these 3 controlled inputs:
//      a) <input placeholder="Search by name">  controlled by search
//      b) <select> controlled by branch with options:  All, CSE, ECE, ME
//      c) <select> controlled by sortOrder with options (value : text):
//           "none" : "No sorting"
//           "high" : "Marks: high to low"
//           "low"  : "Marks: low to high"
// 3. Calculate visibleStudents from the students array, in this order:
//      a) keep students whose name includes the search text,
//         IGNORING upper and lower case ("ASH" and "ash" both find "Asha")
//         and ignoring spaces at the start and end of the search text
//      b) if branch is not "All", keep only students of that branch
//      c) if sortOrder is "high" or "low", sort by marks.
//         Sort a COPY ([...array].sort(...)), never the original students array.
// 4. Show a <p>:   Showing <visible count> of <total count> students
// 5. Show visibleStudents in a <ul>. Each <li> (key = id):
//      <name> (<branch>) - <marks>
//    If no student matches, show a <p> with:   No students match your filters
//    instead of the <ul>.
// 6. Add a "Reset filters" button that sets all 3 states back to their start values.
//
// RULE: do NOT store visibleStudents in state. Calculate it on every render
//       from search, branch and sortOrder.
//
// EXPECTED BEHAVIOUR:
//   Branch "CSE" + sort "high" : Ravi (92), Asha (78), Divya (55)
//   Search "  ar  "            : Karan and Arjun
//   Search "zzz"               : "No students match your filters", "Showing 0 of 8 students"

import { useState } from "react";

const students = [
  { id: 1, name: "Asha", branch: "CSE", marks: 78 },
  { id: 2, name: "Ravi", branch: "CSE", marks: 92 },
  { id: 3, name: "Karan", branch: "ECE", marks: 48 },
  { id: 4, name: "Neha", branch: "ME", marks: 81 },
  { id: 5, name: "Imran", branch: "ECE", marks: 67 },
  { id: 6, name: "Divya", branch: "CSE", marks: 55 },
  { id: 7, name: "Arjun", branch: "ME", marks: 39 },
  { id: 8, name: "Sneha", branch: "ECE", marks: 88 },
];

function StudentDirectory() {
  // TODO: create search, branch and sortOrder state here

  // TODO: calculate visibleStudents (filter by name, filter by branch, sort a copy)

  return (
    <div>
      {/* TODO: search input, branch select, sort select, Reset button */}
      {/* TODO: "Showing X of 8 students" */}
      {/* TODO: list OR "No students match your filters" */}
    </div>
  );
}

export default StudentDirectory;
