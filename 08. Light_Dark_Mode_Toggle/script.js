let themeBtn = document.getElementById("theme");
let box = document.getElementById("box");
let pageColor = document.getElementsByTagName("body");
let condition = true ;

themeBtn.addEventListener("click",themeChange);

function themeChange(){
    if(condition == true){
        themeBtn.innerHTML = "Light Mode";
        pageColor[0].style.backgroundColor = "black";
        box.style.backgroundColor = "gray";
        box.style.color = "white";
        box.style.boxShadow = "0px 0px 20px white"
        box.style.border = "1px solid white"
        condition = false;
    }else{
        themeBtn.innerHTML = "Dark Mode";
        pageColor[0].style.backgroundColor = "white";
        box.style.backgroundColor = "white";
        box.style.color = "black";
        box.style.boxShadow = "0px 0px 20px black"
        box.style.border = "1px solid black"
        condition = true;

    }
}