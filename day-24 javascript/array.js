console.log("Array in js")

// collection of similar data types
// reference data type
let a =[1,2,3,4,5,6,7]

// indexing
// console.log(a[2]) // 2 vaneko index 2 ma kun value xa vanera show garxa

// console.log(a[0])

// Methods (array ma lagne function haru)

a.pop() // remove item from last of the array

a.push(20) // last ma item add garxa

a.unshift(400) // add the value at the start of the array

a.shift() // remove item from start
console.log(a)

a.slice(0,3) // slice le copy matra garxa change gardaina . aru le original array ma change garxa
console.log(a.slice(0,3))

a.splice(2,3,5000)    //agadi ko 2 le kun index dekhi vanera vanxa vane paxi ko le tya dekhi kati samma delete garne vanera janauxa
console.log(a)



// make an array of the fruits items:
let fruit =["apple","Kiwi","Banana","Mango","Grapes" ]

fruit.slice()
console.log(fruit.slice())

fruit.splice(2,1)
console.log(fruit)

fruit.splice(1,1,"Orange","Watermelon")
console.log(fruit)

fruit.reverse()
console.log(fruit)


b = [2,45,56,3,17,21]
b.sort(
    (a,b)=>{
        return a-b
        return b-a // decending
    }
)
console.log(b)

// Loops
// Foreach
// for of


// forEach loop
let arr =[22,5,3,2,12,21]
arr.forEach((elem)=>{
    console.log(elem)

})

// for of loop
for (const element of arr) {
    console.log(element)
} 

// map,filter,reduce

// map -> original array taskai length ko naya array banauxa jasma chai hamle afno hisable chnage garna sakxam
let arr2 =[1,2,3,4,5]

let double =arr2.map((e)=>{
    return e*e
})
console.log(double)

// Filter

let filteredlist = double.filter((e)=>{
    return e>5
})
console.log(filteredlist)

const foodItems = [
  {
    category: "Pizza",
    name: "Margherita Pizza"
  },
  {
    category: "Pizza",
    name: "Pepperoni Pizza"
  },
  {
    category: "Burger",
    name: "Cheese Burger"
  },
  {
    category: "Burger",
    name: "Chicken Burger"
  },
  {
    category: "Pasta",
    name: "White Sauce Pasta"
  },
  {
    category: "Pasta",
    name: "Red Sauce Pasta"
  },
  {
    category: "Dessert",
    name: "Chocolate Cake"
  },
  {
    category: "Dessert",
    name: "Ice Cream"
  },
  {
    category: "Drinks",
    name: "Cold Coffee"
  },
  {
    category: "Drinks",
    name: "Lemonade"
  },
  {
    category: "Nepali Food",
    name: "Momo"
  },
  {
    category: "Nepali Food",
    name: "Dal Bhat"
  }
];

let food = foodItems.filter((e)=>{
    // console.log(e.category)
    return e.category==="Burger"
})

console.log(food)


let num = [11,345,56,47,9876,34,75,21]

let even = num.filter((e)=>{
    // return e%2==0
    return e%2!==0
})
console.log(even)

// reduce
let arr3 = [1,2,3,4,5,6,7,8,9]
let sum = arr3.reduce((acc,e)=>{
return acc*e
},acc=1)
console.log(sum)

// Find   


let arr4=[
   {id:1, value:"Hello"},
   {id:2, value:"Hi"},
   {id:3, value:"Hola"},
]
let findOne = arr4.find((e)=>{
    return e.id ==1

})
console.log(findOne)

//  find le id agadi nai vetyo vane suru ko matra return garxa vane filter le id jasko jasko same xa ty sab return garxa

// Some

// euta matra condition true vayo vane pani true output dinxa
let arr5 = [1,2,35,49,5,64]
let item = arr5.some((e)=>{
    return e>40
})
console.log(item)

// Every

// sabai condition true hunu parxa
let arr6 =[1,2,3,4,5,6,7]
let itemm = arr6.every((e)=>{
    return e<5
})
console.log(itemm)

// destructuring in array
let arr7 =[43,45,876,32,21]
let[a1,b1,c1] = arr7
console.log(a1,b1,c1)

// spread operator ...

// let a2 =20
// let b2 = a2

// b2++
// console.log(a2,b2)


//  spread operator le original array ma cahnge gardaina
let arr8 = [1,2,3,4,5,6]
let arr9 = [...arr8]

arr8.pop()
console.log(arr8,arr9)

let a3=[1,2,3]
let b3=[4,5,6]

let c3 = [...a3,...b3]
console.log(c3)