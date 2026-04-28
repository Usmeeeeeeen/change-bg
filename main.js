let btns = document.querySelectorAll(".btn");
let nav = document.querySelector(".navbar");
btns.forEach(btn => {
    btn.addEventListener("click", () => {
        let color = btn.getAttribute("data-color");
        nav.style.backgroundColor = color;
    });
});