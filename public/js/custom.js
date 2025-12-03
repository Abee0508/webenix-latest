// ============================================
// CUSTOM.JS - MAIN ENTRY POINT - VANILLA JS
// ============================================

// This file serves as the main entry point that loads all other modules
// Include this file in your HTML after all the CDN libraries

document.addEventListener('DOMContentLoaded', function() {
    console.log('🎯 Custom.js loaded - All modules initialized');

    // Optional: Initialize AOS if available
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            once: true,
            offset: 100
        });
    }

    // Optional: Initialize FancyBox if available (requires jQuery)
    if (typeof $ !== 'undefined' && $.fancybox) {
        const fancyboxElements = document.querySelectorAll('[data-fancybox]');
        if (fancyboxElements.length > 0) {
            $('[data-fancybox]').fancybox({
                buttons: ['zoom', 'close'],
                loop: true,
                protect: true
            });
        }
    }
});


$('.scroll-link').on('click', function(e) {
  e.preventDefault(); // default anchor jump disable

  const target = $(this).attr('href'); // e.g. "#contact-form"
  const $target = $(target);

  if ($target.length) {
    $('html, body').animate({
      scrollTop: $target.offset().top
    }, 800); // 800ms = smooth scroll duration
  }
});







const $footer = $("footer");

let mouseX = 50, mouseY = 50;  
let currentX = 50, currentY = 50;
const ease = 0.1; 

$footer.on("mousemove", function(e) {
    const rect = this.getBoundingClientRect();
    mouseX = ((e.clientX - rect.left) / rect.width) * 100;
    mouseY = ((e.clientY - rect.top) / rect.height) * 100;
});

function animate() {
    // interpolate current position towards mouse
    currentX += (mouseX - currentX) * ease;
    currentY += (mouseY - currentY) * ease;

    $footer.css("background", `
        radial-gradient(circle at ${currentX}% ${currentY}%, rgb(255 255 255 / 9%) 0%, rgba(12, 8, 30, 0) 20%), 
        #0C081E
    `);

    requestAnimationFrame(animate);
}

animate();
