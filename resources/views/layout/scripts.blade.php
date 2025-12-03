<script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>

<!-- 2. Bootstrap JS (requires jQuery) -->
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>

<!-- 3. Other plugins that depend on jQuery -->
<script src="https://cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick.min.js"></script>
<script src="https://cdn.jsdelivr.net/gh/fancyapps/fancybox@3.5.7/dist/jquery.fancybox.min.js"></script>

<!-- 4. Other independent libraries - defer non-critical -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/intlTelInput.min.js"></script>
<script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
<script src="https://unpkg.com/@lottiefiles/lottie-player@latest/dist/lottie-player.js"></script>

<!-- Performance Optimizer (load early) -->

<!-- 5. Your custom scripts - defer animations -->
<script src="{{ asset('js/scroll-animations.js') }}"></script>
<script src="{{ asset('js/flicker-effects.js') }}"></script>
<script src="{{ asset('js/intersection-observers.js') }}"></script>
<script src="{{ asset('js/mouse-parallax.js') }}"></script>
<script src="{{ asset('js/menu-system.js') }}"></script>
<script src="{{ asset('js/video-controls.js') }}"></script>
<script src="{{ asset('js/carousel-sliders.js') }}"></script>
<script src="{{ asset('js/form-controls.js') }}"></script>
<script src="{{ asset('js/utilities.js') }}"></script>
<script src="{{ asset('js/phone-input.js') }}"></script>

<!-- Footer grid animation (sitewide) -->
<script src="{{ asset('js/footer-grid.js') }}"></script>
<!-- 6. Your main custom.js LAST -->
<script src="{{ asset('js/custom.js') }}"></script>

</html>


