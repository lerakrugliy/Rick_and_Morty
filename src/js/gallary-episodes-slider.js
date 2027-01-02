const list = document.querySelector('.gallery_characters_list');

// робимо 3 копії карток, щоб не було пустого місця
const cards = list.innerHTML;
list.innerHTML = cards + cards + cards;

list.style.cursor = 'grab'; // курсор-рука
list.style.touchAction = 'pan-y'; // на телефоні сторінка гортається вниз, а картки вбік

let isDown = false; // чи натиснута кнопка мишки
let startX = 0; // де натиснули
let move = 0; // на скільки посунули

// відстань від однієї картки до наступної
function getStep() {
  return list.children[1].offsetLeft - list.children[0].offsetLeft;
}

// першу картку переносимо в кінець
function toEnd() {
  list.appendChild(list.firstElementChild);
}

// останню картку переносимо на початок
function toStart() {
  list.prepend(list.lastElementChild);
}

// натиснули мишку
list.addEventListener('pointerdown', (event) => {
  event.preventDefault(); // щоб картинка не тягнулась окремо
  list.setPointerCapture(event.pointerId); // мишка може вийти за межі галереї
  isDown = true;
  startX = event.clientX;
  move = 0;
  list.style.transition = 'none';
  list.style.cursor = 'grabbing';
});

// рухаємо мишку
list.addEventListener('pointermove', (event) => {
  if (!isDown) return;

  const step = getStep();
  move = event.clientX - startX;

  // протягнули вліво на цілу картку
  while (move < -step) {
    toEnd();
    startX -= step;
    move += step;
  }

  // протягнули вправо на цілу картку
  while (move > step) {
    toStart();
    startX += step;
    move -= step;
  }

  list.style.transform = `translateX(${move}px)`;
});

// відпустили мишку
function stopDrag() {
  if (!isDown) return;
  isDown = false;
  list.style.cursor = 'grab';

  const step = getStep();

  // якщо протягнули більше половини картки, переходимо на наступну
  if (move < -step / 2) {
    toEnd();
    move += step;
  } else if (move > step / 2) {
    toStart();
    move -= step;
  }

  list.style.transform = `translateX(${move}px)`;
  list.offsetWidth; // браузер запам'ятовує нове місце перед анімацією
  list.style.transition = 'transform 0.3s';
  list.style.transform = 'translateX(0)'; // плавно ставимо рівно
}

list.addEventListener('pointerup', stopDrag);
list.addEventListener('pointercancel', stopDrag);

console.log("Hello world");
