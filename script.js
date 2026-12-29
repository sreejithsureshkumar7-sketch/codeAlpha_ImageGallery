"use strict";

/* CodeAlpha Task 1 — Image Gallery
   Category filters + lightbox. Lightbox navigation always follows the
   currently filtered set, so filtering and browsing stay in sync. */

var PHOTOS = [
  { id: 1015, title: "Fjord Between Cliffs", category: "nature", alt: "A blue fjord winding between rocky cliffs" },
  { id: 1029, title: "City Over the Park", category: "city", alt: "A city skyline rising behind a large green park" },
  { id: 1080, title: "Fresh Strawberries", category: "details", alt: "Close-up of ripe red strawberries" },
  { id: 1016, title: "Canyon Walls", category: "nature", alt: "Sunlit red canyon rocks under an evening sky" },
  { id: 1047, title: "Old Brick Alley", category: "city", alt: "A narrow alley between old brick buildings" },
  { id: 1025, title: "The Pug", category: "details", alt: "A pug dog wrapped in a blanket looking at the camera" },
  { id: 1018, title: "Green Highland Road", category: "nature", alt: "A winding road through green misty hills" },
  { id: 1048, title: "Looking Up", category: "city", alt: "Office towers converging toward the sky" },
  { id: 1060, title: "Coffee Brewing", category: "details", alt: "Pour-over coffee being brewed by hand" },
  { id: 1039, title: "Waterfall", category: "nature", alt: "Water falling over dark rocks into a stream" },
  { id: 1040, title: "Castle on the Hill", category: "city", alt: "A white castle on a forested hill" },
  { id: 1044, title: "Misty River", category: "nature", alt: "A person standing by a misty river in the forest" }
];

var CATEGORY_LABELS = { nature: "Nature", city: "City", details: "Details" };

function thumbUrl(photo) { return "https://picsum.photos/id/" + photo.id + "/640/480"; }
function fullUrl(photo) { return "https://picsum.photos/id/" + photo.id + "/1280/960"; }

function filterPhotos(category) {
  if (category === "all") return PHOTOS.slice();
  return PHOTOS.filter(function (p) { return p.category === category; });
}

/* Pure navigation helper (also unit-tested headlessly):
   wraps around within the visible list. */
function nextIndex(current, length, step) {
  if (length <= 0) return -1;
  return ((current + step) % length + length) % length;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { PHOTOS: PHOTOS, filterPhotos: filterPhotos, nextIndex: nextIndex };
}

if (typeof document !== "undefined") {
  var grid = document.getElementById("galleryGrid");
  var emptyState = document.getElementById("emptyState");
  var photoCount = document.getElementById("photoCount");
  var filterButtons = Array.prototype.slice.call(document.querySelectorAll(".filter-btn"));

  var lightbox = document.getElementById("lightbox");
  var lbImage = document.getElementById("lbImage");
  var lbCaption = document.getElementById("lightboxCaption");
  var lbCounter = document.getElementById("lbCounter");
  var lbError = document.getElementById("lbError");
  var lbClose = document.getElementById("lbClose");
  var lbPrev = document.getElementById("lbPrev");
  var lbNext = document.getElementById("lbNext");

  var visible = PHOTOS.slice();
  var currentIndex = 0;
  var lastFocused = null;

  var ZOOM_ICON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M11 8v6M8 11h6"/></svg>';

  function renderGallery() {
    grid.innerHTML = "";
    visible.forEach(function (photo, index) {
      var li = document.createElement("li");
      li.className = "card";

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "card-btn";
      btn.setAttribute("aria-label", "Open photo: " + photo.title);

      var thumb = document.createElement("span");
      thumb.className = "thumb";
      var img = document.createElement("img");
      img.src = thumbUrl(photo);
      img.alt = photo.alt;
      img.loading = "lazy";
      img.width = 640;
      img.height = 480;
      img.addEventListener("error", function () {
        img.remove();
        var err = document.createElement("span");
        err.className = "img-error";
        err.textContent = "Photo could not be loaded";
        thumb.appendChild(err);
      });
      var zoom = document.createElement("span");
      zoom.className = "zoom";
      zoom.innerHTML = ZOOM_ICON;
      thumb.appendChild(img);
      thumb.appendChild(zoom);

      var meta = document.createElement("span");
      meta.className = "card-meta";
      meta.style.display = "block";
      var h = document.createElement("h2");
      h.textContent = photo.title;
      var p = document.createElement("p");
      p.textContent = photo.alt;
      var tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = CATEGORY_LABELS[photo.category];
      meta.appendChild(h);
      meta.appendChild(p);
      meta.appendChild(tag);

      btn.appendChild(thumb);
      btn.appendChild(meta);
      btn.addEventListener("click", function () { openLightbox(index, btn); });

      li.appendChild(btn);
      grid.appendChild(li);
    });

    emptyState.hidden = visible.length !== 0;
    grid.hidden = visible.length === 0;
    photoCount.textContent = visible.length + (visible.length === 1 ? " photo" : " photos");
  }

  function showPhoto(index) {
    currentIndex = index;
    var photo = visible[currentIndex];
    lbError.hidden = true;
    lbImage.hidden = false;
    lbImage.src = fullUrl(photo);
    lbImage.alt = photo.alt;
    lbCaption.textContent = photo.title + " — " + CATEGORY_LABELS[photo.category];
    lbCounter.textContent = (currentIndex + 1) + " / " + visible.length;
    /* Restart the fade animation for each photo */
    lbImage.style.animation = "none";
    void lbImage.offsetWidth;
    lbImage.style.animation = "";
  }

  function openLightbox(index, opener) {
    if (visible.length === 0) return;
    lastFocused = opener || document.activeElement;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    showPhoto(index);
    lbClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    lbImage.src = "";
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  function stepPhoto(step) {
    if (visible.length === 0) return;
    showPhoto(nextIndex(currentIndex, visible.length, step));
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterButtons.forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      visible = filterPhotos(btn.getAttribute("data-filter"));
      renderGallery();
    });
  });

  lbClose.addEventListener("click", closeLightbox);
  lbPrev.addEventListener("click", function () { stepPhoto(-1); });
  lbNext.addEventListener("click", function () { stepPhoto(1); });
  lbImage.addEventListener("error", function () {
    if (lightbox.hidden) return;
    lbImage.hidden = true;
    lbError.hidden = false;
  });
  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", function (event) {
    if (lightbox.hidden) return;
    if (event.key === "Escape") closeLightbox();
    else if (event.key === "ArrowRight") stepPhoto(1);
    else if (event.key === "ArrowLeft") stepPhoto(-1);
    else if (event.key === "Tab") {
      /* Keep focus inside the lightbox while it is open */
      var focusables = [lbClose, lbPrev, lbNext];
      var i = focusables.indexOf(document.activeElement);
      event.preventDefault();
      var next = event.shiftKey
        ? focusables[(i - 1 + focusables.length) % focusables.length]
        : focusables[(i + 1) % focusables.length];
      next.focus();
    }
  });

  renderGallery();
}
