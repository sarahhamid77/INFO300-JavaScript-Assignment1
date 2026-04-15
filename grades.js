const readline = require('readline-sync');

let currentAverage = Number(readline.question('Enter your current average: '));
while (isNaN(currentAverage) || currentAverage < 0 || currentAverage > 100) {
  console.log('Invalid input. Current average must be between 0 and 100.');
  currentAverage = Number(readline.question('Enter your current average: '));
}

let howManyScores = Number(
  readline.question('How many hypothetical final exam scores would you like to enter? ')
);

while (isNaN(howManyScores) || howManyScores <= 0 || !Number.isInteger(howManyScores)) {
  console.log('Invalid input. Please enter a positive whole number.');
  howManyScores = Number(
    readline.question('How many hypothetical final exam scores would you like to enter? ')
  );
}

const hypotheticalScores = [];

for (let i = 0; i < howManyScores; i++) {
  let finalExamScore = Number(
    readline.question(`Enter hypothetical final exam score #${i + 1}: `)
  );

  while (isNaN(finalExamScore) || finalExamScore < 0 || finalExamScore > 100) {
    console.log('Invalid input. Score must be between 0 and 100.');
    finalExamScore = Number(
      readline.question(`Enter hypothetical final exam score #${i + 1}: `)
    );
  }

  hypotheticalScores.push(finalExamScore);
}

function getLetterGrade(score) {
  if (score >= 90) return 'A';
  else if (score >= 80) return 'B';
  else if (score >= 70) return 'C';
  else if (score >= 60) return 'D';
  else return 'F';
}

console.log('\n===== GRADE FORECAST REPORT =====');
console.log('Final Exam Score\tFinal Course Average\tLetter Grade\tChange');

for (let score of hypotheticalScores) {
  const finalCourseAverage = currentAverage * 0.75 + score * 0.25;
  const letterGrade = getLetterGrade(finalCourseAverage);

  let change;
  if (finalCourseAverage > currentAverage) {
    change = 'Improved';
  } else if (finalCourseAverage < currentAverage) {
    change = 'Declined';
  } else {
    change = 'Stayed the same';
  }

  console.log(
    `${score}\t\t\t${finalCourseAverage.toFixed(2)}\t\t\t${letterGrade}\t\t${change}`
  );
}