
// this :-   refers to the object associated with the current function call.
//          The value of this depends on how a function is called, not simply where the function is defined.


// 1.   this - inside an object
let user = {
    name : "Anubhav",
    age : 22,
    detail(){
        console.log(this.name);
        console.log(this.age);
    }
};
user.detail();


// 2.   In a browser's classic non-strict script, this refers to the global window object.
//       In strict mode, it is undefined.


// 3. this inside an arrow function
            // Arrow functions do not have their own this.
            // They inherit this from their surrounding lexical scope
const user2 = {
    name: "Aayush",

    greet: () => {
        console.log(this.name);
    }
};

user2.greet();




// 4. Nested functions and this
let user3 = {
    name: "Anubhav",
    greet: function() {
        console.log(this.name);

        function innerFunction() {
            console.log(this.name); // In a regular function, this refers to the global object (window in browsers)
            }
        innerFunction();
    }
}
user3.greet();
// Why?
// - greet() is called using user.greet(), so its this is user.
// - inner() is called as a plain function, so it doesn't inherit greet()'s this.


let user4 = {
    name: "Anubhav",
    greet: function() {
        console.log(this.name);

        const inner = () => {
            console.log(this.name);     // The arrow function inherits this from greet(). and returns the name property of user4 object.
        }
        inner();
    }
}
user4.greet()
// The arrow function inherits this from greet().




            // Explicit binding:
            
// this with call(), apply(), and bind()
//          - Methods that help control the this value of regular functions.


// call()
let obj = {
    name: "Anubhav",
    age: 22,
    college: "IIT"
}
let greetobj = function(){
    console.log(`${this.name}, ${this.age} from ${this.college}`);
}
greetobj.call(obj);


// --

let person = {
    name : this.name,
    age : this.age,
    city: "Mumbai"
}
let greetobj2 = function(name,age){
    console.log(name, age, this.city);
}
greetobj2.call(person, "Aayush", 22)



// apply()  -   works like call(), but passes arguments as an array.

let introperson = function(name, age){
    console.log(name, age, this.city);
}
introperson.apply(person, ["Sarthak", 21])


// bind()
//      - bind() returns a new function with a fixed this value. It doesn't execute the function immediately.

let getintro = function(name, age){
    console.log(name, age, this.city); 
}
let fn = getintro.bind(person, "Kazuto", 23)
fn()