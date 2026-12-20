const button = document.getElementById("welcomeBtn");

button.addEventListener("click", function () {
    alert("Welcome Abd!");
});
const title = document.getElementById("mainTitle");
title.textContent="Welcome to my project";

const paragraph = document.createElement("p");

paragraph.textContent = "This paragraph was created using JavaScript.";

document.body.appendChild(paragraph);
