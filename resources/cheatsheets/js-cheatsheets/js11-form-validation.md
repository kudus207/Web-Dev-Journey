# JavaScript Form Validation Cheatsheet

## 1. What Is Form Validation?

Form validation is the process of checking whether the information a user enters into a form is correct and acceptable before it is submitted.

For example:
- Checking that an email address is valid.
- Making sure a password meets certain requirements.
- Ensuring required fields are not empty.
- Checking that two password fields contain the same value.

There are two main types:

- **HTML validation:** Uses built-in HTML attributes to validate form inputs.
- **JavaScript validation:** Uses JavaScript to create custom validation rules and messages.

You can use both together.

---

## 2. HTML Form Validation Attributes

HTML provides built-in attributes that can validate inputs without writing JavaScript.

| Attribute | Purpose |
|---|---|
| `required` | Makes a field mandatory. |
| `minlength` | Sets the minimum number of characters. |
| `maxlength` | Sets the maximum number of characters. |
| `min` | Sets the minimum numerical value. |
| `max` | Sets the maximum numerical value. |
| `type` | Specifies the input type, such as email or number. |
| `pattern` | Requires the input to match a regular expression. |
| `step` | Sets the allowed increments for numerical values. |

Example:

```html
<form>
  <input type="text" required minlength="3" maxlength="20">

  <input type="email" required>

  <input type="number" min="18" max="100">

  <button type="submit">Submit</button>
</form>
```

The browser automatically checks these requirements when the form is submitted.

### Common input types

| Input type | What it validates |
|---|---|
| `email` | Email address format |
| `number` | Numerical input |
| `url` | URL format |
| `date` | Date input |
| `password` | Password field (does not enforce password strength by itself) |
| `tel` | Telephone input (does not enforce a specific phone format by itself) |

---

## 3. Selecting Form Elements with JavaScript

You need to select form elements before you can work with them.

```javascript
const form = document.querySelector("#my-form");
const username = document.querySelector("#username");
const email = document.querySelector("#email");
const password = document.querySelector("#password");
```

You can also select all inputs inside a form:

```javascript
const inputs = form.querySelectorAll("input");
```

Remember:

- `querySelector()` selects the first matching element.
- `querySelectorAll()` selects all matching elements and returns a NodeList.

---

## 4. The Submit Event

The `submit` event runs when a form is submitted.

A form can be submitted in three ways:

1. Clicking a button with `type="submit"`.
2. Pressing Enter while editing a form field.
3. Calling `form.requestSubmit()` in JavaScript.

Example:

```javascript
const form = document.querySelector("#my-form");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  console.log("Form submitted!");
});
```

### Understanding `event.preventDefault()`

`preventDefault()` stops the browser from performing the default action associated with an event.

When a form is submitted, the browser normally sends the form data and may reload or navigate the page.

Using:

```javascript
event.preventDefault();
```

stops that default submission so you can validate the form using JavaScript first.

**Important:** If you use JavaScript validation, you usually call `preventDefault()` at the beginning of the submit handler, then decide whether to continue with your own submission process.

---

## 5. Getting Input Values

Use the `.value` property to get the value entered into an input field.

```javascript
const username = document.querySelector("#username");

console.log(username.value);
```

You can store the value in a variable:

```javascript
const usernameValue = username.value;
```

### Removing unnecessary spaces

Use `.trim()` to remove whitespace from the beginning and end of a string.

```javascript
const usernameValue = username.value.trim();
```

For example:

```javascript
const name = "  Kudus  ";

console.log(name.trim());
```

Output:

```text
Kudus
```

This is useful because a field containing only spaces should usually be treated as empty.

---

## 6. Checking Empty Fields

An empty field can be checked using an `if` statement.

```javascript
if (username.value.trim() === "") {
  console.log("Username is required.");
}
```

You can also check whether a field contains something:

```javascript
if (username.value.trim()) {
  console.log("Username provided.");
}
```

However, using an explicit comparison with `=== ""` makes your intention clearer.

---

## 7. Checking Input Length

Use the `.length` property to check how many characters a string contains.

```javascript
const passwordValue = password.value;

if (passwordValue.length < 8) {
  console.log("Password must be at least 8 characters.");
}
```

You can also check for a maximum length:

```javascript
if (passwordValue.length > 20) {
  console.log("Password is too long.");
}
```

Example with both conditions:

```javascript
if (passwordValue.length < 8 || passwordValue.length > 20) {
  console.log("Password must be between 8 and 20 characters.");
}
```

---

## 8. Comparing Two Inputs

You may need to check whether two fields contain the same value.

