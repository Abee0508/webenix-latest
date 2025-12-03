// ============================================
// MOUSE PARALLAX EFFECTS
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const bannerContent = document.getElementById('bannerContent');
    const mouseHoverContent = document.getElementById('mouseHoverContent') || document.querySelector('.mousehover-content');
    const mouseHoverContainer = document.querySelector('.mousehover');
    
    if (bannerContent && mouseHoverContent && mouseHoverContainer) {
        // Set different transitions for layered 3D effect
        bannerContent.style.transition = 'transform 0.06s cubic-bezier(0.23, 1, 0.32, 1)';
        mouseHoverContent.style.transition = 'transform 0.12s cubic-bezier(0.23, 1, 0.32, 1)';
        
        // Add perspective to container for 3D effect
        mouseHoverContainer.style.perspective = '1000px';
        mouseHoverContainer.style.perspectiveOrigin = 'center center';
        
        // Use requestAnimationFrame for smoother animation
        let animationId;
        let mouseX = 0;
        let mouseY = 0;
        let isInsideContainer = false;
        let isFirstMove = true;
        
        // Mobile gyroscope variables
        let isMobile = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        let gyroX = 0;
        let gyroY = 0;
        let isGyroActive = false;
        
        // Current positions for smooth interpolation
        let currentBannerX = 0, currentBannerY = 0, currentBannerRotateX = 0, currentBannerRotateY = 0;
        let currentVideoX = 0, currentVideoY = 0, currentVideoRotateX = 0, currentVideoRotateY = 0;
        
        // Mobile gyroscope event listener
        if (isMobile) {
            // Request permission for iOS 13+
            if (typeof DeviceOrientationEvent.requestPermission === 'function') {
                DeviceOrientationEvent.requestPermission()
                    .then(response => {
                        if (response == 'granted') {
                            addGyroListener();
                        }
                    })
                    .catch(console.error);
            } else {
                // For Android and older iOS
                addGyroListener();
            }
            
            function addGyroListener() {
                window.addEventListener('deviceorientation', function(e) {
                    // Get device orientation values
                    const beta = e.beta;   // X-axis (-180 to 180)
                    const gamma = e.gamma; // Y-axis (-90 to 90)
                    
                    if (beta !== null && gamma !== null) {
                        // Normalize values (-1 to 1)
                        gyroX = Math.max(-1, Math.min(1, gamma / 45));  // Divide by 45 for sensitivity
                        gyroY = Math.max(-1, Math.min(1, beta / 90));   // Divide by 90 for sensitivity
                        
                        isGyroActive = true;
                        
                        // Start animation if not already running
                        if (!animationId) {
                            animationId = requestAnimationFrame(updatePositions);
                        }
                    }
                });
            }
        }
        
        // Mouse enter container
        mouseHoverContainer.addEventListener('mouseenter', function() {
            if (!isMobile) {
                isInsideContainer = true;
                isFirstMove = true;
            }
        });
        
        // Mouse leave container - smooth reset to original positions
        mouseHoverContainer.addEventListener('mouseleave', function() {
            if (!isMobile) {
                isInsideContainer = false;
                
                // Cancel any ongoing animation
                if (animationId) {
                    cancelAnimationFrame(animationId);
                }
                
                resetToOriginalPosition();
            }
        });
        
        // Mouse move - only animate if inside container and not mobile
        document.addEventListener('mousemove', function(e) {
            if (!isInsideContainer || isMobile) return;

            mouseX = e.clientX;
            mouseY = e.clientY;

            // Cancel previous animation frame
            if (animationId) {
                cancelAnimationFrame(animationId);
            }

            // Schedule new animation frame
            animationId = requestAnimationFrame(updatePositions);
        });
        
        function resetToOriginalPosition() {
            // Smooth transition back to original position
            bannerContent.style.transition = 'transform 0.3s cubic-bezier(0.23, 1, 0.32, 1)';
            mouseHoverContent.style.transition = 'transform 0.4s cubic-bezier(0.23, 1, 0.32, 1)';
            
            // Reset banner content to original position
            bannerContent.style.transform = 'translate3d(0px, 0px, 0px) rotateX(0deg) rotateY(0deg)';
            
            // Reset video content to original position
            mouseHoverContent.style.transform = 'translate3d(0px, 0px, 0px) rotateX(0deg) rotateY(0deg)';
            
            // Reset individual videos
            const videos = mouseHoverContent.querySelectorAll('video, .video-container, .video-placeholder');
            videos.forEach((video, index) => {
                video.style.transition = `transform ${0.3 + (index * 0.05)}s cubic-bezier(0.23, 1, 0.32, 1)`;
                video.style.transform = 'translate3d(0px, 0px, 0px) rotateX(0deg) rotateY(0deg)';
            });
            
            // Reset current positions
            currentBannerX = currentBannerY = currentBannerRotateX = currentBannerRotateY = 0;
            currentVideoX = currentVideoY = currentVideoRotateX = currentVideoRotateY = 0;
            
            // Restore original transitions after reset animation
            setTimeout(() => {
                if (!isInsideContainer && !isMobile) {
                    bannerContent.style.transition = 'transform 0.06s cubic-bezier(0.23, 1, 0.32, 1)';
                    mouseHoverContent.style.transition = 'transform 0.12s cubic-bezier(0.23, 1, 0.32, 1)';
                    
                    videos.forEach((video, index) => {
                        video.style.transition = `transform ${0.1 + (index * 0.02)}s cubic-bezier(0.23, 1, 0.32, 1)`;
                    });
                }
            }, 500);
        }
        
        function updatePositions() {
            // Use mouse position for desktop, gyro for mobile
            let xPercent, yPercent;
            
            if (isMobile && isGyroActive) {
                xPercent = gyroX;
                yPercent = gyroY;
            } else if (isInsideContainer && !isMobile) {
                const { innerWidth, innerHeight } = window;
                xPercent = (mouseX / innerWidth - 0.5) * 2;
                yPercent = (mouseY / innerHeight - 0.5) * 2;
            } else {
                return; // Exit if no valid input
            }
            
            // Target positions
            const targetBannerX = -xPercent * 100;
            const targetBannerY = -yPercent * 100;
            const targetBannerRotateX = yPercent * 3;
            const targetBannerRotateY = -xPercent * 3;
            
            const targetVideoX = -xPercent * 40;
            const targetVideoY = -yPercent * 40;
            const targetVideoRotateX = yPercent * 1.5;
            const targetVideoRotateY = -xPercent * 1.5;
            
            // Smooth interpolation factor
            const lerpFactor = isFirstMove ? 0.3 : 0.15;
            
            // Interpolate current positions towards target
            currentBannerX += (targetBannerX - currentBannerX) * lerpFactor;
            currentBannerY += (targetBannerY - currentBannerY) * lerpFactor;
            currentBannerRotateX += (targetBannerRotateX - currentBannerRotateX) * lerpFactor;
            currentBannerRotateY += (targetBannerRotateY - currentBannerRotateY) * lerpFactor;
            
            currentVideoX += (targetVideoX - currentVideoX) * lerpFactor;
            currentVideoY += (targetVideoY - currentVideoY) * lerpFactor;
            currentVideoRotateX += (targetVideoRotateX - currentVideoRotateX) * lerpFactor;
            currentVideoRotateY += (targetVideoRotateY - currentVideoRotateY) * lerpFactor;
            
            // Apply interpolated transforms
            bannerContent.style.transform = `
                translate3d(${currentBannerX}px, ${currentBannerY}px, 50px) 
                rotateX(${currentBannerRotateX}deg) 
                rotateY(${currentBannerRotateY}deg)
            `;
            
            mouseHoverContent.style.transform = `
                translate3d(${currentVideoX}px, ${currentVideoY}px, -30px) 
                rotateX(${currentVideoRotateX}deg) 
                rotateY(${currentVideoRotateY}deg)
            `;
            
            // Add individual video movements for extra depth
            const videos = mouseHoverContent.querySelectorAll('video, .video-container, .video-placeholder');
            videos.forEach((video, index) => {
                const depth = (index % 3) * 10;
                const intensity = 20 + (index * 5);
                
                const targetVideoIndividualX = -xPercent * intensity;
                const targetVideoIndividualY = -yPercent * intensity;
                
                // Get or initialize current position for this video
                if (!video._currentX) video._currentX = 0;
                if (!video._currentY) video._currentY = 0;
                
                // Interpolate individual video positions
                video._currentX += (targetVideoIndividualX - video._currentX) * lerpFactor;
                video._currentY += (targetVideoIndividualY - video._currentY) * lerpFactor;
                
                video.style.transform = `
                    translate3d(${video._currentX}px, ${video._currentY}px, ${depth}px)
                    rotateX(${yPercent * 0.5}deg)
                    rotateY(${-xPercent * 0.5}deg)
                `;
            });
            
            // After first move, set flag to false for normal smoothness
            if (isFirstMove) {
                setTimeout(() => {
                    isFirstMove = false;
                }, 100);
            }
            
            // Continue animation loop
            if ((isInsideContainer && !isMobile) || (isMobile && isGyroActive)) {
                animationId = requestAnimationFrame(updatePositions);
            }
        }
    }
});