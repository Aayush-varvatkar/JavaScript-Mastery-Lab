
// Create an array containing numbers, strings, boolean, and another array. Print only the nested array value.
let arr = [ 10, 20, "Aayush", "JavaScript", true, false, [1, 2, 3, 4] ];
console.log(arr[6][1]);
console.log(arr[6][2]);

// print  last element of an array.
console.log(arr[arr.length-1]);

// Swap the second and second-last element using indexing.
let numarr = [1,2,3,4,5,6,7,8,9]
 let first = numarr[1];
 let sec = numarr[numarr.length-2];
 let temp = first
 numarr[1] = sec;
 numarr[numarr.length-2] = temp;
 console.log(numarr);
 

//  Create a 2D array and print all first elements of inner arrays.
let d2arr = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];
console.log(d2arr[1][0]);
console.log(d2arr[1][1]);
console.log(d2arr[1][2]);


// Find the sum of all diagonal elements in a 3x3 matrix.
let sum = d2arr[0][0] + d2arr[1][1] + d2arr[2][2];
console.log(sum);


// Reverse only first half of array.
let revarr = [4, 3, 2, 1, 5, 6, 7, 8];
let half = Math.floor(revarr.length / 2);
for (let i = 0; i < half/2; i++) {
    let temp = revarr[i];
    revarr[i] = revarr[half-i-1];
    revarr[half-i-1] = temp;
}
console.log(revarr);    


// Sort array so even numbers come first and odd later.
let sortarr = [4, 3, 2, 1, 5, 6, 7, 8];
let evenodd = sortarr.sort((a,b)=>{
    if(a%2==0 && b%2!=0){
        return -1
    }
    else if(a%2!=0 && b%2==0){
        return 1;
    }
});
console.log(evenodd);


// Merge 3 arrays and remove duplicate values.
let concatarr1 = [1, 2, 3, 4, 5];
let concatarr2 = [4, 5, 6, 7, 8];
let concatarr3 = [8, 9, 10, 11, 12];

let concatination = concatarr1.concat(concatarr2, concatarr3);
console.log(concatination);

let unique = [];
for(let i=0; i<concatination.length; i++){
    if(!unique.includes(concatination[i])){
        unique.push(concatination[i])
    } 
}
console.log(unique);



// Create array of names and convert all to uppercase.
let names = ["Aayush", "Rahul", "Sarthak", "Priya", "Neha", "Rohan"];
let touppercase = names.map((names)=>{
    return names.toLocaleUpperCase()
})
console.log(touppercase);


// Filter all students with marks > 80
let students = [
    { name: "Aayush", marks: 85 },
    { name: "Rahul", marks: 72 },
    { name: "Sarthak", marks: 91 },
    { name: "Priya", marks: 68 },
    { name: "Neha", marks: 95 },
    { name: "Rohan", marks: 56 }
];
let filstudents = students.filter(({marks})=>{
    return marks > 80;
})
console.log(filstudents);


// Calculate average using reduce.
let numarr = [22,3,56,1,5,44,3,6,5,96];
let sumres = numarr.reduce((acc, curr)=>{
   return acc + curr;
},0)
let avgres = sumres / numarr.length;
console.log(avgres);
// let average = numarr.reduce((acc, curr) => acc + curr, 0) / numarr.length;



// Count occurrences of numbers in array. 
let occurnums = [1, 2, 3, 2, 1, 4, 2, 3, 1];
let countoccur = occurnums.reduce((acc, curr)=>{
    acc[curr] = (acc[curr] || 0) + 1;
    return acc
}, {})
console.log(countoccur);



// Sort array of objects by age.
let people = [
    { name: "Aayush", age: 22 },
    { name: "Rahul", age: 25 },
    { name: "Sarthak", age: 21 },
    { name: "Priya", age: 24 },
    { name: "Neha", age: 19 },
    { name: "Rohan", age: 28 }
];
console.log(people.sort((a, b) => a.age - b.age));



// Find total price of shopping cart.
let cart = [
    { name: "Laptop", price: 50000 },
    { name: "Mouse", price: 500 },
    { name: "Keyboard", price: 1500 },
    { name: "Headphones", price: 2000 },
    { name: "Monitor", price: 12000 },
    { name: "USB Cable", price: 300 }
];
let totalshopping = cart.reduce((acc, curr)=>{ 
    return acc + curr.price;
},0);
console.log(totalshopping);


// Group users by age.
let users = [
    { name: "Aayush", age: 22 },
    { name: "Rahul", age: 25 },
    { name: "Sarthak", age: 22 },
    { name: "Priya", age: 24 },
    { name: "Neha", age: 25 },
    { name: "Rohan", age: 22 }
];
let gu = users.reduce((acc, group)=>{
    acc[group.age] = (acc[group.age] || []);
    acc[group.age].push(group);
    return acc;
},{})
console.log(gu);            



// Chain filter and map.
let chainarr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let chainres = chainarr.filter(num => num%2==0).map(num => num*num);
console.log(chainres);



// hard map question..
let products = [
  { name: "Laptop", price: 50000 },
  { name: "Phone", price: 20000 },
];
let discountres = products.map((elem)=>{
    elem.discount = elem.price - elem.price *10/100;
    return elem;
})
console.log(discountres);



// Hard Filter questions:
let filusers = [
  { name: "Anubhav", active: true },
  { name: "Rahul", active: false },
  { name: "Aman", active: true },
];
let filres = filusers.filter(elem => elem.active === true)
console.log(filres);



// hard find question 
let findarr = [
  { username: "rahul" },
  { username: "admin" },
  { username: "aman" }
];
let findadmin = findarr.find(elem => elem.username === "admin")
console.log(findadmin);



// Hard Indexof question
let Indexarr = [
  { name: "A", marks: 90 },
  { name: "B", marks: 30 },
  { name: "C", marks: 70 },
];
let indexoffail = Indexarr.findIndex(elem => elem.marks <= 40);
console.log(indexoffail);



// Hard Some question
let someproducts = [
  { name: "Laptop", stock: 5 },
  { name: "Phone", stock: 0 },
];
console.log(someproducts.some(elem => elem.stock<=0));


// Hard every() question
let everystudents = [
  { name: "A", marks: 80 },
  { name: "B", marks: 45 },
  { name: "C", marks: 60 },
];
console.log(everystudents.every(elem => elem.marks>= 40));
