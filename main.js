/*
  Function
  - Function Inside Function
  - Return Function
*/

// Example 1
// function sayHello(fName , lName){
//     let massage = `Hello ${fName} ${lName}`;
//     console.log(massage)
// }
// sayHello("Ahmed" , "Osama")

// Example 2
// function sayHello(fName , lName){
//     let massage = `Hello ${fName} ${lName}`;
//     return massage
// }
// console.log(sayHello("Ahmed" , "Osama"))

// Example 3
// function sayHello(fName , lName){
//     let massage = `Hello`;
//     function sayName(){
//         massage = `${massage} ${fName}  ${lName}`
//     }
//     sayName()
//     return massage
// }
// console.log(sayHello("Ahmed" , "Osama"))

// Example 4
// function sayHello(fName , lName){
//     let massage = `Hello`;
//     function sayName(){
//         return `${massage} ${fName}  ${lName}`
//     }
//     return sayName()
// }
// console.log(sayHello("Ahmed" , "Osama"))

// Example 5
// function sayHello(fName  , lName ){
//     let massage = `Hello`;
   
//     function concatMsg (){
//          function fullName(){
//                 return `${fName}  ${lName}`
//             }
//          return `${massage} ${fullName()}`
//     }
//     return concatMsg()
// }
// console.log(sayHello("Ahmed" , "Osama"))

/*
  Function
  - Arrow Function
  -- Regular vs Arrow [Param + No Param]
  -- Multiple Lines
*/

// let test = function exp (){
//     return 10
// }

// let test = () =>  10 ;

// let test = function exp (num){
//     return num
// }

// let test = (num) => num

// let test = function exp (num1 , num2){
//     return num1 + num2
// }

// let test = (num1 , num2) => num1 + num2

// console.log(test(4 , 6))

/*
  Scope
  - Global And Local Scope
*/

// let a = 5;
// let b = 7;

// function local(){
//     var a = 20;
//     var b = 30;
//     console.log(`Global function a : ${a}`)
//     console.log(`Global function b : ${b}`)
// }

// local()

// console.log(`Global a : ${a}`)
// console.log(`Global b : ${b}`)

/*
  Scope
  - Block Scope [If, Switch, For]
*/

// var a = 10;
// var b = 5;

// if (true){
//     var a = 30;
//     var b = 40;
//     console.log(`If a = ${a} and b = ${b}`)
// }
// console.log(`Globle a = ${a} and b = ${b}`)

/*
  Scope
  - Lexical Scope
*/

// function parent(){
//     console.log(a)
//     function child(){
//         function grand(){
//             let a = 600
//             console.log(a)
//         }
//         grand()
//     }
//     child()
// }
// parent()


/*
  Function Arrow Challenges
*/

// [1] One Statement In Function
// [2] Convert To Arrow Function
// [3] Print The Output [Arguments May Change]

// let names = function (...names) {
//   return `String [${names.join("], [")}]`;
// };

// let names = (...names) => `${typeof names[0]} [${names.join("], [")}]`;

// console.log(names("Osama", "Mohamed", "Ali", "Ibrahim"));
// String [Osama], [Mohamed], [Ali], [Ibrahim] => Done !

/* ================================= */

// [1] Replace ??? In Return Statement To Get The Output
// [2] Create The Same Function With Regular Syntax
// [3] Use Array Inside The Arguments To Get The Output
/*
let myNumbers = [20, 50, 10, 60];

// let calc = (one, two, ...nums) => one + two + nums[0];

let calc = function (one, two, ...nums){
  return one + two + nums[0]
}

console.log(calc(10, myNumbers[3] , myNumbers[2])); // 80
*/