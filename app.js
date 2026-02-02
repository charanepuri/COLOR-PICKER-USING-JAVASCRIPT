let body = document.body;

let redBtn = document.getElementById("redBtn");
let orangeBtn = document.getElementById("orangeBtn"); 
let greenBtn = document.getElementById("greenBtn");
let blueBtn = document.getElementById("blueBtn");
let indigoBtn = document.getElementById("indigoBtn");
let violetBtn = document.getElementById("violetBtn");
let resetBtn = document.getElementById("resetBtn");
let themeBtn = document.getElementById("themeBtn");
let cont = document.getElementById("container");

// Background color change
redBtn.addEventListener("click", () => {
    cont.style.backgroundColor = "red";
});

orangeBtn.addEventListener("click", () => {
    cont.style.backgroundColor = "orange";
});

greenBtn.addEventListener("click", () => {
    cont.style.backgroundColor = "green";
});

blueBtn.addEventListener("click", () => {
    cont.style.backgroundColor = "blue";
});

indigoBtn.addEventListener("click", () => {
    cont.style.backgroundColor = "indigo";
});

violetBtn.addEventListener("click", () => {
    cont.style.backgroundColor = "violet";
});

// Reset button
resetBtn.addEventListener("click", () => {
    cont.style.backgroundColor = "white";
    cont.style.color = "black";
    cont.classList.remove("dark");
    themeBtn.textContent = "Dark Mode";
});

// Light / Dark mode toggle
themeBtn.addEventListener("click", () => {
    cont.classList.toggle("dark");

    if (cont.classList.contains("dark")) {
        cont.style.backgroundColor = "black";
        cont.style.color = "white";
        body.style.backgroundColor = "black";
        body.style.color = "white";
        themeBtn.textContent = "Light Mode";
    } else {
        cont.style.backgroundColor = "white";
        cont.style.color = "black";
        body.style.backgroundColor = "#27D3F5";
        body.style.color = "black";
        themeBtn.textContent = "Dark Mode";
    }
});