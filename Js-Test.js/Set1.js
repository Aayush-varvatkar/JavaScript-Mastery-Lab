// Part 1 — Functions Basics (1–20)



// Create a function named greet that prints "Hello World".
function greet(){
    console.log("Hellow world")
}
greet();

// Create a function add(a, b) that returns the sum.
function add(a,b){
    return a+b
}
console.log(add(10,50));


// Write a function to calculate the square of a number.
let sqr = num => num*num;
console.log(sqr(5));


// Create a function that checks whether a number is even or odd.
let check = num => {
    if(num%2 == 0){
        return "even"
    }
    else return "odd"
}
console.log(check(9));


// Write a function that converts Celsius to Fahrenheit.
let convert = temp => (temp * 9/5) + 32;
console.log(convert(45));


// Create a function with default parameter "Guest".
let Welcome = (guest = 'guest') => console.log(`welcone ${guest}`);
Welcome()


// Write a function that returns the greater of two numbers.
let compareHighest = function(a,b){
    if (a>b) {
        return a
    }
    else return b
}
console.log(compareHighest(12,8));


// Create a function to calculate area of rectangle.
let area = (len, wid) => len*wid;
console.log(area(5,3));



// Write a function that returns "Adult" if age ≥ 18 else "Minor".
let validation = age => (age>=18)? "Adult": "Minor";
console.log(validation(25));


// Create a function to reverse a string.
function rev(word){
    return word.split('').reverse().join('');
}
console.log(rev("hii"));


// Write a function expression for multiplication.
let multiply = function(a,b){
    return a*b
}
console.log(multiply(5,4));


// Convert a normal function into an arrow function.
let fun = () => {
    console.log("Arrow function");
}

// Create a function that accepts unlimited numbers and returns their sum using rest operator.
let sum = (...rest) => {
    let total = 0;
    for (const element of rest) {
        total += element;
    }
    console.log(total);
}
sum(5,5,5,5,5,5,80)


// Write a function that counts vowels in a string.
 function countvowel(str){
    let arr = str.toLowerCase().split('');
    // console.log(arr);
    
    let count=0;
    for(const elem of arr){
        if (elem === "a" || elem === "e" || elem === "i" || elem === "o" || elem === "u") {
            count++
        }
    }
    return count;
 }
console.log( countvowel("Hii I'm Aayush Varvatar"));


// Create a function that checks if a string is palindrome.
const CheckPalindrome = (str) => {
   let reversestr = str.split('').reverse().join('');
//    console.log(reversestr);
    if (str === reversestr) {
        return "String is Palindrome"
    }
    else return "not palindrome"
}
console.log(CheckPalindrome("radar"));



// Write a callback function example using setTimeout.
        // const greetings = () => console.log("namaste");
        // setTimeout(greetings,100);


// Create a higher-order function that executes another function twice.
function LowerOrder(){
    console.log("Executing High Lowe Order Function");
}
const higherOrder = function(callback){
    callback();
    callback();
}
higherOrder(LowerOrder);    


// Write a function that returns another function.
function Ffun(str){
    console.log("executed", str);
}
function Sfun(callback) {
    return callback
}
let pointto = Sfun(Ffun);
pointto("successfully")


// Create a pure function for subtraction.
let subtract = (a,b) => a-b;
console.log(subtract(40,35));



// Create an impure function using global variable modification.
var num = 10
var impurefun = function(){
    num++;
    return num
}
console.log(impurefun());
