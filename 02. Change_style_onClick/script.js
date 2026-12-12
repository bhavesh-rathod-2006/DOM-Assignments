let Button = document.getElementById("btn");
let text = document.getElementById("text");
let condition = true ;

Button.addEventListener("click" , function(){
    if(condition == true){
    text.innerHTML = "Hello D.O.M"
    text.style.color ="white"
    text.style.backgroundColor = "blue"
    condition = false
    }else{
    text.innerHTML = "Welcome to Python"
    text.style.color ="black"
    text.style.backgroundColor = "red"
    condition = true

    }
})


