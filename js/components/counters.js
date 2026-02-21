/**
 * Itqan E-Learning Platform
 * Animated Number Counters
 */

window.Itqan = window.Itqan || {};

Itqan.counters = {
    /**
     * Animate all .counter elements from 0 to their data-target value
     */
    animate: function() {
        document.querySelectorAll('.counter').forEach(function(counter) {
            var target = parseInt(counter.dataset.target);
            var duration = 2000;
            var step = target / (duration / 16);
            var current = 0;

            var update = function() {
                current += step;
                if (current >= target) {
                    counter.textContent = target.toLocaleString();
                    return;
                }
                counter.textContent = Math.floor(current).toLocaleString();
                requestAnimationFrame(update);
            };

            requestAnimationFrame(update);
        });
    }
};
