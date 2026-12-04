
// Prototype in object: __proto__
const user = {
    name: "Aayush",
    age: 22
};
console.log(user.__proto__);


// prototype in function 
function user(name){
    name = "SArthak";
}
console.log(user.prototype);



// Prototype Chaining

let animal = {
    eat(){
        console.log("eats");
    }
}
let dog = {
    bark(){
        console.log("barks..");
    }
}
let puppy = {
    sleep(){
        console.log("sleeps.."); 
    }
}

Object.setPrototypeOf(dog, animal);  // sets animal as a prototype of dog..
Object.setPrototypeOf(puppy, dog);

puppy.eat()




// -- prototype in constructor

function person(name, age){
    this.name = name;
    this.age = age;
}
let greetperson = function(){
    console.log(` Hellow, ${this.name}, ${this.age}`);
}
const user1 = new person("Aayush", 22);
const user2 = new person("Rahul", 25);

person.prototype.greet = greetperson;  // here greet is the new property name.. created inside person function
user1.greet();
user2.greet();