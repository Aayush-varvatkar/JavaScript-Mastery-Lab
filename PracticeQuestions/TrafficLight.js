let signalcolor = prompt("Enter traffic light color").toLowerCase();

switch(signalcolor){
    case 'red': console.log("Stop");
        break;
    case 'yellow': console.log("slow down")
        break;
    case 'green': console.log("walk")
        break;
    default: console.log("invalid signal")
        break;
}