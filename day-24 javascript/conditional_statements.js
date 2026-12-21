console.log("Conditional statement in js")

// if else
// if else if
// return statement/early return
// ternary operator
// switch
// break


// if else
let age =3

// Syntax 
//  if(condition){  
// statement (if the condition is true)
// }else{
    // statement(if the condition is false)
// }

if(age>=18){
    console.log("You can vote")
} else{
    console.log("You can't vote because your age is",age);
}


let num = 27
if(num%5==0 && num%11==0){
    console.log(`Number ${num} is divided by 5 and 11`)
} else{
    console.log(`Number ${num} is not divided by 5 and 11`)
}

// if else if

// if grade if 90+ ->A+
// 80+ ->A
// 70+ -> B 
// 60+ ->C

let marks = 45

if (marks>=90){
    console.log("A+")
} else if (marks>=80){
    console.log("A") 
}else if (marks>=70){
    console.log("B") 
}else if (marks>=60){
    console.log("C") 
}else {
    console.log("Fail") 
}

// return statement/early return

// let age1 = 55
// if (age1>=18) return console.log("You can fill the form")
//     return console.log("You cannot fill the form")


// let mark = 30
// if (mark>=90) return console.log("A+")
  
//  else if (mark>=80) return console.log("A")
// else if (mark>=70) return console.log("B")
// else if (mark>=60) return console.log("C")
//  return console.log("Fail")

// return gare paxi paxi ko code chaldaina
// return statement returns the code and doesnot execute further code

//  ternary operator

// let height = parseInt(prompt("Enter you height to know if you are TALL or short😏"))
// console.log(typeof(height))
// let result =(height>= 5 )?"You are tall": `You are short because you are only ${height} ft`
// console.log(result)

// Switch statement and Break

let day = 1

switch(day){
    case 1:
        console.log("Sunday")
        break;
         case 2:
        console.log("Monday")
        break;
         case 3:
        console.log("Tuesday")
        break;
         case 4:
        console.log("Wednesday")
        break;
         case 5:
        console.log("Thursday")
        break;
         case 6:
        console.log("Friday")
        break;
         case 7:
        console.log("Saturday")
        break;
        
        default:
            console.log("Invalid option")
}


// make a calculator
// num 1
// op -> + - * /
// num 2

// let num1 =parseInt(prompt("Enter num1 "))

// let op =prompt("Choose  + , - , * , / , = ")
// let num2 =parseInt(prompt ("Enter num2"))

switch(op){
    case '+':
        let sum = num1+num2
        console.log(sum)
        break;

        case '-':
            let sub = num1-num2
            console.log(sub)
            break;

            case '*':
                let product = num1*num2
                console.log(product)
                break;

                case '/':
                    let division = num1/num2
                    console.log(division)
                    break;

                    case'=':
                    let sum1 = num1+num2
                     let sub1 = num1-num2
                      let product1 = num1*num2
                       let divide1 = num1/num2
                       console.log(sum1)
                         console.log(sub1)
                           console.log(product1)
                           console.log(divide1)
break;
                    default:
                        console.log("Invalid operator")

      
}


// rock paper scissor

// if user1===user2

// else if (user1==='rock' && user2==='scissor')

// else 
    // console.log("user 2")

// console.log(Math.floor(Math.random()))

// let choice = ["rock", "Paper","Scissor"]

// rock>scissor, scissor>paper, paper>rock

let user1='rock'
let user2='rock'

if(user1===user2){
    console.log("draw")
}else if(user1==='rock' && user2==='scissor'){
    console.log("user1")
}else if(user1==='scissor' && user2==='paper'){
    console.log("user1")
}
else if(user1==='paper' && user2==='rock'){
    console.log("user1")
}else{
    console.log("user2")
}