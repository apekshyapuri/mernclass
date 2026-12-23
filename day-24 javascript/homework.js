console.log("Homework of js")

// 1. create an array with three fruits and print the second fruits.
let fruit = ["Apple","Mango","Orange"]
fruit.slice(1,1)
console.log(fruit.slice(1,2))

// 2. Add "Apple" at the end and "Orange" at the beginning of this array:
	let fruits = ["Mango","Banana"]

    fruits.push("Apple")
    console.log(fruits)

    fruits.unshift("Orange")
    console.log(fruits)

    // 3.Replace "Banana" with "Orange" in this array.
	let fruitss = ["Banana","Mango"]
    fruitss.splice(0,1,"Orange")
    console.log(fruitss)

    // 4. Remove the last item from this array using a method:
	let arr = [1,2,3,4,5]
arr.pop()
console.log(arr)

// 5. Insert "Yellow" and "Blue" at index 1 in this array:
	let colors = ["Green","red"]
    colors.splice(1,0,"Yellow","Blue")
    console.log(colors)

    // 6. Extract only the middle 3 elements from this array
	let items = [1,2,3,4,5,6,7]
    items.slice(2,5)
    console.log(items.slice(2,5))

    // 7. sort this array in alphabetical order and then reverse it:
	let items2 = [1,23,4,55,7,8]
    items2.sort(
        (a,b)=>{
            return a-b
        }
    )
    console.log(items2)
    items2.reverse()
    console.log(items2)

    // 8. use map to cube each numbers:
	let arr1 = [1,2,3,4,5]
    let double = arr1.map((e)=>{
        return e**3
    })
    console.log(double)

    // 9. use filter() to keep only numbers divisible by 5.
	let arr2 = [5,2,6,55,60,7]
     let filtered = arr2.filter((e)=>{
        return e%5==0
     })
     console.log(filtered)

    //  10. use reduce() to find the total multiplication of this array
	let arr3 = [10,2,4,5]
    let mul = arr3.reduce((acc,e)=>{
return acc*e
    },acc=1)
    console.log(mul)

    // 11. use find() to get the first number less than 10:
	let num = [12,34,56,7,88,9]
let first = num.find((e)=>{
    return e<10
})
console.log(first)

// 12. use some() to check if any student has scored below 40
	let marks = [45,67,89,30]
    let student = marks.some((e)=>{
        return e<40
    })
    console.log(student)

    // 13. use every() to check if all numbers are even:
	let numbers = [2,4,6,8,12]
let even = numbers.every((e)=>{
    return e%2==0
})
console.log(even)

// 14. Destructure this array to get firstName and lastName
	let name = ["Ram","Prasad","Sharma"]
let [Firstname, ,Lastname]= name;
console.log(Firstname)
console.log(Lastname)

// 15. merge two array using spread operator:
	let a = [1,2,4]
	let b = [3,5,6]
    let c =[...a,...b]
    console.log(c)

    // 16. Add "Football" to the start of this array using spread:
	let sports = ["cricket","basketball"]
let game = ["Football",...sports]
console.log(game)

// 17. clone this array not by reference.
	let arr4 = [1,2,3]
   let arr5 = [...arr4]
   console.log(arr5)
    