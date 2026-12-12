let Heading = document.getElementById("heading");
let Counter = document.getElementById("counter");
let Button = document.getElementsByClassName("btn");
let count = 0;
Counter.style.color = "green"
Counter.innerHTML = count
Button[0].addEventListener("click" , function(){
    count -- 
     Counter.innerHTML = count
    if(count>=0){
        Counter.style.color = "green"
    }else{
        Counter.style.color = "red"
    }
})
Button[2].addEventListener("click" , function(){
    count++
    Counter.innerHTML = count
    if(count>=0){
        Counter.style.color = "green"
    }else{
        Counter.style.color = "red"
    }
})
Button[1].addEventListener("click" , function(){
    count = 0 
    Counter.innerHTML = count
    Counter.style.color = "green"
} )