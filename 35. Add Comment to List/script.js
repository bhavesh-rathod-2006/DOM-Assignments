let form = document.getElementById("form");
let comment = document.getElementById("comment");
let box2 = document.getElementById("box2");

form.addEventListener("submit" , function(e){
    e.preventDefault();
    e.target
    let commentMessage = comment.value;
    
    let commentList = document.createElement("div");
    commentList.style.width = "270px";
    commentList.style.padding = "4px";
    commentList.style.border = "1px solid black";
    commentList.style.borderRadius = "5px";
    commentList.style.boxShadow = "0px 0px 5px black"
    commentList.innerHTML = `<p align="center">${commentMessage}</p>`;
    box2.append(commentList);
    comment.value = "";

    
});