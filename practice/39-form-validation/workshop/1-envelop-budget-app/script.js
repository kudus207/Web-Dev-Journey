// Select DOM elements
const budgetForm = document.getElementById("budget-form");
const incomeInput = document.getElementById("income");
const rentInput = document.getElementById("rent-amount");
const entryDropdown = document.getElementById("entry-dropdown");
const addEntryButton = document.getElementById("add-entry");
const clearButton = document.getElementById("clear");
const output = document.getElementById("output");

// Track input validation errors
let isError = false;

// Remove plus signs, minus signs, and whitespace
function cleanInputString(str) {
    const regex = /[+-\s]/g;
    return str.replace(regex, "");
}

// Check for scientific notation
function isInvalidInput(str) {
    const regex = /\d+e\d+/i;
    return str.match(regex);
}

// Add a new expense entry to the selected category
function addEntry() {
    // Get the selected expense category
    const category = entryDropdown.value;

    // Select the input container of the chosen category
    const targetInputContainer = document.querySelector(`#${category} .input-container`);

    // Count existing expense name inputs and determine the next entry number
    const entryNumber = targetInputContainer.querySelectorAll('input[type="text"]').length + 1;

    // Generate labels and inputs with unique IDs
    const HTMLString = `
  <label for="${category}-${entryNumber}-name">Expense ${entryNumber} Name</label>
  <input type="text" id="${category}-${entryNumber}-name" placeholder="Name" />
  <label for="${category}-${entryNumber}-amount">Expense ${entryNumber} Amount</label>
  <input 
    type="number" 
    min="0" 
    id="${category}-${entryNumber}-amount" placeholder="Amount" 
    />`;

    // Append the new expense entry to the container
    targetInputContainer.insertAdjacentHTML("beforeend", HTMLString);
}

// Calculate and display the remaining budget
function calculateBudget(e) {
    // Prevent default form submission
    e.preventDefault();

    // Reset the error flag
    isError = false;

    // Select all expense amount inputs in each category
    const foodInputs = document.querySelectorAll("#food input[type='number']");
    const utilitiesInputs = document.querySelectorAll("#utilities input[type='number']");
    const entertainmentInputs = document.querySelectorAll("#entertainment input[type='number']");

    // Calculate income and individual expense totals
    const rent = getTotalFromInputs([rentInput]);
    const food = getTotalFromInputs(foodInputs);
    const utilities = getTotalFromInputs(utilitiesInputs);
    const entertainment = getTotalFromInputs(entertainmentInputs);
    const income = getTotalFromInputs([incomeInput]);

    // Stop the calculation if an invalid input is detected
    if (isError) {
        return;
    }

    // Calculate total expenses and remaining budget
    const expenses = rent + food + utilities + entertainment;
    const netRemaining = income - expenses;

    // Initialize the budget status message and CSS class
    let statusText = "";
    let statusClass = "";

    // Determine whether the budget is in deficit or surplus
    if (netRemaining < 0) {
        statusText = `Over Budget by $${Math.abs(netRemaining)}`;
        statusClass = "deficit";
    } else {
        statusText = `$${netRemaining} Remaining`;
        statusClass = "surplus";
    }

    // Display the budget summary
    output.innerHTML = `
    <span class="${statusClass}">${statusText}</span>
    <hr>
    <p>$${income} Total Income</p>
    <p>$${expenses} Total Expenses</p>
  `;

    // Make the output container visible
    output.classList.remove("hide");
}

// Validate and calculate the total value of a collection of inputs
function getTotalFromInputs(list) {
    let total = 0;

    // Loop through each input element
    for (const item of list) {
        // Clean and validate the current input value
        const currVal = cleanInputString(item.value);
        const invalidInputMatch = isInvalidInput(currVal);

        // Handle invalid input
        if (invalidInputMatch) {
            alert(`Invalid Input: ${invalidInputMatch[0]}`);
            isError = true;
            return null;
        }

        // Convert the input value to a number and add it to the total
        total += Number(currVal);
    }

    // Return the accumulated total
    return total;
}

// Clear the form and budget output
function clearForm() {
    // Select all dynamic input containers and convert them to an array
    const inputContainers = Array.from(document.querySelectorAll(".input-container"));

    // Remove all dynamically added expense entries
    for (const container of inputContainers) {
        container.innerHTML = "";
    }

    // Clear the income and rent input values
    incomeInput.value = "";
    rentInput.value = "";

    // Clear and hide the budget output
    output.innerText = "";
    output.classList.add("hide");
}

// Register event listeners
addEntryButton.addEventListener("click", addEntry);
budgetForm.addEventListener("submit", calculateBudget);
clearButton.addEventListener("click", clearForm);