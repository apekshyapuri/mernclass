console.log("Function in js")

// function -> breaking down into small modules to perform any specific tasks
// resuable codes.

// Types of Functions
// 1. Function statement
// 2. Function expression
// 3. Fat arraw function/Arrow Function


// Function Statement
function add(a,b){
    console.log(a+b)
    console.log(a*b)
}

add(8,4)
add(7,2)

// Function expression

let hello = function (){
    console.log("Function expression")
}

hello()

// Fat Arrow Function

let fn = ()=>{
    console.log("Function arrow")
}
fn()

// parameter and arguments

// declaring a function
let sum = (a,b)=>{   //(a,b)-> parameters
console.log(a+b)  // console garyo 
}
// calling the function
sum(4,4)  //(4,5)-> arguments


let game = (user1, user2) => {

    if(user1===user2) return "draw"
    else if (user1 ==="rock" && user2==="scissor") return "User1 won"
     else if (user1 ==="scissor" && user2==="Paper") return "User1 won"
      else if (user1 ==="Paper" && user2==="rock") return "User1 won"

      return "user2 won"
}

// Calling Function

let b = game("rock","scissor")
console.log(b)
game("rock","scissor")
console.log(game("scissor","rock"));

// write a function to find out whether the given number is odd or even

let oddEven =(num) => {
    if (num%2==0) return `${num} Even Number`
    return `${num}Odd Number`
}

console.log(oddEven(300))

// rest and spread operators (rest operator vaneko 3 ota ...)

let data = (x,y,...a) =>{
    console.log(x,y,a)

}

data(1,2,3,2,3,5,6,7,2,3,4,6,7,1)

// ... -> function -> rest operator
// ... -> array/object -> spread operator

// first class function
//  higher order function
//  pure and impure function
// closure
// lexical scoping
// IIFE (Immediately Invoked Function Expression)

let hi =(()=>{
    console.log("Hello i am Fat arrow")
})()

let data1 = (function hee5(){
    console.log("Hola!!")
})()

// hello2()

// First order function -> Yesto function jasma chai argument bata ako function pass garna milxa

let fn1= (a)=>{
console.log(a)
a()
}
fn1(()=>{
    console.log("I am a Function")
})

// Higher order function

// -> yesto function jasma chai yata function return garnu parxa yata argument bata function pass garxa (eitherreturn a function or pass a function through argument)

let fn2 = (a)=>{
    return function hello(){
        console.log("I am higher order function")

    }
}

fn2()()

// closure
//  main function vitra child function ra tyo child function le main function ko kunai variable access garxa vane tyo ho closure

let fn3 = ()=>{
    let a = 10
  return  function child(){
        console.log(a)

    }
    
}

fn3()()

// first()

// function first(){
//     console.log("Function expression")

// }

// second()

// let second = function(){
//     console.log("Second Expression")
// }

// third()

// let third = () =>{
//     console.log("Third function")
// }