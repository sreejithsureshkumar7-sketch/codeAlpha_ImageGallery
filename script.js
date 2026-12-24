const galleryImages = document.querySelectorAll(".gallery img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".close");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");
const filterBtns = document.querySelectorAll(".filter-btn");
const caption = document.getElementById("lightboxCaption");
const galleryStatus = document.getElementById("galleryStatus");
const galleryEmpty = document.getElementById("galleryEmpty");

let currentImages = Array.from(galleryImages);
let currentIndex = 0;

function openLightbox(index) {
  currentIndex = index;
  lightboxImg.src = currentImages[currentIndex].src;
  lightboxImg.alt = currentImages[currentIndex].alt;
  caption.textContent = currentImages[currentIndex].alt + " (" + (currentIndex + 1) + " / " + currentImages.length + ")";
  lightbox.classList.add("show");
}

function closeLightbox() {
  lightbox.classList.remove("show");
}

function showNext() {
  currentIndex = (currentIndex + 1) % currentImages.length;
  lightboxImg.src = currentImages[currentIndex].src;
  lightboxImg.alt = currentImages[currentIndex].alt;
  caption.textContent = currentImages[currentIndex].alt + " (" + (currentIndex + 1) + " / " + currentImages.length + ")";
}

function showPrev() {
  currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
  lightboxImg.src = currentImages[currentIndex].src;
  lightboxImg.alt = currentImages[currentIndex].alt;
  caption.textContent = currentImages[currentIndex].alt + " (" + (currentIndex + 1) + " / " + currentImages.length + ")";
}

galleryImages.forEach((img) => {
  img.addEventListener("click", () => {
    currentImages = Array.from(document.querySelectorAll(".gallery img:not(.hide)"));
    openLightbox(currentImages.indexOf(img));
  });
  img.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      currentImages = Array.from(document.querySelectorAll(".gallery img:not(.hide)"));
      openLightbox(currentImages.indexOf(img));
    }
  });
});

closeBtn.addEventListener("click", closeLightbox);
nextBtn.addEventListener("click", showNext);
prevBtn.addEventListener("click", showPrev);

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("show")) return;
  if (e.key === "ArrowRight") showNext();
  if (e.key === "ArrowLeft") showPrev();
  if (e.key === "Escape") closeLightbox();
});

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => { b.classList.remove("active"); b.setAttribute("aria-pressed", "false"); });
    btn.classList.add("active");
    btn.setAttribute("aria-pressed", "true");

    const filter = btn.dataset.filter;

    let visible = 0;
    galleryImages.forEach((img) => {
      if (filter === "all" || img.dataset.category === filter) {
        img.classList.remove("hide");
        visible++;
      } else {
        img.classList.add("hide");
      }
    });
    galleryEmpty.hidden = visible !== 0;
    galleryStatus.textContent = visible + " image(s) / " + visible + " படம்(கள்)";
  });
});
