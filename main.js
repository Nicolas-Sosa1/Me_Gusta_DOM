let botones = document.querySelectorAll(".button_main");
let contadores = document.querySelectorAll(".titulo");

for (let i = 0; i < botones.length; i++) {
    let likes = 0;

    botones[i].addEventListener("click", function() {
        likes++;
        contadores[i].innerText = likes + " like(s)";
    });
}

