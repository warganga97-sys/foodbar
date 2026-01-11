let slideIndex = 0;
showSlides();

// Add click functionality to dots
const dots = document.getElementsByClassName("dot");
for (let i = 0; i < dots.length; i++) {
  dots[i].addEventListener("click", function() {
    slideIndex = i;
    showSlidesManual();
  });
}

function showSlides() {
  const slides = document.getElementsByClassName("mySlides");

  // Hide all slides
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  // Increment slide index
  slideIndex++;
  if (slideIndex > slides.length) slideIndex = 1;

  updateSlides();

  // Automatic slide change every 1.5 seconds (faster)
  setTimeout(showSlides, 1500);
}

// Function to manually show slide when dot is clicked
function showSlidesManual() {
  const slides = document.getElementsByClassName("mySlides");
  // Hide all slides
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  updateSlides();
}

// Update slides and active dot
function updateSlides() {
  const slides = document.getElementsByClassName("mySlides");
  const dots = document.getElementsByClassName("dot");

  slides[slideIndex - 1].style.display = "block";

  for (let i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  dots[slideIndex - 1].className += " active";
}
