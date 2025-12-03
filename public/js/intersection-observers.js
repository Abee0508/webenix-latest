// ============================================
// INTERSECTION OBSERVER EFFECTS
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const section = document.querySelector('.home-section-two');
    const image = document.querySelector('.home-section-two .duplicate-img');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                section.classList.add('active');
            } else {
                section.classList.remove('active');
            }
        });
    }, {
        threshold: 0.7 
    });

    if (section) {
        observer.observe(section);
    }
});