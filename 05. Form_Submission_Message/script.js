let submit = document.getElementById("submit");
let Box = document.getElementById("box");
let Input = document.getElementsByTagName("input");
submit.addEventListener("click", function(e){ 
    e.preventDefault()
    let name = Input[0].value
    let uni = Input[1].value
    Box.innerHTML = `Thank You <b>"${name} Sir"</b> from <b>"${uni}"</b> University, For Submiting Form!`;
    Input[0].value = "";
    Input[1].value = "";
    Input[2].value = "";

})