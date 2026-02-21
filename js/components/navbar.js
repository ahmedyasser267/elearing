/**
 * Itqan E-Learning Platform
 * Navbar Scroll Effect & Mobile Nav
 */

window.Itqan = window.Itqan || {};

Itqan.navbar = {
    initScrollEffect: function() {
        var navbar = document.getElementById('navbar');
        if (!navbar) return;
        window.addEventListener('scroll', function() {
            if (Itqan.state.currentPage !== 'landing') return;
            if (window.scrollY > 60) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    },

    toggleMobileNav: function() {
        var hamburger = document.getElementById('hamburger');
        var mobileNav = document.getElementById('mobileNav');
        hamburger.classList.toggle('open');
        mobileNav.classList.toggle('open');
    },

    closeMobileNav: function() {
        var hamburger = document.getElementById('hamburger');
        var mobileNav = document.getElementById('mobileNav');
        if (hamburger) hamburger.classList.remove('open');
        if (mobileNav) mobileNav.classList.remove('open');
    }
};

/* Expose globally for inline onclick handlers */
function toggleMobileNav() { Itqan.navbar.toggleMobileNav(); }
function closeMobileNav() { Itqan.navbar.closeMobileNav(); }
