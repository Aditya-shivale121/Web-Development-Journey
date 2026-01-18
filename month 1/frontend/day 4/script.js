var a = document.querySelector("h1")
a.innerHTML="Manipulated text using dom"
a.style.padding = "40px"
a.style.backgroundColor = "black"
a.addEventListener("click", function (){
    a.style.color = "yellow"
    a.innerHTML = "Changed color to yellow"
})

var btn = document.querySelector("button")
var b = document.querySelector(".bulb")
btn.addEventListener("click", function(){
    b.style.backgroundColor = "white"
    b.style.border = "2px solid black"
    btn.innerHTML = "OFF"
})