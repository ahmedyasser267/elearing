/**
 * ========================================
 *  Itqan E-Learning Platform
 *  Main Application Entry Point
 *  Initializes all modules on DOM ready
 * ========================================
 */

document.addEventListener('DOMContentLoaded', function() {
    /* Render dynamic content */
    Itqan.renderer.renderCourses();
    Itqan.renderer.renderInstructors();
    Itqan.renderer.renderTestimonials();
    Itqan.renderer.renderRecommendedCourses();

    /* Initialize animations & observers */
    Itqan.animations.init();

    /* Initialize navbar scroll effect */
    Itqan.navbar.initScrollEffect();

    /* Start testimonials auto-slider */
    Itqan.slider.start();

    /* Update form placeholders */
    Itqan.language.updatePlaceholders();

    /* Initialize real-time form validation */
    Itqan.validation.initRealTimeValidation();

    /* Trigger hero animations */
    document.querySelectorAll('.hero-content > *').forEach(function(el) {
        el.style.opacity = '1';
    });
});
