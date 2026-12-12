let typing = document.getElementById("typing");
let main = document.getElementById("main");
typing.addEventListener("keydown", function(e){
    let button = e.key
    if(button == " " ){
        let a = Math.floor(Math.random()*256);
        let b = Math.floor(Math.random()*256);
        let c = Math.floor(Math.random()*256);
        main.style.backgroundColor = `rgb(${a},${b},${c})`

    }
})