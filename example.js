/* 
const name = "Sadat"
console.log(name);

let fullName = name + "Hossain" 
console.log(fullName);

const dress = ["shirt", "pant", "belt"]
console.log(dress);

dress.push("watch")
console.log(dress);

const person = {name: "Sadat", age: 24, address: "Dhaka"}
person.age = 25
console.log(person);
*/

// person = {name: "Rahim", age: 30} // This will cause an error because 'person' is a const

// Default parameters
function greet(greeting = "Hello", name = "Guest") {
    console.log(`${greeting}, ${name}!`);
}
greet();
greet("Hi", "Sadat"); 

function sum (a, b) {
    return a + b;
}   
console.log(sum(5, 10));

const price = 50;
const discountPrice = `The price after discount is $${price * 0.5}`;
console.log(discountPrice);

// function declaration
function multiply(x, y){
    return x * y;
}
console.log(multiply(4, 5));

// function expression
const divide = function(x, y){
    return x / y;
}
console.log(divide(20, 4));

// arrow function
const subtract = (x, y) => x - y;
console.log(subtract(10, 3));   

// arrow function with multiple lines
const power = (base, exponent) => {
    const result = Math.pow(base, exponent);
    return result;
}
console.log(power(2, 3));

// Example of a higher-order function
function operateOnNumbers(a, b, operation) {
    return operation(a, b);
}       
console.log(operateOnNumbers(6, 3, multiply));
console.log(operateOnNumbers(6, 3, divide));
console.log(operateOnNumbers(6, 3, subtract));

// Example of using an arrow function as a callback
console.log(operateOnNumbers(6, 3, (x, y) => x + y));

// Example of array methods with arrow functions
const numbers = [1, 2, 3, 4, 5];
const squaredNumbers = numbers.map(num => num * num);
console.log(squaredNumbers);
const evenNumbers = numbers.filter(num => num % 2 === 0);
console.log(evenNumbers);
const total = numbers.reduce((acc, num) => acc + num, 0);
console.log(total);

// Example of object destructuring

