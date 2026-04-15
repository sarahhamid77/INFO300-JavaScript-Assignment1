// Sarah Mohamed-Hamid
const readlineSync = require('readline-sync');

let text = readlineSync.question("Enter a string: ");
text = text.toLowerCase();

let counts = {};
let firstRepeat = "";

for (let i = 0; i < text.length; i++) {
  let ch = text[i];

  if (ch >= 'a' && ch <= 'z') {
    if (counts[ch]) {
      counts[ch]++;
      if (firstRepeat === "") {
        firstRepeat = ch;
      }
    } else {
      counts[ch] = 1;
    }
  }
}

console.log("Letter frequencies:");
for (let letter in counts) {
  console.log(letter + ": " + counts[letter]);
}

console.log("First repeated letter: " + firstRepeat);