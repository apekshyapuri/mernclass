const form = document.querySelector("form")
const input = document.querySelector("input")
const todos =JSON.parse(localStorage.getItem("todos")) || []

// create todo
// read / render all todos
// update todo
// delete todo

form.addEventListener("submit", (e) => {
    e.preventDefault()
    // check-> input should not be null
    console.log(input.value)
    if(input.value.trim() === "") {
        console.log("hello")
        alert("Input field cannot be empty")
    }

    const newTodo = {
        id:Date.now(),
        title: input.value.trim()
    }
todos.push(newTodo)
localStorage.setItem("todos",JSON.stringify(todos))
input.value =""
})