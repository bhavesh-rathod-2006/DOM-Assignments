let Button = document.getElementById("btn");
let text = document.getElementById("text");
let condition = true
Button.addEventListener("click" , function(){
    if(condition==true){
    text.innerHTML = "“It's not what happens to you, but how you react to it that matters.” "
    condition=false
    }else{
    text.innerHTML = "“Success is not about how fast you reach your destination, but how strong you remain throughout the journey. Keep learning, keep growing, and never give up on your dreams. Remember, every small effort today builds a better tomorrow.” "
    condition=true
    }
})