const main = document.querySelector(".main-container")

function formatViews(views) {
    if (views >= 1000000) {
        return (views / 1000000).toFixed(1) + "M";
    }
    else if (views >= 1000) {
        return (views / 1000).toFixed(1) + "K";
    }
    else {
        return views;
    }
}
function cardFn(title, image, channel, views,time){
  main.innerHTML +=  ` <div class="container">
        <img src="${image}" alt="This is an image">
        <div class="text">
            <h3>${title} </h3>
            <p>${channel}</p>
            <p class="no">${formatViews(views)},${time}</p>

        </div>
    </div>`   
}
cardFn("Indian Winter Struggles | HardToonz","https://i.ytimg.com/vi/ZB6HeCEaDXo/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLCrKj8tr8FLO_fXjUYDVKHh4ltp9g","HardToonz",12000000," 9d ago"
)
cardFn("Did Henry Actually Believe All Of This?! | Horrid Henry New Episodes","https://i.ytimg.com/vi/V_DUFxoMXVE/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLAkjcphHiJVhT9Vr8-X8uxbVYhkEw","Bas Karo Henry",172000," 3w ago")
cardFn("RAANJHANAA(2013) | Bollywood Movie","https://i.ytimg.com/vi/V65lx5C0e6M/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLDLkR9I5aQN-yun8LV2dtNbbBAMTw","Hindi Movies",586000," 1mo ago")

cardFn("Almoda- Danda Pari(Mero Sano Gaun Chha)","https://i.ytimg.com/vi/uByj56We7P0/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLA9aTo6xhyq8EUAa9bLOjsOM2KPww","Almoda Rana Uprety",7000000,"7y ago")

cardFn("Ladies special EP6 | Pranit More | Stand-up Comedy","https://i.ytimg.com/vi/VQxgpI3uPH4/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLCQ5vuwYCWZdSiXCQ_AC4sG5LjL6g","Pranit More official",108000," 6d ago")

