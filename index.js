// // assign variable string
// let lastname = "sarah";

// //number -int,float
// let cost = 23.20;

// //character or char
// let grade = "A";

// //boolean
// let ismale = true;

// //concantenation
// console.log("hello " + lastname + " this will cost " + cost);

// //string littering more efficient than c
// let comment = `Hello ${lastname}, my shoes cost ${cost} dollars`;
// console.log(comment);

// //conditional statement
// console.log(4 <= 5);


//conditional statement
//let age = 17;
// if(age > 16) {
//    //code
//    console.log("You are welcome");
// } else {
//    //code
//    console.log("You are too young")
// }

//sex = "male";
//location = "london";

// if (age > 16 || location == "lagos") {
//    console.log("You are welcome");

// } else {
//    console.log("You are too young")
// }

// || means and 

// if(age > 16 & age < 31) {
//     console.log("You are good to go");
// } else if (sex == "female" & age > 16) {
//    console.log("All females are welcome")
// }else if (location == "lagos") {
//     console.log("You are in the right place")
// }

//write an ifif statement on this variable
//lastName(string)  worth(number) isnigerian (boolean)

// lastName = "olagbaju";
// worth = 56;
// isNigerian = true;

// if(lastName  = "olagbaju") {
//    console.log("you are my relative");
// } 
// if(worth == 56) {
//    console.log("How expensive");
// } 
// if(isNigerian == true) {
//    console.log("Welcome my sister");
// }

// for loop
// for (let count = 0; count < 10; count++) {
//    //console.log(count);
//    console.log(count +" How are you?");
// }

//while loop
// while (5 > 2) {
//    console.log("this is running");
// }

// data structure
//array-collection of data
//locations = ["James", "US", "Grand Ville", "Lagos"];
//looping through array
 //for (let i = 0; i < locations.length; i++) {
//    console.log(locations[i]);
// }

//console.log(locations.length);

//indexing
//console.log(locations[0]);
// the 0 is the james parks

//properties-appearance
//methods = ability

//array method
//console.log(locations.reverse())

//adding elemments into array
//locations.push("Malta", "peru");

// locations.pop();
// locations.shift();
// locations.includes();

//for (let count = 0; count < 21; count++) {
//       console.log(count); 
//    }

// let num = 24;
// if (num % 5 == 0) {
//     console.log(num + " is a multiple of 5")
// } else {
//     console.log(num + " is not a multiple of 5")
// }

//objects
let user = {name: "james", location:"nick", age:24, job:"foodie", likes:"eating"};

//accessin object element
//let res = user.name;
//console.log(res);

//console.log(Object.keys(user).length);

// let people = ["Maria", "Lizzy", "Sarah", "Maria"];
// let names = new Set(people);
// console.log(names);


//function or method
// function Greet() {
//     console.log("hello");
// }

// //call the function
 //Greet();

//arrow function
// const greet = () => {
//     console.log("hello");
// }
// greet();

// const add = (num1, num2) => {
//     let res = num1 + num2;
//     console.log(`The sum of ${num1} and ${num2} is ${res}`);
// }
// //calling the function
// add(23, 45);

// let convert = (min) => {
//     if (min < 1) {
//     console.log("invalid input");
//     } else {
//         console.group(min*60);
//     }
// }
// convert();

//yearToDays(2) = 730
let yearToDay = (year) => {
    if (year < 1) {
        console.log("invalid input")
    } else {
        console.log(year*365)
    }
}
yearToDay(-5);

//points(win, draw, loss)
//win=3, draw=1, loss=0
//points(2, 2, 3) = 8 points

let points = (win, draw, loss) => {
    let total = (win*3) + (draw*1) + (loss*8);
    console.log(total);
}
points(12, 10, 4);