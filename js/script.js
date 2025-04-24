// Find our date picker inputs on the page
// Insecure storage, but it's alright
const NASA_KEY = "VVFEhAsJbz3tQih6qlhaahUTM6JKsRcc08wM7WtO";
const startInput = document.getElementById("startDate");
const endInput = document.getElementById("endDate");
const gallery = document.getElementById("gallery");
const loadButton = document.getElementById("load_btn");
loadButton.onclick = load;
const centerTextDisplay = document.getElementById("center-text");
const loader = document.getElementById("loader");
const hintText = document.getElementById("hint-text");

const facts = [
  "The Earth’s rotation is gradually slowing.",
  "The Earth was once believed to be the centre of the universe.",
  "Earth has a powerful magnetic field.",
  "There is only one natural satellite of the planet Earth.",
  "Earth is the only planet not named after a god.",
  "The Earth is the densest planet in the Solar System.",
  "A year on Earth isn’t 365 day, it’s actually 365.2564 days.",
];
document.getElementById("fact").textContent =
  "Did you know? " + facts[Math.floor(Math.random() * facts.length)];
// Call the setupDateInputs function from dateRange.js
// This sets up the date pickers to:
// - Default to a range of 9 days (from 9 days ago to today)
// - Restrict dates to NASA's image archive (starting from 1995)
setupDateInputs(startInput, endInput);
function clear_gallery() {
  gallery.replaceChildren(centerTextDisplay);
}

function show_center_text_display() {
  centerTextDisplay.className = "placeholder";
}

function hide_center_text_display() {
  centerTextDisplay.className = "placeholder hidden";
}

function show_loader() {
  clear_gallery();
  show_center_text_display();
  loader.className = "";
  hintText.className = "hidden";
}

function error(err) {
  clear_gallery();
  show_center_text_display();
  loader.className = "hidden";
  hintText.className = "";
  hintText.textContent = err;
}

function expand_gallery_item(item) {
  const modal = document.getElementById("modal");
  const modalTitle = document.getElementById("modal-title");
  const modalDate = document.getElementById("modal-date");
  const modalDesc = document.getElementById("modal-desc");
  const modalImg = document.getElementById("modal-img");
  const modalVideo = document.getElementById("modal-video");
  modalTitle.textContent = item.title;
  modalDate.textContent = item.date;
  modalDesc.textContent = item.explanation;
  if (item.media_type == "image") {
    modalImg.src = item.hdurl;
    modalImg.className = "";
    modalVideo.className = "hidden";
  } else {
    modalVideo.src = item.url;
    modalVideo.className = "";
    modalImg.className = "hidden";
  }
  modal.showModal();
}

function push_gallery_item(item) {
  const div = document.createElement("div");
  div.className = "gallery-item";
  const title = document.createElement("p");
  title.textContent = item.title + " (" + item.date + ")";
  const img = document.createElement("img");
  img.src = item.thumbnail_url == undefined ? item.url : item.thumbnail_url;
  div.appendChild(img);
  div.appendChild(title);
  div.onclick = () => expand_gallery_item(item);
  gallery.appendChild(div);
}

async function load() {
  show_loader();
  try {
    const results = await fetch(
      `https://api.nasa.gov/planetary/apod?start_date=${startInput.value}&end_date=${endInput.value}&thumbs=True&api_key=${NASA_KEY}`,
    );
    hide_center_text_display();
    const data = await results.json();
    // debugger;
    data.forEach((v) => {
      push_gallery_item(v);
    });
  } catch (err) {
    error(err);
    return;
  }
}
