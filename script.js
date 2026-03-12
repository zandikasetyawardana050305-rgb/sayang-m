let slideIndex = 0
const slides = document.querySelectorAll(".slide")

function nextSlide(){

  slides[slideIndex].classList.remove("active")

  slideIndex++

  if(slideIndex >= slides.length){
    slideIndex = 0
  }

  slides[slideIndex].classList.add("active")

}

/* efek bunga dan love */

const effects = document.querySelector(".effects")

function createEffect(){

let element = document.createElement("span")

let icons = ["❤️","🌸","💖","🌺"]

element.innerHTML = icons[Math.floor(Math.random()*icons.length)]

element.style.left = Math.random()*100 + "vw"
element.style.fontSize = Math.random()*20 + 20 + "px"
element.style.animationDuration = (Math.random()*3+3) + "s"

effects.appendChild(element)

setTimeout(()=>{
element.remove()
},6000)

}

setInterval(createEffect,300)