// ============================================
// THIRD PARTY PLUGINS INITIALIZATION - VANILLA JS
// ============================================

// International Phone Input
document.addEventListener('DOMContentLoaded', function() {
    const phoneInputField = document.querySelector("#phone");
    
    if (phoneInputField && typeof window.intlTelInput === 'function') {
        try {
            const phoneInput = window.intlTelInput(phoneInputField, {
                utilsScript: "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/utils.js",
            });
        } catch (error) {
            console.error('Error initializing phone input:', error);
        }
    }
});