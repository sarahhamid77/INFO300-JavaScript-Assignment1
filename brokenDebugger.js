// Sarah Mohamed-Hamid
const readlineSync = require('readline-sync');

// Fixed: used Number() so input values are numbers, not strings
let start = Number(readlineSync.question("Enter start number: "));
// Fixed: used Number() so input values are numbers, not strings
let end = Number(readlineSync.question("Enter end number: "));

let count = 0;
for (let i = start; i <= end; i++) {
  // Fixed: used % 2 === 0 to correctly check if a number is even
  if (i % 2 === 0) {
    // Fixed: changed =+ to += so count increases by 1 each time
    count += 1;
  }
}

console.log("Even numbers between " + start + " and " + end + ": " + count);