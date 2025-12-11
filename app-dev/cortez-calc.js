// Addition
function add(numbers) {
    let total = 0;
    for (let num of numbers) {
        total += num;
    }
    return total;
}

// Subtraction
function subtract(numbers) {
    let result = numbers[0];
    for (let i = 1; i < numbers.length; i++) {
        result -= numbers[i];
    }
    return result;
}

// Multiplication
function multiply(numbers) {
    let result = 1;
    for (let num of numbers) {
        result *= num;
    }
    return result;
}

// Division (with simple error handling)
function divide(numbers) {
    let result = numbers[0];
    for (let i = 1; i < numbers.length; i++) {
        if (numbers[i] === 0) {
            return "Error: Cannot divide by zero";
        }
        result /= numbers[i];
    }
    return result;
}

// Average
function average(numbers) {
    return add(numbers) / numbers.length;
}

// ----- Example usage -----
let nums = [10, 5, 2];

console.log("Add:", add(nums));
console.log("Subtract:", subtract(nums));
console.log("Multiply:", multiply(nums));
console.log("Divide:", divide(nums));
console.log("Average:", average(nums));
