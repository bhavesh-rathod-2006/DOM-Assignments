let Quotation = [
    "Dream big, start small, and never stop learning.",
    "Success comes to those who never give up.",
    "Don't wait for opportunity. Create it.",
    "Every expert was once a beginner.",
    "Believe in yourself and make it happen.",
    "Small steps every day lead to big results.",
    "Your only limit is your mindset.",
    "Work hard in silence, let success make the noise.",
    "Mistakes are proof that you are trying.",
    "Great things take time. Keep going.",
]
let main = document.getElementById("main");
let z = ""
let Button = document.getElementById("btn");
let text = document.getElementById("text");

Button.addEventListener("click", function(){
    let a = Math.floor(Math.random()*256);
    let b = Math.floor(Math.random()*256);
    let c = Math.floor(Math.random()*256);
    let d = Math.floor(Math.random()*10);
    z = Quotation[d];
    text.innerHTML = `${z}`
    main.style.backgroundColor = `rgb(${a},${b},${c})`
    
})