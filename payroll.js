const readline = require('readline-sync');

const employees = [];
const numberOfEmployees = 3;

for (let i = 0; i < numberOfEmployees; i++) {
  console.log(`\nEmployee #${i + 1}`);

  let name = readline.question('Enter employee name: ').trim();

  while (name === '') {
    console.log('Name cannot be empty.');
    name = readline.question('Enter employee name: ').trim();
  }

  let hourlyWage = Number(readline.question('Enter hourly wage: '));
  while (isNaN(hourlyWage) || hourlyWage <= 0) {
    console.log('Invalid input. Wage must be a positive number.');
    hourlyWage = Number(readline.question('Enter hourly wage: '));
  }

  let hoursWorked = Number(readline.question('Enter hours worked: '));
  while (isNaN(hoursWorked) || hoursWorked < 0 || hoursWorked > 80) {
    console.log('Invalid input. Hours must be between 0 and 80.');
    hoursWorked = Number(readline.question('Enter hours worked: '));
  }

  const regularHours = Math.min(hoursWorked, 40);
  const overtimeHours = Math.max(hoursWorked - 40, 0);

  const regularPay = regularHours * hourlyWage;
  const overtimePay = overtimeHours * hourlyWage * 1.5;
  const totalPay = regularPay + overtimePay;

  employees.push({
    name: name,
    totalHours: hoursWorked,
    regularPay: regularPay,
    overtimePay: overtimePay,
    totalPay: totalPay
  });
}

let highestPaidEmployee = employees[0];

for (let i = 1; i < employees.length; i++) {
  if (employees[i].totalPay > highestPaidEmployee.totalPay) {
    highestPaidEmployee = employees[i];
  }
}

console.log('\n===== PAYROLL REPORT =====');
console.log('Name\tHours\tRegular Pay\tOvertime Pay\tTotal Pay');

for (let i = 0; i < employees.length; i++) {
  console.log(
    `${employees[i].name}\t${employees[i].totalHours}\t$${employees[i].regularPay.toFixed(2)}\t\t$${employees[i].overtimePay.toFixed(2)}\t\t$${employees[i].totalPay.toFixed(2)}`
  );
}

console.log('\nHighest-Paid Employee:');
console.log(
  `${highestPaidEmployee.name} with total pay of $${highestPaidEmployee.totalPay.toFixed(2)}`
);
