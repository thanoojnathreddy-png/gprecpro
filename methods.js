// const employees = [
//   {
//     "id": 1,
//     "name": "Rahul",
//     "salary": 45000,
//     "experience": 2
//   },
//   {
//     "id": 2,
//     "name": "Priya",
//     "salary": 55000,
//     "experience": 3
//   },
//   {
//     "id": 3,
//     "name": "Arjun",
//     "salary": 60000,
//     "experience": 4
//   },
//   {
//     "id": 4,
//     "name": "Sneha",
//     "salary": 40000,
//     "experience": 1
//   },
//   {
//     "id": 5,
//     "name": "Kiran",
//     "salary": 75000,
//     "experience": 6
//   },
//   {
//     "id": 6,
//     "name": "Ananya",
//     "salary": 50000,
//     "experience": 3
//   },
//   {
//     "id": 7,
//     "name": "Vikram",
//     "salary": 90000,
//     "experience": 8
//   },
//   {
//     "id": 8,
//     "name": "Divya",
//     "salary": 65000,
//     "experience": 5
//   },
//   {
//     "id": 9,
//     "name": "Rohit",
//     "salary": 35000,
//     "experience": 1
//   },
//   {
//     "id": 10,
//     "name": "Meena",
//     "salary": 80000,
//     "experience": 7
//   }
// ];

// let result = employees.some((employee) => employee.salary > 50000);
// console.log(result); 
// res=[];
// let result1 = employees.filter((employee) =>{

// if (employee.salary > 25000)
//     res.push(employee);
// });
// console.log(res);
// let result2 = employees.find((employee) => employee.name === "Rahul");
// console.log(result2);
// let result3 = employees.findIndex((employee) => employee.name === "Rahul");
// console.log(result3);

// let result4 = employees.forEach((employee) => 
//     console.log(employee.name));

// let result5 = employees.reduce((total, employee) =>{
//     if (employee.salary > total.salary){
//         return employee;
//     } else {
//         return total;
//     }
// });
// console.log(result5);

// let result6 = employees.map((employee) => {
//     return  employee.salary * 12
// });
// console.log(result6);

// let result7 = employees.findLastIndex((employee) => employee.name === "Rahul");
// console.log(result7);

let employees = [
    {id: 1, name: "Rahul", salary: 45000, experience: 2},
    {id: 2, name: "Priya", salary: 55000, experience: 3},
    {id: 3, name: "Arjun", salary: 60000, experience: 4},
    {id: 4, name: "Sneha", salary: 40000, experience: 1},
    {id: 5, name: "Kiran", salary: 75000, experience: 6}
];
let a = [1, 2, 3];
let b = [4, 5, 6];

console.log(a.concat(b));

let numbers1 = [10, 20, 30, 40];

console.log(numbers1.includes(30));

let name = "HELLO";

let result = Array.from(name);

console.log(result);

let names = ["Rahul", "Priya", "Arjun"];

console.log(names.join(" - "));

let numbers2= [10, 20, 30, 40];

console.log(numbers2.reverse());

let numbers3 = [10, 20, 30, 40, 50];

console.log(numbers3.slice(1, 4));

let numbers4 = [10, 20, 30, 40];

numbers4.splice(1, 2);

console.log(numbers4);