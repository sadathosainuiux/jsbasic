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

