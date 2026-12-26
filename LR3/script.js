"use strict";

const photos = [
  { file: "podil.jpg", alt: "Поштова площа та забудова Подолу, вид згори", caption: "Поштова площа й Поділ" },
  { file: "rusanivka.jpg", alt: "Русанівський канал у Києві", caption: "Русанівський канал" },
  { file: "maidan.jpg", alt: "Освітлений центр Києва вночі", caption: "Нічний Київ" }
];

const photo = document.querySelector("#photo");
const caption = document.querySelector("#photo-caption");
const settings = document.querySelector("#settings");
const intervalInput = document.querySelector("#interval");
const toggle = document.querySelector("#toggle-slide");
const slideStatus = document.querySelector("#slide-status");
let currentPhoto = 0;
let seconds = intervalInput.valueAsNumber;
let timer = null;

function nextPhoto() {
  currentPhoto = (currentPhoto + 1) % photos.length;
  const item = photos[currentPhoto];
  photo.src = `images/${item.file}`;
  photo.alt = item.alt;
  caption.textContent = item.caption;
}

function startSlideshow() {
  clearInterval(timer);
  timer = setInterval(nextPhoto, seconds * 1000);
  toggle.textContent = "Призупинити";
  slideStatus.textContent = `Зміна фотографій кожні ${seconds} с.`;
}

document.querySelector("#interval-form").addEventListener("submit", () => {
  seconds = intervalInput.valueAsNumber;
  startSlideshow();
});
document.querySelector("#cancel-settings").addEventListener("click", () => settings.close());
document.querySelector("#show-settings").addEventListener("click", () => {
  intervalInput.value = seconds;
  settings.showModal();
});
toggle.addEventListener("click", () => {
  if (timer === null) {
    startSlideshow();
    return;
  }
  clearInterval(timer);
  timer = null;
  toggle.textContent = "Відновити";
  slideStatus.textContent = "Показ призупинено.";
});
settings.addEventListener("close", () => {
  if (!slideStatus.textContent) startSlideshow();
});

function updateTheme() {
  const hour = new Date().getHours();
  const period = hour < 6 ? "night" : hour < 12 ? "morning" : hour < 18 ? "day" : hour < 22 ? "evening" : "night";
  const names = { morning: "ранок", day: "день", evening: "вечір", night: "ніч" };
  document.body.dataset.time = period;
  document.querySelector("#time-label").textContent = `Місцевий час доби: ${names[period]}.`;
}

const minInput = document.querySelector("#min");
const maxInput = document.querySelector("#max");
const board = document.querySelector("#board");
const tableStatus = document.querySelector("#table-status");

function generateBoard() {
  const min = minInput.valueAsNumber;
  const max = maxInput.valueAsNumber;
  if (min > max) {
    tableStatus.textContent = "Нижня межа має бути меншою або дорівнювати верхній.";
    return;
  }

  const rows = document.createDocumentFragment();
  for (let row = 0; row < 10; row += 1) {
    const tr = document.createElement("tr");
    for (let col = 0; col < 10; col += 1) {
      tr.insertCell().textContent = Math.floor(Math.random() * (max - min + 1)) + min;
    }
    rows.append(tr);
  }
  board.replaceChildren(rows);
  tableStatus.textContent = `Згенеровано 100 чисел у діапазоні від ${min} до ${max}.`;
}

document.querySelector("#number-form").addEventListener("submit", (event) => {
  event.preventDefault();
  generateBoard();
});

updateTheme();
setInterval(updateTheme, 60000);
generateBoard();
settings.showModal();
