// ============================================
// GSAP SCROLL ANIMATIONS
// ============================================

class ScrollAnimations {
  constructor() {
    this.initScrollTriggers();
    this.initSmoothScrolling();
  }

  initScrollTriggers() {
    // Batch DOM queries for better performance
    const opacityElements = gsap.utils.toArray("[data-opacity]");
    
    opacityElements.forEach(element => {
      ScrollTrigger.create({
        trigger: element,
        start: "top 80%",
        onEnter: () => element.classList.add("animate"),
        once: true
      });
    });
  }

  initSmoothScrolling() {
    // Handle anchor link clicks with smooth scrolling
    document.addEventListener("click", this.handleAnchorClick.bind(this));
  }

  handleAnchorClick(e) {
    const target = e.target.closest('a[href^="#"]');
    if (!target) return;

    e.preventDefault();
    const targetElement = document.querySelector(target.getAttribute("href"));
    if (targetElement && window.smoother) {
      smoother.scrollTo(targetElement, true, "top top");
    }
  }
}

// Initialize scroll animations
new ScrollAnimations();