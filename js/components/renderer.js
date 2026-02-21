/**
 * Itqan E-Learning Platform
 * Dynamic Content Renderers — with real images
 */

window.Itqan = window.Itqan || {};

Itqan.renderer = {
    /**
     * Render course cards with real thumbnail images
     */
    renderCourses: function() {
        var grid = document.getElementById('coursesGrid');
        if (!grid) return;
        var lang = Itqan.state.currentLang;
        var h = Itqan.helpers;

        grid.innerHTML = Itqan.coursesData.map(function(course, i) {
            return '<div class="course-card reveal reveal-delay-' + ((i % 3) + 1) + '" onclick="openCourseDetail(' + i + ')" style="cursor:pointer">' +
                '<div class="course-thumb">' +
                    '<img class="course-thumb-bg" src="' + course.image + '" alt="' + (lang === 'ar' ? course.titleAr : course.titleEn) + '" loading="lazy">' +
                    '<span class="course-category-badge" data-ar="' + course.categoryAr + '" data-en="' + course.categoryEn + '">' + (lang === 'ar' ? course.categoryAr : course.categoryEn) + '</span>' +
                '</div>' +
                '<div class="course-body">' +
                    '<h3 class="course-title" data-ar="' + course.titleAr + '" data-en="' + course.titleEn + '">' + (lang === 'ar' ? course.titleAr : course.titleEn) + '</h3>' +
                    '<div class="course-instructor">' +
                        '<img class="instructor-avatar-sm" src="' + course.instructorImg + '" alt="" loading="lazy">' +
                        '<span data-ar="' + course.instructorAr + '" data-en="' + course.instructorEn + '">' + (lang === 'ar' ? course.instructorAr : course.instructorEn) + '</span>' +
                    '</div>' +
                    '<div class="course-meta">' +
                        '<div class="course-rating">' +
                            course.rating +
                            '<div class="stars">' + h.generateStars(course.rating) + '</div>' +
                        '</div>' +
                        '<div class="course-students">' +
                            '<i class="fa-solid fa-users"></i>' +
                            h.formatNumber(course.students) + ' ' + (lang === 'ar' ? 'طالب' : 'students') +
                        '</div>' +
                    '</div>' +
                    '<div class="course-footer">' +
                        '<div class="course-price">' +
                            (course.isFree
                                ? '<span class="price-free" data-ar="مجاني" data-en="Free">' + (lang === 'ar' ? 'مجاني' : 'Free') + '</span>'
                                : '<span class="price-current">' + course.price + ' ' + (lang === 'ar' ? 'ج.م' : 'EGP') + '</span>' +
                                  (course.originalPrice ? '<span class="price-original">' + course.originalPrice + '</span>' : '')) +
                        '</div>' +
                        '<button class="course-enroll-btn" data-ar="سجّل الآن" data-en="Enroll Now">' + (lang === 'ar' ? 'سجّل الآن' : 'Enroll Now') + '</button>' +
                    '</div>' +
                '</div>' +
            '</div>';
        }).join('');

        Itqan.animations.init();
    },

    /**
     * Render instructor cards with real photos
     */
    renderInstructors: function() {
        var grid = document.getElementById('instructorsGrid');
        if (!grid) return;
        var lang = Itqan.state.currentLang;
        var h = Itqan.helpers;

        grid.innerHTML = Itqan.instructorsData.map(function(inst, i) {
            return '<div class="instructor-card reveal reveal-delay-' + ((i % 4) + 1) + '" onclick="openInstructorProfile(' + i + ')" style="cursor:pointer">' +
                '<div class="instructor-avatar">' +
                    '<img src="' + inst.image + '" alt="' + (lang === 'ar' ? inst.nameAr : inst.nameEn) + '" loading="lazy">' +
                '</div>' +
                '<h3 class="instructor-name" data-ar="' + inst.nameAr + '" data-en="' + inst.nameEn + '">' + (lang === 'ar' ? inst.nameAr : inst.nameEn) + '</h3>' +
                '<p class="instructor-title" data-ar="' + inst.titleAr + '" data-en="' + inst.titleEn + '">' + (lang === 'ar' ? inst.titleAr : inst.titleEn) + '</p>' +
                '<div class="instructor-stats-row">' +
                    '<span><i class="fa-solid fa-book"></i> ' + inst.courses + ' ' + (lang === 'ar' ? 'دورة' : 'courses') + '</span>' +
                    '<span><i class="fa-solid fa-star"></i> ' + inst.rating + '</span>' +
                    '<span><i class="fa-solid fa-users"></i> ' + h.formatNumber(inst.students) + '</span>' +
                '</div>' +
            '</div>';
        }).join('');

        Itqan.animations.init();
    },

    /**
     * Render testimonial slides with real photos
     */
    renderTestimonials: function() {
        var track = document.getElementById('testimonialsTrack');
        var dots = document.getElementById('sliderDots');
        if (!track || !dots) return;
        var lang = Itqan.state.currentLang;
        var h = Itqan.helpers;

        track.innerHTML = Itqan.testimonialsData.map(function(t) {
            return '<div class="testimonial-slide">' +
                '<div class="testimonial-card">' +
                    '<div class="testimonial-quote" data-ar="' + t.quoteAr + '" data-en="' + t.quoteEn + '">' + (lang === 'ar' ? t.quoteAr : t.quoteEn) + '</div>' +
                    '<div class="testimonial-author">' +
                        '<div class="testimonial-avatar">' +
                            '<img src="' + t.image + '" alt="' + (lang === 'ar' ? t.nameAr : t.nameEn) + '" loading="lazy">' +
                        '</div>' +
                        '<div class="testimonial-info">' +
                            '<h4 data-ar="' + t.nameAr + '" data-en="' + t.nameEn + '">' + (lang === 'ar' ? t.nameAr : t.nameEn) + '</h4>' +
                            '<p data-ar="' + t.cityAr + '" data-en="' + t.cityEn + '">' + (lang === 'ar' ? t.cityAr : t.cityEn) + '</p>' +
                        '</div>' +
                    '</div>' +
                    '<div class="testimonial-rating stars" style="margin-top:12px;justify-content:center;display:flex;">' + h.generateStars(t.rating) + '</div>' +
                '</div>' +
            '</div>';
        }).join('');

        dots.innerHTML = Itqan.testimonialsData.map(function(_, i) {
            return '<div class="slider-dot ' + (i === 0 ? 'active' : '') + '" onclick="Itqan.slider.goTo(' + i + ')"></div>';
        }).join('');
    },

    /**
     * Render recommended courses on dashboard
     */
    renderRecommendedCourses: function() {
        var grid = document.getElementById('recommendGrid');
        if (!grid) return;
        var lang = Itqan.state.currentLang;
        var h = Itqan.helpers;
        var recommended = [Itqan.coursesData[2], Itqan.coursesData[3], Itqan.coursesData[5]];

        grid.innerHTML = recommended.map(function(course) {
            return '<div class="course-card">' +
                '<div class="course-thumb">' +
                    '<img class="course-thumb-bg" src="' + course.image + '" alt="' + (lang === 'ar' ? course.titleAr : course.titleEn) + '" loading="lazy">' +
                    '<span class="course-category-badge" data-ar="' + course.categoryAr + '" data-en="' + course.categoryEn + '">' + (lang === 'ar' ? course.categoryAr : course.categoryEn) + '</span>' +
                '</div>' +
                '<div class="course-body">' +
                    '<h3 class="course-title" data-ar="' + course.titleAr + '" data-en="' + course.titleEn + '">' + (lang === 'ar' ? course.titleAr : course.titleEn) + '</h3>' +
                    '<div class="course-instructor">' +
                        '<img class="instructor-avatar-sm" src="' + course.instructorImg + '" alt="" loading="lazy">' +
                        '<span data-ar="' + course.instructorAr + '" data-en="' + course.instructorEn + '">' + (lang === 'ar' ? course.instructorAr : course.instructorEn) + '</span>' +
                    '</div>' +
                    '<div class="course-meta">' +
                        '<div class="course-rating">' + course.rating + '<div class="stars">' + h.generateStars(course.rating) + '</div></div>' +
                        '<div class="course-students"><i class="fa-solid fa-users"></i> ' + h.formatNumber(course.students) + '</div>' +
                    '</div>' +
                    '<div class="course-footer">' +
                        '<div class="course-price"><span class="price-current">' + course.price + ' ' + (lang === 'ar' ? 'ج.م' : 'EGP') + '</span></div>' +
                        '<button class="course-enroll-btn" data-ar="سجّل الآن" data-en="Enroll Now">' + (lang === 'ar' ? 'سجّل الآن' : 'Enroll Now') + '</button>' +
                    '</div>' +
                '</div>' +
            '</div>';
        }).join('');
    }
};
