// ============================================
// SCROLL ANIMATIONS - OPTIMIZED
// ============================================

// Optional: Add scroll-triggered animations (if GSAP is available)
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
  // Use once: true to prevent re-triggering and remove event listener after first trigger
  gsap.utils.toArray("[data-opacity]").forEach(element => {
    ScrollTrigger.create({
      trigger: element,
      start: "top 80%",
      onEnter: () => {
        element.classList.add("animate");
      },
      once: true  // Only trigger animation once
    });
  });
}

// Handle page transitions (if needed)
document.addEventListener("click", e => {
  if (e.target.matches('a[href^="#"]')) {
    e.preventDefault();
    const target = document.querySelector(e.target.getAttribute("href"));
    if (typeof smoother !== 'undefined' && target) {
      smoother.scrollTo(target, true, "top top");
    }
  }
});