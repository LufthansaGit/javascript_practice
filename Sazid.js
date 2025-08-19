let number = 5;

for (let i = number; i <= 20; i++) {
  console.log(i);
}

const subraction = (num1, num2) => num1 - num2;

console.log(subraction(4, 5));

let num2 = [2, 3, 4, 5, 6, 7, 8];

num2.forEach((num2) => console.log(num2));

console.log(num2);

fetch("https://jsonplaceholder.typicode.com/posts")
        .then((response) => response.json())
        .then((json) => console.log(json));
