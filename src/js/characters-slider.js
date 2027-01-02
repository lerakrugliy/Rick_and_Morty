import rick from "../img/Rick Sanchez.png";
import morty from "../img/Morty Smith.png";
import summer from "../img/Summer Smith.png";
import beth from "../img/Beth Smith.png";
import jerry from "../img/Jerry Smith.png";

let picture = document.querySelector(".slider_div img");
let box = document.querySelector(".slider_div");
let items = document.querySelectorAll(".slider_li");

let images = [rick, morty, summer, beth, jerry];

let colors = ["#a1d737", "#0d171d", "#daf836", "#a1d737", "#0d171d"];

box.style.backgroundColor = colors[0];
picture.src = images[0];
items[0].classList.add("active");

for (let i = 0; i < items.length; i++) {
items[i].onclick = function () {
picture.src = images[i];
box.style.backgroundColor = colors[i];

document.querySelector(".slider_li.active").classList.remove("active");
items[i].classList.add("active");
};
}