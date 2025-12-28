var city = prompt("Enter your city name:");
if (city.toLowerCase() === "karachi") {
    alert("Welcome to city of lights");
}

var gender = prompt("Enter your gender (male/female):");
if (gender.toLowerCase() === "male") {
    alert("Good Morning Sir.");
} else if (gender.toLowerCase() === "female") {
    alert("Good Morning Ma’am.");
}

var firstNum = +prompt("Enter first number:");
var secondNum = +prompt("Enter second number:");
var operation = prompt("Enter operation (+, -, *, /, %):");

if (operation === "+") {
    alert(firstNum + " + " + secondNum + " = " + (firstNum + secondNum));
} else if (operation === "-") {
    alert(firstNum + " - " + secondNum + " = " + (firstNum - secondNum));
} else if (operation === "*") {
    alert(firstNum + " * " + secondNum + " = " + (firstNum * secondNum));
} else if (operation === "/") {
    alert(firstNum + " / " + secondNum + " = " + (firstNum / secondNum));
} else if (operation === "%") {
    alert(firstNum + " % " + secondNum + " = " + (firstNum % secondNum));
} else {
    alert("Invalid operation");
}

var signalColor = prompt("Enter traffic signal color (Red, Yellow, Green):").toLowerCase();
if (signalColor === "red") {
    alert("Must Stop");
} else if (signalColor === "yellow") {
    alert("Ready to move");
} else if (signalColor === "green") {
    alert("Move now");
}

var fuel = parseFloat(prompt("Enter remaining fuel in litres:"));
if (fuel < 0.25) {
    alert("Please refill the fuel in your car");
}

var sub1 = +prompt("Enter Marks for Subject 1:");
var sub2 = +prompt("Enter Marks for Subject 2:");
var sub3 = +prompt("Enter Marks for Subject 3:");
var totalMaxMarks = +prompt("Enter Total Marks:");

var obtainedMarks = sub1 + sub2 + sub3;
var percentage = (obtainedMarks / totalMaxMarks) * 100;

var grade, remarks;

if (percentage >= 80) {
    grade = "A-one"; remarks = "Excellent";
} else if (percentage >= 70) {
    grade = "A"; remarks = "Good";
} else if (percentage >= 60) {
    grade = "B"; remarks = "You need to improve";
} else {
    grade = "Fail"; remarks = "Sorry";
}

document.write("<h1>Marks Sheet</h1>");
document.write("Total Marks: " + totalMaxMarks + "<br>");
document.write("Marks Obtained: " + obtainedMarks + "<br>");
document.write("Percentage: " + percentage + "%<br>");
document.write("Grade: " + grade + "<br>");
document.write("Remarks: " + remarks + "<br>");

var secretNum = 7;
var userGuess = +prompt("Guess the secret number (1 to 10):");

if (userGuess === secretNum) {
    alert("Bingo! Correct answer");
} else if (userGuess + 1 === secretNum || userGuess - 1 === secretNum) {
    alert("Close enough to the correct answer");
}

var num = +prompt("Enter a number to check divisibility by 3:");
if (num % 3 === 0) {
    alert("The number is divisible by 3");
}

var num = +prompt("Enter a number to check if it's Even or Odd:");
if (num % 2 === 0) {
    alert("It is an Even number");
} else {
    alert("It is an Odd number");
}

var temp = +prompt("Enter current temperature:");
if (temp > 40) {
    alert("It is too hot outside.");
} else if (temp > 30) {
    alert("The Weather today is Normal.");
} else if (temp > 20) {
    alert("Today’s Weather is cool.");
} else if (temp > 10) {
    alert("OMG! Today’s weather is so Cool.");
}

