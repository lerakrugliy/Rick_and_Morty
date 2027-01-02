import rick from "../img/Rick Sanchez.png";
import morty from "../img/Morty Smith.png";
import summer from "../img/Summer Smith.png";
import beth from "../img/Beth Smith.png";
import jerry from "../img/Jerry Smith.png";

let boxes = document.querySelectorAll(".slider_div");
let items = document.querySelectorAll(".slider_li");

let images = [rick, morty, summer, beth, jerry];

let colors = ["#a1d737", "#0d171d", "#daf836", "#a1d737", "#0d171d"];

for (let i = 0; i < items.length; i++) {
items[i].onclick = function () {

    boxes.forEach(box => box.style.display = "none");

    boxes[i].style.display = "block";
    boxes[i].querySelector("img").src = images[i];
    boxes[i].style.backgroundColor = colors[i];

    items.forEach(item => item.classList.remove("active"));
    items[i].classList.add("active");
};
}

boxes.forEach(box => box.style.display = "none");

boxes[0].style.display = "block";
boxes[0].style.backgroundColor = colors[0];

items[0].classList.add("active");