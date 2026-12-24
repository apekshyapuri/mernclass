console.log("Objects in js")

// JSON
// let obj ={
//    " name" :"ram"
//    " age":20,
//     "address":"Kathmandu"
// }


// object
let obj ={
    name :"ram",
    age: 20,
    address:"Kathmandu",
    subject: "Computer",
    college: "Morgan",
};

console.log(obj["name"],obj["age"])
console.log(obj.name, obj.age)

// Convert into the array
console.log(Object.entries(obj))

// Updated the name
obj.name ="Hello"
console.log(obj)

// destructing in object
let{name,address, college} =obj
console.log(name, address, college)

// nested object
let obj2 ={
country: 'Nepal',
city: "Kathmandu",
location:{
lat:20.3,
lon:33.3
},
temperature:18

}

console.log(obj2.location.lat)
console.log(obj2.location.lon)

// access lat and lon through destructing the object
let {lat,lon}= obj2.location
console.log(lat, lon)

// optional chaining ?
console.log(obj2.location?.lat)

// obj["name"]="ram" yo ra  obj[key]; yo eutai ho
for (const key in obj) {
   
    
    const element = obj[key];
    console.log(key, element)
    
}

// cloning any object
// Spread operator
let obj3 ={
    name:"Apekshya",
    age :20,
    MoodStatus:"Happy",
    subject:"Computer",
    Address:"Kathmandu",
}

let obj4 ={...obj3,college:"Morgan",subject:"Math",Address:"Ramkot,Kathmandu"}
obj4.MoodStatus="Sad"
console.log(obj4,obj3)

let obj5 = {
    name:"Hari",
    Science:10
}

// In this obj5 update the marks of the science and also add three new subject including the marks. and print the result

let obj6 ={...obj5,Science:50,Math:65,Computer:54,Social:46}
console.log(obj6)

// deep clone
// object ->String
//  string ->Object

let obj7 ={
    name:"Sita",
    age:32,
    address:"Pokhara"
}
// console.log(obj7)
// to convert object in string
console.log(JSON.stringify(obj7))

// string ma mapping hudaina , object ra array ma mapping hunxa
console.log(JSON.parse(JSON.stringify(obj7)))

let string = JSON.stringify(obj7)
let object = JSON.parse(string)
console.log(string,object)

