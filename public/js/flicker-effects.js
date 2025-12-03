document.addEventListener("DOMContentLoaded", () => {
  // Text wrapping function with responsive line break preservation
  const wrapText = (container) => {
    if (container.querySelector(".flicker")) return;
    
    // Save original HTML and remove extra whitespace
    const originalHTML = container.innerHTML
      .replace(/\s+/g, ' ')
      .replace(/(<br>\s*)+/g, '<br>')
      .trim();
    
    let html = '';
    let word = '';
    let isNewLine = false;
    
    // Changed from span to div for both word and letter wrapping
    const wrapWord = (w) => `<div class="flicker-word">${[...w].map(l => `<div class="flicker flicker-letter">${l}</div>`).join('')}</div>`;
    
    for (let i = 0; i < originalHTML.length; i++) {
      const char = originalHTML[i];
      
      if (char === '<' && originalHTML.substr(i, 4) === '<br>') {
        // Handle line breaks
        if (word) {
          html += wrapWord(word);
          word = '';
        }
        html += '<br>';
        i += 3; // skip past the <br> tag
        isNewLine = true;
      } else if (char === ' ') {
        // Handle spaces - don't add &nbsp; at start of line
        if (word) {
          html += wrapWord(word);
          word = '';
        }
        // Only add space if it's not at the start of a line and not after a line break
        if (!isNewLine && html && !html.endsWith('<br>')) {
          // Changed from span to div for space wrapping
          html += '<div class="flicker flicker-space">&nbsp;</div>';
        }
        isNewLine = false; // Reset after handling space
      } else {
        // Handle regular characters
        word += char;
        isNewLine = false;
      }
    }
    
    if (word) html += wrapWord(word);
    container.innerHTML = html;
  };

  // Apply text wrapping to all flicker containers
  document.querySelectorAll(".flicker-container").forEach(wrapText);

  // Animation logic
  document.querySelectorAll(".flicker-section").forEach(section => {
    const container = section.querySelector(".flicker-container");
    if (!container) return;

    const letters = container.querySelectorAll(".flicker-letter, .flicker-space");
    let hasAnimated = false;
    
    letters.forEach(letter => {
      letter.style.setProperty('--random-delay', `${(Math.random() * 1.1).toFixed(2)}s`);
    });

    const animate = () => {
      if (hasAnimated) return;
      
      hasAnimated = true;
      container.classList.add("animate");
      letters.forEach(letter => letter.classList.add("animate"));
    };

    new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && entry.intersectionRatio > 0.3) {
          animate();
        }
      });
    }, { threshold: 0.3 }).observe(section);

    const checkScroll = () => {
      if (hasAnimated) return;
      
      const rect = section.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.7 && rect.bottom > 0) {
        animate();
      }
    };

    window.addEventListener('scroll', checkScroll);
    setTimeout(checkScroll, 100);
  });
});