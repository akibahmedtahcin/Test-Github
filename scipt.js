'use strict';

function greet(name = 'World') {
    return `Hello, ${name}!`;
}

function add(a, b) {
    const x = Number(a) || 0;
    const y = Number(b) || 0;
    return x + y;
}

function multiply(a, b) {
    const x = Number(a) || 0;
    const y = Number(b) || 0;
    return x * y;
}

async function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Simple CLI: node scipt.js greet [name] | add x y | mul x y
if (require.main === module) {
    const [,, cmd, ...args] = process.argv;
    switch (cmd) {
        case 'greet':
            console.log(greet(args[0]));
            break;
        case 'add':
            console.log(add(args[0], args[1]));
            break;
        case 'mul':
            console.log(multiply(args[0], args[1]));
            break;
        case 'wait-demo':
            (async () => {
                console.log('Waiting 1s...');
                await wait(1000);
                console.log('Done.');
            })();
            break;
        default:
            console.log('Usage: node scipt.js greet [name] | add x y | mul x y | wait-demo');
    }
}

module.exports = { greet, add, multiply, wait };