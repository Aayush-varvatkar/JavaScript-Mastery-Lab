// Write a recursive function for factorial.
/*
    let res = 1
    function factorial(num){
        if (num==1) {
            return console.log(res);   //although this approach works but it uses global scope variable.. 
        res *= num;                    //      which might create problem further onabort.apply.
        }
        factorial(num-1)
    }
    factorial(5)
*/

let factorial = function(num){
    if (num ==  1) {
        return 1
    }
    return num * factorial(num-1)
}
console.log(factorial(5));
    


// Write recursive Fibonacci function.
let Fibonacci = (idx) =>{
    if (idx<=1) {
        return idx
    }
    return Fibonacci(idx-1) + Fibonacci(idx-2);
}
console.log(Fibonacci(6))   // index position of Fabonacci series..



// Create a function that finds power using recursion.
let power = function(num,pow){
    if (pow<=0) {    
        return 1
    }
    return num * power(num,pow-1);
    
}
console.log(power(2,3));


// Create an IIFE that prints "Executed".
(function IIFE(){
    console.log("Executed")
})();


//Write a function that memoizes factorial calculation.
let cache = {}
let fact = (num)=>{

    if (num in cache) return cache[num];

    if(num<=1) return 1;
    let result = num * fact(num-1);

    cache[num] = result;
    return result;
}
console.log(fact(5));


// Create a closure counter function.
let clouser = () => {
    let count = 0;

    return { 
    increment: () => { return ++count},
    decrement: () => { return --count},
    getvalue : () => { return count}
}
}
let value = clouser();
console.log(value.increment());
console.log(value.increment());
console.log(value.decrement());
console.log(value.getvalue());



// Write a function currying example for addition.
let add = (a) => {
    return (b) => {
        return (c) => {
            return a + b + c;
        }
    }
}
console.log(add(12)(34)(56));



// Create debounce function logic.
let debounce = (func, delay)=>{
    let timer;
    return function(){
        clearTimeout(timer);

        timer = setTimeout(()=>{
           func() 
        }, delay)
    }
}
let sayhellow = () =>{
    console.log("hellow");
}
let debouncehellow = debounce(sayhellow, 1000);
debouncehellow();



// Create throttle function logic.
let throttle = (func, delay)=>{
    let throttleinterval = false;

    return function(){
        if(throttleinterval) return;
        
        func();
        throttleinterval = true;

        setTimeout(()=>{
            throttleinterval = false
        },delay)
    }

}
let hello = () => {
    console.log("Executed")
}
let executethrottle = throttle(hello, 1000);
executethrottle();



// Write a function that executes only once.
let track = false;
let executeonce = () => {
    if (track) return;
     
    console.log("once only");
    track = true
    
};
executeonce();
executeonce();



// Create custom implementation of map.
function custommap(arr, callback){
    let newarr = [];
    arr.forEach((num)=>{
        let result =0;
        result = callback(num);
        newarr.push(result);
    })
    return newarr;
}
let arr1 = [1,2,3,4,5];
let arr2 = [6,7,8,9,10]
console.log(custommap(arr1, num=> num + 2))
console.log(custommap(arr2, num=> num -1))



// Create custom implementation of filter.
let customfilter = (arr, callback) =>{
    let filteredarr = [];
    arr.forEach((num)=>{
        let result = callback(num);
        if(result) filteredarr.push(num);
    })
     return filteredarr
}
let numarr = [56,62,72,26,51,12,36,84];
console.log(customfilter(numarr, integers => integers>50));
console.log(customfilter(numarr, num => num % 3 === 0));



// Create custom implementation of reduce.
customreduce = function(arr, callback, initialval){
    let result = initialval;
    for(let i=0; i<arr.length; i++){
        result = callback(result, arr[i]);
    }
    return result;
}
let accarr = [2,35,8,98,67,3,91,4,7];
console.log(customreduce(accarr, (acc, num)=> acc + num, 0))



// Create custom forEach.
let customforeach = (arr, callback) => {
    for(let i =0; i<arr.length; i++){
        callback(arr[i]);
    }
}
let arreach = [2,35,8,98,67,3,91,4,7];
console.log(customforeach(arreach, num => num+2));
// unfinished question