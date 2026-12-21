// loops
// for loop ->normal one
// while
// do while
// for in
// for of

// for loop -> (when to stop)
// staring; ending; increment/decrement

// for (let i = 0; i <= 100; i++) {
//   console.log(i,"Apekshya is very good girl.")  

// calculate the sum of all number from 0 to 100
// let sum = 0
// for(let i =1; i<= 100; i++){
//     sum = sum+i
// }
// console.log(sum)

// calculate even number from 1 to 50

// for(let i = 1; i<=50; i++){

//   if( i%2==0)
//     console.log(i)
// }

// calculate odd number

// for(let i = 1; i<=50; i++){
//     if (i%2!=0)
//         console.log(i)
// }


// while -> kaile samma jane/loop chalne
// while(condition){
// statement
// }

// infinite loop

// while(true){
// console.log("Hello")
// }

// let i = 1
// while(i<=10){
//     console.log(i)
//     i++
// }

let sum = 0
let mod
let num = 1215678
let copy = num

while(num!==0){
    mod=num%10
    sum = (sum*10)+mod
    num = Math.floor(num/10)
    console.log("divide wala num",num)
}

console.log(sum)
// console.log(num)
if(sum==copy){
    console.log("The number is palindrome")

}else{
    console.log("Number is not palidrome")
}