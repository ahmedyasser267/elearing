/**
 * Itqan E-Learning Platform
 * Scroll Animations (IntersectionObserver)
 */

window.Itqan = window.Itqan || {};

Itqan.animations = {
    /**
     * Initialize scroll-triggered reveal animations
     * and counter trigger on hero stats
     */
    init: function() {
        var observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

        document.querySelectorAll('.reveal').forEach(function(el) {
            observer.observe(el);
        });

        var statsSection = document.querySelector('.hero-stats');
        if (statsSection) {
            var counterObserver = new IntersectionObserver(function(entries) {
                if (entries[0].isIntersecting && !Itqan.state.countersAnimated) {
                    Itqan.counters.animate();
                    Itqan.state.countersAnimated = true;
                }
            }, { threshold: 0.5 });
            counterObserver.observe(statsSection);
        }
    }
};
