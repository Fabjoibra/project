const gallery = document.getElementById("gallery");
const fetchBtn = document.getElementById("fetchBtn");
const grayToggle = document.getElementById("grayToggle");
const sentinel = document.getElementById("sentinel");

let isGrayscale = false;
let loading = false;

function createPhoto() {
  const randomId = Math.floor(Math.random() * 100000);

  const tile = document.createElement("div");
  tile.className = "tile";

  const img = document.createElement("img");
  img.src = `https://picsum.photos/400/300?random=${randomId}`;
  if (isGrayscale) img.classList.add("grayscale");

  const overlay = document.createElement("div");
  overlay.className = "overlay";
  overlay.innerHTML = `
    <div>Fabjo Ibra</div>
    <a href="${img.src}" target="_blank">View photo</a>
  `;

  tile.appendChild(img);
  tile.appendChild(overlay);
  gallery.appendChild(tile);
}

function loadPhotos(count = 4) {
  if (loading) return;
  loading = true;

  for (let i = 0; i < count; i++) {
    createPhoto();
  }

  loading = false;
}

fetchBtn.addEventListener("click", () => {
  gallery.innerHTML = "";
  loadPhotos(4);
});

grayToggle.addEventListener("change", (e) => {
  isGrayscale = e.target.checked;
  document.querySelectorAll(".tile img").forEach((img) => {
    img.classList.toggle("grayscale", isGrayscale);
  });
});

const observer = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) {
    loadPhotos(4);
  }
});

observer.observe(sentinel);
function randomBackground() {
  const randomCol = Math.floor(Math.random() * 16777215).toString(16);
  document.body.style.backgroundColor = "#" + randomCol;
}
loadPhotos(4);
