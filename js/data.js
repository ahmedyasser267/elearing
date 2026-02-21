/**
 * Itqan E-Learning Platform
 * Static Data: Courses, Instructors, Testimonials
 * Extended Data: Course Details, Instructor Profiles
 */

window.Itqan = window.Itqan || {};

/* ==============================
   COURSES — Base Data
   ============================== */
Itqan.coursesData = [
    {
        titleAr: "أساسيات البرمجة بـ Python",
        titleEn: "Python Programming Fundamentals",
        instructorAr: "د. أحمد كمال",
        instructorEn: "Dr. Ahmed Kamal",
        categoryAr: "برمجة",
        categoryEn: "Programming",
        rating: 4.9,
        students: 12400,
        price: 299,
        originalPrice: 599,
        isFree: false,
        image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=250&fit=crop",
        instructorImg: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&crop=face",
        instructorIndex: 0
    },
    {
        titleAr: "تصميم واجهات المستخدم UI/UX",
        titleEn: "UI/UX Design Mastery",
        instructorAr: "م. سارة مصطفى",
        instructorEn: "Eng. Sara Mostafa",
        categoryAr: "تصميم",
        categoryEn: "Design",
        rating: 4.8,
        students: 8200,
        price: 0,
        originalPrice: 0,
        isFree: true,
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=250&fit=crop",
        instructorImg: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&h=60&fit=crop&crop=face",
        instructorIndex: 1
    },
    {
        titleAr: "ريادة الأعمال الرقمية",
        titleEn: "Digital Entrepreneurship",
        instructorAr: "د. محمد الراشد",
        instructorEn: "Dr. Mohamed Al-Rashid",
        categoryAr: "أعمال",
        categoryEn: "Business",
        rating: 4.7,
        students: 5600,
        price: 499,
        originalPrice: 0,
        isFree: false,
        image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=250&fit=crop",
        instructorImg: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop&crop=face",
        instructorIndex: 2
    },
    {
        titleAr: "تحليل البيانات بـ Excel و Power BI",
        titleEn: "Data Analysis with Excel & Power BI",
        instructorAr: "م. ليلى حسن",
        instructorEn: "Eng. Layla Hassan",
        categoryAr: "بيانات",
        categoryEn: "Data",
        rating: 4.9,
        students: 9100,
        price: 399,
        originalPrice: 0,
        isFree: false,
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop",
        instructorImg: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop&crop=face",
        instructorIndex: 3
    },
    {
        titleAr: "اللغة الإنجليزية للمحترفين",
        titleEn: "Business English",
        instructorAr: "أ. نور إبراهيم",
        instructorEn: "Ms. Nour Ibrahim",
        categoryAr: "لغات",
        categoryEn: "Languages",
        rating: 4.6,
        students: 15300,
        price: 199,
        originalPrice: 0,
        isFree: false,
        image: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=400&h=250&fit=crop",
        instructorImg: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=60&h=60&fit=crop&crop=face",
        instructorIndex: 3
    },
    {
        titleAr: "التسويق الرقمي من الصفر",
        titleEn: "Digital Marketing Zero to Hero",
        instructorAr: "عمر فتحي",
        instructorEn: "Omar Fathy",
        categoryAr: "تسويق",
        categoryEn: "Marketing",
        rating: 4.8,
        students: 7800,
        price: 349,
        originalPrice: 0,
        isFree: false,
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop",
        instructorImg: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&h=60&fit=crop&crop=face",
        instructorIndex: 2
    }
];

/* ==============================
   COURSES — Extended Detail Data
   ============================== */
