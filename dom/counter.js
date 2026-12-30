const add = document.querySelector(".Add")
const number = document.querySelector(".num")
const minus = document.querySelector(".Minus")
let count = 0



console.log(number)
minus.addEventListener("click",()=>{
    if (count<=0) return 0
    count-=1
    number.innerHTML= count

})

add.addEventListener("click",()=>{
    count+=1
    number.innerHTML= count
})