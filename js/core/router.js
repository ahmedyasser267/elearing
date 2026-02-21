/**
 * Itqan E-Learning Platform
 * SPA Router (show/hide pages)
 */

window.Itqan = window.Itqan || {};

Itqan.router = {
    navigateTo: function(page) {
        document.querySelectorAll('.page').forEach(function(p) {
            p.classList.remove('active');
        });
        var target = document.getElementById('page-' + page);
        if (target) target.classList.add('active');
        Itqan.state.currentPage = page;
        window.scrollTo(0, 0);

        if (page === 'landing') {
            var navbar = document.getElementById('navbar');
            if (navbar) navbar.style.display = '';
            Itqan.animations.init();
            Itqan.state.countersAnimated = false;
        }

        if (page === 'dashboard') {
            Itqan.dashboard.animateOnEnter();
        }

        /* Update language toggles on inner pages */
        if (page === 'course-detail' || page === 'instructor') {
            Itqan.language.updatePlaceholders();
        }
    }
};

/* Global function for inline onclick handlers */
function navigateTo(page) { Itqan.router.navigateTo(page); }
