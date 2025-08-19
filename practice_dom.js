const number1 = 10;

console.log(number1);

let number2 = 10;
{
  console.log(`Hello`, number2);
}

// function abc(a) {
//   console.log("hello", a);
// }

const abc = (a) => {
  console.log(`from arrow fn`, a);
  return a;
};

abc(30);
