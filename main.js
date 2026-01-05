document.querySelector("#One").innerHTML="Привет"
let inp=document.querySelector(".inp")
let btn=document.querySelector(".butt")
let div=document.querySelector(".out")

btn.onclick = function() {
    //console.log("Da")
    console.log(inp.value)
    let el=+inp.value
    console.log(el)
    div.innerHTML=el
}

let cd=prompt("Скольуо у тебя дисков?")

if (cd < 100) {
    console.log("Больше")
} else if (cd > 100) {
    div.innerHTML="Меньше"
}   else if (cd==100) {
        alert("Угадал!")
    }

