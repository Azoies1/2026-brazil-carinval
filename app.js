// Slide navigation
let currentSlide = 1;
const totalSlides = 17;

// Get DOM elements
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const slideCounter = document.getElementById('slideCounter');
const slides = document.querySelectorAll('.slide');

// Initialize
function init() {
  updateSlide();
  updateButtons();
}

// Update slide display
function updateSlide() {
  // Hide all slides
  slides.forEach(slide => {
    slide.classList.remove('active');
  });

  // Show current slide
  const currentSlideElement = document.querySelector(`[data-slide="${currentSlide}"]`);
  if (currentSlideElement) {
    currentSlideElement.classList.add('active');
  }

  // Update counter
  slideCounter.textContent = `Slide ${currentSlide} of ${totalSlides}`;

  // Scroll to top
  window.scrollTo(0, 0);
}

// Update button states
function updateButtons() {
  prevBtn.disabled = currentSlide === 1;
  nextBtn.disabled = currentSlide === totalSlides;
}

// Navigate to previous slide
function goToPrevSlide() {
  if (currentSlide > 1) {
    currentSlide--;
    updateSlide();
    updateButtons();
  }
}

// Navigate to next slide
function goToNextSlide() {
  if (currentSlide < totalSlides) {
    currentSlide++;
    updateSlide();
    updateButtons();
  }
}

// Event listeners
prevBtn.addEventListener('click', goToPrevSlide);
nextBtn.addEventListener('click', goToNextSlide);

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') {
    goToPrevSlide();
  } else if (e.key === 'ArrowRight') {
    goToNextSlide();
  }
});

// Initialize on page load
init();