For example, checking whether a password and confirm-password field match.

```javascript
if (password.value !== confirmPassword.value) {
  console.log("Passwords do not match.");
}
```

The `!==` operator checks whether the two values are different.

---

## 9. Checking Input Types

JavaScript provides different ways to check input values.

### Checking whether a value is a number

```javascript
const age = Number(ageInput.value);

if (Number.isNaN(age)) {
  console.log("Please enter a valid number.");
}
```

`Number()` converts a value into a number when possible.

`Number.isNaN()` checks whether the result is actually `NaN`.

### Checking an email with a regular expression

```javascript
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailPattern.test(email.value)) {
  console.log("Please enter a valid email address.");
}
```

The `.test()` method checks whether a string matches a regular expression and returns `true` or `false`.

This is a basic email-format check, not a guarantee that the email address exists.

---

## 10. Understanding the Constraint Validation API

JavaScript provides a built-in browser API for checking HTML form validation rules.

Important methods and properties:

| Method / Property | Purpose |
|---|---|
| `checkValidity()` | Checks whether an input or form is valid. Returns `true` or `false`. |
| `reportValidity()` | Checks validity and displays the browser's validation message. |
| `setCustomValidity()` | Sets a custom validation error message. |
| `validity` | Provides information about an input's validation state. |
| `validationMessage` | Returns the current validation message. |
| `willValidate` | Indicates whether an element participates in constraint validation. |

### `checkValidity()`

```javascript
if (form.checkValidity()) {
  console.log("Form is valid.");
} else {
  console.log("Form is invalid.");
}
```

### `reportValidity()`

```javascript
form.reportValidity();
```

This checks the form and displays the browser's built-in validation messages when necessary.

### `setCustomValidity()`

```javascript
password.setCustomValidity("Password must meet the requirements.");
```

This sets a custom error message.

To clear that custom error:

```javascript
password.setCustomValidity("");
```

**Important:** A custom validity message makes the input invalid until you clear it with an empty string.

---

## 11. Understanding the `validity` Object

The `validity` property gives you detailed information about why an input is invalid.

Common properties:

| Property | Meaning |
|---|---|
| `valueMissing` | A required field is empty. |
| `typeMismatch` | The value does not match the expected input type. |
| `patternMismatch` | The value does not match the required pattern. |
| `tooShort` | The value is shorter than the minimum length. |
| `tooLong` | The value exceeds the maximum length. |
| `rangeUnderflow` | The value is below the minimum. |
| `rangeOverflow` | The value is above the maximum. |
| `stepMismatch` | The value does not match the required step. |
| `badInput` | The browser cannot convert the entered value appropriately. |
| `customError` | A custom validation error has been set. |
| `valid` | The input satisfies its validation constraints. |

Example:

```javascript
if (email.validity.typeMismatch) {
  console.log("Invalid email format.");
}

if (username.validity.valueMissing) {
  console.log("Username is required.");
}
```

---

## 12. Displaying Error Messages

You can use an HTML element to display validation errors.

HTML:

```html
<input type="text" id="username">
<p id="username-error"></p>
```

JavaScript:

```javascript
const username = document.querySelector("#username");
const usernameError = document.querySelector("#username-error");

if (username.value.trim() === "") {
  usernameError.textContent = "Username is required.";
}
```

Use `.textContent` to insert text safely into an element.

To clear the error:

```javascript
usernameError.textContent = "";
```

---

## 13. Adding and Removing CSS Classes

You can use `classList` to add or remove styling classes when an input is invalid or valid.

```javascript
username.classList.add("error");
```

Remove the class:

```javascript
username.classList.remove("error");
```

Toggle the class:

```javascript
username.classList.toggle("error");
```

Example CSS:

```css
.error {
  border: 2px solid red;
}

.success {
  border: 2px solid green;
}
```

---

## 14. The `input` and `change` Events

These events are useful when you want to validate fields while the user is interacting with them.

### `input` event

Runs whenever the value of an input changes through user interaction.

```javascript
username.addEventListener("input", function() {
  console.log(username.value);
});
```

Useful for:
- Live character counters.
- Checking password strength.
- Showing errors as the user types.

### `change` event

Runs when a value has been changed and the change is committed. For text inputs, this commonly happens when the field loses focus.

```javascript
email.addEventListener("change", function() {
  console.log(email.value);
});
```

Useful when you want to validate after the user finishes editing a field.

---

## 15. Validating on Blur

The `blur` event runs when an element loses focus.

```javascript
email.addEventListener("blur", function() {
  if (email.value.trim() === "") {
    console.log("Email is required.");
  }
});
```

