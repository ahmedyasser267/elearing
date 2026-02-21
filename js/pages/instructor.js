/**
 * Itqan E-Learning Platform
 * Instructor Profile Page — Renderer & Logic
 */

window.Itqan = window.Itqan || {};

Itqan.instructorProfile = {
    currentIndex: 0,

    open: function(instIndex) {
        this.currentIndex = instIndex;
        this.render(instIndex);
        Itqan.router.navigateTo('instructor');
    },

    render: function(idx) {
        var inst = Itqan.instructorsData[idx];
        var detail = Itqan.instructorDetailsExtended[idx];
        var lang = Itqan.state.currentLang;
        var h = Itqan.helpers;
        var isAr = lang === 'ar';
        var container = document.getElementById('instContent');
        if (!container) return;

        var name = isAr ? inst.nameAr : inst.nameEn;
        var title = isAr ? inst.titleAr : inst.titleEn;
        var bio = isAr ? detail.bioAr : detail.bioEn;
        var loc = isAr ? detail.locationAr : detail.locationEn;
        var specs = isAr ? detail.specializationsAr : detail.specializationsEn;

        var socialHTML = '';
        var links = detail.socialLinks;
        if (links.linkedin) socialHTML += '<a class="inst-social-btn" href="' + links.linkedin + '"><i class="fa-brands fa-linkedin-in"></i></a>';
        if (links.youtube) socialHTML += '<a class="inst-social-btn" href="' + links.youtube + '"><i class="fa-brands fa-youtube"></i></a>';
        if (links.twitter) socialHTML += '<a class="inst-social-btn" href="' + links.twitter + '"><i class="fa-brands fa-x-twitter"></i></a>';
        if (links.dribbble) socialHTML += '<a class="inst-social-btn" href="' + links.dribbble + '"><i class="fa-brands fa-dribbble"></i></a>';
        if (links.instagram) socialHTML += '<a class="inst-social-btn" href="' + links.instagram + '"><i class="fa-brands fa-instagram"></i></a>';

        var coursesHTML = detail.courseIndices.map(function(ci) {
            var c = Itqan.coursesData[ci];
            var cTitle = isAr ? c.titleAr : c.titleEn;
            var cCat = isAr ? c.categoryAr : c.categoryEn;
            return '<div class="inst-course-row" onclick="openCourseDetail(' + ci + ')">' +
                '<img class="inst-course-thumb" src="' + c.image + '" alt="' + cTitle + '" loading="lazy">' +
                '<div class="inst-course-info">' +
                    '<h4>' + cTitle + '</h4>' +
                    '<div class="inst-course-cat">' + cCat + '</div>' +
                    '<div class="inst-course-meta">' +
                        '<span class="cd-rating-num">' + c.rating + '</span>' +
                        '<div class="stars">' + h.generateStars(c.rating) + '</div>' +
                        '<span><i class="fa-solid fa-users"></i> ' + h.formatNumber(c.students) + '</span>' +
                    '</div>' +
                '</div>' +
                '<div class="inst-course-price">' +
                    (c.isFree ? (isAr ? 'مجاني' : 'Free') : c.price + ' ' + (isAr ? 'ج.م' : 'EGP')) +
                '</div>' +
            '</div>';
        }).join('');

        var achievementsHTML = detail.achievements.map(function(a) {
            return '<div class="inst-achievement">' +
                '<div class="inst-achievement-icon"><i class="' + a.icon + '"></i></div>' +
                '<span class="inst-achievement-text">' + (isAr ? a.titleAr : a.titleEn) + '</span>' +
            '</div>';
        }).join('');

        var reviewsHTML = '';
        var allReviews = [];
        detail.courseIndices.forEach(function(ci) {
            var cd = Itqan.courseDetailsExtended[ci];
            if (cd && cd.reviews) allReviews = allReviews.concat(cd.reviews);
        });
        reviewsHTML = allReviews.slice(0, 4).map(function(r) {
            return '<div class="inst-review-card">' +
                '<div class="inst-review-header">' +
                    '<img class="inst-review-avatar" src="' + r.image + '" alt="" loading="lazy">' +
                    '<div>' +
                        '<div class="inst-review-name">' + (isAr ? r.nameAr : r.nameEn) + '</div>' +
                        '<div class="stars" style="font-size:0.65rem">' + h.generateStars(r.rating) + '</div>' +
                    '</div>' +
                    '<span class="inst-review-date" style="margin-inline-start:auto">' + (isAr ? r.dateAr : r.dateEn) + '</span>' +
                '</div>' +
                '<p class="inst-review-text">' + (isAr ? r.commentAr : r.commentEn) + '</p>' +
            '</div>';
        }).join('');

        var html = '' +
        '<div class="inst-header">' +
            '<div class="inst-cover"><img src="' + detail.coverImage + '" alt="" loading="lazy"></div>' +
        '</div>' +
        '<div class="inst-profile-section"><div class="container">' +
            '<div class="inst-profile-card">' +
                '<div class="inst-avatar-wrapper"><img class="inst-avatar-lg" src="' + inst.image + '" alt="' + name + '" loading="lazy"></div>' +
                '<div class="inst-header-info">' +
                    '<h1 class="inst-name">' + name + '</h1>' +
                    '<p class="inst-title-text">' + title + '</p>' +
                    '<div class="inst-location"><i class="fa-solid fa-location-dot"></i> ' + loc + '</div>' +
                '</div>' +
                '<div class="inst-header-actions">' +
                    '<button class="inst-follow-btn"><i class="fa-solid fa-plus"></i> ' + (isAr ? 'متابعة' : 'Follow') + '</button>' +
                    socialHTML +
                '</div>' +
            '</div>' +
        '</div></div>' +
        '<div class="inst-stats-bar"><div class="container"><div class="inst-stats-grid">' +
            '<div class="inst-stat"><div class="inst-stat-num">' + inst.courses + '</div><div class="inst-stat-label">' + (isAr ? 'دورة تدريبية' : 'Courses') + '</div></div>' +
            '<div class="inst-stat"><div class="inst-stat-num">' + h.formatNumber(inst.students) + '</div><div class="inst-stat-label">' + (isAr ? 'طالب' : 'Students') + '</div></div>' +
            '<div class="inst-stat"><div class="inst-stat-num">' + inst.rating + '</div><div class="inst-stat-label">' + (isAr ? 'تقييم المدرب' : 'Rating') + '</div></div>' +
            '<div class="inst-stat"><div class="inst-stat-num">' + h.formatNumber(detail.totalReviews) + '</div><div class="inst-stat-label">' + (isAr ? 'تقييم من الطلاب' : 'Reviews') + '</div></div>' +
        '</div></div></div>' +
        '<div class="inst-body"><div class="container"><div class="inst-content-grid"><div class="inst-main">' +
            '<div class="inst-section">' +
                '<h2 class="inst-section-title"><i class="fa-solid fa-user"></i> ' + (isAr ? 'نبذة عنّي' : 'About Me') + '</h2>' +
                '<p class="inst-bio">' + bio + '</p>' +
            '</div>' +
            '<div class="inst-section">' +
                '<h2 class="inst-section-title"><i class="fa-solid fa-code"></i> ' + (isAr ? 'التخصصات' : 'Specializations') + '</h2>' +
                '<div class="inst-skills-grid">' + specs.map(function(s) {
                    return '<span class="inst-skill-tag">' + s + '</span>';
                }).join('') + '</div>' +
            '</div>' +
            '<div class="inst-section">' +
                '<h2 class="inst-section-title"><i class="fa-solid fa-trophy"></i> ' + (isAr ? 'الإنجازات' : 'Achievements') + '</h2>' +
                '<div class="inst-achievements-grid">' + achievementsHTML + '</div>' +
            '</div>' +
            '<div class="inst-section">' +
                '<h2 class="inst-section-title"><i class="fa-solid fa-book"></i> ' + (isAr ? 'الدورات' : 'Courses') + ' (' + detail.courseIndices.length + ')</h2>' +
                '<div class="inst-courses-grid">' + coursesHTML + '</div>' +
            '</div>' +
            (reviewsHTML ? '<div class="inst-section">' +
                '<h2 class="inst-section-title"><i class="fa-solid fa-star"></i> ' + (isAr ? 'آراء الطلاب' : 'Student Reviews') + '</h2>' +
                reviewsHTML +
            '</div>' : '') +
        '</div>' +
        '<div class="inst-sidebar">' +
            '<div class="inst-sidebar-card">' +
                '<div class="inst-sidebar-title">' + (isAr ? 'معلومات سريعة' : 'Quick Info') + '</div>' +
                '<div class="inst-sidebar-stat-row"><i class="fa-solid fa-briefcase"></i> ' + (isAr ? 'الخبرة' : 'Experience') + ' <span class="stat-val">' + detail.experience + ' ' + (isAr ? 'سنة' : 'years') + '</span></div>' +
                '<div class="inst-sidebar-stat-row"><i class="fa-solid fa-book"></i> ' + (isAr ? 'الدورات' : 'Courses') + ' <span class="stat-val">' + inst.courses + '</span></div>' +
                '<div class="inst-sidebar-stat-row"><i class="fa-solid fa-users"></i> ' + (isAr ? 'الطلاب' : 'Students') + ' <span class="stat-val">' + h.formatNumber(inst.students) + '</span></div>' +
                '<div class="inst-sidebar-stat-row"><i class="fa-solid fa-star"></i> ' + (isAr ? 'التقييم' : 'Rating') + ' <span class="stat-val">' + inst.rating + '/5</span></div>' +
                '<div class="inst-sidebar-stat-row"><i class="fa-solid fa-comment"></i> ' + (isAr ? 'التقييمات' : 'Reviews') + ' <span class="stat-val">' + h.formatNumber(detail.totalReviews) + '</span></div>' +
                '<div class="inst-sidebar-stat-row"><i class="fa-solid fa-location-dot"></i> ' + (isAr ? 'الموقع' : 'Location') + ' <span class="stat-val">' + loc + '</span></div>' +
            '</div>' +
        '</div>' +
        '</div></div></div>';

        container.innerHTML = html;
    }
};

/* Global helper */
function openInstructorProfile(idx) { Itqan.instructorProfile.open(idx); }
