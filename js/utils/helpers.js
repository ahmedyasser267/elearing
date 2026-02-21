/**
 * Itqan E-Learning Platform
 * Utility / Helper Functions
 */

window.Itqan = window.Itqan || {};

Itqan.helpers = {
    /**
     * Generate star rating HTML from a numeric rating
     */
    generateStars: function(rating) {
        var full = Math.floor(rating);
        var half = rating % 1 >= 0.5 ? 1 : 0;
        var empty = 5 - full - half;
        var html = '';
        for (var i = 0; i < full; i++) html += '<i class="fa-solid fa-star"></i>';
        if (half) html += '<i class="fa-solid fa-star-half-stroke"></i>';
        for (var i = 0; i < empty; i++) html += '<i class="fa-regular fa-star star-empty"></i>';
        return html;
    },

    /**
     * Format large numbers (e.g., 12400 → "12.4K")
     */
    formatNumber: function(num) {
        if (num >= 1000) return (num / 1000).toFixed(num % 1000 === 0 ? 0 : 1) + 'K';
        return num.toString();
    }
};
