// Sarah Mohamed-Hamid
const readlineSync = require('readline-sync');

let n = Number(readlineSync.question("Enter a positive number (<= 1000): "));
let primes = [];

for (let num = 2; num <= n; num++) {
  let isPrime = true;

  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      isPrime = false;
      break;
    }
  }

  if (isPrime) {
    primes.push(num);
  }
}

let largestGap = 0;
let gapStart = 0;
let gapEnd = 0;
let totalGap = 0;

for (let i = 0; i < primes.length - 1; i++) {
  let gap = primes[i + 1] - primes[i];
  totalGap += gap;

  if (gap > largestGap) {
    largestGap = gap;
    gapStart = primes[i];
    gapEnd = primes[i + 1];
  }
}

let averageGap = totalGap / (primes.length - 1);

console.log("Primes up to " + n + ": [" + primes.join(", ") + "]");
console.log("The largest gap is " + largestGap + ", between " + gapStart + " and " + gapEnd);
console.log("The average gap is " + averageGap.toFixed(2));