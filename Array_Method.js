let num = [1, 2, 3, 5, 55, 64, 58, 85, 96, 47, 22, 21, 15, 54, 44];
console.log(num);

/*
let b = num.toString();
console.log(b);

let c = num.join("_");
let d = num.join(" and ");
console.log(c, d); 
*/

/*
//num.pop() // removes last element from array
 // console.log(num)
let r1 = num.pop() // returns the popped element
console.log(r1)
*/

/*
//num.push(89) // adds new element at the end of array
//console.log(num)
let r2 = num.push(89);
console.log(num, r2)
*/

/*
//num.shift() // removes first element from array
//console.log(num)
let r3 = num.shift() // returns the shifted element
console.log(r3)
*/

//num.unshift(44); // adds new element at the beginning of array
//console.log(num);



// Array from
// document.getElementsByClassName("class-name")
// let  a = document.getElementsByClassName("class-name")
// Array.from(a)


// slice()      → Extracts elements without changing the original array.
// array.slice(start, end);
let arr = [1, 2, 3, 5, 55, 64, 58, 85, 96, 47, 22, 21, 15, 54, 44];
let sliceres = arr.slice(3,9);
console.log(sliceres);




// splice()     → Adds, removes, or replaces elements by modifying the original array.
// array.splice(startidx, deleteCount, item1, item2, ...);
//      item1, item2 → Optional elements to insert.
let arr2 = [1, 2, 3, 5, 55, 64, 58, 85, 96, 47, 22, 21, 15, 54, 44];
console.log(arr2.splice(3,2,101,102));
console.log(arr2);

// indexof() method to find index of element
console.log(arr2.indexOf(15));

// includes() method to check if array contains the particular valus..
console.log(arr2.includes(32));

// join() array 
console.log(arr2.join('.'));


// Merge two arrays using spread operator.
let num1 = [1,2,3];
let num2 = [4,5,6];
let num3 = [...num1, ...num2];
console.log(num3);


// Find maximum value using Math.max.
let maxarr = [45, 12, 89, 34, 67, 100, 23];
console.log(Math.max(...maxarr));
console.log(Math.min(...maxarr));



// Swap two variables using destructuring.
let destrucarr = [2,6]
let [a,b] = destrucarr;
[a,b]  = [b,a] 
console.log(a,b);

// Arrary Sort
let sortarr = [50, 10, 100, 5, 25];
console.log(sortarr.sort((a,b)=> a-b)); // accending
console.log(sortarr.sort((a,b)=> b-a)); // decending


// concat():   concat() is an array method used to join two or more arrays and returns a new array.
// let concatarr1 = [1, 2, 3];
// let concatarr2 = [4, 5,9];
let concatination = concatarr1.concat(concatarr2);
console.log(concatination);



// Flat() method -   converts an array containing other arrays into a single-level array.
let nestedarr = [1, 2, [3, 4], [5, 6]];
let flatres = nestedarr.flat();
console.log(flatres);




// Set() -      Set is a built-in object that stores unique values only.
//              Set is not an array method. It's a built-in JavaScript collection.

let duplicatearr = [1, 2, 3, 2, 4, 3, 5, 1];

let setres = new Set(duplicatearr);  // return object
console.log(setres);

let setArrayRes = [...new Set(duplicatearr)]  // returns array
console.log(setArrayRes);

// Set methods

// add()
setres.add(20);

// delete()
myset.delete(20);

// has()
console.log(myset.has(20)); 

// size()
console.log(myset.size);

// Clear()
myset.clear();