let button = document.querySelector(".myBtn");

let h1 = document.querySelector(".myH1");
let h2 = document.querySelector(".myH2");
let h3 = document.querySelector(".myH3");
let h4 = document.querySelector(".myH4");

button.addEventListener("click", function () {
    h1.innerText = "Login";
    setTimeout(() => {
        h2.innerText = "New Emails";
    setTimeout(() => {
        h3.innerText = "Meeting in 10 mins";
    setTimeout(() => {
        h4.innerText = "New Message";
            }, 2000);
        }, 3000);
    }, 4000);
});

