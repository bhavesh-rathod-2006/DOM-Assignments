let box = document.getElementById("box");
let listPart = document.getElementById("listpart");
let inputSections = document.getElementsByTagName("input");
let status = document.getElementById("status");
let form = document.getElementById("form");
let list = document.getElementById("list");

form.addEventListener("submit" , function(e){
    e.preventDefault();
    let task = inputSections[0].value;
    let currentStatus = status.value;
    console.log(task + " "+currentStatus);

    let li = document.createElement("li");
    let btn = document.createElement("button")
    btn.innerHTML = "Delete";

    li.innerHTML = `<h4>${task}</h4>
    <p class = "changeStatus"> Status : ${currentStatus} </p>
    `
    li.appendChild(btn);
    list.append(li);

    btn.addEventListener("click" , function(){
        li.remove()
    })
})