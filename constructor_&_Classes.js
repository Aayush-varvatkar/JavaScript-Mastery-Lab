
// Constructor :-
//         A constructor is a function that acts like a blueprint for creating objects.

let Person = function(name, age, city, isVerified){     // constructor name should be in pascal case
    this.name = name;  
    this.age = age;
    this.city = city;
    this.isVerified = isVerified;
}

let showProfile = function(){  
    if (this.isVerified) {
        console.log(`Name: ${this.name} age:${this.age} is verified person`);
    }
    else console.log("Access denied");
    
}

Person.prototype.showProfile = showProfile;     // Prototype inheritance

const user1 = new Person("Aayush", 21, "Mumbai", true);
const user2 = new Person("Sarthak", 21, "Banglore", true);
const user3 = new Person("Kartik", 26, "manglore", false);
const user4 = new Person("antshant", 15, "Banglore", true);

// console.log(user1);
// console.log(user2);
// console.log(user3);
// console.log(user4);


user1.showProfile()
user2.showProfile()
user3.showProfile()
user4.showProfile()






Class:- 
        // cleaner syntax for creating objects
        // instead of writing a constructor function and separately adding methods to its prototype, we can write:

class Insaan {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    greetPerson(){              // method strore inside class prototype
        console.log(`Name ${this.name}; Age ${this.age}`);
    }
}
const insaan1 = new Insaan("Aayush", 21);
insaan1.greetPerson()




// Inheritance using classes :-
//         Inheritance means one class can reuse the properties and methods of another class.  


// The extends keyword is used to inherit properties and methods from a parent class into a child class.

class Student extends Insaan{
    constructor(name, age, course){

        // The super keyword is used to access and call the parent class's constructor or methods from a child class.
        
        super(name, age);
        this.course = course;
    }
    study(){
        console.log(`${this.name} studies in ${this.course}`);
    }
}
let s1 = new Student("Aayush", 21, "BE Comps")
s1.greetPerson();
s1.study();