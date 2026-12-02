
let student = {
    name: "Aayush",
    age: 21,
    city: "mumbai"
}

// Access properties using dot notation.
console.log(student.name);

// Access properties using bracket notation.
console.log(student["name"]);

// Add new property dynamically.
student.profession = "SDE"
console.log(student);

// Update existing property.
student.age = 22;
console.log(student);

// Delete a property.
delete student.profession;
console.log(student);

// Create object method.
//                When a function is stored inside an object as a property, it is commonly called a method.
let person = {
    name: "Sahil",
    age: 47,
    greet(){
        console.log("Executed");
    }
}
person.greet();


// Use this keyword inside method.
let person2 = {
    name: "Hina",
    age: 47,
    greet(){
        console.log(`Hii I'm ${this.name} `);
    }
}
person2.greet();



// Create nested object.
let person3 = {
    name: "Mikey",
    age: 15,
    gang: {
        First: "Tokya manji",
        second: "Kanto manji",
        third: "Bonten"
    }
}
// Access deeply nested property.
console.log(person3.gang.third);



// Destructure object properties.
let student2 = {
    name: "Aayush",
    city: "mumbai"
}
let {name} = student2;
console.log(name);

// Rename variables while destructuring.
let {city:Place} = student2;
console.log(Place);

// Add default values during destructuring.
let {age = 21} = student2;
console.log(age);



// Use Object.keys() on object.
let student3 = {
    name: "Aayush",
    age: 21,
    city: "mumbai"
}
let keys = Object.keys(student3);
console.log(keys);

// Use Object.values().
let values = Object.values(student3);
console.log(values);

// Use Object.entries().        // returns array.. [convert object to array]
let entries = Object.entries(student3);
console.log(entries);



// Object.Freeze()   - Prevents adding, deleting, or modifying the object's own properties.
let user2 = {
    name: "Aayush",
    age: 21,
    city: "mumbai"
}
Object.freeze(user2);
user2.age = 22;
user2.state = "MH"
console.log(user2);


// Object.seal()  - Prevents adding or deleting properties, but allows existing properties to be modified.
let user3 = {
    name: "Aayush",
    age: 21,
    city: "mumbai"
}
Object.seal(user3)
user3.state = "MH";
user3.city = "Banglore";
console.log(user3);


// in operator -  Checks whether a property exists
let User4 = {
    name: "Aayush",
    age: 21,
}
console.log("name" in User4);
console.log("city" in User4);




// for...in Iteration over object
let user4 = {
    name: "Baji",
    age: 17,
    gang: "Toman"
}
for(let keys in user4){
    console.log(keys, user4[keys]);  
}



