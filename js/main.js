// let name = prompt("Enter your name");
// let age = prompt("Enter your age");
// let birthYear = 2026 - Number(age);
// console.log("Hello " + name + "! You are " + age + " years old and you were born around " + birthYear);



// let egp = Number(prompt("Enter amount in EGP"));
// let usd = 53.50;
// let eur = 59.50;
// let gbp = 61.50;
// let dollar = egp / usd;
// let euro = egp / eur;
// let pound = egp / gbp;
// console.log(
//     egp + " EGP = $" + dollar.toFixed(2) +
//     " USD, " + euro.toFixed(2) +
//     " EUR, " + pound.toFixed(2) + " GBP"
// );



// let num = Number(prompt("Enter a number"));
// if (num % 2 == 0) {
//     console.log(num + " is an even number");
// } else {
//     console.log(num + " is an odd number");
// }


// let hour = 14;
// if (hour >= 0 && hour <= 11) {
//     console.log("Good morning!");
// } 
// else if (hour >= 12 && hour <= 17) {
//     console.log("Good afternoon!");
// } 
// else {
//     console.log("Good evening!");
// }



// let score1 = Number(prompt("Enter first score"));
// let score2 = Number(prompt("Enter second score"));
// let score3 = Number(prompt("Enter third score"));
// let average = (score1 + score2 + score3) / 3;
// if (average >= 50) {
//     console.log("Average: " + average.toFixed(2) + ", Status: Pass");
// } else {
//     console.log("Average: " + average.toFixed(2) + ", Status: Fail");
// }




// let num1 = Number(prompt("Enter first number"));
// let num2 = Number(prompt("Enter second number"));
// let operator = prompt("Enter operator (+, -, *, /)");

// switch (operator) {
//     case "+":
//         console.log(num1 + " + " + num2 + " = " + (num1 + num2));
//         break;
//     case "-":
//         console.log(num1 + " - " + num2 + " = " + (num1 - num2));
//         break;
//     case "*":
//         console.log(num1 + " * " + num2 + " = " + (num1 * num2));
//         break;
//     case "/":
//         console.log(num1 + " / " + num2 + " = " + (num1 / num2));
//         break;
//     default:
//         console.log("Invalid operator");
// }




// let num = Number(prompt("Enter a number"));
// for (let i = 1; i <= 10; i++) {
//     console.log(num + " x " + i + " = " + (num * i));
// }




// let num = Number(prompt("Enter a number"));
// for (let i = 2; i <= 10; i += 2) {
//     console.log(i);
// }




// let result = 1;
// for (let i = 5; i >= 1; i--) {
//     result = result * i;
// }
// console.log(result);



// let n = 1;
// while (n * n <= 50) {
//     n++;
// }
// console.log(n);




// let num1 = Number(prompt("Enter first number"));
// let num2 = Number(prompt("Enter second number"));
// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;
// console.log("After Swapping: num1=" + num1 + ", num2=" + num2);




// let age = Number(prompt("Enter your age"));
// let hasTicket = prompt("Do you have a ticket? yes/no");
// let access = age >= 18 || hasTicket == "yes";
// console.log("Access granted: " + access);





// let a = Number(prompt("Enter first number"));
// let b = Number(prompt("Enter second number"));
// let c = Number(prompt("Enter third number"));
// if (a > b) {
//     if (a > c) {
//         console.log("Largest number is: " + a);
//     } else {
//         console.log("Largest number is: " + c);
//     }
// } else {
//     if (b > c) {
//         console.log("Largest number is: " + b);
//     } else {
//         console.log("Largest number is: " + c);
//     }
// }




// let hours = Number(prompt("Enter working hours"));
// let rate = Number(prompt("Enter hourly rate"));

// let regular;
// let overtime;
// if (hours > 40) {
//     regular = 40 * rate;
//     overtime = (hours - 40) * rate * 1.5;
// } else {
//     regular = hours * rate;
//     overtime = 0;
// }

// let total = regular + overtime;
// console.log("Regular: $" + regular +
//     ", Overtime: $" + overtime +
//     ", Total: $" + total);






// let weight = Number(prompt("Enter your weight in kg"));
// let height = Number(prompt("Enter your height in meters"));
// let bmi = weight / (height * height);

// if (bmi < 18.5) {
//     console.log("Underweight");
// } else if (bmi < 25) {
//     console.log("Normal");
// } else if (bmi < 30) {
//     console.log("Overweight");
// } else {
//     console.log("Obese");
// }

// console.log("BMI: " + bmi.toFixed(2));






// let amount = Number(prompt("Enter purchase amount"));
// let tax = amount * 0.10;
// let discount = 0;

// if (amount > 100) {
//     discount = amount * 0.05;
// }

// let finalPrice = amount + tax - discount;

// console.log("Subtotal: $" + amount);
// console.log("Tax: $" + tax);
// console.log("Discount: $" + discount);
// console.log("Final: $" + finalPrice);





// switch (operation) {

//     case 1:
//         console.log("Your balance is: $" + currentBalance);
//         break;

//     case 2:
//         let withdraw = Number(prompt("Enter amount to withdraw"));

//         currentBalance = currentBalance - withdraw;

//         console.log("Withdrew $" + withdraw + ". New balance: $" + currentBalance);
//         break;

//     case 3:
//         let deposit = Number(prompt("Enter amount to deposit"));

//         currentBalance = currentBalance + deposit;

//         console.log("Deposited $" + deposit + ". New balance: $" + currentBalance);
//         break;

//     default:
//         console.log("Invalid operation");
// }








// for (let i = 1; i <= 100; i++) {

//     if (i % 3 == 0 && i % 5 == 0) {
//         console.log("FizzBuzz");
//     }
//     else if (i % 3 == 0) {
//         console.log("Fizz");
//     }
//     else if (i % 5 == 0) {
//         console.log("Buzz");
//     }
//     else {
//         console.log(i);
//     }

// }







// let rows = Number(prompt("Enter number of rows"));

// for (let i = 1; i <= rows; i++) {

//     let stars = "";

//     for (let j = 1; j <= i; j++) {
//         stars = stars + "*";
//     }

//     console.log(stars);
// }





// let num = prompt("Enter a number");
// let sum = 0;

// for (let i = 0; i < num.length; i++) {
//     sum = sum + Number(num[i]);
// }

// console.log("Sum of digits: " + sum);


