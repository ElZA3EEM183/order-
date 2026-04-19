      let currentIndex = 0;
const images = document.querySelectorAll(".slider img");
const total = images.length;

function showNextImage() {
  images[currentIndex].classList.remove("active");
  currentIndex = (currentIndex + 1) % total; 
  images[currentIndex].classList.add("active");
}

setInterval(showNextImage, 4000);
