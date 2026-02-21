/**
 * Itqan E-Learning Platform
 * Language Toggle (AR / EN)
 */

window.Itqan = window.Itqan || {};

Itqan.language = {
    set: function(lang) {
        Itqan.state.currentLang = lang;
        var html = document.documentElement;

        if (lang === 'ar') {
            html.setAttribute('lang', 'ar');
            html.setAttribute('dir', 'rtl');
            document.body.style.fontFamily = "var(--font-ar)";
        } else {
            html.setAttribute('lang', 'en');
            html.setAttribute('dir', 'ltr');
            document.body.style.fontFamily = "var(--font-en-body)";
        }

        /* Update active lang buttons */
        document.querySelectorAll('.lang-toggle button').forEach(function(btn) {
            btn.classList.remove('active-lang');
        });
        if (lang === 'ar') {
            var btnAr = document.getElementById('btnAr');
            var dashBtnAr = document.getElementById('dashBtnAr');
            if (btnAr) btnAr.classList.add('active-lang');
            if (dashBtnAr) dashBtnAr.classList.add('active-lang');
        } else {
            var btnEn = document.getElementById('btnEn');
            var dashBtnEn = document.getElementById('dashBtnEn');
            if (btnEn) btnEn.classList.add('active-lang');
            if (dashBtnEn) dashBtnEn.classList.add('active-lang');
        }

        /* Update all bilingual text nodes */
        document.querySelectorAll('[data-ar][data-en]').forEach(function(el) {
            el.textContent = lang === 'ar' ? el.dataset.ar : el.dataset.en;
        });

        /* Update placeholders */
        this.updatePlaceholders();

        /* Re-render dynamic content */
        Itqan.renderer.renderCourses();
        Itqan.renderer.renderInstructors();
        Itqan.renderer.renderTestimonials();
        Itqan.renderer.renderRecommendedCourses();
        Itqan.slider.goTo(Itqan.state.currentSlide);
    },

    updatePlaceholders: function() {
        var lang = Itqan.state.currentLang;
        document.querySelectorAll('[data-ar-placeholder][data-en-placeholder]').forEach(function(el) {
            el.placeholder = lang === 'ar' ? el.dataset.arPlaceholder : el.dataset.enPlaceholder;
        });
        document.querySelectorAll('select option[data-ar][data-en]').forEach(function(opt) {
            opt.textContent = lang === 'ar' ? opt.dataset.ar : opt.dataset.en;
        });
    }
};

/* Global function for inline onclick handlers */
function setLang(lang) { Itqan.language.set(lang); }
