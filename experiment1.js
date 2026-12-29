const EventEmitter = require('events');
const event = new EventEmitter();

// Custom EventEmitter
event.on('greet', () => {
    console.log("Hello! Welcome to Node.js");
});

event.on('exit', () => {
    console.log("Exiting program");
});

event.emit('greet');
event.emit('exit');

// DOM-like event handling
event.on('click', () => {
    console.log("Button Clicked");
});

event.on('mouseover', () => {
    console.log("Mouse Over Button");
});

event.emit('click');
event.emit('mouseover');

// Event Loop
console.log("Start");

setTimeout(() => {
    console.log("SetTimeout");
}, 0);

setImmediate(() => {
    console.log("SetImmediate");
});

process.nextTick(() => {
    console.log("NextTick");
});

console.log("End");