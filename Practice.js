const age = 25;
let isStudent = true;
let name = "Alice";

console.log(name, age, isStudent);

let greeting = "Hello hi";
console.log(greeting.toUpperCase());
console.log(greeting.toLowerCase());

let age1 = 12;

if (age1 >= 18) {
  console.log("Age is higher than", age1);
} else {
  console.log("Age is lower than ", age1);
}

let num1 = 0;
for (num1 = 0; num1 <= 10; num1++) {
  console.log(num1);
}

function greet(name) {
  return "Hello ", name;
}

console.log(greet("Sazid"));

const subtraction = (num2, num3) => {
  return num2 - num3;
};

const division = (num2, num3) => {
  return num2 / num3;
};

console.log(division(4, 5));
console.log(subtraction(4, 5));

let number = [2, 3, 4, 5, 6, 7, 8];
number.push(9);

console.log(number);

number.pop(9);
console.log(number);

number.forEach((number) => console.log(number));
