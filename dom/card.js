const main = document.querySelector(".main-container")

function cardFn(title){
  main.innerHTML +=  ` <div class="container">
        <img src="/dom/hqdefault.avif" alt="This is an image">
        <div class="text">
            <h3>The Truth About AI And Jobs Nobody Is Telling You(2025 Data) </h3>
            <p>${title}</p>
            <p class="no">64k 8mo ago</p>

        </div>
    </div>`   
}
cardFn("hello")
cardFn()

// title , name, likes ,dat