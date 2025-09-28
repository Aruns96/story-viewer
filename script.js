let stories = [];
let currentIndex = 0;
let timer = null;

const storyBar = document.getElementById("storyBar");
const storyViewer = document.getElementById("storyViewer");
const storyImage = document.getElementById("storyImage");
const progressBar = document.getElementById("progressBar");
const prevZone = document.getElementById("prevZone");
const nextZone = document.getElementById("nextZone");
const loader = document.getElementById("loader");

fetch("stories.json")
  .then(res => res.json())
  .then(data => {
    stories = data;
    loader.classList.add("hidden");
    renderStoryBar();
  })
  .catch(() => loader.innerText = "Failed to load stories");


function renderStoryBar() {
  stories.forEach((s, idx) => {
    const img = document.createElement("img");
    img.src = s.image;
    img.addEventListener("click", () => openStory(idx));
    storyBar.appendChild(img);
  });
}


function openStory(index) {
  currentIndex = index;
  storyViewer.classList.remove("hidden");
  showStory();
}


function showStory() {
  if (currentIndex < 0 || currentIndex >= stories.length) {
    closeViewer();
    return;
  }
  storyImage.src = stories[currentIndex].image;

 
  progressBar.style.transition = "none";
  progressBar.style.width = "0%";
  setTimeout(() => {
    progressBar.style.transition = "width 5s linear";
    progressBar.style.width = "100%";
  }, 50);

  clearTimeout(timer);
  timer = setTimeout(() => nextStory(), 5000);
}


function prevStory() {
  currentIndex--;
  showStory();
}
function nextStory() {
  currentIndex++;
  showStory();
}
function closeViewer() {
  storyViewer.classList.add("hidden");
  clearTimeout(timer);
}


prevZone.addEventListener("click", prevStory);
nextZone.addEventListener("click", nextStory);
