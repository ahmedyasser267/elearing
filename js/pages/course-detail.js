/**
 * Itqan E-Learning Platform
 * Course Detail Page — Renderer & Logic
 */

window.Itqan = window.Itqan || {};

Itqan.courseDetail = {
    currentIndex: 0,

    open: function(courseIndex) {
        this.currentIndex = courseIndex;
        this.render(courseIndex);
        Itqan.router.navigateTo('course-detail');
    },

    render: function(idx) {
        var course = Itqan.coursesData[idx];
        var detail = Itqan.courseDetailsExtended[idx];
        var instructor = Itqan.instructorsData[course.instructorIndex];
        var instDetail = Itqan.instructorDetailsExtended[course.instructorIndex];
        var lang = Itqan.state.currentLang;
        var h = Itqan.helpers;
        var isAr = lang === 'ar';
        var container = document.getElementById('cdContent');
        if (!container) return;

        var title = isAr ? course.titleAr : course.titleEn;
        var subtitle = isAr ? detail.subtitleAr : detail.subtitleEn;
        var description = isAr ? detail.descriptionAr : detail.descriptionEn;
        var category = isAr ? course.categoryAr : course.categoryEn;
        var instName = isAr ? instructor.nameAr : instructor.nameEn;
        var instTitle = isAr ? instructor.titleAr : instructor.titleEn;
        var level = isAr ? detail.levelAr : detail.levelEn;
        var langLabel = isAr ? detail.languageAr : detail.languageEn;
        var lastUpd = isAr ? detail.lastUpdateAr : detail.lastUpdateEn;
        var whatLearn = isAr ? detail.whatYouLearnAr : detail.whatYouLearnEn;
        var reqs = isAr ? detail.requirementsAr : detail.requirementsEn;
        var currency = isAr ? 'ج.م' : 'EGP';
        var sectionsLabel = isAr ? 'أقسام' : 'sections';
        var lessonsLabel = isAr ? 'درس' : 'lessons';
        var hoursLabel = isAr ? 'ساعة' : 'h total';

        var priceHTML = course.isFree
            ? '<span class="cd-price-free">' + (isAr ? 'مجاني' : 'Free') + '</span>'
            : '<span class="cd-price-current">' + course.price + ' ' + currency + '</span>' +
              (course.originalPrice ? '<span class="cd-price-original">' + course.originalPrice + ' ' + currency + '</span>' : '');

        var discountHTML = '';
        if (course.originalPrice && course.originalPrice > course.price) {
            var pct = Math.round((1 - course.price / course.originalPrice) * 100);
            discountHTML = '<span class="cd-discount-badge">' + (isAr ? 'خصم ' + pct + '%' : pct + '% OFF') + '</span>';
        }

        var purchaseCardHTML = '<div class="cd-purchase-card">' +
            '<img class="cd-purchase-img" src="' + course.image + '" alt="' + title + '" loading="lazy">' +
            '<div class="cd-purchase-body">' +
                '<div class="cd-price-row">' + priceHTML + '</div>' +
                discountHTML +
                '<button class="cd-enroll-btn" onclick="navigateTo(\'register\')">' +
                    '<i class="fa-solid fa-rocket"></i> ' + (isAr ? 'سجّل الآن' : 'Enroll Now') +
                '</button>' +
                '<button class="cd-wishlist-btn"><i class="fa-regular fa-heart"></i> ' + (isAr ? 'أضف للمفضلة' : 'Add to Wishlist') + '</button>' +
                '<p class="cd-guarantee"><i class="fa-solid fa-shield-check"></i> ' + (isAr ? 'ضمان استرداد المال خلال 30 يوم' : '30-Day Money-Back Guarantee') + '</p>' +
                '<div class="cd-includes"><h4>' + (isAr ? 'تشمل الدورة:' : 'This course includes:') + '</h4><ul>' +
                    '<li><i class="fa-solid fa-video"></i> ' + detail.duration + ' ' + (isAr ? 'ساعة فيديو' : 'hours of video') + '</li>' +
                    '<li><i class="fa-solid fa-file-lines"></i> ' + detail.totalLessons + ' ' + (isAr ? 'درس' : 'lessons') + '</li>' +
                    '<li><i class="fa-solid fa-infinity"></i> ' + (isAr ? 'وصول مدى الحياة' : 'Lifetime access') + '</li>' +
                    '<li><i class="fa-solid fa-mobile-screen"></i> ' + (isAr ? 'متاح على الموبايل والتابلت' : 'Access on mobile & tablet') + '</li>' +
                    '<li><i class="fa-solid fa-certificate"></i> ' + (isAr ? 'شهادة إتمام معتمدة' : 'Certificate of completion') + '</li>' +
                    '<li><i class="fa-solid fa-download"></i> ' + (isAr ? 'تحميل للمشاهدة دون اتصال' : 'Download for offline') + '</li>' +
                '</ul></div>' +
                '<div class="cd-share-row"><span>' + (isAr ? 'شارك:' : 'Share:') + '</span>' +
                    '<a href="#"><i class="fa-brands fa-whatsapp"></i></a>' +
                    '<a href="#"><i class="fa-brands fa-twitter"></i></a>' +
                    '<a href="#"><i class="fa-brands fa-linkedin-in"></i></a>' +
                    '<a href="#"><i class="fa-solid fa-link"></i></a>' +
                '</div>' +
            '</div></div>';

        var html = '' +
        '<section class="cd-header">' +
            '<div class="container">' +
                '<div class="cd-breadcrumb">' +
                    '<a onclick="navigateTo(\'landing\')">' + (isAr ? 'الرئيسية' : 'Home') + '</a><span class="sep">/</span>' +
                    '<a onclick="navigateTo(\'landing\')">' + (isAr ? 'الدورات' : 'Courses') + '</a><span class="sep">/</span>' +
                    '<span>' + title + '</span>' +
                '</div>' +
                '<div class="cd-header-content">' +
                    '<div class="cd-header-info">' +
                        '<div class="cd-category-tag"><i class="fa-solid fa-tag"></i> ' + category + '</div>' +
                        '<h1 class="cd-title">' + title + '</h1>' +
                        '<p class="cd-subtitle">' + subtitle + '</p>' +
                        '<div class="cd-meta-row">' +
                            '<div class="cd-meta-item"><span class="cd-rating-num">' + course.rating + '</span><div class="stars">' + h.generateStars(course.rating) + '</div></div>' +
                            '<div class="cd-meta-item"><span class="cd-review-count">(' + h.formatNumber(detail.totalReviews) + ' ' + (isAr ? 'تقييم' : 'reviews') + ')</span></div>' +
                            '<div class="cd-meta-item"><i class="fa-solid fa-users"></i> ' + h.formatNumber(course.students) + ' ' + (isAr ? 'طالب' : 'students') + '</div>' +
                        '</div>' +
                        '<div class="cd-instructor-mini" onclick="Itqan.instructorProfile.open(' + course.instructorIndex + ')">' +
                            '<img src="' + course.instructorImg + '" alt="' + instName + '" loading="lazy">' +
                            '<span>' + (isAr ? 'بواسطة ' : 'By ') + instName + '</span>' +
                        '</div>' +
                        '<div class="cd-badges-row">' +
                            '<div class="cd-badge"><i class="fa-solid fa-calendar"></i> ' + (isAr ? 'آخر تحديث: ' : 'Updated: ') + lastUpd + '</div>' +
                            '<div class="cd-badge"><i class="fa-solid fa-globe"></i> ' + langLabel + '</div>' +
                            '<div class="cd-badge"><i class="fa-solid fa-signal"></i> ' + level + '</div>' +
                            '<div class="cd-badge"><i class="fa-solid fa-clock"></i> ' + detail.duration + ' ' + (isAr ? 'ساعة' : 'hours') + '</div>' +
                        '</div>' +
                    '</div>' +
                    '<div class="cd-sidebar-desktop">' + purchaseCardHTML + '</div>' +
                '</div>' +
            '</div>' +
        '</section>' +
        '<section class="cd-body"><div class="container"><div class="cd-layout"><div class="cd-main">' +
            '<div class="cd-sidebar-mobile">' + purchaseCardHTML + '</div>' +
            '<div class="cd-section">' +
                '<h2 class="cd-section-title"><i class="fa-solid fa-lightbulb"></i> ' + (isAr ? 'ماذا ستتعلم' : 'What You\'ll Learn') + '</h2>' +
                '<div class="cd-learn-grid">' + whatLearn.map(function(item) {
                    return '<div class="cd-learn-item"><i class="fa-solid fa-circle-check"></i><span>' + item + '</span></div>';
                }).join('') + '</div>' +
            '</div>' +
            '<div class="cd-section">' +
                '<h2 class="cd-section-title"><i class="fa-solid fa-list"></i> ' + (isAr ? 'محتوى الدورة' : 'Course Content') + '</h2>' +
                '<div class="cd-curriculum-meta">' + detail.totalSections + ' ' + sectionsLabel + ' • ' + detail.totalLessons + ' ' + lessonsLabel + ' • ' + detail.duration + hoursLabel + '</div>' +
                '<div class="cd-accordion">' + detail.curriculum.map(function(section) {
                    return '<div class="cd-accordion-item">' +
                        '<div class="cd-accordion-header" onclick="Itqan.courseDetail.toggleAccordion(this)">' +
                            '<span class="cd-accordion-title">' + (isAr ? section.titleAr : section.titleEn) + '</span>' +
                            '<span class="cd-accordion-meta">' + section.lessonsCount + ' ' + lessonsLabel + ' • ' + section.duration + '</span>' +
                            '<i class="fa-solid fa-chevron-down"></i>' +
                        '</div>' +
                        '<div class="cd-accordion-body">' + section.lessons.map(function(lesson) {
                            return '<div class="cd-lesson">' +
                                '<i class="fa-solid fa-play-circle"></i>' +
                                '<span class="cd-lesson-title">' + (isAr ? lesson.titleAr : lesson.titleEn) + '</span>' +
                                (lesson.isPreview ? '<span class="cd-lesson-preview">' + (isAr ? 'معاينة' : 'Preview') + '</span>' : '') +
                                '<span class="cd-lesson-duration">' + lesson.duration + '</span>' +
                            '</div>';
                        }).join('') + '</div></div>';
                }).join('') + '</div>' +
            '</div>' +
            '<div class="cd-section">' +
                '<h2 class="cd-section-title"><i class="fa-solid fa-clipboard-check"></i> ' + (isAr ? 'المتطلبات' : 'Requirements') + '</h2>' +
                '<ul class="cd-req-list">' + reqs.map(function(r) {
                    return '<li><i class="fa-solid fa-circle"></i>' + r + '</li>';
                }).join('') + '</ul>' +
            '</div>' +
            '<div class="cd-section">' +
                '<h2 class="cd-section-title"><i class="fa-solid fa-file-alt"></i> ' + (isAr ? 'وصف الدورة' : 'Description') + '</h2>' +
                '<p class="cd-description">' + description + '</p>' +
            '</div>' +
            '<div class="cd-section">' +
                '<h2 class="cd-section-title"><i class="fa-solid fa-chalkboard-user"></i> ' + (isAr ? 'المدرب' : 'Instructor') + '</h2>' +
                '<div class="cd-instructor-card" onclick="Itqan.instructorProfile.open(' + course.instructorIndex + ')">' +
                    '<img src="' + instructor.image + '" alt="' + instName + '" loading="lazy">' +
                    '<div class="cd-instructor-info">' +
                        '<h3>' + instName + '</h3>' +
                        '<p>' + instTitle + '</p>' +
                        '<div class="cd-instructor-stats">' +
                            '<span><i class="fa-solid fa-star"></i> ' + instructor.rating + ' ' + (isAr ? 'تقييم' : 'rating') + '</span>' +
                            '<span><i class="fa-solid fa-users"></i> ' + h.formatNumber(instructor.students) + ' ' + (isAr ? 'طالب' : 'students') + '</span>' +
                            '<span><i class="fa-solid fa-book"></i> ' + instructor.courses + ' ' + (isAr ? 'دورة' : 'courses') + '</span>' +
                        '</div>' +
                    '</div>' +
                '</div>' +
            '</div>' +
            this.renderReviews(detail, isAr, h) +
        '</div><div class="cd-sidebar-desktop">' +
        '</div></div></div></section>';

        container.innerHTML = html;
    },

    renderReviews: function(detail, isAr, h) {
        var bd = detail.ratingBreakdown;
        var total = detail.totalReviews;
        var course = Itqan.coursesData[this.currentIndex];
        var avgRating = course.rating;

        var barsHTML = '';
        for (var i = 5; i >= 1; i--) {
            var pct = bd[i] || 0;
            barsHTML += '<div class="cd-rating-bar-row">' +
                '<span class="cd-rating-bar-label"><i class="fa-solid fa-star" style="color:#F59E0B;font-size:0.65rem"></i> ' + i + '</span>' +
                '<div class="cd-rating-bar-track"><div class="cd-rating-bar-fill" style="width:' + pct + '%"></div></div>' +
                '<span class="cd-rating-bar-pct">' + pct + '%</span>' +
            '</div>';
        }

        var reviewsHTML = detail.reviews.map(function(r) {
            return '<div class="cd-review-card">' +
                '<img class="cd-review-avatar" src="' + r.image + '" alt="" loading="lazy">' +
                '<div class="cd-review-content">' +
                    '<div class="cd-review-top">' +
                        '<span class="cd-review-name">' + (isAr ? r.nameAr : r.nameEn) + '</span>' +
                        '<span class="cd-review-date">' + (isAr ? r.dateAr : r.dateEn) + '</span>' +
                    '</div>' +
                    '<div class="stars">' + h.generateStars(r.rating) + '</div>' +
                    '<p class="cd-review-text">' + (isAr ? r.commentAr : r.commentEn) + '</p>' +
                '</div>' +
            '</div>';
        }).join('');

        return '<div class="cd-section">' +
            '<h2 class="cd-section-title"><i class="fa-solid fa-star"></i> ' + (isAr ? 'تقييمات الطلاب' : 'Student Reviews') + '</h2>' +
            '<div class="cd-rating-overview">' +
                '<div class="cd-rating-big">' +
                    '<div class="num">' + avgRating + '</div>' +
                    '<div class="stars">' + h.generateStars(avgRating) + '</div>' +
                    '<div class="count">' + h.formatNumber(total) + ' ' + (isAr ? 'تقييم' : 'reviews') + '</div>' +
                '</div>' +
                '<div class="cd-rating-bars">' + barsHTML + '</div>' +
            '</div>' +
            '<div class="cd-reviews-list">' + reviewsHTML + '</div>' +
        '</div>';
    },

    toggleAccordion: function(header) {
        var item = header.parentElement;
        item.classList.toggle('open');
    }
};

/* Global helper */
function openCourseDetail(idx) { Itqan.courseDetail.open(idx); }
