let container = document.getElementsByClassName("container")

console.log(container)

let boxes = document.getElementsByClassName("box")
console.log(boxes)
let box = document.getElementById("special")
box.innerHTML ="This is id wala box"

let btn = document.querySelector("button")

btn.addEventListener("click",()=>{
    document.body.style.backgroundColor="red"
})