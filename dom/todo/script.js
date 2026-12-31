const form = document.querySelector("form")
const input = document.querySelector("input")
const ul = document.querySelector("ul")
let todos =JSON.parse(localStorage.getItem("todos")) || []

// create todo
// read / render all todos
// update todo
// delete todo
renderTodos()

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
// todos = [...todos, newTodo]
localStorage.setItem("todos",JSON.stringify(todos))

renderTodos()
// const li = document.createElement("li")
// li.innerHTML =  input.value.trim()
// ul.append(li)

input.value =""
})

function renderTodos(){
    ul.innerHTML=""
    todos.forEach((e)=> {
          ul.innerHTML += ` <li>
                 <p>${e.title}</p>
                
                <div onclick= "deleteTodo(${e.id})"
                class="del">Delete</div>
                </li>`

    });
}
// For delete
function deleteTodo(id){
   todos =  todos.filter((e)=>{
        return e.id !== id
    })
    localStorage.setItem("todos",JSON.stringify(todos))

    renderTodos()
}

// Update  