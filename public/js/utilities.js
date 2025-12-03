// ============================================
// UTILITY FUNCTIONS - VANILLA JS
// ============================================

// Copy Email Function
function copyEmail(element) {
    const emailElement = element.querySelector('h5');
    if (!emailElement) return;
    
    const email = emailElement.textContent;
    
    // Try modern clipboard API first
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(email)
            .then(() => {
                showCopyFeedback(element);
            })
            .catch(err => {
                console.error('Copy failed: ', err);
                fallbackCopyToClipboard(email, element);
            });
    } else {
        // Fallback for older browsers
        fallbackCopyToClipboard(email, element);
    }
}

function fallbackCopyToClipboard(text, element) {
    const tempInput = document.createElement('input');
    tempInput.value = text;
    tempInput.style.position = 'absolute';
    tempInput.style.left = '-9999px';
    document.body.appendChild(tempInput);
    tempInput.select();
    tempInput.setSelectionRange(0, 99999); // For mobile devices
    
    try {
        const successful = document.execCommand('copy');
        if (successful) {
            showCopyFeedback(element);
        }
    } catch (err) {
        console.error('Fallback copy failed: ', err);
    }
    
    document.body.removeChild(tempInput);
}

function showCopyFeedback(element) {
    const copiedSpan = element.querySelector('#copied');
    if (copiedSpan) {
        copiedSpan.style.display = 'inline';
        setTimeout(() => {
            copiedSpan.style.display = 'none';
        }, 2000);
    }
}