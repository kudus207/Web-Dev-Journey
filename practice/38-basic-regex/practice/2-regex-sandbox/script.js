// Select the HTML elements and store them in variables
const regexPattern = document.getElementById("pattern");
const stringToTest = document.getElementById("test-string");
const testButton = document.getElementById("test-btn");
const testResult = document.getElementById("result");

// Select the checkboxes responsible for regex flags
const caseInsensitiveFlag = document.getElementById("i");
const globalFlag = document.getElementById("g");

// Return the flags based on which checkboxes are checked
function getFlags() {
    // Start with an empty string to store the selected flags
    let flags = "";

    // Add "i" if the case-insensitive checkbox is checked
    if (caseInsensitiveFlag.checked) {
        flags += "i";
    }

    // Add "g" if the global checkbox is checked
    if (globalFlag.checked) {
        flags += "g";
    }

    // Return the combined flags (i, g, ig, or an empty string)
    return flags;

    // if (caseInsensitiveFlag.checked && !globalFlag.checked) {
    //     return "i";
    // } else if (globalFlag.checked && !caseInsensitiveFlag.checked) {
    //     return "g";
    // } else if (caseInsensitiveFlag.checked && globalFlag.checked) {
    //     return "ig";
    // }
    // return "";
}

// Run the regex test when the button is clicked
testButton.addEventListener("click", () => {
    // Create a regular expression using the user's pattern and selected flags
    const regex = new RegExp(regexPattern.value, getFlags());

    // Get the text entered inside the contenteditable div
    const testString = stringToTest.textContent;

    // Find matches between the test string and the regular expression
    const result = testString.match(regex);

    // Check whether the regex found any matches
    if (result !== null) {
        // Display the matched text, separated by commas
        testResult.textContent = result.join(", ");

        // Replace each match with a span element containing the highlight class
        // $& represents the entire matched text, preserving the original match
        const highlightedText = testString.replace(
            regex,
            `<span class="highlight">$&</span>`
        );

        // Display the new HTML so the matched text appears highlighted
        stringToTest.innerHTML = highlightedText;

    } else {
        // Display a message when the regex finds no matches
        testResult.textContent = "no match";
    }
});