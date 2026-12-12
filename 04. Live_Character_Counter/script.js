let inputSection = document.getElementById("someThing");
let characer = document.getElementById("character");

let coloring = document.getElementById("coloring");


inputSection.addEventListener("input" , function(e){
    e.target
    let a = inputSection.value
    let b = a.length
    characer.innerHTML = `${b}`
    if(b > 40){
      coloring.style.color = "red";
    }else{
      coloring.style.color = "black";
    }
})