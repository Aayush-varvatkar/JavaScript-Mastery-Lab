
What is asynchronous JavaScript?
    Asynchronous JavaScript allows certain operations to start without making the JavaScript thread wait for them to finish.


Call Stack?
    The Call Stack is a data structure that keeps track of which JavaScript functions are currently executing.
    It follows LIFO:


Web APIs / Runtime APIs
    Web APIs are browser-provided features that handle time-consuming tasks outside the single-threaded JavaScript engine 

    Because JavaScript only has one Call Stack and executes one command at a time, it offloads slow operations to the browser environment

    Examples:
        - setTimeout()
        - fetch()
        - DOM events
        - Browser networking APIs


Callback Queue (Task Queue)
    The Callback Queue, also called the Task Queue, stores callbacks that are ready to execute but are waiting for the Call Stack to become empty.


Event Loop
    The Event Loop is a mechanism that coordinates the Call Stack and the queues, checking when JavaScript can execute waiting callbacks.


Microtask Queue
    Promise callbacks are placed in the microtask queue.

    Important: Microtasks are (High priority than callback queue) and processed before task queue.