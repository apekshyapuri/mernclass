console.log("operators in js")
// 1.Arithmetic operators
// 2. Comparison operators 
// 3. Assignment operators 
// 4. Logical operators 
// 5. Unary operators 

// 1.Arithmetic operators
// + Addition           (5+2=7)
// - Subtraction        (5-2=3)
// * Multiplication     (5*2=10)
// / Division           (5/2=2.5)
// % Modulo Division    (5%2=1)
// ** Exponential/Power (5**2=25)


// 2.comparision operators
// ==   comparision/double is equal to
// ===   strickly comparision/tripple is equal to
// !=   not equal to
// !==  strickly not equal to
// >    less than
// <    greater than
// >=   less than and is equal to
// <=   greater than and is equal to

// a = 10
// b = 10

// console.log(a==b) //a bara bar b ho ta vanera check garxa
// console.log(9%3)
// console.log(9%3==0)

// console.log(5=='5') // == le  value matra herxa type herdaina

// console.log(5==='5') // === le pahila type herxa ani matra value herxa

// console.log(5!=3)  // 5 is not equal to 3 vanna khojeko ! -> vaneko not 

// console.log(5!='5') // != le type herdaina 

// console.log(5!=='5') // !== le type herxa

// console.log(5>2)
// console.log (10<3)
// console.log (5<5) // bara bar vaye pani false auxa kina vane <= xaina


// 3. Assignment operators
//  =    Assignment
//  +=   Addition Assignment
//  -=    Sub Assignment
//  /=    Division Assignment
//  %=    Modulo Assignment
//  *=    Multiplication Assignment

// assignment means assigning any value to the varaiable
//  or putting the right hand side value in the left hand side

// let a = 10
// // a = a+5
// a+=5

// a-=3

// a*=3
// a%=5  
// //  jati hisab gardai garyo teti value update hudai janxa


// console.log(a)

// 4. Logical operator
// &&  logical AND(if both condition are true thanit returns true otherwise false)
// ||  logical OR (if any condition are true thanit returns true otherwise false )

// !  logical NOT ( compliment i.e true becames false and vice-versa)

// let a= 10
// let b= 20

// // AND  2 otai value true vayo vani true natra false
// console.log(a==10 && b==20)  // output -> true
// console.log(a==10 && b==2) // output -> false

// //  OR ma 1 ota value matra true vayo vani pani output true aauxa
// console.log(a==10 || b==2) // output -> true

// // true lai false parxa false lai true ! -> ulto parne sign
// console.log(!true) // output -> false
// console.log(!!false) // output -> false

// console.log(!(a==10)) // ootput -> false


// let isAdmin = false
// let loggedIn = true 

// console.log(isAdmin && loggedIn)

// if(isAdmin && loggedIn){
//     console.log("Access granted")
// }else{
//     console.log("Access Denied")
// }

// write a program to check whether the given number is divisible by 5 or 11 or not


// let num=110

// if(num%5==0 && num%11==0){
//     console.log("number is divisible by 5 and 11")
// } else{
//     console.log("number is not divisible by 5 and 11")
// }


// 5. unary operator
// ++  increment
// -- decrement
//  a++  post increment
// ++a  pre increment
// a--  post decrement
// --a pre decrement

let a = 5

console.log(++a)  // surumai +1 le value  increase garxa 

console.log(a++)   // suru ma print garxa ani matra add garxa  ( post increment print the "a" first and then increase the value of "a" by 1 )
console.log(a)

console.log(--a) 

let b = 10

b++
console.log(b)

let c = 15

console.log(b--)
console.log(b+4)

let x = 5
let y = x++

console.log(x,y)