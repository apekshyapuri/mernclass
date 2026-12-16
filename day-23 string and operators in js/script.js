console.log("string in js")

console.log("hello")



let a ="Ram"
let b ="Thapa"
let age = 20
let game = "football"

console.log("My first name is",a,"and my last name is "+b,".I am ",age,"years old","i like to play",game)

// templete literal (yesle varaibale + string sangai lekhna milxa) ``
// variable lekhnu paryo vane $ { } use garne 
console.log(`hello this is also a string ${age} I like to play ${game}`)

// indexing in string

let c = "HELLO WORLD"

console.log(c[0])
console.log(c[5])
console.log(c[8])

// string methods
// object ko paxadi . laune ->method
// () rakna nabirsine
console.log(c.toLowerCase())
console.log(c.toUpperCase())
console.log(c.indexOf("w")) // tyo kun index ma xa vanera 
console.log(c.includes("O"))  // tyo index ma xa ki nai vanera 
console.log(c.length) // length 1 dekhi suru hunxa. index 0 bata suru hunxa
console.log(c.replace("H","L")) // replace garyo vane first ma jun world xito aauxa tei matra change hunxa
console.log(c.replaceAll("L","P")) // replace all ma tyo world jata jata xa sab replace hunxa

console.log(c.startsWith("H"))
console.log(c.endsWith("D"))

console.log(c.startsWith("B"))

console.log(c.slice(0,4)) // starting value include hunxa tara ending value include hunna 
console.log(c.slice(3,8)) // usma 3 4 5 6 7 ayyo tara 8 aayena 

console.log(c.split("H")) // jata split garyo tyo world chai hatxa 

let token = "bearer token"
console.log(token.split(" ")[1]) // hami lai token matra print garna pareko xa van pahila teslai split garne and print garne 

// split le xuttauxa vane join le join garxa

let hi = "True false"
console.log(hi.split("").reverse().join(" "))




e=[1,2,3,4,5]
console.log(e.join("&").split("&").reverse())

let t= "       hello      "
console.log(t.trim()) // agadi ra paxadi ko extra space hatauxa

// + -> it donotes about concatination and addition
//where, concatination helps to join any two strings and addition helps to add any two values/numbers

// for example
// 1+1 =(2 addition) 
//  1+"1" =(11 concatination) 
// "1"+"1" =(11 concatination)
//  "1"+1=(11 concatination)

//- -> it only denotes subtraction that mean either there is number or string it will subtract 
// for example
//  3-1 =(2) 
// 3-"1" =(2) 
// "3"-"1"= ("2") 
// 3-"-1"=(4)