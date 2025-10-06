const factorial = require("./factorial");

const numbers = [5, 7, 10, -3, "hello"];

numbers.forEach((num) => {
  const result = factorial(num);
  if (typeof result === "number") {
    console.log(`Factorial of ${num} is: ${result}`);
  } else {
    console.log(result);
  }
});
