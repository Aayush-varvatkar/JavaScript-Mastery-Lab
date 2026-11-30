

//Currying:  
                    //  Function Currying is a JavaScript technique in which we convert a function that takes    multiple arguments into a sequence of functions, where each function takes one argument at a time.

    function add(a, b, c) {
        return a + b + c;
    }
    console.log(add(10, 20, 30)); // 60 




// Debouncing:    
            //   Debouncing in JavaScript is a technique that delays the execution of a function until a certain amount of time has passed without the function being called again.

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





//Closure 
        // Closure in JavaScript is a function that remembers and has access to variables from its outer (lexical) scope, even after the outer function has finished executing.

    function outer() {
        let count = 10;
        return function inner() {
            console.log(count);
        };
    }
    let result = outer();
    result(); // 10



// Throttle: 
                // Throttling is a technique in JavaScript that limits how frequently a function can execute by ensuring it runs at most once within a specified time interval.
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