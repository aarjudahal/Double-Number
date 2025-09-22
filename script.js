const btn = document.getElementById('submit');
const result = document.getElementById('result');
const numberInput = document.getElementById('number');

// Add a click event listener to the button
btn.addEventListener('click', doubleNumber);

// Function to double the number
function doubleNumber(event) {
       event.preventDefault(); // Prevent form submission
   
    const number = parseFloat(numberInput.value);
    if (isNaN(number)) {
        result.textContent = 'Please enter a valid number.';
    } else {
        const doubled = number * 2;
        result.textContent = "Result: " + doubled;
    }

numberInput.value = ''; // Clear the input field
    numberInput.focus(); // Focus back on the input field
}
