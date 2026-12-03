// Q11. Signup form with validation   [HARD | APPLY]
// Topics: State (objects), Controlled inputs, ONE shared change handler,
//         Form submit event, Conditions in JSX
//
// TASK:
// 1. Make 3 state variables:
//      formData      : starts as { name: "", email: "", password: "", confirmPassword: "" }
//      errors        : starts as {}  (an empty object)
//      submittedName : starts as ""
// 2. Give each of the 4 inputs a name attribute that matches its key in formData
//    (name="name", name="email", name="password", name="confirmPassword")
//    and make each input controlled: value={formData.<key>}
// 3. Write ONE function handleChange(event) used by ALL 4 inputs.
//    It must use event.target.name and event.target.value and the spread
//    operator to update only the field that changed:
//      setFormData({ ...formData, [event.target.name]: event.target.value })
// 4. Write validate(). It returns an object of error messages:
//      name            : shorter than 3 characters  : "Name must be at least 3 characters"
//      email           : does not include "@" or does not include "."
//                                                   : "Enter a valid email"
//      password        : shorter than 6 characters  : "Password must be at least 6 characters"
//      confirmPassword : not equal to password      : "Passwords do not match"
//    Only add a key when that field has a problem.
//    (check name.trim() so a name of only spaces is not accepted)
// 5. Write handleSubmit(event):
//      a) event.preventDefault()
//      b) newErrors = validate()
//      c) if newErrors has at least one key (Object.keys(newErrors).length > 0):
//           save it in errors and stop.
//      d) otherwise: set submittedName to the trimmed name,
//         clear formData back to empty strings and clear errors.
// 6. Show each error in a <p className="error"> right under its input.
// 7. The "Sign up" button is disabled if ANY of the 4 fields is empty.
// 8. If submittedName is not empty, show a <p>:
//      Welcome, <submittedName>! Your account is created.
//
// EXPECTED BEHAVIOUR:
//   name "Al", email "asha", password "123", confirm "124"
//     : all 4 error messages show, no welcome message
//   name "Asha", email "asha@mail.com", password "secret1", confirm "secret1"
//     : "Welcome, Asha! Your account is created." and the form is empty again

import { useState } from "react";

function SignupForm() {
  // TODO: create formData, errors and submittedName state here

  // TODO: handleChange(event)

  // TODO: validate()

  // TODO: handleSubmit(event)

  return (
    <form>
      <input placeholder="Name" />
      <input placeholder="Email" />
      <input type="password" placeholder="Password" />
      <input type="password" placeholder="Confirm password" />
      <button type="submit">Sign up</button>
      {/* TODO: error messages under each input, welcome message */}
    </form>
  );
}

export default SignupForm;