Itqan.courseDetailsExtended = [
    {
        subtitleAr: "تعلّم البرمجة من الصفر مع Python — من المتغيرات إلى المشاريع الحقيقية. الدورة الأكثر شمولاً في العالم العربي.",
        subtitleEn: "Learn programming from scratch with Python — from variables to real projects. The most comprehensive Arabic course available.",
        descriptionAr: "هذه الدورة الشاملة ستأخذك من الصفر المطلق إلى مستوى متقدم في لغة Python. ستتعلم المفاهيم الأساسية مثل المتغيرات والحلقات والدوال، ثم تنتقل إلى مواضيع متقدمة مثل البرمجة الكائنية والتعامل مع قواعد البيانات وبناء مشاريع حقيقية. الدورة تتضمن أكثر من 40 مشروع تطبيقي وتمارين عملية.",
        descriptionEn: "This comprehensive course takes you from absolute zero to an advanced level in Python. You'll learn fundamentals like variables, loops, and functions, then progress to advanced topics including OOP, database integration, and building real-world projects. Includes 40+ hands-on projects and practical exercises.",
        lastUpdateAr: "يناير 2026",
        lastUpdateEn: "January 2026",
        languageAr: "العربية مع ترجمة إنجليزية",
        languageEn: "Arabic with English subtitles",
        levelAr: "مبتدئ إلى متقدم",
        levelEn: "Beginner to Advanced",
        duration: "42",
        totalLessons: 156,
        totalSections: 12,
        whatYouLearnAr: [
            "بناء تطبيقات Python من الصفر بثقة",
            "فهم المفاهيم البرمجية الأساسية والمتقدمة",
            "التعامل مع قواعد البيانات SQLite و MySQL",
            "بناء واجهات رسومية باستخدام Tkinter",
            "مشاريع حقيقية: متجر إلكتروني، محلل بيانات",
            "البرمجة الكائنية OOP بشكل احترافي",
            "التعامل مع الملفات و APIs الخارجية",
            "كتابة كود نظيف وقابل للصيانة"
        ],
        whatYouLearnEn: [
            "Build Python applications from scratch with confidence",
            "Understand fundamental and advanced programming concepts",
            "Work with SQLite and MySQL databases",
            "Build GUI applications using Tkinter",
            "Real projects: E-commerce store, Data analyzer",
            "Professional Object-Oriented Programming (OOP)",
            "Handle files and external APIs",
            "Write clean, maintainable code"
        ],
        curriculum: [
            {
                titleAr: "المقدمة وتجهيز بيئة العمل",
                titleEn: "Introduction & Environment Setup",
                lessonsCount: 8,
                duration: "1h 45m",
                lessons: [
                    { titleAr: "مرحباً بك في الدورة", titleEn: "Welcome to the Course", duration: "05:30", isPreview: true },
                    { titleAr: "لماذا Python؟ ولماذا الآن؟", titleEn: "Why Python? Why Now?", duration: "12:00", isPreview: true },
                    { titleAr: "تثبيت Python و VS Code", titleEn: "Installing Python & VS Code", duration: "18:00", isPreview: false },
                    { titleAr: "كتابة أول برنامج لك", titleEn: "Writing Your First Program", duration: "15:00", isPreview: false },
                    { titleAr: "فهم Terminal والأوامر الأساسية", titleEn: "Understanding Terminal & Basic Commands", duration: "10:00", isPreview: false },
                    { titleAr: "كيف تستفيد من هذه الدورة", titleEn: "How to Get the Most from This Course", duration: "08:00", isPreview: false },
                    { titleAr: "إعداد مجلد المشاريع", titleEn: "Setting Up Your Project Folder", duration: "12:00", isPreview: false },
                    { titleAr: "اختبار قصير: البداية", titleEn: "Quick Quiz: Getting Started", duration: "05:00", isPreview: false }
                ]
            },
            {
                titleAr: "المتغيرات وأنواع البيانات",
                titleEn: "Variables & Data Types",
                lessonsCount: 10,
                duration: "2h 30m",
                lessons: [
                    { titleAr: "ما هي المتغيرات؟", titleEn: "What Are Variables?", duration: "14:00", isPreview: false },
                    { titleAr: "الأرقام: int و float", titleEn: "Numbers: int & float", duration: "16:00", isPreview: false },
                    { titleAr: "النصوص Strings بالتفصيل", titleEn: "Strings in Detail", duration: "20:00", isPreview: false },
                    { titleAr: "القوائم Lists", titleEn: "Lists", duration: "18:00", isPreview: false },
                    { titleAr: "القواميس Dictionaries", titleEn: "Dictionaries", duration: "15:00", isPreview: false },
                    { titleAr: "المجموعات Tuples & Sets", titleEn: "Tuples & Sets", duration: "12:00", isPreview: false },
                    { titleAr: "تحويل أنواع البيانات", titleEn: "Type Conversion", duration: "10:00", isPreview: false },
                    { titleAr: "عمليات على النصوص", titleEn: "String Operations", duration: "14:00", isPreview: false },
                    { titleAr: "تمرين عملي: حاسبة ذكية", titleEn: "Practice: Smart Calculator", duration: "20:00", isPreview: false },
                    { titleAr: "اختبار: أنواع البيانات", titleEn: "Quiz: Data Types", duration: "08:00", isPreview: false }
                ]
            },
            {
                titleAr: "الجمل الشرطية والحلقات",
                titleEn: "Conditionals & Loops",
                lessonsCount: 9,
                duration: "2h 15m",
                lessons: [
                    { titleAr: "جملة if الشرطية", titleEn: "The if Statement", duration: "15:00", isPreview: false },
                    { titleAr: "if-elif-else المتقدمة", titleEn: "Advanced if-elif-else", duration: "14:00", isPreview: false },
                    { titleAr: "حلقة for التكرارية", titleEn: "The for Loop", duration: "18:00", isPreview: false },
                    { titleAr: "حلقة while", titleEn: "The while Loop", duration: "12:00", isPreview: false },
                    { titleAr: "break و continue و pass", titleEn: "break, continue & pass", duration: "10:00", isPreview: false },
                    { titleAr: "الحلقات المتداخلة", titleEn: "Nested Loops", duration: "16:00", isPreview: false },
                    { titleAr: "List Comprehension", titleEn: "List Comprehension", duration: "15:00", isPreview: false },
                    { titleAr: "مشروع: لعبة تخمين الأرقام", titleEn: "Project: Number Guessing Game", duration: "25:00", isPreview: false },
                    { titleAr: "اختبار: الشرطيات والحلقات", titleEn: "Quiz: Conditionals & Loops", duration: "08:00", isPreview: false }
                ]
            },
            {
                titleAr: "الدوال Functions",
                titleEn: "Functions",
                lessonsCount: 8,
                duration: "2h 00m",
                lessons: [
                    { titleAr: "تعريف واستدعاء الدوال", titleEn: "Defining & Calling Functions", duration: "15:00", isPreview: false },
                    { titleAr: "المعاملات والقيم الافتراضية", titleEn: "Parameters & Default Values", duration: "14:00", isPreview: false },
                    { titleAr: "return والقيم المُرجعة", titleEn: "return & Return Values", duration: "12:00", isPreview: false },
                    { titleAr: "*args و **kwargs", titleEn: "*args & **kwargs", duration: "16:00", isPreview: false },
                    { titleAr: "Lambda Functions", titleEn: "Lambda Functions", duration: "10:00", isPreview: false },
                    { titleAr: "النطاق Scope", titleEn: "Scope", duration: "12:00", isPreview: false },
                    { titleAr: "Decorators المتقدمة", titleEn: "Advanced Decorators", duration: "18:00", isPreview: false },
                    { titleAr: "مشروع: مدير المهام", titleEn: "Project: Task Manager", duration: "25:00", isPreview: false }
                ]
            },
            {
                titleAr: "البرمجة الكائنية OOP",
                titleEn: "Object-Oriented Programming",
                lessonsCount: 10,
                duration: "3h 00m",
                lessons: [
                    { titleAr: "ما هي البرمجة الكائنية؟", titleEn: "What is OOP?", duration: "12:00", isPreview: false },
                    { titleAr: "الأصناف والكائنات", titleEn: "Classes & Objects", duration: "20:00", isPreview: false },
                    { titleAr: "المُنشئ __init__", titleEn: "The __init__ Constructor", duration: "15:00", isPreview: false },
                    { titleAr: "الوراثة Inheritance", titleEn: "Inheritance", duration: "22:00", isPreview: false },
                    { titleAr: "تعدد الأشكال Polymorphism", titleEn: "Polymorphism", duration: "18:00", isPreview: false },
                    { titleAr: "التغليف Encapsulation", titleEn: "Encapsulation", duration: "16:00", isPreview: false },
                    { titleAr: "Magic Methods", titleEn: "Magic Methods", duration: "14:00", isPreview: false },
                    { titleAr: "Abstract Classes", titleEn: "Abstract Classes", duration: "12:00", isPreview: false },
                    { titleAr: "مشروع: نظام إدارة مكتبة", titleEn: "Project: Library Management System", duration: "35:00", isPreview: false },
                    { titleAr: "اختبار شامل: OOP", titleEn: "Comprehensive Quiz: OOP", duration: "10:00", isPreview: false }
                ]
            }
        ],
        requirementsAr: [
            "لا تحتاج أي خبرة سابقة في البرمجة",
            "جهاز كمبيوتر (Windows, Mac, أو Linux)",
            "اتصال بالإنترنت لتحميل الأدوات",
            "الرغبة في التعلم والممارسة اليومية"
        ],
        requirementsEn: [
            "No prior programming experience required",
            "A computer (Windows, Mac, or Linux)",
            "Internet connection to download tools",
            "Willingness to learn and practice daily"
        ],
        reviews: [
            {
                nameAr: "خالد منصور", nameEn: "Khaled Mansour", rating: 5,
                dateAr: "قبل أسبوعين", dateEn: "2 weeks ago",
                commentAr: "أفضل دورة Python في العالم العربي بلا منازع. الشرح واضح والمشاريع العملية ممتازة. حصلت على وظيفتي الأولى كمبرمج بفضل هذه الدورة!",
                commentEn: "Undoubtedly the best Python course in the Arab world. The explanation is clear and the practical projects are excellent. I got my first programming job thanks to this course!",
                image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&h=60&fit=crop&crop=face"
            },
            {
                nameAr: "مريم الحسني", nameEn: "Mariam Al-Husni", rating: 5,
                dateAr: "قبل شهر", dateEn: "1 month ago",
                commentAr: "بدأت من صفر تماماً والآن أستطيع بناء تطبيقات كاملة. د. أحمد يشرح بطريقة بسيطة ومنظمة جداً. أنصح بها بشدة.",
                commentEn: "Started from absolute zero and now I can build complete applications. Dr. Ahmed explains in a very simple and organized way. Highly recommended.",
                image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=60&h=60&fit=crop&crop=face"
            },
            {
                nameAr: "أحمد العتيبي", nameEn: "Ahmed Al-Otaibi", rating: 4,
                dateAr: "قبل شهرين", dateEn: "2 months ago",
                commentAr: "دورة ممتازة ومحتوى غني جداً. أتمنى لو كان هناك المزيد من التمارين العملية في الأقسام الأخيرة، لكن بشكل عام دورة رائعة.",
                commentEn: "Excellent course with very rich content. I wish there were more practical exercises in the final sections, but overall a great course.",
                image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=60&h=60&fit=crop&crop=face"
            },
            {
                nameAr: "فاطمة الزهراوي", nameEn: "Fatima Al-Zahrawi", rating: 5,
                dateAr: "قبل 3 أشهر", dateEn: "3 months ago",
                commentAr: "كنت خائفة من البرمجة لكن هذه الدورة غيّرت نظرتي تماماً. الآن أحب Python وأعمل على مشاريعي الخاصة. شكراً د. أحمد!",
                commentEn: "I was afraid of programming but this course completely changed my perspective. Now I love Python and work on my own projects. Thanks Dr. Ahmed!",
                image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=60&h=60&fit=crop&crop=face"
            }
        ],
        ratingBreakdown: { 5: 78, 4: 15, 3: 5, 2: 1, 1: 1 },
        totalReviews: 2340
    },
    {
        subtitleAr: "أتقن فن تصميم تجارب المستخدم الاحترافية — من البحث والتحليل إلى النماذج الأولية والاختبار.",
        subtitleEn: "Master the art of professional UX design — from research and analysis to prototyping and testing.",
        descriptionAr: "دورة شاملة في تصميم واجهات المستخدم وتجربة المستخدم تأخذك من الأساسيات إلى الاحتراف.",
        descriptionEn: "A comprehensive UI/UX design course taking you from basics to professional level.",
        lastUpdateAr: "ديسمبر 2025", lastUpdateEn: "December 2025",
        languageAr: "العربية", languageEn: "Arabic",
        levelAr: "متوسط", levelEn: "Intermediate",
        duration: "38", totalLessons: 128, totalSections: 10,
        whatYouLearnAr: ["تصميم واجهات احترافية في Figma","فهم أساسيات UX Research","بناء Design Systems متكاملة","إنشاء Wireframes و Prototypes","اختبار قابلية الاستخدام","التصميم للموبايل والويب","العمل مع فرق التطوير","بناء Portfolio احترافي"],
        whatYouLearnEn: ["Design professional interfaces in Figma","Understand UX Research fundamentals","Build complete Design Systems","Create Wireframes & Prototypes","Usability testing","Design for mobile and web","Work with development teams","Build a professional Portfolio"],
        curriculum: [
            { titleAr: "مقدمة في عالم UI/UX", titleEn: "Introduction to UI/UX", lessonsCount: 6, duration: "1h 30m", lessons: [
                { titleAr: "ما الفرق بين UI و UX؟", titleEn: "UI vs UX: What's the Difference?", duration: "12:00", isPreview: true },
                { titleAr: "أدوات المصمم الأساسية", titleEn: "Essential Designer Tools", duration: "15:00", isPreview: true },
                { titleAr: "مبادئ التصميم الأساسية", titleEn: "Fundamental Design Principles", duration: "18:00", isPreview: false },
                { titleAr: "علم نفس المستخدم", titleEn: "User Psychology", duration: "14:00", isPreview: false },
                { titleAr: "تحليل تطبيقات ناجحة", titleEn: "Analyzing Successful Apps", duration: "16:00", isPreview: false },
                { titleAr: "إعداد Figma للعمل", titleEn: "Setting Up Figma", duration: "12:00", isPreview: false }
            ]},
            { titleAr: "Figma من البداية", titleEn: "Figma from Scratch", lessonsCount: 8, duration: "2h 15m", lessons: [
                { titleAr: "واجهة Figma الأساسية", titleEn: "Figma Basic Interface", duration: "15:00", isPreview: false },
                { titleAr: "الأشكال والألوان", titleEn: "Shapes & Colors", duration: "18:00", isPreview: false },
                { titleAr: "Typography في Figma", titleEn: "Typography in Figma", duration: "14:00", isPreview: false },
                { titleAr: "Components و Variants", titleEn: "Components & Variants", duration: "20:00", isPreview: false },
                { titleAr: "Auto Layout المتقدم", titleEn: "Advanced Auto Layout", duration: "22:00", isPreview: false },
                { titleAr: "Prototyping التفاعلي", titleEn: "Interactive Prototyping", duration: "18:00", isPreview: false },
                { titleAr: "العمل الجماعي في Figma", titleEn: "Team Collaboration in Figma", duration: "12:00", isPreview: false },
                { titleAr: "مشروع: تصميم تطبيق متكامل", titleEn: "Project: Complete App Design", duration: "30:00", isPreview: false }
            ]}
        ],
        requirementsAr: ["معرفة أساسية بالحاسوب","لابتوب مع اتصال إنترنت","حساب مجاني في Figma","شغف بالتصميم والإبداع"],
        requirementsEn: ["Basic computer knowledge","Laptop with internet","Free Figma account","Passion for design"],
        reviews: [
            { nameAr: "عائشة بنعلي", nameEn: "Aisha Benali", rating: 5, dateAr: "قبل أسبوع", dateEn: "1 week ago", commentAr: "دورة رائعة غيّرت مساري المهني بالكامل!", commentEn: "Amazing course that completely changed my career path!", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=60&h=60&fit=crop&crop=face" },
            { nameAr: "سامي الخطيب", nameEn: "Sami Al-Khatib", rating: 5, dateAr: "قبل شهر", dateEn: "1 month ago", commentAr: "م. سارة تشرح بطريقة مبسطة وعملية جداً. أفضل دورة تصميم عربية!", commentEn: "Eng. Sara explains in a very simplified and practical way. Best Arabic design course!", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&h=60&fit=crop&crop=face" }
        ],
        ratingBreakdown: { 5: 72, 4: 20, 3: 5, 2: 2, 1: 1 },
        totalReviews: 1850
    },
    {
        subtitleAr: "بناء مشروعك الريادي الرقمي من الفكرة إلى التمويل — دليلك الشامل لعالم ريادة الأعمال.",
        subtitleEn: "Build your digital startup from idea to funding — your complete guide to entrepreneurship.",
        descriptionAr: "دورة شاملة في ريادة الأعمال الرقمية تغطي كل ما تحتاجه لبناء مشروعك الناجح.",
        descriptionEn: "A comprehensive digital entrepreneurship course covering everything you need to build a successful business.",
        lastUpdateAr: "فبراير 2026", lastUpdateEn: "February 2026",
        languageAr: "العربية والإنجليزية", languageEn: "Arabic & English",
        levelAr: "جميع المستويات", levelEn: "All Levels",
        duration: "28", totalLessons: 94, totalSections: 8,
        whatYouLearnAr: ["تحويل فكرتك إلى مشروع حقيقي","إعداد خطة عمل احترافية","استراتيجيات التسويق الرقمي","الحصول على تمويل لمشروعك","بناء فريق العمل المثالي","إدارة المالية والمحاسبة الأساسية","التوسع والنمو المستدام","دراسات حالة من العالم العربي"],
        whatYouLearnEn: ["Turn your idea into a real business","Prepare a professional business plan","Digital marketing strategies","Secure funding for your project","Build the ideal team","Basic financial management","Sustainable growth strategies","Arab world case studies"],
        curriculum: [
            { titleAr: "من الفكرة إلى المشروع", titleEn: "From Idea to Business", lessonsCount: 7, duration: "2h 00m", lessons: [
                { titleAr: "مقدمة: عقلية رائد الأعمال", titleEn: "Intro: The Entrepreneur Mindset", duration: "15:00", isPreview: true },
                { titleAr: "كيف تجد فكرة مشروع ناجحة", titleEn: "Finding a Winning Idea", duration: "20:00", isPreview: true },
                { titleAr: "دراسة السوق والمنافسين", titleEn: "Market & Competitor Analysis", duration: "18:00", isPreview: false },
                { titleAr: "بناء نموذج العمل Canvas", titleEn: "Business Model Canvas", duration: "22:00", isPreview: false },
                { titleAr: "MVP: المنتج الأولي القابل للتطبيق", titleEn: "MVP: Minimum Viable Product", duration: "16:00", isPreview: false },
                { titleAr: "اختبار فكرتك قبل الإطلاق", titleEn: "Testing Your Idea Pre-Launch", duration: "14:00", isPreview: false },
                { titleAr: "تمرين: بناء Canvas لمشروعك", titleEn: "Exercise: Build Your Canvas", duration: "20:00", isPreview: false }
            ]}
        ],
        requirementsAr: ["لا تحتاج خبرة سابقة","فكرة مشروع (حتى لو مبدئية)","شغف بريادة الأعمال","جهاز كمبيوتر أو تابلت"],
        requirementsEn: ["No prior experience needed","A business idea (even preliminary)","Passion for entrepreneurship","Computer or tablet"],
        reviews: [
            { nameAr: "طارق العمري", nameEn: "Tariq Al-Omari", rating: 5, dateAr: "قبل أسبوعين", dateEn: "2 weeks ago", commentAr: "أفضل دورة ريادة أعمال عربية. د. محمد يقدم محتوى عملي ممتاز!", commentEn: "Best Arabic entrepreneurship course. Dr. Mohamed delivers excellent practical content!", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=60&h=60&fit=crop&crop=face" }
        ],
        ratingBreakdown: { 5: 68, 4: 22, 3: 7, 2: 2, 1: 1 }, totalReviews: 1240
    },
    {
        subtitleAr: "أتقن تحليل البيانات باستخدام Excel و Power BI — من التقارير البسيطة إلى لوحات المعلومات التفاعلية.",
        subtitleEn: "Master data analysis with Excel & Power BI — from simple reports to interactive dashboards.",
        descriptionAr: "تعلم كيف تحول البيانات الخام إلى رؤى قيّمة تساعد في اتخاذ القرارات الصحيحة.",
        descriptionEn: "Learn how to transform raw data into valuable insights that drive better decision-making.",
        lastUpdateAr: "يناير 2026", lastUpdateEn: "January 2026",
        languageAr: "العربية", languageEn: "Arabic",
        levelAr: "مبتدئ إلى متوسط", levelEn: "Beginner to Intermediate",
        duration: "35", totalLessons: 120, totalSections: 10,
        whatYouLearnAr: ["Excel المتقدم: الدوال والصيغ المعقدة","Pivot Tables و Pivot Charts","Power BI من الصفر","بناء لوحات معلومات تفاعلية","DAX: لغة صيغ Power BI","تنظيف وتجهيز البيانات","تحليل بيانات المبيعات والتسويق","تقديم البيانات بشكل بصري احترافي"],
        whatYouLearnEn: ["Advanced Excel: complex formulas","Pivot Tables & Pivot Charts","Power BI from scratch","Build interactive dashboards","DAX: Power BI formula language","Data cleaning & preparation","Sales & marketing data analysis","Professional data visualization"],
        curriculum: [
            { titleAr: "Excel المتقدم", titleEn: "Advanced Excel", lessonsCount: 10, duration: "3h 00m", lessons: [
                { titleAr: "مراجعة سريعة للأساسيات", titleEn: "Quick Basics Review", duration: "12:00", isPreview: true },
                { titleAr: "VLOOKUP و HLOOKUP", titleEn: "VLOOKUP & HLOOKUP", duration: "18:00", isPreview: true },
                { titleAr: "INDEX و MATCH المتقدمة", titleEn: "Advanced INDEX & MATCH", duration: "20:00", isPreview: false },
                { titleAr: "Conditional Formatting", titleEn: "Conditional Formatting", duration: "14:00", isPreview: false },
                { titleAr: "Data Validation", titleEn: "Data Validation", duration: "12:00", isPreview: false },
                { titleAr: "Pivot Tables من الصفر", titleEn: "Pivot Tables from Scratch", duration: "25:00", isPreview: false },
                { titleAr: "الرسوم البيانية المتقدمة", titleEn: "Advanced Charts", duration: "18:00", isPreview: false },
                { titleAr: "Power Query في Excel", titleEn: "Power Query in Excel", duration: "20:00", isPreview: false },
                { titleAr: "Macros والأتمتة", titleEn: "Macros & Automation", duration: "16:00", isPreview: false },
                { titleAr: "مشروع: تقرير مبيعات شامل", titleEn: "Project: Comprehensive Sales Report", duration: "30:00", isPreview: false }
            ]}
        ],
        requirementsAr: ["معرفة أساسية بـ Excel","لابتوب مع Microsoft Office","رغبة في التعلم والتطبيق","لا تحتاج خبرة في Power BI"],
        requirementsEn: ["Basic Excel knowledge","Laptop with Microsoft Office","Desire to learn and practice","No Power BI experience needed"],
        reviews: [
            { nameAr: "نورة السعيدي", nameEn: "Noura Al-Saidi", rating: 5, dateAr: "قبل 3 أيام", dateEn: "3 days ago", commentAr: "أخيراً فهمت Power BI! الشرح بسيط ومباشر والمشاريع العملية رائعة.", commentEn: "Finally understood Power BI! Simple direct explanation and great practical projects.", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=60&h=60&fit=crop&crop=face" }
        ],
        ratingBreakdown: { 5: 80, 4: 14, 3: 4, 2: 1, 1: 1 }, totalReviews: 1980
    },
    {
        subtitleAr: "طوّر مهاراتك في اللغة الإنجليزية للأعمال — اجتماعات، عروض تقديمية، ومراسلات احترافية.",
        subtitleEn: "Develop your business English skills — meetings, presentations, and professional correspondence.",
        descriptionAr: "دورة متخصصة في اللغة الإنجليزية لبيئة العمل والأعمال.",
        descriptionEn: "A specialized course in English for the workplace and business environment.",
        lastUpdateAr: "نوفمبر 2025", lastUpdateEn: "November 2025",
        languageAr: "العربية والإنجليزية", languageEn: "Arabic & English",
        levelAr: "متوسط", levelEn: "Intermediate",
        duration: "30", totalLessons: 98, totalSections: 9,
        whatYouLearnAr: ["الكتابة الاحترافية للإيميلات","مهارات العرض التقديمي بالإنجليزية","محادثات الأعمال والاجتماعات","مفردات بيئة العمل الأساسية","التحضير لمقابلات العمل بالإنجليزية","كتابة السيرة الذاتية CV","مهارات التفاوض","الثقة في التحدث أمام الجمهور"],
        whatYouLearnEn: ["Professional email writing","Presentation skills in English","Business conversations & meetings","Essential workplace vocabulary","Job interview preparation","CV/Resume writing","Negotiation skills","Public speaking confidence"],
        curriculum: [
            { titleAr: "أساسيات إنجليزية الأعمال", titleEn: "Business English Basics", lessonsCount: 8, duration: "2h 00m", lessons: [
                { titleAr: "مرحباً في دورة Business English", titleEn: "Welcome to Business English", duration: "08:00", isPreview: true },
                { titleAr: "مفردات بيئة العمل الأساسية", titleEn: "Essential Workplace Vocabulary", duration: "15:00", isPreview: true },
                { titleAr: "تقديم نفسك باحترافية", titleEn: "Introducing Yourself Professionally", duration: "12:00", isPreview: false },
                { titleAr: "المحادثات اليومية في المكتب", titleEn: "Daily Office Conversations", duration: "14:00", isPreview: false },
                { titleAr: "كتابة الإيميل الأول", titleEn: "Writing Your First Email", duration: "18:00", isPreview: false },
                { titleAr: "الاستماع الفعال", titleEn: "Active Listening", duration: "12:00", isPreview: false },
                { titleAr: "قواعد أساسية مراجعة", titleEn: "Grammar Review Essentials", duration: "16:00", isPreview: false },
                { titleAr: "تمرين: محادثة أعمال", titleEn: "Exercise: Business Conversation", duration: "15:00", isPreview: false }
            ]}
        ],
        requirementsAr: ["مستوى متوسط في الإنجليزية","سماعات للاستماع","دفتر ملاحظات","الالتزام بالممارسة اليومية"],
        requirementsEn: ["Intermediate English level","Headphones for listening","Notebook","Commitment to daily practice"],
        reviews: [
            { nameAr: "ياسر الحربي", nameEn: "Yasser Al-Harbi", rating: 5, dateAr: "قبل أسبوع", dateEn: "1 week ago", commentAr: "ساعدتني هذه الدورة في الحصول على ترقية في عملي. ممتازة!", commentEn: "This course helped me get promoted at work. Excellent!", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=60&h=60&fit=crop&crop=face" }
        ],
        ratingBreakdown: { 5: 60, 4: 25, 3: 10, 2: 3, 1: 2 }, totalReviews: 3200
    },
    {
        subtitleAr: "أتقن التسويق الرقمي بالكامل — من وسائل التواصل الاجتماعي إلى الإعلانات المدفوعة وتحليل الأداء.",
        subtitleEn: "Master digital marketing completely — from social media to paid ads and performance analytics.",
        descriptionAr: "دورة شاملة تغطي جميع جوانب التسويق الرقمي الحديث.",
        descriptionEn: "A comprehensive course covering all aspects of modern digital marketing.",
        lastUpdateAr: "يناير 2026", lastUpdateEn: "January 2026",
        languageAr: "العربية", languageEn: "Arabic",
        levelAr: "مبتدئ", levelEn: "Beginner",
        duration: "32", totalLessons: 110, totalSections: 11,
        whatYouLearnAr: ["إنشاء استراتيجية تسويقية متكاملة","إعلانات Facebook و Instagram","Google Ads من الصفر","SEO تحسين محركات البحث","التسويق بالمحتوى","التسويق عبر البريد الإلكتروني","تحليل الأداء باستخدام Google Analytics","بناء علامة تجارية قوية"],
        whatYouLearnEn: ["Create a complete marketing strategy","Facebook & Instagram Ads","Google Ads from scratch","SEO: Search Engine Optimization","Content Marketing","Email Marketing","Performance analysis with Google Analytics","Build a strong brand"],
        curriculum: [
            { titleAr: "أساسيات التسويق الرقمي", titleEn: "Digital Marketing Fundamentals", lessonsCount: 7, duration: "1h 45m", lessons: [
                { titleAr: "مقدمة: عالم التسويق الرقمي", titleEn: "Intro: The Digital Marketing World", duration: "10:00", isPreview: true },
                { titleAr: "بناء استراتيجية التسويق", titleEn: "Building a Marketing Strategy", duration: "18:00", isPreview: true },
                { titleAr: "فهم الجمهور المستهدف", titleEn: "Understanding Your Target Audience", duration: "15:00", isPreview: false },
                { titleAr: "قنوات التسويق الرقمي", titleEn: "Digital Marketing Channels", duration: "14:00", isPreview: false },
                { titleAr: "إنشاء محتوى جذاب", titleEn: "Creating Engaging Content", duration: "16:00", isPreview: false },
                { titleAr: "قياس النتائج والـ KPIs", titleEn: "Measuring Results & KPIs", duration: "12:00", isPreview: false },
                { titleAr: "تمرين: خطة تسويقية", titleEn: "Exercise: Marketing Plan", duration: "20:00", isPreview: false }
            ]}
        ],
        requirementsAr: ["لا تحتاج خبرة سابقة","جهاز كمبيوتر واتصال إنترنت","حساب على وسائل التواصل الاجتماعي","الرغبة في التعلم والتطبيق"],
        requirementsEn: ["No prior experience needed","Computer with internet","Social media account","Desire to learn and apply"],
        reviews: [
            { nameAr: "ليلى الأحمدي", nameEn: "Layla Al-Ahmadi", rating: 5, dateAr: "قبل شهر", dateEn: "1 month ago", commentAr: "دورة شاملة ومحتوى عملي 100%. بدأت أطبق مباشرة على مشروعي.", commentEn: "Comprehensive course with 100% practical content. I started applying directly to my project.", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=60&h=60&fit=crop&crop=face" }
        ],
        ratingBreakdown: { 5: 75, 4: 18, 3: 5, 2: 1, 1: 1 }, totalReviews: 1650
    }
];

/* ==============================
   INSTRUCTORS — Base Data
   ============================== */
Itqan.instructorsData = [
    {
        nameAr: "د. أحمد كمال", nameEn: "Dr. Ahmed Kamal",
        titleAr: "مهندس برمجيات أول", titleEn: "Senior Software Engineer",
        courses: 24, rating: 4.9, students: 45000,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face"
    },
    {
        nameAr: "م. سارة مصطفى", nameEn: "Eng. Sara Mostafa",
        titleAr: "رئيسة تصميم UX في Google", titleEn: "Lead UX Designer at Google",
        courses: 18, rating: 4.8, students: 32000,
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face"
    },
    {
        nameAr: "د. محمد الراشد", nameEn: "Dr. Mohamed Al-Rashid",
        titleAr: "مستشار أعمال", titleEn: "Business Consultant",
        courses: 31, rating: 4.7, students: 28000,
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face"
    },
    {
        nameAr: "أ. نور إبراهيم", nameEn: "Ms. Nour Ibrahim",
        titleAr: "خبيرة تدريب IELTS", titleEn: "IELTS Expert Trainer",
        courses: 12, rating: 4.6, students: 61000,
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face"
    }
];

/* ==============================
   INSTRUCTORS — Extended Profile Data
   ============================== */
Itqan.instructorDetailsExtended = [
    {
        bioAr: "مهندس برمجيات أول بخبرة تتجاوز 15 عاماً في تطوير البرمجيات والتعليم التقني. عمل في شركات عالمية مثل Microsoft و Amazon. حاصل على درجة الدكتوراه في علوم الحاسب من جامعة القاهرة. شغفه الحقيقي هو تبسيط المفاهيم البرمجية المعقدة وجعلها في متناول الجميع. قام بتدريب أكثر من 45,000 طالب في العالم العربي وساعد الآلاف في الحصول على وظائف في مجال التقنية.",
        bioEn: "A senior software engineer with 15+ years of experience in software development and tech education. Worked at global companies like Microsoft and Amazon. Holds a Ph.D. in Computer Science from Cairo University. His true passion is simplifying complex programming concepts and making them accessible to everyone. Has trained over 45,000 students across the Arab world and helped thousands land tech jobs.",
        coverImage: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&h=300&fit=crop",
        locationAr: "القاهرة، مصر", locationEn: "Cairo, Egypt",
        experience: "15+",
        totalReviews: 8400,
        specializationsAr: ["Python", "JavaScript", "قواعد البيانات", "الخوارزميات", "هياكل البيانات", "تطوير الويب", "الذكاء الاصطناعي"],
        specializationsEn: ["Python", "JavaScript", "Databases", "Algorithms", "Data Structures", "Web Development", "AI"],
        achievements: [
            { icon: "fa-solid fa-trophy", titleAr: "أفضل مدرب تقني 2025", titleEn: "Best Tech Instructor 2025" },
            { icon: "fa-solid fa-graduation-cap", titleAr: "دكتوراه علوم حاسب", titleEn: "Ph.D. Computer Science" },
            { icon: "fa-solid fa-building", titleAr: "خبرة في Microsoft و Amazon", titleEn: "Microsoft & Amazon Experience" },
            { icon: "fa-solid fa-award", titleAr: "+45,000 طالب مدرّب", titleEn: "45,000+ Students Trained" }
        ],
        socialLinks: { linkedin: "#", youtube: "#", twitter: "#", website: "#" },
        courseIndices: [0]
    },
    {
        bioAr: "مصممة واجهات مستخدم وتجربة مستخدم بخبرة تزيد عن 10 سنوات. تعمل حالياً كرئيسة فريق تصميم UX في Google. خريجة كلية الفنون الجميلة جامعة الإسكندرية مع ماجستير في التفاعل بين الإنسان والحاسوب من Stanford. ساهمت في تصميم منتجات يستخدمها ملايين الأشخاص يومياً. شغوفة بتعليم التصميم وإلهام الجيل القادم من المصممين العرب.",
        bioEn: "A UI/UX designer with 10+ years of experience. Currently serves as Lead UX Designer at Google. Graduated from Alexandria University's Faculty of Fine Arts with a Master's in HCI from Stanford. Has contributed to designing products used by millions daily. Passionate about teaching design and inspiring the next generation of Arab designers.",
        coverImage: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1200&h=300&fit=crop",
        locationAr: "سان فرانسيسكو، أمريكا", locationEn: "San Francisco, USA",
        experience: "10+",
        totalReviews: 5200,
        specializationsAr: ["UI Design", "UX Research", "Figma", "Design Systems", "Prototyping", "تصميم الموبايل"],
        specializationsEn: ["UI Design", "UX Research", "Figma", "Design Systems", "Prototyping", "Mobile Design"],
        achievements: [
            { icon: "fa-solid fa-building", titleAr: "رئيسة تصميم UX في Google", titleEn: "Lead UX at Google" },
            { icon: "fa-solid fa-graduation-cap", titleAr: "ماجستير HCI من Stanford", titleEn: "M.S. HCI from Stanford" },
            { icon: "fa-solid fa-palette", titleAr: "صممت منتجات لملايين المستخدمين", titleEn: "Designed for millions of users" },
            { icon: "fa-solid fa-award", titleAr: "+32,000 طالب مدرّب", titleEn: "32,000+ Students Trained" }
        ],
        socialLinks: { linkedin: "#", dribbble: "#", twitter: "#", website: "#" },
        courseIndices: [1]
    },
    {
        bioAr: "مستشار أعمال ورائد أعمال بخبرة تتجاوز 20 عاماً في إدارة الشركات والاستثمار. أسس 5 شركات ناجحة في مجالات التقنية والتجارة الإلكترونية. حاصل على ماجستير إدارة الأعمال من Harvard Business School. يعمل كمستشار لعدة صناديق استثمارية في الخليج العربي. متخصص في مساعدة رواد الأعمال العرب على بناء مشاريع مستدامة وقابلة للتوسع.",
        bioEn: "A business consultant and entrepreneur with 20+ years in corporate management and investment. Founded 5 successful companies in tech and e-commerce. Holds an MBA from Harvard Business School. Serves as advisor to several investment funds in the Gulf. Specializes in helping Arab entrepreneurs build sustainable, scalable businesses.",
        coverImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=300&fit=crop",
        locationAr: "دبي، الإمارات", locationEn: "Dubai, UAE",
        experience: "20+",
        totalReviews: 4100,
        specializationsAr: ["ريادة الأعمال", "التخطيط الاستراتيجي", "التسويق الرقمي", "إدارة المشاريع", "التمويل", "القيادة"],
        specializationsEn: ["Entrepreneurship", "Strategic Planning", "Digital Marketing", "Project Management", "Finance", "Leadership"],
        achievements: [
            { icon: "fa-solid fa-building", titleAr: "أسس 5 شركات ناجحة", titleEn: "Founded 5 Successful Companies" },
            { icon: "fa-solid fa-graduation-cap", titleAr: "MBA من Harvard", titleEn: "MBA from Harvard" },
            { icon: "fa-solid fa-handshake", titleAr: "مستشار صناديق استثمارية", titleEn: "Investment Fund Advisor" },
            { icon: "fa-solid fa-award", titleAr: "+28,000 طالب مدرّب", titleEn: "28,000+ Students Trained" }
        ],
        socialLinks: { linkedin: "#", youtube: "#", twitter: "#", website: "#" },
        courseIndices: [2, 5]
    },
    {
        bioAr: "خبيرة في تعليم اللغة الإنجليزية مع خبرة تزيد عن 12 عاماً. حاصلة على شهادة CELTA من Cambridge وشهادة IELTS Examiner. عملت كمدربة لغة إنجليزية في British Council لأكثر من 8 سنوات. متخصصة في التحضير لاختبارات IELTS و TOEFL والإنجليزية لبيئة الأعمال. ساعدت أكثر من 61,000 طالب في تحسين مستواهم في اللغة الإنجليزية.",
        bioEn: "An English language teaching expert with 12+ years of experience. Holds CELTA from Cambridge and IELTS Examiner certification. Worked as an English trainer at British Council for 8+ years. Specializes in IELTS/TOEFL preparation and Business English. Has helped 61,000+ students improve their English.",
        coverImage: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1200&h=300&fit=crop",
        locationAr: "عمّان، الأردن", locationEn: "Amman, Jordan",
        experience: "12+",
        totalReviews: 9800,
        specializationsAr: ["IELTS", "TOEFL", "إنجليزية الأعمال", "النطق والمحادثة", "الكتابة الأكاديمية", "القواعد"],
        specializationsEn: ["IELTS", "TOEFL", "Business English", "Pronunciation & Speaking", "Academic Writing", "Grammar"],
        achievements: [
            { icon: "fa-solid fa-certificate", titleAr: "CELTA من Cambridge", titleEn: "CELTA from Cambridge" },
            { icon: "fa-solid fa-building", titleAr: "مدربة في British Council", titleEn: "British Council Trainer" },
            { icon: "fa-solid fa-users", titleAr: "+61,000 طالب", titleEn: "61,000+ Students" },
            { icon: "fa-solid fa-star", titleAr: "IELTS Examiner معتمدة", titleEn: "Certified IELTS Examiner" }
        ],
        socialLinks: { linkedin: "#", youtube: "#", instagram: "#", website: "#" },
        courseIndices: [4, 3]
    }
];

/* ==============================
   TESTIMONIALS
   ============================== */
Itqan.testimonialsData = [
    {
        nameAr: "فاطمة الزهراوي", nameEn: "Fatima Al-Zahrawi",
        cityAr: "الرياض", cityEn: "Riyadh",
        quoteAr: "غيّرت مساري المهني بالكامل بعد دورة تصميم الواجهات. أنصح كل شخص بهذه المنصة الرائعة!",
        quoteEn: "The UI Design course completely changed my career path. I recommend this amazing platform to everyone!",
        rating: 5,
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&crop=face"
    },
    {
        nameAr: "خالد منصور", nameEn: "Khaled Mansour",
        cityAr: "القاهرة", cityEn: "Cairo",
        quoteAr: "دورة Python كانت منظمة بشكل لا يصدق. حصلت على أول وظيفة برمجية خلال 3 أشهر!",
        quoteEn: "The Python course was incredibly structured. I landed my first dev job within 3 months of completion!",
        rating: 5,
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face"
    },
    {
        nameAr: "عائشة بنعلي", nameEn: "Aisha Benali",
        cityAr: "الدار البيضاء", cityEn: "Casablanca",
        quoteAr: "أخيراً منصة عربية بجودة عالمية. المحتوى احترافي والمدربون متميزون جداً.",
        quoteEn: "Finally an Arabic platform with global quality. The content is professional and the instructors are outstanding.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face"
    },
    {
        nameAr: "طارق العمري", nameEn: "Tariq Al-Omari",
        cityAr: "دبي", cityEn: "Dubai",
        quoteAr: "أفضل استثمار قمت به هذا العام. دورة تحليل البيانات أعطتني مهارات أستخدمها يومياً في عملي.",
        quoteEn: "Best investment I made this year. The Data Analysis course gave me skills I use daily at work.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=face"
    }
];
