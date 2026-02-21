/**
 * Itqan E-Learning Platform
 * Dashboard Page Logic
 */

window.Itqan = window.Itqan || {};

Itqan.dashboard = {
    toggleSidebar: function() {
        var sidebar = document.getElementById('dashSidebar');
        var overlay = document.getElementById('sidebarOverlay');
        if (sidebar) sidebar.classList.toggle('open');
        if (overlay) overlay.classList.toggle('show');
    },

    animateOnEnter: function() {
        setTimeout(function() {
            document.querySelectorAll('.progress-fill').forEach(function(bar) {
                var width = bar.style.width;
                bar.style.width = '0%';
                setTimeout(function() { bar.style.width = width; }, 100);
            });
        }, 300);
    }
};

/* Global functions for inline onclick handlers */
function toggleSidebar() { Itqan.dashboard.toggleSidebar(); }
function togglePricing() {
    Itqan.state.isAnnualPricing = !Itqan.state.isAnnualPricing;
    var toggle = document.getElementById('pricingToggle');
    var monthlyLabel = document.getElementById('monthlyLabel');
    var annualLabel = document.getElementById('annualLabel');

    toggle.classList.toggle('active', Itqan.state.isAnnualPricing);
    monthlyLabel.classList.toggle('active-plan', !Itqan.state.isAnnualPricing);
    annualLabel.classList.toggle('active-plan', Itqan.state.isAnnualPricing);

    var priceEl = document.querySelector('.price-value');
    if (priceEl) {
        priceEl.textContent = Itqan.state.isAnnualPricing ? '104' : '149';
    }
}
