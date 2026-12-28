console.log("Dom in js")
const box = document.getElementsByClassName("box")
console.log(box)

// query selector
const firstBox = document.querySelectorAll(".box")
console.log(firstBox)

// give a colour and a another test to the second div element
 const box2 = document.getElementById("second")
box2.innerHTML ="This is me hahahaha"
box2.style.backgroundColor="pink"

const box3 = document.getElementById("third")
box3.style.backgroundColor="red"

const box4 = document.querySelector("#fourth")
console.log(box4)
box4.innerHTML ="I am last box "
box4.style.backgroundColor="green"

// event listener
// click
// dblclick
// submit
// moveover
// mousedown
// etc...

const btn = document.querySelector("button")
console.log(btn)
const h2 = document.querySelector("h2")
btn.addEventListener("click",()=>{
// document.body.style.backgroundColor="yellow"

// random bg colour generate

const r = Math.floor(Math.random()*256)
const g = Math.floor(Math.random()*256)
const b = Math.floor(Math.random()*256)
h2.innerHTML = `rgb(${r}, ${g}, ${b})`
document.body.style.backgroundColor =`rgb(${r}, ${g}, ${b})`

})


vercel.com