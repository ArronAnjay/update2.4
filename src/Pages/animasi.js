// Options for the observer
const observerOptions = {
  root: null, // observes the viewport
  rootMargin: '0px',
  threshold: 0.1 // fires when 10% of the element is visible
};

// Callback function to execute when the element intersects the viewport
function observerCallback(entries, observer) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Add the 'is-visible' class to trigger the fade-up animation
      entry.target.classList.add('is-visible');
      // Optional: Stop observing the element once it has appeared
      observer.unobserve(entry.target);
    }
  });
}

// Create the observer
const observer = new IntersectionObserver(observerCallback, observerOptions);

// Target all elements with the 'fade-section' class and observe them
const fadeSections = document.querySelectorAll('.fade-section');
fadeSections.forEach(section => {
  observer.observe(section);
});
