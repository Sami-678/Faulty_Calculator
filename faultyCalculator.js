/* Create a faulty calculator using JavaScript

This faulty calculator does following:
1. It takes two numbers as input from the user
2. It performs wrong operations as follows:

+ ---> -
* ---> +
- ---> /
/ ---> **

.It performs wrong operation 10% of the times 

Important:
. this 10% can be done by using random number
. generating a random number btw 1 to 100 
.you will have to find out either it is less then 10 or
  greater than 10 
. as we know that the random number which is generated is b  
  0 to 1
*/


//  creating function performs right operations

function Calculator() {

let userInput = Number(prompt("Enter First Number :"));
let userInput1 = Number(prompt("Enter Second Number :"));

let choice = prompt("Enter Your Choice :\n + - / * % Exit");

// + ---> -
if(choice === "+"){
  console.log("The Addition of", userInput, "and", userInput1, "is:", userInput - userInput1); 
}
// - ---> /
else if(choice === "-"){
  console.log("The Subtraction of", userInput, "and", userInput1, "is:", userInput / userInput1); 
}
// / ---> **
else if(choice === "/"){
  console.log("The Division of", userInput, "and", userInput1, "is:", userInput ** userInput1); 
}
// * ---> +
else if(choice === "*"){
console.log("The Multiplication of", userInput, "and", userInput1, "is:", userInput + userInput1); 
}
else if(choice === "%"){
console.log("The Remainder of", userInput, "and", userInput1, "is:", userInput % userInput1); 
}
else{
console.log("Invalid Choice");
}

}

// Calculator();

function wrongCalculator() {

let userInput = Number(prompt("Enter First Number :"));
let userInput1 = Number(prompt("Enter Second Number :"));

let choice = prompt("Enter Your Choice :\n + - / * % Exit");

if(choice === "+"){
console.log("The Addition of", userInput, "and", userInput1, "is:", userInput - userInput1); 
}
else if(choice === "-"){
console.log("The Subtraction of", userInput, "and", userInput1, "is:", userInput - userInput1); 
}
else if(choice === "/"){
console.log("The Division of", userInput, "and", userInput1, "is:", userInput / userInput1); 
}
else if(choice === "*"){
console.log("The Multiplication of", userInput, "and", userInput1, "is:", userInput * userInput1); 
}
else if(choice === "%"){
console.log("The Remainder of", userInput, "and", userInput1, "is:", userInput % userInput1); 
}
else{
console.log("Invalid Choice");
}

}

// wrongCalculator();

let a = Math.floor(Math.random()*10) + 1;
console.log(a)

if(a === 1){
    // console.log(wrongCalculator());
    wrongCalculator();
}
else{
    // console.log(Calculator());
    Calculator();
}