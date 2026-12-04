const open = document.getElementById("rewiev_button");
const bg = document.querySelector(".bg_rewiev");
const close = document.getElementById("close_rew_button");

open.addEventListener("click", function() {
    bg.style.display = "flex";
});

close.addEventListener("click", function() {
    bg.style.display = "none";
});