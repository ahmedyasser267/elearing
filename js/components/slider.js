/**
 * Itqan E-Learning Platform
 * Testimonials Slider
 */

window.Itqan = window.Itqan || {};

Itqan.slider = {
    goTo: function(index) {
        Itqan.state.currentSlide = index;
        var track = document.getElementById('testimonialsTrack');
        if (!track) return;
        var dir = document.documentElement.getAttribute('dir');
        var offset = dir === 'rtl' ? index * 100 : -(index * 100);
        track.style.transform = 'translateX(' + offset + '%)';

        document.querySelectorAll('.slider-dot').forEach(function(dot, i) {
            dot.classList.toggle('active', i === index);
        });
    },

    start: function() {
        var self = this;
        if (Itqan.state.slideInterval) clearInterval(Itqan.state.slideInterval);
        Itqan.state.slideInterval = setInterval(function() {
            var next = (Itqan.state.currentSlide + 1) % Itqan.testimonialsData.length;
            self.goTo(next);
        }, 4000);
    }
};
