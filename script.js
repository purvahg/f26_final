var collections = [
  {
    images: [
      { src: "images/image1.JPG", title: "Manoa Falls", description: "A scenic rainforest adventure surrounded by lush tropical greenery, and frequent rain spells. The trail leads to a stunning 150-foot waterfall, making it a popular spot for nature lovers." },
      { src: "images/image2.JPG", title: "Byodo-In Temple", description: "A peaceful Japanese-inspired temple nestled at the base of Oahu's lush Ko'olau Mountains. Surrounded by koi ponds, and traditional architecture, it's a lovely place for cultural exploration." },
      { src: "images/image3.JPG", title: "Makapu'u Lighthouse", description: "Scenic paved trail along Oahu's southeastern coastline, offering incredible views of the Pacific Ocean and rugged cliffs." },
      { src: "images/image4.JPG", title: "Laniakea Beach", description: "A beautiful North Shore beach known for its golden sunsets and peaceful ocean views. The perfect spot to unwind and enjoy a dreamy sunset by the water." },
      { src: "images/image5.JPG", title: "Diamond Head", description: "A scenic hike through a volcanic crater featuring winding paths, steep staircases, and historic military tunnels. At the summit, you'll get beautiful views of Waikiki, Honolulu, and the coastline." },
      { src: "images/image6.jpg", title: "Ko'olau Mountain Range", description: "A stunning backdrop to Ho'omaluhia Botanical Garden and offer some of Oahu's most beautiful natural scenery. Perfect for photoshoots!" },
      { src: "images/image7.jpg", title: "Fireworks!", description: "A magical Friday night tradition in Waikiki! Watch the sky sparkle with colorful fireworks over the ocean as the waves roll in. The perfect way to end a day in paradise." }
    ]
  }
];

var currentCollection = 0;
var currentSlide = 0;
var tickSpace = 14;         // 2px tick + 12px space
var gridView = false;
var modalTrigger = null;
var itineraryPhotos = [
  "images/act7.JPG", "images/act2.JPG", "images/act14.JPG",
  "images/act5.JPG", "images/act17.JPG",
  "images/act1.JPG", "images/act9.JPG", "images/act19.JPG",
  "images/act4.jpg", "images/act16.JPG",
  "images/act11.JPG", "images/act3.JPG", "images/act18.JPG",
  "images/act8.JPG", "images/act13.JPG",
  "images/act6.JPG", "images/act10.JPG", "images/act15.JPG"
];
var itineraryDescriptions = [
  "Enjoy skyline views downtown.", "Catch sunsets and fresh juices.", "Have some delicious mango sticky rice at the end of the day!",
  "Italian restaurant downtown for dinner.", "Scenic lake views during the day.",
  "Ice cream for a hot day!", "Yummy food platter for dinner!", "Fly over to island hop!",
  "Feed and hang out with some koi fish.", "Check out tropical plants!",
  "Sunny day at the beach.", "Hang out with local chickens!", "Thai food for lunch!",
  "Catch different mountain views during hikes.", "Checkout lovely island sky and cloud formations.",
  "Poke Bowls!", "Spot bright green lizards.", "Spend your last day at the beach!"
];


// ---------- gallery views ----------
function renderGallery() {
  document.body.classList.toggle("grid-mode", gridView);
  if (gridView) {
    showGrid();
  } else {
    showCarousel();
  }
  var toggle = document.getElementById("view-toggle");
  var label = gridView ? "Switch to slideshow view" : "Switch to grid view";
  toggle.setAttribute("aria-label", label);
  toggle.setAttribute("title", label);
  toggle.setAttribute("aria-pressed", String(gridView));
}

function showGrid() {
  var box = document.getElementById("carousel");
  box.innerHTML = "";
  box.className = "grid-view";
  var images = collections[currentCollection].images;

  for (var i = 0; i < images.length; i++) {
    var card = document.createElement("figure");
    card.className = "grid-view-item";
    card.dataset.number = i;
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", "View " + images[i].title + " and its caption");
    card.onclick = function () {
      openImageModal(Number(this.dataset.number), this);
    };
    card.onkeydown = function (event) {
      if (event.key == "Enter" || event.key == " ") {
        event.preventDefault();
        this.click();
      }
    };

    var image = document.createElement("div");
    image.className = "grid-view-image";
    image.style.backgroundImage = "url('" + images[i].src + "')";
    image.setAttribute("role", "img");
    image.setAttribute("aria-label", "Photo " + (i + 1));
    card.appendChild(image);
    box.appendChild(card);
  }
}

function openImageModal(index, trigger) {
  var image = collections[currentCollection].images[index];
  modalTrigger = trigger;
  document.getElementById("modal-image").src = image.src;
  document.getElementById("modal-image").alt = image.title;
  document.getElementById("modal-title").textContent = image.title;
  document.getElementById("modal-description").textContent = image.description;
  document.getElementById("image-modal").hidden = false;
  document.body.classList.add("modal-open");
  document.getElementById("modal-close").focus();
}

function closeImageModal() {
  var modal = document.getElementById("image-modal");
  if (modal.hidden) return;
  modal.hidden = true;
  document.body.classList.remove("modal-open");
  if (modalTrigger && modalTrigger.isConnected) modalTrigger.focus();
}

document.getElementById("modal-close").addEventListener("click", closeImageModal);
document.getElementById("image-modal").addEventListener("click", function (event) {
  if (event.target === this) closeImageModal();
});
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") closeImageModal();
});

document.getElementById("view-toggle").addEventListener("click", function () {
  gridView = !gridView;
  renderGallery();
});

