// ============================================
// SLICK CAROUSEL CONFIGURATIONS - VANILLA JS COMPATIBLE
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Check if jQuery and Slick are available
    if (typeof $ === 'undefined' || !$.fn.slick) {
        console.warn('jQuery or Slick carousel not available');
        return;
    }

    // Brand Logo Slider
    if ($('.brand-logo').length > 0) {
        $('.brand-logo').slick({
            slidesToShow: 8,
            slidesToScroll: 1,
            infinite: true,
            autoplay: true,              
            autoplaySpeed: 0,  
            speed: 8000,      
            dots: false,                 
            arrows: false,                
            centerMode: false,
            cssEase: 'linear',
            variableWidth: false,
            mobileFirst: true,
            responsive: [
                {
                    breakpoint: 480,     
                    settings: {
                        arrows: false,
                        centerMode: true,
                        slidesToShow: 3,
                        slidesToScroll: 1,
                    }
                },
                {
                    breakpoint: 576,     
                    settings: {
                        arrows: false,
                        centerMode: true,
                        slidesToShow: 3,
                        slidesToScroll: 1
                    }
                },
                {
                    breakpoint: 768,     
                    settings: {
                        arrows: false,
                        centerMode: true,
                        slidesToShow: 3
                    }
                },
                {
                    breakpoint: 992,     
                    settings: {
                        slidesToShow: 3,
                        slidesToScroll: 1
                    }
                }
            ]
        });
        
        // Debug: Check if slick initialized
        $('.brand-logo').on('init', function(event, slick){
            console.log('Brand logo slider initialized with', slick.slideCount, 'slides');
        });
    }

    // Logo Identity Logos Slider
    if ($('.logo-identity-logos-slider').length > 0) {
        $('.logo-identity-logos-slider').slick({
            slidesToShow: 6,
            slidesToScroll: 1,
            infinite: true,
            autoplay: true,              
            autoplaySpeed: 0,  
            speed: 5000,      
            dots: false,                 
            arrows: false,                
            centerMode: false,
            cssEase: 'linear',
            variableWidth: false,
            responsive: [
                {
                    breakpoint: 1440,    
                    settings: {
                        slidesToShow: 6,
                        slidesToScroll: 1
                    }
                },
                {
                    breakpoint: 1200,    
                    settings: {
                        slidesToShow: 5,
                        slidesToScroll: 1
                    }
                },
                {
                    breakpoint: 992,     
                    settings: {
                        slidesToShow: 4,
                        slidesToScroll: 1
                    }
                },
                {
                    breakpoint: 768,     
                    settings: {
                        arrows: false,
                        centerMode: true,
                        slidesToShow: 3
                    }
                },
                {
                    breakpoint: 576,     
                    settings: {
                        arrows: false,
                        centerMode: true,
                        slidesToScroll: 1,
                        slidesToShow: 2
                    }
                },
                {
                    breakpoint: 480,     
                    settings: {
                        arrows: false,
                        centerMode: true,
                        slidesToShow: 1
                    }
                }
            ]
        });
    }

    // Section Six Slider
    if ($('.sec-six-slider').length > 0) {
        $('.sec-six-slider').slick({
            slidesToShow: 3,
            slidesToScroll: 1,
            infinite: true,
            centerMode: true,          
            centerPadding: '0px',     
            speed: 500,      
            dots: false,                 
            arrows: true,                
            variableWidth: false,      
            responsive: [
                {
                    breakpoint: 1440,    
                    settings: {
                        slidesToShow: 3,
                        slidesToScroll: 1
                    }
                },
                {
                    breakpoint: 1200,    
                    settings: {
                        slidesToShow: 2,
                        slidesToScroll: 1
                    }
                },
                {
                    breakpoint: 992,     
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1,
                        centerMode: true
                    }
                },
                {
                    breakpoint: 768,     
                    settings: {
                        centerMode: true,
                        slidesToShow: 1
                    }
                },
                {
                    breakpoint: 576,     
                    settings: {
                        centerMode: true,
                        slidesToScroll: 1,
                        slidesToShow: 1
                    }
                },
                {
                    breakpoint: 480,     
                    settings: {
                        centerMode: true,
                        slidesToShow: 1
                    }
                }
            ]
        });
    }

    // Section Nineteen Slider
    if ($('.sec-ninteen-slider').length > 0) {
        $('.sec-ninteen-slider').slick({
            slidesToShow: 3,
            slidesToScroll: 1,
            infinite: true,
            centerMode: true,          
            centerPadding: '0px',     
            speed: 500,      
            dots: false,                 
            arrows: true,                
            variableWidth: false,      
            responsive: [
                {
                    breakpoint: 1440,    
                    settings: {
                        slidesToShow: 3,
                        slidesToScroll: 1
                    }
                },
                {
                    breakpoint: 1200,    
                    settings: {
                        slidesToShow: 3,
                        slidesToScroll: 1
                    }
                },
                {
                    breakpoint: 992,     
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1,
                        centerMode: true
                    }
                },
                {
                    breakpoint: 768,     
                    settings: {
                        centerMode: true,
                        centerPadding: '40px',
                        slidesToShow: 1
                    }
                },
                {
                    breakpoint: 576,     
                    settings: {
                        centerMode: true,
                        centerPadding: '30px',
                        slidesToScroll: 1,
                        slidesToShow: 1
                    }
                },
                {
                    breakpoint: 480,     
                    settings: {
                        centerMode: true,
                        centerPadding: '20px',
                        slidesToShow: 1
                    }
                }
            ]
        });
    }

     if ($('.about-section-four-slider').length > 0) {
        $('.about-section-four-slider').slick({
            slidesToShow: 4,
            slidesToScroll: 1,
            infinite: true,
            centerMode: true,          
            centerPadding: '80px',     
            speed: 500,      
            dots: false,                 
            arrows: true,                
            variableWidth: false,      
            responsive: [
                {
                    breakpoint: 1440,    
                    settings: {
                        slidesToShow: 3,
                        slidesToScroll: 1
                    }
                },
                {
                    breakpoint: 1200,    
                    settings: {
                        slidesToShow: 3,
                        slidesToScroll: 1
                    }
                },
                {
                    breakpoint: 992,     
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1,
                        centerMode: true
                    }
                },
                {
                    breakpoint: 768,     
                    settings: {
                        centerMode: true,
                        centerPadding: '40px',
                        slidesToShow: 1
                    }
                },
                {
                    breakpoint: 576,     
                    settings: {
                        centerMode: true,
                        centerPadding: '30px',
                        slidesToScroll: 1,
                        slidesToShow: 1
                    }
                },
                {
                    breakpoint: 480,     
                    settings: {
                        centerMode: true,
                        centerPadding: '20px',
                        slidesToShow: 1
                    }
                }
            ]
        });
    }
});


   
