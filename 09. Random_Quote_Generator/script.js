let btn = document.getElementById("btn");
let quotes = document.getElementById("quotes");
let author = document.getElementById("author");
// console.log(btn);
// console.log(quotes);
// console.log(author);

let array = [
    {quote: "Believe you can and you're halfway there." ,
        Author : "Theodore Roosevel"
    },
    {quote: "Dream big and dare to fail." ,
        Author : "Norman Vaughan"
    },
    {quote: "Never give up." ,
        Author : "Winston Churchill"
    },
    {quote: "Stay hungry, stay foolish." ,
        Author : "Steve Jobs"
    },
    {quote: "Knowledge is power." ,
        Author : "Francis Bacon"
    },
    {quote: "Action is the foundational key to all success." ,
        Author : "Pablo Picasso"
    },
    {quote: "Great things take time." ,
        Author : "Unknown"
    },
    {quote: "Be the change you wish to see in the world." ,
        Author : "Mahatma Gandhi"
    },
    {quote: "Well done is better than well said." ,
        Author : "Benjamin Franklin"
    },{quote: "Difficulties strengthen the mind." ,
        Author : "Seneca"
    },{quote: "Do what you can, with what you have." ,
        Author : "Theodore Roosevelt"
    },{quote: "Success is no accident." ,
        Author : "Pelé"
    },{quote: "Small steps lead to big results" ,
        Author : "Unknown"
    },{quote: "It always seems impossible until it's done." ,
        Author : "Nelson Mandela"
    },
    ,{quote: "Learning never exhausts the mind." ,
        Author : "Leonardo da Vinci"
    },
]

btn.addEventListener("click" , function(){
    let digit = Math.floor(Math.random()*16);
    quotes.innerHTML = `<b> Quote :</b> ${array[digit].quote}`
    author.innerHTML = `<b>Author :</b> ${array[digit].Author}`
})