// ---------- carousel ----------
function showCarousel() {
  var box = document.getElementById("carousel");
  box.innerHTML = "";
  box.className = "";
  var images = collections[currentCollection].images;
  var count = images.length;
  document.getElementById("caption-title").textContent = images[currentSlide].title;
  document.getElementById("caption-description").textContent = images[currentSlide].description;
  renderItinerary();

  // only show 3 slides on each side of the middle one
  for (var i = currentSlide - 3; i <= currentSlide + 3; i++) {
    if (i < 0 || i >= count) {
      continue;
    }
    var distance = Math.abs(i - currentSlide);
    var card = document.createElement("figure");
    card.className = "slide-card distance" + distance;
    card.dataset.number = i;
    card.onclick = function () {
      currentSlide = Number(this.dataset.number);
      renderGallery();
      moveTicks();
    };

    var slide = document.createElement("div");
    slide.className = "slide-image";
    slide.style.backgroundImage = "url('" + images[i].src + "')";
    slide.setAttribute("role", "img");
    slide.setAttribute("aria-label", "Photo " + (i + 1));
    card.appendChild(slide);

    box.appendChild(card);
  }
}

function renderItinerary() {
  var box = document.getElementById("itinerary-activities");
  var activityCount = currentSlide % 2 === 0 ? 3 : 2;
  var photoOffset = Math.floor(currentSlide / 2) * 5 + (currentSlide % 2) * 3;
  box.innerHTML = "";
  box.className = "activities-" + activityCount;

  for (var i = 0; i < activityCount; i++) {
    var activity = document.createElement("article");
    activity.className = "itinerary-card";
    activity.setAttribute("aria-label", "Activity " + (i + 1) + " placeholder");

    var photo = document.createElement("div");
    photo.className = "itinerary-photo-placeholder";
    photo.setAttribute("aria-hidden", "true");
    var photoImage = document.createElement("img");
    photoImage.src = itineraryPhotos[photoOffset + i];
    photoImage.alt = "";
    photo.appendChild(photoImage);

    var details = document.createElement("div");
    details.className = "itinerary-card-details";
    var label = document.createElement("span");
    label.textContent = "ACTIVITY " + (i + 1 < 10 ? "0" : "") + (i + 1);
    var description = document.createElement("p");
    description.className = "itinerary-description";
    description.textContent = itineraryDescriptions[photoOffset + i];
    details.appendChild(label);
    details.appendChild(description);

    activity.appendChild(photo);
    activity.appendChild(details);
    box.appendChild(activity);
  }
}

// ---------- scrubber ----------
// one tick for every picture in the collection
function makeTicks() {
  var box = document.getElementById("ticks");
  box.innerHTML = "";
  var count = collections[currentCollection].images.length;

  for (var i = 0; i < count; i++) {
    var tick = document.createElement("div");
    tick.className = "tick";
    box.appendChild(tick);
  }
}

// the tick for the current picture gets the "current" class
function moveTicks() {
  var ticksBox = document.getElementById("ticks");
  var ticks = ticksBox.children;

  for (var i = 0; i < ticks.length; i++) {
    if (i == currentSlide) {
      ticks[i].className = "tick current";
    } else {
      ticks[i].className = "tick";
    }
  }

  // slide the whole row to the left
  ticksBox.style.transform = "translateX(" + (-currentSlide * tickSpace) + "px)";
}

// dragging the scrubber
var dragging = false;
var startX = 0;
var startSlide = 0;
var scrubber = document.getElementById("scrubber");

scrubber.onpointerdown = function (event) {
  dragging = true;
  startX = event.clientX;
  startSlide = currentSlide;
  scrubber.setPointerCapture(event.pointerId);
};

scrubber.onpointermove = function (event) {
  if (dragging == false) {
    return;
  }
  // dragging left moves forward
  var moved = Math.round((startX - event.clientX) / tickSpace);
  var newSlide = startSlide + moved;
  var last = collections[currentCollection].images.length - 1;

  if (newSlide < 0) { newSlide = 0; }
  if (newSlide > last) { newSlide = last; }

  if (newSlide != currentSlide) {
    currentSlide = newSlide;
    renderGallery();
    moveTicks();
  }
};

scrubber.onpointerup = function () {
  dragging = false;
};

// ---------- arrow keys ----------
document.onkeydown = function (event) {
  if (!document.getElementById("image-modal").hidden) return;
  var last = collections[currentCollection].images.length - 1;
  if (event.key == "ArrowRight" && currentSlide < last) {
    currentSlide = currentSlide + 1;
  }
  if (event.key == "ArrowLeft" && currentSlide > 0) {
    currentSlide = currentSlide - 1;
  }
  renderGallery();
  moveTicks();
};

// ---------- trackpad / mouse wheel ----------
var scrollAmount = 0;

document.addEventListener("wheel", function (event) {
  // Let vertical wheel gestures scroll the page to the itinerary.
  // Only use primarily horizontal trackpad gestures to change slides.
  if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
  event.preventDefault();

  var move = event.deltaX;

  // add it up so tiny movements don't skip slides
  scrollAmount = scrollAmount + move;

  var last = collections[currentCollection].images.length - 1;

  if (scrollAmount > 50) {
    if (currentSlide < last) {
      currentSlide = currentSlide + 1;
      renderGallery();
      moveTicks();
    }
    scrollAmount = 0;
  }

  if (scrollAmount < -50) {
    if (currentSlide > 0) {
      currentSlide = currentSlide - 1;
      renderGallery();
      moveTicks();
    }
    scrollAmount = 0;
  }
}, { passive: false });

// ---------- start ----------
function showEverything() {
  renderGallery();
  makeTicks();
  moveTicks();
}

showEverything();
