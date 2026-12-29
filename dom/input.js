console.log("Input handling in js")

const input = document.querySelector("input")
const form = document.querySelector("form")
const ul = document.querySelector("ul")
const phone = document.querySelector("#phone")


console.log(input)

form.addEventListener("submit",(e)=>{
    e.preventDefault()
    
    if((input.value.trim()).length<4){
        console.log("Length most be greater than 4 character")
        return
    }
    if(!phone.value){
        return
    }

    console.log("Submitted")
    console.log(phone.value)
    console.log(input.value.trim())

    const li = document.createElement("li")
    const name =document.createElement("p")
    name.innerHTML = input.value.trim()
    li.append(name)
    
    const phone2 = document.createElement("h1")
    phone2.innerHTML= phone.value
    li.append(phone)
li.innerHTML = `${input.value.trim()}, ${phone.value}`
ul.append(li)

input.value =""


//  const todo = document.createElement("li")
//  todo.innerHTML =`<p>${input.value.trim()}</p>
//  <h4>${phone.value}</h4>`

//  ul.append(todo)
//  input.value = ""
//  phone.value =""

})

// inserting and removing elements
const div = document.createElement("div")
div.innerHTML = "This is div made from js"

document.body.append(div)



