var featuredCollection = document.querySelector(".collection-link-featured");
var featuredFolder = featuredCollection.querySelector(".folder-image");
var folderTooltip = document.getElementById("folder-tooltip");

featuredCollection.setAttribute("aria-describedby", "folder-tooltip");

featuredFolder.addEventListener("mouseenter", function () {
  folderTooltip.hidden = false;
});

featuredFolder.addEventListener("mouseleave", function () {
  folderTooltip.hidden = true;
});

featuredCollection.addEventListener("focus", function () {
  folderTooltip.hidden = false;
});

featuredCollection.addEventListener("blur", function () {
  folderTooltip.hidden = true;
});

var lastCollection = document.querySelector(".collection-link-last");
var lastFolder = lastCollection.querySelector(".folder-image");
var nextTooltip = document.getElementById("folder-tooltip-next");

lastCollection.setAttribute("aria-describedby", "folder-tooltip-next");

lastFolder.addEventListener("mouseenter", function () {
  nextTooltip.hidden = false;
});

lastFolder.addEventListener("mouseleave", function () {
  nextTooltip.hidden = true;
});

lastCollection.addEventListener("focus", function () {
  nextTooltip.hidden = false;
});

lastCollection.addEventListener("blur", function () {
  nextTooltip.hidden = true;
});
