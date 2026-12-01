let num = [1, 22, 3, 44, 5, 66, 79];
/*
for(let i=0; i<num.length; i++){
  console.log(num[i]);
}
*/

//For Each loop
num.forEach((element)=> {
 console.log(element * element);
})

// For of loop
for(let item of  num){
  console.log(item);
}

// For in loop
for(let i in num){
  console.log(i)
}

//Array.from
let name = "Aayush"
let conv = Array.from(name)
console.log(conv)


// Map method -   array method used to transform every element of an array and return a new array.
let maparr = [1,2,3,4,5,6];
let mapres = maparr.map((elem)=>{
  return elem * elem;
})
console.log(mapres);


// filter()  -  array method used to filter elements based on a condition. returns a new array.
let filarr = [12,2,9,36,7,14,11,88];
let filres = filarr.filter((elem)=>{
  return elem % 2===0;
})
console.log(filres);


// reduce() method -   array method used to reduce all elements of an array into a single value.
let reduarr = [1,2,33,4,5,6];
let redures = reduarr.reduce((accumulator, CurrentValue)=>{
  return accumulator + CurrentValue;
}, 100);
console.log(redures);

// Use reduce to find maximum number.
let maxreduce = reduarr.reduce((max, num)=>{
  return num>max? num: max;
}, reduarr[0]);
console.log(maxreduce);



// find() →       Returns the first element that satisfies the condition.
// findIndex() →  Returns the index of the first element that satisfies the condition.
let findarr = [11, 39, 60, 80, 43, 90];;
console.log(findarr.find( num => num%2==0))
console.log(findarr.findIndex(num => num>50));



// some() →     Checks whether at least ONE element satisfies the condition.
// every() →    Checks whether ALL elements satisfy the condition.
 let checkarr = [1, 3, 5, 7, 8, 9, -2, 65, 22, -54];
 console.log(checkarr.some(num => num<0));
 console.log(checkarr.every(num => num>0));
 
 