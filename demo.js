// var a = 10;
// var a = 20;

// console.log(a);
// prime calculation 
// var a = 11;
// for(var i = 2; i < a; i++) {
//     if (a % i === 0) {
//         console.log("Not a prime number");
//         break;
//     }  
// }
// console.log("Prime number");

// call back function means calling a function inside another function
// var table = (n) =>{
//     for (var i = 1; i <= 10; i++) {
//         console.log(n + " * " + i + " = " + n*i);
//     }
// }
// table(2);

// let totalSeats = 100;
// let bookedSeats = 60;

// function checkAge(age) {
//     if (age > 18) {
//         return true;
//     } else {
//         return false;
//     }
// }

// function checkSeats() {
//     let availableSeats = totalSeats - bookedSeats;

//     if (availableSeats > 0) {
//         return true;
//     } else {
//         return false;
//     }
// }

// let age =23;

// if (checkAge(age)) {
//     console.log("Age eligible");

//     if (checkSeats()) {
//         console.log("Seats available");
//         console.log("Booking successful!");

//         bookedSeats++;
//     } else {
//         console.log("No seats available");
//     }

// } else {
//     console.log("Not eligible: Age must be above 18");
// }



let arr = [1, 2, 3, 4, 5];

arr.forEach((value, index) => {
    if (value < 5) {
    console.log("Value: " + value + ", Index: " + index);
}
});

