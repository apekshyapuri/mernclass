// // print garne tarika
// console.log("This is my first javascript")
// console.log("Hello There")

// // number should not be in ""
// console.log(1+1)
// alert is popup message
// alert("this is alert message")

// data type
// number, string, boolean, object, null, undefined

// console.log(123) //number
// //to check data type
// console.log(typeof(123))

// console.log("This is string ") //string
// console.log(typeof("This is string "))
// console.log(true) //boolean
// console.log(false) //boolean
// console.log({
//     "name":"ram",
//     "age":10,
// }) //object

// console.log(typeof({
//     "name":"ram",
//     "age":10,
// }))

// repl
// r-> read 
// e-> evaluate
// p-> print
// l-> loop

// variable is just like a container
// variable is like a container that holds the value or data in it.

// variable is the chunks of the memory location that shows the data or value

// console.log("hello this is the first day of js. we are learning about the variable")

// to print above string 10 times or multiple times we use variable

// let a = "hello this is the first day of js. we are learning about the variable"

// let b=15
// console.log(b)
// console.log(b)
// console.log(b)
// console.log(b)
// console.log(b)

// console.log(a)
// console.log(a)
// console.log(a)
// console.log(a)

// let firstName = "Apekshya"
// console.log(firstName)


// rules for naminig variable names:
// 1. variable name should not start with any number. eg:1hello,3b 

// 2. variable name should not contain  any special characters. eg:@,#,$,% etc

//  3. variable name can start with alphabet or underscore. eg:hello, _hi, _box

//  4. white spaces are not valid while declaring variable. eg:First name , last name

//  5. camelCase is used 

// let le variable banauna help garxa .. variable kun type ko ho vanera define gari rakhnu pardaina

// let a = "hello"

// declaration and initialization

// let , var  and  const
var a = 10
let b = 20
const c = 30

a = 20 // value update
b = 30 

// const cant be changed .. garyo vani error auxa. jun value chnage nai hudaina teslai hami const ma rakh xam 
//  change hune value haru let , var ma rakhxam 

// c = 50  // not allowed to change -> const


console.log("var->"+a)
console.log("let->",b)
console.log("const->",c)

// var a=200 -> re-declare variable is allowed in var
// let b=300 -> re-declare variable is not allowed in let

console.log(a) 

// declaration and initialization
let hello  // declaration

hello=10 //declare gareko ma value halnu lai initialization vaninxa

// functional and block scope

// var->function scope
// let, const-> block scope{}
let num = 200
{
    let num = 100
    console.log(num)
}
console.log(num)

function sum(){
    {
    var sum1 = 10;
    console.log("inside block: ",sum1);
    }
console.log("outside block: ",sum1);
    
}

sum();
console.log("outside function: ".sum1)

// hoisting

console.log(good) // declaration vanda agadi call garyo tara error aayena vani ->hoisting

var good = 300 


console.log(bad)// declaration vanda agadi call garyo tara error ayo vani -> not hoisted

let bad = 500
// var , let, const difference

// var ->1. re-declare is allowed in var
        //   2. functional scope
        //     3. hoisted

// let ->1. re-declare is  not allowed in let
            // 2. block scope
            // 3. not hoisted

// const ->1. It does not allow to change data/value
        //2. block scope
        // 3. not hoisted