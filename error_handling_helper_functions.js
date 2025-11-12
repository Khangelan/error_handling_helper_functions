function validateInput(input) {
    if (!input || typeof input !== "string") {
    return "Invalid input!";
    }
    return input.trim();
}

console.log(validateInput("  Hello "));
console.log(validateInput(""));         
function checkInput(input) {
    if (typeof input !== "string" || input.length < 3) {
    console.log("Error: Invalid input");
    return;
    }
    console.log("Input is fine:", input);
}

const reverseString = str => str.split("").reverse().join("");
const capitalize = str => str[0].toUpperCase() + str.slice(1);

function sumArray(arr) {
    return arr.reduce((a, b) => a + b, 0);
}

function removeDuplicates(arr) {
    return [...new Set(arr)];
}