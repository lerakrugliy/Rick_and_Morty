let picture = document.querySelector(".slider_div img");
let box = document.querySelector(".slider_div");
let items = document.querySelectorAll(".slider_li");
let colors = ["#a1d737", "#0d171d", "#daf836", "#a1d737", "#0d171d"];

box.style.backgroundColor = colors[0];
items[0].classList.add("active");

for (let i = 0; i < items.length; i++) {
  items[i].onclick = function () {
    let name = items[i].querySelector("h3").textContent.trim();
    picture.src = "./img/" + name + ".png";
    box.style.backgroundColor = colors[i];
    document.querySelector(".slider_li.active").classList.remove("active");
    items[i].classList.add("active");
  };
}