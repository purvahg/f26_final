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


// ---------- carousel ----------
function showCarousel() {
  var box = document.getElementById("carousel");
  box.innerHTML = "";
  var images = collections[currentCollection].images;
  var count = images.length;
  document.getElementById("caption-title").textContent = images[currentSlide].title;
  document.getElementById("caption-description").textContent = images[currentSlide].description;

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
      showCarousel();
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
    showCarousel();
    moveTicks();
  }
};

scrubber.onpointerup = function () {
  dragging = false;
};

// ---------- arrow keys ----------
document.onkeydown = function (event) {
  var last = collections[currentCollection].images.length - 1;
  if (event.key == "ArrowRight" && currentSlide < last) {
    currentSlide = currentSlide + 1;
  }
  if (event.key == "ArrowLeft" && currentSlide > 0) {
    currentSlide = currentSlide - 1;
  }
  showCarousel();
  moveTicks();
};

// ---------- trackpad / mouse wheel ----------
var scrollAmount = 0;

document.addEventListener("wheel", function (event) {
  // Keep horizontal trackpad gestures in the carousel instead of browser navigation.
  if (event.deltaX !== 0) {
    event.preventDefault();
  }

  // use the sideways swipe, or the up/down one if that is bigger
  var move = event.deltaX;
  if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
    move = event.deltaY;
  }

  // add it up so tiny movements don't skip slides
  scrollAmount = scrollAmount + move;

  var last = collections[currentCollection].images.length - 1;

  if (scrollAmount > 50) {
    if (currentSlide < last) {
      currentSlide = currentSlide + 1;
      showCarousel();
      moveTicks();
    }
    scrollAmount = 0;
  }

  if (scrollAmount < -50) {
    if (currentSlide > 0) {
      currentSlide = currentSlide - 1;
      showCarousel();
      moveTicks();
    }
    scrollAmount = 0;
  }
}, { passive: false });

// ---------- start ----------
function showEverything() {
  showCarousel();
  makeTicks();
  moveTicks();
}

showEverything();
