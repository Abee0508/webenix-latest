// ============================================
// VIDEO CONTROLS - VANILLA JS
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Select all videos with the class 'hover-video'
    const videos = document.querySelectorAll('.hover-video');
    
    // Initialize each video
    videos.forEach(video => {
        video.autoplay = true;
        video.loop = true;
        video.muted = true;
        video.playsInline = true;
    });
    
    // Function to check screen size and apply appropriate behavior
    function handleVideoPlayback() {
        const screenWidth = window.innerWidth;
        
        if (screenWidth <= 1024) {
            // For mobile/tablet - autoplay videos
            videos.forEach(video => {
                video.play().catch(console.warn);
            });
            
            // Remove hover events
            videos.forEach(video => {
                video.removeEventListener('mouseenter', playVideo);
                video.removeEventListener('mouseleave', pauseAndResetVideo);
            });
        } else {
            // For desktop - hover to play
            videos.forEach(video => {
                // Remove existing events first
                video.removeEventListener('mouseenter', playVideo);
                video.removeEventListener('mouseleave', pauseAndResetVideo);
                
                // Add hover events
                video.addEventListener('mouseenter', playVideo);
                video.addEventListener('mouseleave', pauseAndResetVideo);
            });
        }
    }
    
    function playVideo() {
        this.play().catch(console.warn);
    }
    
    function pauseAndResetVideo() {
        this.pause();
        this.currentTime = 0;
    }
    
    // Initial call
    handleVideoPlayback();
    
    // Handle window resize with debouncing
    let resizeTimeout;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(handleVideoPlayback, 250);
    });
});