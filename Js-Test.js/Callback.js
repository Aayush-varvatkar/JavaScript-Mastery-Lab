// Passing function as argument to other function..

/*
function ProcessUser(name, callback){
    
    console.log(`Process USER: ${name}`);
    
    callback(name);
}
function greet(name){
    console.log(`Welcome ${name}`);
    
}
ProcessUser("Aayush", greet)

*/


function makeGreeter(greeting){
    return function greet(name){
        console.log(`${greeting} ${name}`);
    }
}

let hellogreeter = makeGreeter("Hello");
hellogreeter("Aayush")