

// // Q1. Hello World 5 times

// for (var i = 1; i <= 5; i++) {
//     console.log("Hello World");
// }


// // Q2. Counting 1 to 10

// for (var i = 1; i <= 10; i++) {
//     console.log(i);
// }


// // Q3. Multiplication Table

// var number = Number(prompt("Enter table number:"));
// var length = Number(prompt("Enter table length:"));

// for (var i = 1; i <= length; i++) {
//     console.log(number + " x " + i + " = " + (number * i));
// }


// // Q4. Mobile Companies

// var A = ["Nokia", "Samsung", "Apple", "Sony", "Huawei"];

// for (var i = 0; i < A.length; i++) {
//     console.log(A[i]);
// }


// // Q5. Fruits Array

// var fruits = ["apple", "banana", "mango", "orange", "strawberry"];

// for (var i = 0; i < fruits.length; i++) {
//     console.log(fruits[i]);
// }


// // Q6. Initialize Array using Prompt

// var N = Number(prompt("How many items?"));
// var items = [];

// for (var i = 0; i < N; i++) {
//     var value = prompt("Enter item " + (i + 1));
//     items.push(value);
// }

// console.log("Your Array:", items);

// for (var j = 0; j < items.length; j++) {
//     console.log(items[j]);
// }


// // Q7a. Counting 1 to 15

// for (var i = 1; i <= 15; i++) {
//     console.log(i);
// }


// // Q7b. Reverse Counting

// for (var i = 10; i >= 1; i--) {
//     console.log(i);
// }


// // Q7c. Even Numbers

// for (var i = 0; i <= 20; i += 2) {
//     console.log(i);
// }


// // Q7d. Odd Numbers

// for (var i = 1; i <= 19; i += 2) {
//     console.log(i);
// }


// // Q7e. Series 2k to 20k

// for (var i = 2; i <= 20; i += 2) {
//     console.log(i + "k");
// }


// // Q8. Search Item in Array

// var A = ["cake", "apple pie", "cookie", "chips", "patties"];

// var search = prompt("What do you want to order?");
// var found = false;

// if (search !== null) {
//     for (var i = 0; i < A.length; i++) {
//         if (A[i].toLowerCase() === search.toLowerCase()) {
//             found = true;
//             break;
//         }
//     }
// }

// if (found) {
//     alert(search + " is available!");
//     console.log(search + " is available!");
// } else {
//     alert("Item is not available!");
//     console.log("Item is not available!");
// }


// // Q9. Find Largest Number

// var A = [24, 53, 78, 91, 12];
// var largest = A[0];

// for (var i = 1; i < A.length; i++) {
//     if (A[i] > largest) {
//         largest = A[i];
//     }
// }

// console.log("Largest:", largest);


// // Q10. Find Smallest Number

// var A = [24, 53, 78, 91, 12];
// var smallest = A[0];

// for (var i = 1; i < A.length; i++) {
//     if (A[i] < smallest) {
//         smallest = A[i];
//     }
// }

// console.log("Smallest:", smallest);


// // Q11. Find Largest and Smallest

// var A = [24, 53, 78, 91, 12];

// var largest = A[0];
// var smallest = A[0];

// for (var i = 1; i < A.length; i++) {

//     if (A[i] > largest) {
//         largest = A[i];
//     }

//     if (A[i] < smallest) {
//         smallest = A[i];
//     }
// }

// console.log("Largest:", largest);
// console.log("Smallest:", smallest);


// // Q12. Multiples of 5 from 1 to 100

// for (var i = 5; i <= 100; i += 5) {
//     console.log(i);
// }


// // Q13. Students and Scores

// var students = ["Ali", "Sami", "Taha", "Inam"];
// var scores = [58, 73, 89, 90];

// for (var i = 0; i < students.length; i++) {
//     console.log("Student: " + students[i] +
//         " | Score: " + scores[i]);
// }


// // Q14. Print Array up to Stop Value

// var scores = [12, 45, 3, 22, 34, 50];

// var stopValue = Number(prompt("Enter stop value:"));
// var found = false;

// for (var i = 0; i < scores.length; i++) {

//     console.log(scores[i]);

//     if (scores[i] === stopValue) {
//         found = true;
//         break;
//     }
// }

// if (!found) {
//     console.log("Stop value not found!");
// }


// // Q15. Nested For Loops (2D Array)

// var A = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ];

// for (var i = 0; i < A.length; i++) {

//     for (var j = 0; j < A[i].length; j++) {
//         console.log(A[i][j]);
//     }
// }


// // Q16. Decrease Number by 0.5

// var num = Number(prompt("Enter a positive number:"));

// for (; num > 0; num -= 0.5) {
//     console.log(num);
// }


// // Q17. Even / Odd Reporter

// for (var i = 0; i <= 20; i++) {

//     if (i % 2 === 0) {
//         console.log(i + " is Even");
//     } else {
//         console.log(i + " is Odd");
//     }
// }


// // Q18. Product of Odd Integers 1 to 7

// var product = 1;

// for (var i = 1; i <= 7; i += 2) {
//     product = product * i;
// }

// console.log("Product:", product);


// // Q19. Wedge of Stars

// var stars = Number(prompt("Enter initial number of stars:"));

// for (var i = stars; i >= 1; i--) {

//     var pattern = "";

//     for (var j = 1; j <= i; j++) {
//         pattern = pattern + "*";
//     }

//     console.log(pattern);
// }


// // Q20a. Same Stars in Every Line

// var lines = Number(prompt("Enter number of lines:"));

// for (var i = 1; i <= lines; i++) {
//     console.log("*****");
// }


// // Q20b. Increasing Star Pattern

// var lines = Number(prompt("Enter number of lines:"));

// for (var i = 1; i <= lines; i++) {

//     var pattern = "";

//     for (var j = 1; j <= i; j++) {
//         pattern = pattern + "*";
//     }

//     console.log(pattern);
// }


// // Q20c. Decreasing Star Pattern

// var lines = Number(prompt("Enter number of lines:"));

// for (var i = lines; i >= 1; i--) {

//     var pattern = "";

//     for (var j = 1; j <= i; j++) {
//         pattern = pattern + "*";
//     }

//     console.log(pattern);
// }
