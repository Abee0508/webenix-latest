/* fullpage-init.js
 * Initializes fullPage.js only when a #fullpage container exists on the page.
 * Usage: wrap page sections like:
 * <div id="fullpage">
 *   <div class="section">Section 1</div>
 *   <div class="section">Section 2</div>
 * </div>
 * The initializer falls back gracefully if fullPage is not available.
 */
(function () {
  function initFullpage() {
    if (typeof fullpage_api === 'object') return; // already initialized
    const el = document.getElementById('fullpage');
    if (!el) return;
    // Mark direct children as sections if they aren't already
    const skipTags = ['SCRIPT', 'LINK', 'META', 'STYLE'];
    Array.from(el.children).forEach((child) => {
      if (skipTags.includes(child.tagName)) return;
      if (!child.classList.contains('section') && !child.classList.contains('fp-section')) {
        child.classList.add('section');
      }
    });

    // Basic, clean configuration — tweak as needed
    try {
      new fullpage('#fullpage', {
        // if you have a commercial license replace below with your key
        licenseKey: 'OPEN-SOURCE-GPLV3-LICENSE',
        autoScrolling: true,
        scrollOverflow: true,
        scrollHorizontally: false,
        navigation: true,
        navigationPosition: 'right',
        responsiveWidth: 900,
        // accessibility
        keyboardScrolling: true,
        // ensure anchors optional; you can add data-anchor attributes on sections
        anchors: [],
        // hook: when leaving last section, you still have control
        onLeave: function (origin, destination, direction) {
          // placeholder for future actions (e.g., pause animations)
        }
      });
      console.info('fullPage initialized on #fullpage');
    } catch (err) {
      console.warn('fullPage initialization failed:', err);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFullpage);
  } else {
    initFullpage();
  }
})();