This allows you to validate an input after the user leaves it.

---

## 16. The `pattern` Attribute and Regex

HTML's `pattern` attribute allows you to specify a regular expression that an input must match.

Example:

```html
<input
  type="text"
  pattern="[A-Za-z]{3,15}"
  required
>
```

This requires:
- Letters only.
- At least 3 characters.
- No more than 15 characters.

Another example:

```html
<input
  type="text"
  pattern="[0-9]{11}"
  required
>
```

This requires exactly 11 digits.

Remember that `pattern` is used for matching the entire input value.

---

## 17. Building a Basic Form Validator

HTML:

```html
<form id="my-form">
  <input type="text" id="username" placeholder="Username">
  <p id="username-error"></p>

  <input type="email" id="email" placeholder="Email">
  <p id="email-error"></p>

  <button type="submit">Submit</button>
</form>
```

JavaScript:

```javascript
const form = document.querySelector("#my-form");
const username = document.querySelector("#username");
const email = document.querySelector("#email");

const usernameError = document.querySelector("#username-error");
const emailError = document.querySelector("#email-error");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  usernameError.textContent = "";
  emailError.textContent = "";

  let isValid = true;

  if (username.value.trim() === "") {
    usernameError.textContent = "Username is required.";
    isValid = false;
  }

  if (email.value.trim() === "") {
    emailError.textContent = "Email is required.";
    isValid = false;
  } else if (!email.validity.valid) {
    emailError.textContent = "Enter a valid email address.";
    isValid = false;
  }

  if (isValid) {
    console.log("Form submitted successfully!");
  }
});
```

This example:
1. Selects the form and its inputs.
2. Listens for the submit event.
3. Prevents the browser's default submission.
4. Clears old error messages.
5. Checks each input.
6. Displays errors when necessary.
7. Continues only when all checks pass.

---

## 18. Common Form Validation Mistakes

| Mistake | Correct approach |
|---|---|
| Forgetting `event.preventDefault()` when handling submission manually. | Prevent the default submission before custom validation. |
| Using `.value` without selecting the input. | Select the input first. |
| Checking an input without trimming spaces. | Use `.value.trim()` when whitespace should count as empty. |
| Forgetting to clear old errors. | Reset error messages before validating again. |
| Using `=` instead of `===` in comparisons. | Use strict comparison when checking values. |
| Forgetting to clear a custom validity message. | Use `setCustomValidity("")` when the input becomes valid. |
| Assuming `type="password"` checks password strength. | Write your own password rules. |
| Assuming `type="email"` proves an email exists. | It checks format, not whether the address is real. |

---

## 19. Quick Reference

| Task | Code |
|---|---|
| Get input value | `input.value` |
| Remove surrounding spaces | `input.value.trim()` |
| Check string length | `input.value.length` |
| Check empty input | `input.value.trim() === ""` |
| Compare two inputs | `first.value === second.value` |
| Listen for form submission | `form.addEventListener("submit", callback)` |
| Stop default submission | `event.preventDefault()` |
| Check form validity | `form.checkValidity()` |
| Display browser validation | `form.reportValidity()` |
| Set custom error | `input.setCustomValidity("Message")` |
| Clear custom error | `input.setCustomValidity("")` |
| Get validation details | `input.validity` |
| Get validation message | `input.validationMessage` |
| Display error text | `element.textContent = "Error"` |
| Add error class | `input.classList.add("error")` |
| Remove error class | `input.classList.remove("error")` |
| Listen while typing | `input.addEventListener("input", callback)` |
| Listen after committed change | `input.addEventListener("change", callback)` |
| Listen when leaving a field | `input.addEventListener("blur", callback)` |

---

## 20. Important Things to Remember

- HTML validation handles basic requirements without JavaScript.
- JavaScript lets you create more specific validation rules.
- The `submit` event is commonly used to validate the entire form.
- `preventDefault()` stops the browser's normal form submission.
- `.value` gets the value entered into an input.
- `.trim()` removes surrounding whitespace.
- `.length` checks the number of characters.
- `checkValidity()` checks whether the form or input is valid.
- `setCustomValidity()` allows you to create custom browser validation messages.
- `input`, `change`, and `blur` allow you to validate fields at different stages.

**Final mental model:**

1. Select the form and its inputs.
2. Listen for the submit event.
3. Prevent the default submission.
4. Get the input values.
5. Check each value against your validation rules.
6. Display error messages when something is wrong.
7. Submit or process the data only when the form is valid.

**Security reminder:** Client-side validation improves the user experience, but it can be bypassed. Always validate submitted data on the server as well.