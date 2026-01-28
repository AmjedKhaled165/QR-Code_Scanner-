/**
 * ScanQR Internationalization (i18n) System
 * Supports 10 languages with localStorage persistence
 */

const translations = {
    // ==================== ENGLISH ====================
    en: {
        "currentLang": "English",

        // Navbar
        "nav.scanner": "Scanner",
        "nav.generator": "Generator",
        "nav.about": "About",
        "nav.contact": "Contact",
        "nav.app": "App",

        // Hero Section
        "hero.tag": "NEXT GEN SCANNING",
        "hero.title": "QR Code Scanner Online",
        "hero.subtitle": "The most advanced QR code scanner on the web. Scan from images, webcam, or screenshots instantly. No app download required. 100% Client-side privacy.",
        "hero.webcam": "Use Webcam",
        "hero.generateQR": "Generate QR",
        "hero.instant": "Instant & Secure.",

        // Image Scanner
        "scan.title": "Scan from Image",
        "scan.subtitle": "Upload a screenshot or image file to extract QR data instantly",
        "scan.dragDrop": "Drag & Drop QR Image",
        "scan.orClick": "or click to browse",
        "scan.fileTypes": "Supports JPG, PNG, WEBP",
        "scan.scannedContent": "Scanned Content",
        "scan.placeholder": "...Result will appear here",
        "scan.copyResults": "Copy",
        "scan.createQR": "Create QR",
        "scan.clientSide": "Client-side processing (Secure)",

        // Webcam Scanner
        "webcam.title": "Webcam Scanner",
        "webcam.cameraFeed": "Camera feed will appear here",
        "webcam.openCamera": "Start Camera",

        // About Page
        "about.title": "About Us",
        "about.subtitle": "We are building the world's most accessible and secure QR code tools. No apps to download, no servers to trust with your data.",
        "about.privacyTitle": "Privacy First",

        // Contact Page
        "contact.title": "Get in Touch",
        "contact.subtitle": "Have a question or feedback? We'd love to hear from you.",
        "contact.name": "Name",
        "contact.email": "Email",
        "contact.subject": "Subject",
        "contact.message": "Message",
        "contact.send": "Send Message",
        "contact.namePlaceholder": "John Doe",
        "contact.emailPlaceholder": "john@example.com",
        "contact.subjectPlaceholder": "How can we help?",
        "contact.messagePlaceholder": "Your message here...",

        // Generator Page
        "generator.title": "QR Code Generator",
        "generator.subtitle": "Create custom, premium QR codes instantly.",
        "generator.yourQR": "Your QR Code",
        "generator.generate": "Generate QR",
        "generator.download": "Download",
        "generator.link": "Link",
        "generator.text": "Text",
        "generator.websiteURL": "Website URL",
        "generator.plainText": "Plain Text",

        // Footer
        "footer.copyright": "© 2026 ScanQR Premium.",
        "footer.privacy": "Privacy",
        "footer.terms": "Terms",

        // FAQ
        "faq.title": "Frequently Asked Questions",
        "faq.q1": "How do I scan a QR code online?",
        "faq.a1": "You can scan a QR code in two ways:<ol class='mt-2'><li><strong>Upload Image:</strong> Drag and drop your QR code image into the box above, or click to select a file.</li><li><strong>Use Camera:</strong> Click the 'Start Camera' button to use your device's webcam to scan a physical QR code in real-time.</li></ol>",
        "faq.q2": "Is my data private?",
        "faq.a2": "<strong>Yes, absolutely.</strong> ScanQR uses advanced WebAssembly technology to process your QR codes locally in your browser. Your images and data are never uploaded to our servers. What happens on your device stays on your device.",
        "faq.q3": "What types of QR codes can I scan?",
        "faq.a3": "Our scanner supports all standard QR code types, including:<ul class='mt-2 mb-0'><li>Website URLs (Links)</li><li>Plain Text</li><li>WiFi Network Credentials</li><li>Contact Cards (vCard)</li><li>Email Addresses, Phone Numbers, and SMS</li><li>Locations (Coordinates)</li></ul>",
        "faq.q4": "Is this service free to use?",
        "faq.a4": "Yes! ScanQR is 100% free to use for both personal and commercial purposes. There are no limits on the number of scans or generations.",
        "faq.q5": "Does it work on mobile devices?",
        "faq.a5": "Yes, our scanner is fully responsive and works perfectly on smartphones (iOS and Android) and tablets. You can use your phone's camera directly within the browser without installing any app.",
        "faq.q6": "Why isn't my QR code scanning?",
        "faq.a6": "If scanning fails, ensure that:<ul class='mt-2 mb-0'><li>The image is clear and well-lit.</li><li>The QR code is not damaged or too blurry.</li><li>There is sufficient contrast between the QR code and the background.</li><li>You have granted camera permissions if using the webcam.</li></ul>",

        // How It Works
        "how.title": "How It Works",
        "how.step1": "Upload or Capture",
        "how.step1Desc": "Drop an image or use your webcam",
        "how.step2": "Instant Processing",
        "how.step2Desc": "Our scanner decodes instantly",
        "how.step3": "Get Results",
        "how.step3Desc": "Copy or use the decoded data",

        // WiFi Scanner
        "wifi.title": "WiFi Scanner",
        "wifi.subtitle": "Upload a WiFi QR Code to reveal the password.",
        "wifi.upload": "Upload QR",
        "wifi.browse": "Click to Browse",
        "wifi.formats": "JPG, PNG, WEBP supported",
        "wifi.details": "Network Details",
        "wifi.ssid": "Network Name (SSID)",
        "wifi.password": "Password",
        "wifi.security": "Security",
        "wifi.hidden": "Hidden",
        "wifi.privacy": "Security Processing: Local (Browser-based). Your WiFi password is never uploaded.",

        // Mobile App Page
        "mobile.tag": "MOBILE & WEB",
        "mobile.title": "Scan Everywhere.",
        "mobile.subtitle": "Fast & Secure.",
        "mobile.description": "The same powerful scanning engine technology used in our web tool is available as a native app for Android. Experience lightning fast scanning on the go.",
        "mobile.version": "Version 1.1.1 Available",
        "mobile.download": "Download APK",
        "mobile.dev": "In Development",
        "mobile.comingSoon": "Coming Soon",
        "mobile.webapp": "Web App",
        "mobile.noinstall": "No install required",
        "mobile.launch": "Launch Web Scanner",
        "mobile.languages": "Supported Languages",

        // Privacy & Terms Pages
        "privacy.title": "Privacy Policy",
        "privacy.lastUpdated": "Last Updated: May 14, 2026",
        "privacy.p1": "Your privacy is critically important to us.",
        "privacy.p2": "This Privacy Policy describes how your personal information is collected, used, and shared when you visit or make a use of https://scanqr.org (the “Site”).",
        "privacy.h1": "1. Personal Information We Collect",
        "privacy.c1": "When you visit the Site, we automatically collect certain information about your device, including information about your web browser, IP address, time zone, and some of the cookies that are installed on your device.",
        "privacy.h2": "2. How Do We Use Your Personal Information?",
        "privacy.c2": "We use the Device Information that we collect to help us screen for potential risk and fraud (in particular, your IP address), and more generally to improve and optimize our Site.",
        "privacy.h3": "3. Sharing Your Personal Information",
        "privacy.c3": "We share your Personal Information with third parties to help us use your Personal Information, as described above. We use Google Analytics to help us understand how our customers use the Site.",
        "privacy.h4": "4. Local Processing",
        "privacy.c4": "<strong>Important:</strong> When you use our QR Code Scanner, the image processing happens locally within your browser using WebAssembly technology. We do not upload your images to our servers for processing. This ensures your data remains private and secure on your own device.",
        "privacy.h5": "5. Contact Us",
        "privacy.c5": "For more information about our privacy practices, if you have questions, or if you would like to make a complaint, please contact us by e-mail at <a href='mailto:support@scanqr.org'>support@scanqr.org</a>.",

        "terms.title": "Terms of Service",
        "terms.lastUpdated": "Last Updated: May 14, 2026",
        "terms.intro": "Please read these Terms of Service carefully before accessing or using our website.",
        "terms.h1": "1. Overview",
        "terms.c1": "This website is operated by ScanQR. Throughout the site, the terms “we”, “us” and “our” refer to ScanQR. ScanQR offers this website, including all information, tools and services available from this site to you, the user, conditioned upon your acceptance of all terms, conditions, policies and notices stated here.",
        "terms.h2": "2. General Conditions",
        "terms.c2a": "We reserve the right to refuse service to anyone for any reason at any time.",
        "terms.c2b": "You understand that your content (not including credit card information), may be transferred unencrypted and involve (a) transmissions over various networks; and (b) changes to conform and adapt to technical requirements of connecting networks or devices.",
        "terms.h3": "3. Accuracy, Completeness and Timeliness of Information",
        "terms.c3": "We are not responsible if information made available on this site is not accurate, complete or current. The material on this site is provided for general information only.",
        "terms.h4": "4. Modifications to the Service",
        "terms.c4": "We reserve the right at any time to modify or discontinue the Service (or any part or content thereof) without notice at any time.",
        "terms.h5": "5. Contact Information",
        "terms.c5": "Questions about the Terms of Service should be sent to us at support@scanqr.org.",

        "why.title": "Why use an image scanner?",

        // QR Code Types
        "types.title": "Supported QR Code Types",
        "types.subtitle": "We support all standard QR code formats including URL, Text, WiFi, vCard, and more.",
        "types.wifi": "WiFi QR Code",
        "types.wifiDesc": "Connect instantly without typing passwords.",
        "types.location": "Location QR Code",
        "types.locationDesc": "Open coordinates directly in Maps.",
        "types.vcard": "Contact vCard QR",
        "types.vcardDesc": "Save contacts with a single scan.",

        // Placeholders & Buttons
        "scan.scannedResult": "Scanned Result",
        "scan.resultPlaceholder": "...Result will appear here",
        "webcam.cameraFeedPlaceholder": "Camera feed will appear here",
        "webcam.resultPlaceholder": "...Webcam scan result",
        "btn.copy": "Copy",
        "btn.createQR": "→ Create QR",

        // Stats
        "stats.latency": "Latency",
        "stats.scansDaily": "Scans Daily",

        // Privacy Section
        "privacy.firstTitle": "Privacy First",
        "privacy.promise": "ScanQR is built on a simple promise: <strong>Your data stays on your device.</strong>",
        "privacy.description": "Unlike other scanners that upload your images to cloud servers for processing, we use advanced WebAssembly technology to process everything locally in your browser.",
        "privacy.readPolicy": "Read Privacy Policy",

        // Why ScanQR Section
        "whyScanQR.title": "Why ScanQR?",
        "whyScanQR.secure": "Secure",
        "whyScanQR.secureDesc": "Zero data retention. Once you close the tab, your session data is gone forever.",
        "whyScanQR.free": "Always Free",
        "whyScanQR.freeDesc": "No subscriptions, no hidden fees. Just a powerful tool available to everyone.",
        "whyScanQR.fast": "Lightning Fast",
        "whyScanQR.fastDesc": "Instant decoding using your device's native processing power. No network latency.",

        // Generator Tabs
        "gen.wifi": "WiFi",
        "gen.phone": "Phone",
        "gen.location": "Location",
        "gen.email": "Email",
        "gen.text": "Text",
        "gen.link": "Link",
        "gen.websiteURL": "Website URL",

        // Why Use Image Scanner
        "why.title": "Why use an image scanner?",
        "why.phoneScreenshots": "Scan screenshots from your phone",
        "why.noSecondDevice": "No need for a second device",
        "why.socialMedia": "Read social media QR codes",
        "why.howWorks": "How it works",
        "why.howWorksDesc": "Our advanced image processing engine reads QR codes directly from your browser. Simply upload any image file (JPG, PNG, WebP) containing a QR code, and we'll instantly decode it."
    },

    // ==================== ARABIC ====================
    ar: {
        "currentLang": "العربية",

        "nav.scanner": "الماسح",
        "nav.generator": "المولد",
        "nav.about": "من نحن",
        "nav.contact": "اتصل بنا",
        "nav.app": "التطبيق",

        "hero.tag": "تقنية الجيل الجديد",
        "hero.title": "ماسح رمز QR عبر الإنترنت",
        "hero.subtitle": "أحدث ماسح رمز QR على الويب. امسح من الصور أو كاميرا الويب فوراً. لا يلزم تحميل تطبيق. خصوصية 100%.",
        "hero.webcam": "استخدم الكاميرا",
        "hero.generateQR": "إنشاء QR",
        "hero.instant": "فوري وآمن.",

        "scan.title": "مسح من صورة",
        "scan.subtitle": "قم بتحميل لقطة شاشة أو صورة لاستخراج بيانات QR فوراً",
        "scan.dragDrop": "اسحب وأفلت صورة QR",
        "scan.orClick": "أو انقر للتصفح",
        "scan.fileTypes": "يدعم JPG, PNG, WEBP",
        "scan.scannedContent": "المحتوى الممسوح",
        "scan.placeholder": "...ستظهر النتيجة هنا",
        "scan.copyResults": "نسخ",
        "scan.createQR": "إنشاء QR",
        "scan.clientSide": "معالجة محلية (آمنة)",

        "webcam.title": "ماسح الكاميرا",
        "webcam.cameraFeed": "سيظهر بث الكاميرا هنا",
        "webcam.openCamera": "تشغيل الكاميرا",

        "about.title": "من نحن",
        "about.subtitle": "نحن نبني أدوات QR الأكثر سهولة وأماناً في العالم.",
        "about.privacyTitle": "الخصوصية أولاً",

        "contact.title": "تواصل معنا",
        "contact.subtitle": "هل لديك سؤال أو ملاحظة؟ يسعدنا سماعك.",
        "contact.name": "الاسم",
        "contact.email": "البريد الإلكتروني",
        "contact.subject": "الموضوع",
        "contact.message": "الرسالة",
        "contact.send": "إرسال الرسالة",
        "contact.namePlaceholder": "الاسم",
        "contact.emailPlaceholder": "example@mail.com",
        "contact.subjectPlaceholder": "كيف يمكننا مساعدتك؟",
        "contact.messagePlaceholder": "اكتب رسالتك هنا...",

        "generator.title": "مولد رمز QR",
        "generator.subtitle": "أنشئ رموز QR مميزة فوراً.",
        "generator.yourQR": "رمز QR الخاص بك",
        "generator.generate": "إنشاء QR",
        "generator.download": "تحميل",
        "generator.link": "رابط",
        "generator.text": "نص",
        "generator.websiteURL": "رابط الموقع",
        "generator.plainText": "نص عادي",

        "footer.copyright": "© 2026 ScanQR Premium.",
        "footer.privacy": "الخصوصية",
        "footer.terms": "الشروط",

        // FAQ
        "faq.title": "الأسئلة الشائعة",
        "faq.q1": "كيف أمسح رمز QR عبر الإنترنت؟",
        "faq.a1": "يمكنك مسح رمز QR بطريقتين:<ol class='mt-2'><li><strong>رفع صورة:</strong> اسحب وأفلت صورة رمز QR في المربع أعلاه، أو انقر لاختيار ملف.</li><li><strong>استخدام الكاميرا:</strong> انقر زر 'تشغيل الكاميرا' لاستخدام كاميرا جهازك لمسح رمز QR فعلي في الوقت الفعلي.</li></ol>",
        "faq.q2": "هل بياناتي خاصة؟",
        "faq.a2": "<strong>نعم، بالتأكيد.</strong> ScanQR يستخدم تقنية WebAssembly المتقدمة لمعالجة رموز QR محلياً في متصفحك. لا يتم رفع صورك أو بياناتك إلى خوادمنا أبداً. ما يحدث على جهازك يبقى على جهازك.",
        "faq.q3": "ما أنواع رموز QR التي يمكنني مسحها؟",
        "faq.a3": "يدعم الإسكانر جميع أنواع رموز QR القياسية، بما في ذلك:<ul class='mt-2 mb-0'><li>روابط المواقع (URLs)</li><li>نصوص عادية</li><li>بيانات شبكة WiFi</li><li>بطاقات الاتصال (vCard)</li><li>عناوين البريد الإلكتروني، أرقام الهواتف، والرسائل النصية</li><li>المواقع (الإحداثيات)</li></ul>",
        "faq.q4": "هل هذه الخدمة مجانية؟",
        "faq.a4": "نعم! ScanQR مجاني 100% للاستخدام الشخصي والتجاري. لا توجد حدود لعدد عمليات المسح.",
        "faq.q5": "هل يعمل على الأجهزة المحمولة؟",
        "faq.a5": "نعم، الماسح متجاوب تماماً ويعمل بامتياز على الهواتف الذكية والأجهزة اللوحية. يمكنك استخدام كاميرا هاتفك مباشرة من المتصفح.",
        "faq.q6": "لماذا لا يتم مسح رمز QR الخاص بي؟",
        "faq.a6": "إذا فشل المسح، تأكد من:<ul class='mt-2 mb-0'><li>أن الصورة واضحة وجيدة الإضاءة.</li><li>أن رمز QR غير تالف أو غير واضح.</li><li>وجود تباين كافٍ بين رمز QR والخلفية.</li><li>أنك منحت إذن الكاميرا إذا كنت تستخدم الكاميرا.</li></ul>",

        // How It Works
        "how.title": "كيف يعمل",
        "how.step1": "تحميل أو التقاط",
        "how.step1Desc": "أسقط صورة أو استخدم كاميرا الويب",
        "how.step2": "معالجة فورية",
        "how.step2Desc": "الماسح يفك الشفرة فوراً",
        "how.step3": "احصل على النتائج",
        "how.step3Desc": "انسخ أو استخدم البيانات",

        // WiFi Scanner
        "wifi.title": "ماسح الواي فاي",
        "wifi.subtitle": "ارفع رمز QR للواي فاي لكشف كلمة المرور.",
        "wifi.upload": "رفع رمز QR",
        "wifi.browse": "اضغط للتصفح",
        "wifi.formats": "يدعم JPG, PNG, WEBP",
        "wifi.details": "تفاصيل الشبكة",
        "wifi.ssid": "اسم الشبكة (SSID)",
        "wifi.password": "كلمة المرور",
        "wifi.security": "الأمان",
        "wifi.hidden": "مخفية",
        "wifi.privacy": "معالجة أمنية: محلية (في المتصفح). لا يتم رفع كلمة مرورك أبداً.",

        // Mobile App Page
        "mobile.tag": "تطبيق ويب وموبايل",
        "mobile.title": "امسح في كل مكان.",
        "mobile.subtitle": "سريع وآمن.",
        "mobile.description": "نفس تقنية المسح القوية المستخدمة في أداة الويب متاحة كتطبيق أصلي للأندرويد. جرب المسح البرقي أثناء التنقل.",
        "mobile.version": "الإصدار 1.1.1 متاح",
        "mobile.download": "تحميل APK",
        "mobile.dev": "قيد التطوير",
        "mobile.comingSoon": "قريباً",
        "mobile.webapp": "تطبيق الويب",
        "mobile.noinstall": "لا تثبيت مطلوب",
        "mobile.launch": "تشغيل الماسح",
        "mobile.languages": "اللغات المدعومة",

        // Privacy & Terms Pages
        "privacy.title": "سياسة الخصوصية",
        "privacy.lastUpdated": "آخر تحديث: 14 مايو 2026",
        "privacy.p1": "خصوصيتك مهمة جداً بالنسبة لنا.",
        "privacy.p2": "تصف سياسة الخصوصية هذه كيفية جمع معلوماتك الشخصية واستخدامها ومشاركتها عند زيارتك أو استخدامك لموقع https://scanqr.org ('الموقع').",
        "privacy.h1": "1. المعلومات الشخصية التي نجمعها",
        "privacy.c1": "عندما تزور الموقع، نقوم تلقائياً بجمع معلومات معينة حول جهازك، بما في ذلك معلومات حول متصفح الويب الخاص بك، عنوان IP، المنطقة الزمنية، وبعض ملفات تعريف الارتباط المثبتة على جهازك.",
        "privacy.h2": "2. كيف نستخدم معلوماتك الشخصية؟",
        "privacy.c2": "نستخدم معلومات الجهاز التي نجمعها لمساعدتنا في فحص المخاطر والاحتيال المحتملة (على وجه الخصوص، عنوان IP الخاص بك)، وبشكل عام لتحسين موقعنا وتحسينه.",
        "privacy.h3": "3. مشاركة معلوماتك الشخصية",
        "privacy.c3": "نشارك معلوماتك الشخصية مع أطراف ثالثة لمساعدتنا في استخدام معلوماتك الشخصية، كما هو موضح أعلاه. نستخدم Google Analytics لمساعدتنا في فهم كيفية استخدام عملائنا للموقع.",
        "privacy.h4": "4. المعالجة المحلية",
        "privacy.c4": "<strong>هام:</strong> عند استخدام ماسح رمز QR الخاص بنا، تتم معالجة الصور محلياً داخل متصفحك باستخدام تقنية WebAssembly. نحن لا نقوم برفع صورك على خوادمنا للمعالجة. هذا يضمن بقاء بياناتك خاصة وآمنة على جهازك الخاص.",
        "privacy.h5": "5. اتصل بنا",
        "privacy.c5": "لمزيد من المعلومات حول ممارسات الخصوصية لدينا، إذا كانت لديك أسئلة، أو إذا كنت ترغب في تقديم شكوى، يرجى الاتصال بنا عبر البريد الإلكتروني على <a href='mailto:support@scanqr.org'>support@scanqr.org</a>.",

        "terms.title": "شروط الخدمة",
        "terms.lastUpdated": "آخر تحديث: 14 مايو 2026",
        "terms.intro": "يرجى قراءة شروط الخدمة هذه بعناية قبل الوصول إلى موقعنا الإلكتروني أو استخدامه.",
        "terms.h1": "1. نظرة عامة",
        "terms.c1": "يتم تشغيل هذا الموقع بواسطة ScanQR. في جميع أنحاء الموقع، تشير المصطلحات 'نحن' و'نا' إلى ScanQR. تقدم ScanQR هذا الموقع بما في ذلك جميع المعلومات والأدوات والخدمات المتاحة من هذا الموقع لك، المستخدم، بشرط موافقتك على جميع الشروط والأحكام والسياسات والإشعارات المذكورة هنا.",
        "terms.h2": "2. الشروط العامة",
        "terms.c2a": "نحتفظ بالحق في رفض الخدمة لأي شخص لأي سبب في أي وقت.",
        "terms.c2b": "أنت تدرك أن المحتوى الخاص بك (لا يشمل معلومات بطاقة الائتمان)، قد يتم نقله بدون تشفير ويشمل (أ) عمليات نقل عبر شبكات مختلفة؛ و (ب) تغييرات للتوافق والتكيف مع المتطلبات الفنية لتوصيل الشبكات أو الأجهزة.",
        "terms.h3": "3. الدقة والاكتمال وتوقيت المعلومات",
        "terms.c3": "نحن لسنا مسؤولين إذا كانت المعلومات المتاحة على هذا الموقع غير دقيقة أو كاملة أو حديثة. يتم توفير المواد الموجودة على هذا الموقع للحصول على معلومات عامة فقط.",
        "terms.h4": "4. تعديلات على الخدمة",
        "terms.c4": "نحتفظ بالحق في أي وقت في تعديل أو إيقاف الخدمة (أو أي جزء أو محتوى منها) دون سابق إنذار في أي وقت.",
        "terms.h5": "5. معلومات الاتصال",
        "terms.c5": "يجب إرسال الأسئلة المتعلقة بشروط الخدمة إلينا على support@scanqr.org.",

        "why.title": "لماذا تستخدم ماسح الصور؟",

        // QR Code Types
        "types.title": "أنواع رموز QR المدعومة",
        "types.subtitle": "ندعم جميع تنسيقات رموز QR بما في ذلك الروابط والنصوص والواي فاي وغيرها.",
        "types.wifi": "رمز واي فاي",
        "types.wifiDesc": "اتصل فوراً بدون كتابة كلمة المرور.",
        "types.location": "رمز الموقع",
        "types.locationDesc": "افتح الإحداثيات مباشرة في الخرائط.",
        "types.vcard": "رمز جهة الاتصال",
        "types.vcardDesc": "احفظ جهات الاتصال بمسح واحد.",

        // Placeholders & Buttons
        "scan.scannedResult": "النتيجة الممسوحة",
        "scan.resultPlaceholder": "...ستظهر النتيجة هنا",
        "webcam.cameraFeedPlaceholder": "سيظهر بث الكاميرا هنا",
        "webcam.resultPlaceholder": "...نتيجة مسح الكاميرا",
        "btn.copy": "نسخ",
        "btn.createQR": "← إنشاء QR",

        // Stats
        "stats.latency": "التأخير",
        "stats.scansDaily": "عمليات المسح اليومية",

        // Privacy Section
        "privacy.firstTitle": "الخصوصية أولاً",
        "privacy.promise": "ScanQR مبني على وعد بسيط: <strong>بياناتك تبقى على جهازك.</strong>",
        "privacy.description": "على عكس الماسحات الأخرى التي تحمل صورك إلى خوادم سحابية، نستخدم تقنية WebAssembly لمعالجة كل شيء محلياً في متصفحك.",
        "privacy.readPolicy": "اقرأ سياسة الخصوصية",

        // Why ScanQR Section
        "whyScanQR.title": "لماذا ScanQR?",
        "whyScanQR.secure": "آمن",
        "whyScanQR.secureDesc": "بدون حفظ بيانات. عند إغلاق التبويب، تختفي بيانات جلستك للأبد.",
        "whyScanQR.free": "مجاني دائماً",
        "whyScanQR.freeDesc": "بدون اشتراكات، بدون رسوم خفية. أداة قوية متاحة للجميع.",
        "whyScanQR.fast": "سريع جداً",
        "whyScanQR.fastDesc": "فك تشفير فوري باستخدام قوة المعالجة المحلية لجهازك. بدون تأخير شبكة.",

        // Generator Tabs
        "gen.wifi": "واي فاي",
        "gen.phone": "هاتف",
        "gen.location": "موقع",
        "gen.email": "بريد",
        "gen.text": "نص",
        "gen.link": "رابط",
        "gen.websiteURL": "رابط الموقع",

        // Why Use Image Scanner
        "why.title": "لماذا تستخدم ماسح الصور؟",
        "why.phoneScreenshots": "مسح لقطات الشاشة من هاتفك",
        "why.noSecondDevice": "لا حاجة لجهاز ثانٍ",
        "why.socialMedia": "قراءة رموز QR من وسائل التواصل",
        "why.howWorks": "كيف يعمل",
        "why.howWorksDesc": "محرك معالجة الصور المتقدم يقرأ رموز QR مباشرة من متصفحك. حمّل أي صورة (JPG, PNG, WebP) تحتوي على رمز QR وسنفك شفرتها فوراً."
    },

    // ==================== GERMAN ====================
    de: {
        "currentLang": "Deutsch",

        "nav.scanner": "Scanner",
        "nav.generator": "Generator",
        "nav.about": "Über uns",
        "nav.contact": "Kontakt",
        "nav.app": "App",

        "hero.tag": "NEXT-GEN-SCANNING",
        "hero.title": "QR-Code-Scanner Online",
        "hero.subtitle": "Der fortschrittlichste QR-Code-Scanner im Web. Scannen Sie von Bildern, Webcam oder Screenshots.",
        "hero.webcam": "Webcam verwenden",
        "hero.generateQR": "QR generieren",
        "hero.instant": "Sofort & Sicher.",

        "scan.title": "Aus Bild scannen",
        "scan.subtitle": "Laden Sie einen Screenshot oder eine Bilddatei hoch",
        "scan.dragDrop": "QR-Bild hierher ziehen",
        "scan.orClick": "oder klicken zum Durchsuchen",
        "scan.scannedContent": "Gescannter Inhalt",
        "scan.placeholder": "...Ergebnis erscheint hier",
        "scan.copyResults": "Kopieren",
        "scan.createQR": "QR erstellen",
        "scan.clientSide": "Client-seitige Verarbeitung (Sicher)",

        "webcam.title": "Webcam-Scanner",
        "webcam.cameraFeed": "Kamera-Feed erscheint hier",
        "webcam.openCamera": "Kamera starten",

        "about.title": "Über uns",
        "about.subtitle": "Wir entwickeln die zugänglichsten und sichersten QR-Code-Tools der Welt.",

        "contact.title": "Kontakt aufnehmen",
        "contact.subtitle": "Haben Sie eine Frage oder Feedback?",
        "contact.name": "Name",
        "contact.email": "E-Mail",
        "contact.subject": "Betreff",
        "contact.message": "Nachricht",
        "contact.send": "Nachricht senden",
        "contact.namePlaceholder": "Max Mustermann",
        "contact.emailPlaceholder": "max@beispiel.de",
        "contact.subjectPlaceholder": "Wie können wir helfen?",
        "contact.messagePlaceholder": "Ihre Nachricht hier...",

        "generator.title": "QR-Code-Generator",
        "generator.subtitle": "Erstellen Sie sofort benutzerdefinierte QR-Codes.",
        "generator.yourQR": "Ihr QR-Code",
        "generator.generate": "QR generieren",
        "generator.download": "Herunterladen",
        "gen.link": "Link",
        "gen.text": "Text",
        "gen.email": "E-Mail",
        "gen.location": "Standort",
        "gen.phone": "Telefon",
        "gen.wifi": "WiFi",
        "gen.plainText": "Einfacher Text",
        "gen.websiteURL": "Webseite URL",

        "footer.privacy": "Datenschutz",
        "footer.terms": "AGB",

        // FAQ
        // How It Works
        "how.title": "Wie es funktioniert",
        "how.step1": "Hochladen",
        "how.step1Desc": "Bild hierher ziehen",
        "how.step2": "Verarbeitung",
        "how.step2Desc": "Sofortige Dekodierung",
        "how.step3": "Ergebnis",
        "how.step3Desc": "Daten kopieren oder nutzen",

        "faq.title": "Häufig gestellte Fragen",
        "faq.q1": "Wie scanne ich einen QR-Code online?",
        "faq.a1": "Sie können einen QR-Code auf zwei Arten scannen: Bild hochladen oder Kamera verwenden.",
        "faq.q2": "Sind meine Daten privat?",
        "faq.a2": "Ja, absolut. Ihre Bilder und Daten werden niemals auf unsere Server hochgeladen.",
        "faq.q3": "Welche QR-Code-Typen kann ich scannen?",
        "faq.a3": "Unser Scanner unterstützt alle gängigen QR-Code-Typen wie URLs, Text, WiFi, vCard und mehr.",
        "faq.q4": "Ist dieser Dienst kostenlos?",
        "faq.a4": "Ja! ScanQR ist zu 100% kostenlos.",
        "faq.q5": "Funktioniert es auf Mobilgeräten?",
        "faq.a5": "Ja, unser Scanner ist vollständig responsive und funktioniert auf allen Geräten.",
        "faq.q6": "Warum wird mein QR-Code nicht gescannt?",
        "faq.a6": "Stellen Sie sicher, dass das Bild klar und gut beleuchtet ist.",

        // Privacy Section
        // WiFi Scanner
        "wifi.title": "WLAN-Scanner",
        "wifi.subtitle": "Laden Sie einen QR-Code hoch, um das Passwort anzuzeigen.",
        "wifi.upload": "QR hochladen",
        "wifi.browse": "Klicken zum Durchsuchen",
        "wifi.formats": "JPG, PNG, WEBP unterstützt",
        "wifi.details": "Netzwerkdetails",
        "wifi.ssid": "Netzwerkname (SSID)",
        "wifi.password": "Passwort",
        "wifi.security": "Sicherheit",
        "wifi.hidden": "Versteckt",
        "wifi.privacy": "Sicherheitsverarbeitung: Lokal (im Browser). Ihr Passwort wird nie hochgeladen.",

        // Mobile App
        "mobile.tag": "MOBIL & WEB",
        "mobile.title": "Überall scannen.",
        "mobile.subtitle": "Schnell & Sicher.",
        "mobile.description": "Die gleiche leistungsstarke Scan-Technologie jetzt als native Android-App.",
        "mobile.version": "Version 1.1.1 Verfügbar",
        "mobile.download": "APK herunterladen",
        "mobile.dev": "In Entwicklung",
        "mobile.comingSoon": "Bald verfügbar",
        "mobile.webapp": "Web-App",
        "mobile.noinstall": "Keine Installation nötig",
        "mobile.launch": "Web-Scanner starten",
        "mobile.languages": "Unterstützte Sprachen",

        // Privacy & Terms Pages
        "privacy.title": "Datenschutzerklärung",
        "privacy.lastUpdated": "Zuletzt aktualisiert: 14. Mai 2026",
        "privacy.p1": "Ihre Privatsphäre ist uns äußerst wichtig.",
        "privacy.p2": "Diese Datenschutzerklärung beschreibt, wie Ihre persönlichen Daten erfasst, verwendet und weitergegeben werden, wenn Sie https://scanqr.org (die „Website“) besuchen oder nutzen.",
        "privacy.h1": "1. Persönliche Daten, die wir sammeln",
        "privacy.c1": "Wenn Sie die Website besuchen, sammeln wir automatisch bestimmte Informationen über Ihr Gerät, einschließlich Informationen über Ihren Webbrowser, Ihre IP-Adresse, Ihre Zeitzone und einige der auf Ihrem Gerät installierten Cookies.",
        "privacy.h2": "2. Wie verwenden wir Ihre persönlichen Daten?",
        "privacy.c2": "Wir verwenden die von uns gesammelten Geräteinformationen, um uns bei der Überprüfung auf potenzielle Risiken und Betrug (insbesondere Ihre IP-Adresse) zu helfen und allgemeiner, um unsere Website zu verbessern und zu optimieren.",
        "privacy.h3": "3. Weitergabe Ihrer persönlichen Daten",
        "privacy.c3": "Wir geben Ihre persönlichen Daten an Dritte weiter, um uns bei der Nutzung Ihrer persönlichen Daten wie oben beschrieben zu helfen. Wir verwenden Google Analytics, um zu verstehen, wie unsere Kunden die Website nutzen.",
        "privacy.h4": "4. Lokale Verarbeitung",
        "privacy.c4": "<strong>Wichtig:</strong> Wenn Sie unseren QR-Code-Scanner verwenden, erfolgt die Bildverarbeitung lokal in Ihrem Browser mithilfe der WebAssembly-Technologie. Wir laden Ihre Bilder nicht zur Verarbeitung auf unsere Server hoch. Dies stellt sicher, dass Ihre Daten privat und sicher auf Ihrem eigenen Gerät bleiben.",
        "privacy.h5": "5. Kontaktieren Sie uns",
        "privacy.c5": "Für weitere Informationen zu unseren Datenschutzpraktiken, wenn Sie Fragen haben oder eine Beschwerde einreichen möchten, kontaktieren Sie uns bitte per E-Mail unter <a href='mailto:support@scanqr.org'>support@scanqr.org</a>.",

        "terms.title": "Nutzungsbedingungen",
        "terms.lastUpdated": "Zuletzt aktualisiert: 14. Mai 2026",
        "terms.intro": "Bitte lesen Sie diese Nutzungsbedingungen sorgfältig durch, bevor Sie auf unsere Website zugreifen oder diese nutzen.",
        "terms.h1": "1. Übersicht",
        "terms.c1": "Diese Website wird von ScanQR betrieben. Auf der gesamten Website beziehen sich die Begriffe „wir“, „uns“ und „unser“ auf ScanQR. ScanQR bietet diese Website, einschließlich aller Informationen, Tools und Dienste, die auf dieser Website verfügbar sind, Ihnen, dem Benutzer, unter der Bedingung an, dass Sie alle hier angegebenen Bedingungen, Richtlinien und Hinweise akzeptieren.",
        "terms.h2": "2. Allgemeine Bedingungen",
        "terms.c2a": "Wir behalten uns das Recht vor, den Service jederzeit aus irgendeinem Grund zu verweigern.",
        "terms.c2b": "Sie verstehen, dass Ihre Inhalte (ausgenommen Kreditkarteninformationen) unverschlüsselt übertragen werden können und (a) Übertragungen über verschiedene Netzwerke und (b) Änderungen zur Anpassung an technische Anforderungen von verbindenden Netzwerken oder Geräten beinhalten können.",
        "terms.h3": "3. Richtigkeit, Vollständigkeit und Aktualität der Informationen",
        "terms.c3": "Wir sind nicht verantwortlich, wenn die auf dieser Website verfügbaren Informationen nicht korrekt, vollständig oder aktuell sind. Das Material auf dieser Website dient nur der allgemeinen Information.",
        "terms.h4": "4. Änderungen am Service",
        "terms.c4": "Wir behalten uns das Recht vor, den Service (oder Teile oder Inhalte davon) jederzeit ohne Vorankündigung zu ändern oder einzustellen.",
        "terms.h5": "5. Kontaktinformationen",
        "terms.c5": "Fragen zu den Nutzungsbedingungen sollten an support@scanqr.org gesendet werden.",

        "privacy.firstTitle": "Datenschutz zuerst",
        "privacy.promise": "ScanQR basiert auf einem einfachen Versprechen: Ihre Daten bleiben auf Ihrem Gerät.",
        "privacy.description": "Im Gegensatz zu anderen Scannern verarbeiten wir alles lokal in Ihrem Browser mit WebAssembly.",
        "privacy.readPolicy": "Datenschutzerklärung lesen",

        // Why ScanQR
        "whyScanQR.title": "Warum ScanQR?",
        "whyScanQR.secure": "Sicher",
        "whyScanQR.secureDesc": "Keine Datenspeicherung. Sobald Sie den Tab schließen, sind Ihre Sitzungsdaten für immer weg.",
        "whyScanQR.free": "Immer kostenlos",
        "whyScanQR.freeDesc": "Keine Abos, keine versteckten Gebühren.",
        "whyScanQR.fast": "Blitzschnell",
        "whyScanQR.fastDesc": "Sofortige Dekodierung mit der nativen Rechenleistung Ihres Geräts.",

        // Generator Tabs
        "gen.wifi": "WLAN",
        "gen.phone": "Telefon",
        "gen.location": "Standort",
        "gen.email": "E-Mail",
        "gen.text": "Text",
        "gen.link": "Link",
        "gen.websiteURL": "Webseite",

        // Why Use Image Scanner
        "why.title": "Warum einen Bildscanner verwenden?",
        "why.phoneScreenshots": "Screenshots vom Handy scannen",
        "why.noSecondDevice": "Kein zweites Gerät nötig",
        "why.socialMedia": "QR-Codes aus sozialen Medien lesen",
        "why.howWorks": "Wie es funktioniert",
        "why.howWorksDesc": "Unsere Bildverarbeitung liest QR-Codes direkt im Browser.",

        // QR Code Types
        "types.title": "Unterstützte QR-Typen",
        "types.subtitle": "Wir unterstützen URL, Text, WiFi, vCard und mehr.",
        "types.wifi": "WiFi QR-Code",
        "types.wifiDesc": "Sofort verbinden ohne Passwort-Eingabe.",
        "types.location": "Standort QR-Code",
        "types.locationDesc": "Koordinaten direkt in Maps öffnen.",
        "types.vcard": "Kontakt vCard QR",
        "types.vcardDesc": "Kontakte mit einem Scan speichern.",

        // Placeholders & Buttons
        "scan.scannedResult": "Gescanntes Ergebnis",
        "scan.resultPlaceholder": "...Ergebnis erscheint hier",
        "webcam.cameraFeedPlaceholder": "Kamera-Feed erscheint hier",
        "webcam.resultPlaceholder": "...Webcam-Scan-Ergebnis",
        "btn.copy": "Kopieren",
        "btn.createQR": "→ QR erstellen",

        // Stats
        "stats.latency": "Latenz",
        "stats.scansDaily": "Scans täglich"
    },

    // ==================== SPANISH ====================
    es: {
        "currentLang": "Español",

        "nav.scanner": "Escáner",
        "nav.generator": "Generador",
        "nav.about": "Acerca de",
        "nav.contact": "Contacto",

        "hero.tag": "ESCANEO DE NUEVA GENERACIÓN",
        "hero.title": "Escáner de Código QR Online",
        "hero.subtitle": "El escáner de códigos QR más avanzado de la web. Escanea desde imágenes, webcam o capturas de pantalla.",
        "hero.webcam": "Usar Webcam",
        "hero.generateQR": "Generar QR",
        "hero.instant": "Instantáneo y Seguro.",

        "scan.title": "Escanear desde Imagen",
        "scan.dragDrop": "Arrastra y suelta imagen QR",
        "scan.copyResults": "Copiar",
        "scan.scannedContent": "Contenido escaneado",
        "scan.orClick": "o clic para buscar",
        "scan.clientSide": "Procesamiento local (Seguro)",
        "scan.createQR": "Crear QR",
        "scan.resultPlaceholder": "...El resultado aparecerá aquí",

        "webcam.title": "Escáner de Webcam",
        "webcam.cameraFeed": "La cámara aparecerá aquí",
        "webcam.openCamera": "Iniciar Cámara",

        "about.title": "Sobre Nosotros",
        "contact.title": "Contáctanos",
        "contact.name": "Nombre",
        "contact.email": "Correo electrónico",
        "contact.subtitle": "¿Tiene alguna pregunta o comentario? Nos encantaría saber de usted.",
        "contact.subject": "Asunto",
        "contact.message": "Mensaje",
        "contact.send": "Enviar Mensaje",
        "contact.namePlaceholder": "Juan Pérez",
        "contact.emailPlaceholder": "juan@ejemplo.com",
        "contact.subjectPlaceholder": "¿Cómo podemos ayudar?",
        "contact.messagePlaceholder": "Tu mensaje aquí...",

        "generator.title": "Generador de Código QR",
        "generator.generate": "Generar QR",
        "generator.download": "Descargar",
        "generator.subtitle": "Crea códigos QR premium al instante.",
        "generator.yourQR": "Tu Código QR",
        "gen.link": "Enlace",
        "gen.text": "Texto",
        "gen.email": "Email",
        "gen.location": "Ubicación",
        "gen.phone": "Teléfono",
        "gen.wifi": "WiFi",
        "gen.plainText": "Texto plano",
        "gen.websiteURL": "URL del sitio",

        "footer.copyright": "© 2026 ScanQR Premium.",
        "footer.privacy": "Privacidad",
        "footer.terms": "Términos",

        // FAQ
        // How It Works
        "how.title": "Cómo funciona",
        "how.step1": "Subir o capturar",
        "how.step1Desc": "Arrastra una imagen o usa la cámara",
        "how.step2": "Procesamiento instantáneo",
        "how.step2Desc": "Nuestro escáner decodifica al instante",
        "how.step3": "Obtener resultados",
        "how.step3Desc": "Copia o usa los datos decodificados",

        "faq.title": "Preguntas Frecuentes",
        "faq.q1": "¿Cómo escaneo un código QR online?",
        "faq.a1": "Puedes escanear de dos formas: Subir imagen o usar cámara.",
        "faq.q2": "¿Son privados mis datos?",
        "faq.a2": "Sí, absolutamente. Tus imágenes nunca se suben a nuestros servidores.",
        "faq.q3": "¿Qué tipos de QR puedo escanear?",
        "faq.a3": "Admitimos URLs, texto, WiFi, vCard y más.",
        "faq.q4": "¿Es gratis?",
        "faq.a4": "¡Sí! ScanQR es 100% gratuito.",
        "faq.q5": "¿Funciona en móviles?",
        "faq.a5": "Sí, es totalmente responsivo.",
        "faq.q6": "¿Por qué no escanea mi QR?",
        "faq.a6": "Asegúrate de que la imagen esté clara y bien iluminada.",

        // Privacy Section
        // WiFi Scanner
        "wifi.title": "Escáner WiFi",
        "wifi.subtitle": "Sube un código QR para ver la contraseña.",
        "wifi.upload": "Subir QR",
        "wifi.browse": "Clic para explorar",
        "wifi.formats": "Soporta JPG, PNG, WEBP",
        "wifi.details": "Detalles de Red",
        "wifi.ssid": "Nombre de Red (SSID)",
        "wifi.password": "Contraseña",
        "wifi.security": "Seguridad",
        "wifi.hidden": "Oculto",
        "wifi.privacy": "Procesamiento seguro: Local (en navegador). Tu contraseña nunca se sube.",

        // Mobile App
        "mobile.tag": "MÓVIL Y WEB",
        "mobile.title": "Escanea donde sea.",
        "mobile.subtitle": "Rápido y Seguro.",
        "mobile.description": "La misma tecnología potente de escaneo ahora en app nativa para Android.",
        "mobile.version": "Versión 1.1.1 Disponible",
        "mobile.download": "Descargar APK",
        "mobile.dev": "En Desarrollo",
        "mobile.comingSoon": "Próximamente",
        "mobile.webapp": "App Web",
        "mobile.noinstall": "Sin instalación",
        "mobile.launch": "Iniciar Escáner Web",
        "mobile.languages": "Idiomas Soportados",

        // Privacy & Terms Pages
        "privacy.title": "Política de Privacidad",
        "privacy.lastUpdated": "Última actualización: 14 de mayo de 2026",
        "privacy.p1": "Su privacidad es críticamente importante para nosotros.",
        "privacy.p2": "Esta Política de Privacidad describe cómo se recopila, utiliza y comparte su información personal cuando visita o utiliza https://scanqr.org (el “Sitio”).",
        "privacy.h1": "1. Información Personal que Recopilamos",
        "privacy.c1": "Cuando visita el Sitio, recopilamos automáticamente cierta información sobre su dispositivo, incluida información sobre su navegador web, dirección IP, zona horaria y algunas de las cookies instaladas en su dispositivo.",
        "privacy.h2": "2. ¿Cómo Usamos su Información Personal?",
        "privacy.c2": "Utilizamos la Información del Dispositivo que recopilamos para ayudarnos a detectar posibles riesgos y fraudes (en particular, su dirección IP), y de manera más general para mejorar y optimizar nuestro Sitio.",
        "privacy.h3": "3. Compartir su Información Personal",
        "privacy.c3": "Compartimos su Información Personal con terceros para ayudarnos a utilizar su Información Personal, como se describe anteriormente. Utilizamos Google Analytics para ayudarnos a entender cómo nuestros clientes usan el Sitio.",
        "privacy.h4": "4. Procesamiento Local",
        "privacy.c4": "<strong>Importante:</strong> Cuando utiliza nuestro Escáner de Códigos QR, el procesamiento de imágenes ocurre localmente dentro de su navegador utilizando tecnología WebAssembly. No subimos sus imágenes a nuestros servidores para su procesamiento. Esto asegura que sus datos permanezcan privados y seguros en su propio dispositivo.",
        "privacy.h5": "5. Contáctenos",
        "privacy.c5": "Para más información sobre nuestras prácticas de privacidad, si tiene preguntas o si desea presentar una queja, contáctenos por correo electrónico a <a href='mailto:support@scanqr.org'>support@scanqr.org</a>.",

        "terms.title": "Términos de Servicio",
        "terms.lastUpdated": "Última actualización: 14 de mayo de 2026",
        "terms.intro": "Por favor lea estos Términos de Servicio cuidadosamente antes de acceder o utilizar nuestro sitio web.",
        "terms.h1": "1. Resumen",
        "terms.c1": "Este sitio web es operado por ScanQR. En todo el sitio, los términos “nosotros”, “nos” y “nuestro” se refieren a ScanQR. ScanQR ofrece este sitio web, incluyendo toda la información, herramientas y servicios disponibles en este sitio para usted, el usuario, condicionado a su aceptación de todos los términos, condiciones, políticas y avisos aquí establecidos.",
        "terms.h2": "2. Condiciones Generales",
        "terms.c2a": "Nos reservamos el derecho de rechazar el servicio a cualquier persona por cualquier motivo en cualquier momento.",
        "terms.c2b": "Usted entiende que su contenido (sin incluir la información de la tarjeta de crédito), puede ser transferido sin encriptar e involucrar (a) transmisiones a través de varias redes; y (b) cambios para conformarse y adaptarse a los requisitos técnicos de las redes o dispositivos de conexión.",
        "terms.h3": "3. Exactitud, Integridad y Actualidad de la Información",
        "terms.c3": "No somos responsables si la información disponible en este sitio no es exacta, completa o actual. El material en este sitio se proporciona solo para información general.",
        "terms.h4": "4. Modificaciones al Servicio",
        "terms.c4": "Nos reservamos el derecho en cualquier momento de modificar o discontinuar el Servicio (o cualquier parte o contenido del mismo) sin previo aviso en cualquier momento.",
        "terms.h5": "5. Información de Contacto",
        "terms.c5": "Las preguntas sobre los Términos de Servicio deben enviarse a support@scanqr.org.",

        "privacy.firstTitle": "Privacidad ante todo",
        "privacy.promise": "Tus datos permanecen en tu dispositivo.",
        "privacy.description": "Procesamos todo localmente en tu navegador usando WebAssembly.",
        "privacy.readPolicy": "Leer Política de Privacidad",

        // Why ScanQR
        "whyScanQR.title": "¿Por qué ScanQR?",
        "whyScanQR.secure": "Seguro",
        "whyScanQR.secureDesc": "Cero retención de datos.",
        "whyScanQR.free": "Siempre gratis",
        "whyScanQR.freeDesc": "Sin suscripciones, sin cargos ocultos.",
        "whyScanQR.fast": "Ultrarrápido",
        "whyScanQR.fastDesc": "Decodificación instantánea en tu dispositivo.",

        // Generator Tabs
        "gen.wifi": "WiFi",
        "gen.phone": "Teléfono",
        "gen.location": "Ubicación",
        "gen.email": "Email",
        "gen.text": "Texto",
        "gen.link": "Enlace",
        "gen.websiteURL": "URL Web",

        // Why Use Image Scanner
        "why.title": "¿Por qué usar escáner de imágenes?",
        "why.phoneScreenshots": "Escanear capturas de pantalla",
        "why.noSecondDevice": "No necesitas otro dispositivo",
        "why.socialMedia": "Leer QRs de redes sociales",
        "why.howWorks": "Cómo funciona",
        "why.howWorksDesc": "Nuestro motor lee códigos QR directamente en tu navegador.",

        // QR Code Types
        "types.title": "Tipos soportados",
        "types.subtitle": "Soportamos URL, Texto, WiFi, vCard y más.",
        "types.wifi": "Código QR WiFi",
        "types.wifiDesc": "Conecta sin escribir contraseñas.",
        "types.location": "Código QR Ubicación",
        "types.locationDesc": "Abre coordenadas en Maps.",
        "types.vcard": "Código QR Contacto",
        "types.vcardDesc": "Guarda contactos con un escaneo.",

        // Placeholders & Buttons
        "scan.scannedResult": "Resultado Escaneado",
        "scan.resultPlaceholder": "...El resultado aparecerá aquí",
        "webcam.cameraFeedPlaceholder": "La cámara aparecerá aquí",
        "webcam.resultPlaceholder": "...Resultado de webcam",
        "btn.copy": "Copiar",
        "btn.createQR": "→ Crear QR",

        // Stats
        "stats.latency": "Latencia",
        "stats.scansDaily": "Escaneos Diarios"
    },

    // ==================== FRENCH ====================
    fr: {
        "currentLang": "Français",

        "nav.scanner": "Scanner",
        "nav.generator": "Générateur",
        "nav.about": "À propos",
        "nav.contact": "Contact",

        "hero.tag": "SCAN NOUVELLE GÉNÉRATION",
        "hero.title": "Scanner de Code QR en Ligne",
        "hero.subtitle": "Le scanner de codes QR le plus avancé du web. Scannez à partir d'images, webcam ou captures d'écran.",
        "hero.webcam": "Utiliser Webcam",
        "hero.generateQR": "Générer QR",
        "hero.instant": "Instantané et Sécurisé.",

        "scan.title": "Scanner depuis Image",
        "scan.dragDrop": "Glisser-déposer image QR",
        "scan.copyResults": "Copier",

        "webcam.title": "Scanner de Webcam",
        "webcam.cameraFeed": "Flux caméra ici",
        "webcam.openCamera": "Démarrer Caméra",

        "about.title": "À Propos de Nous",
        "contact.title": "Nous Contacter",
        "contact.name": "Nom",
        "contact.email": "E-mail",
        "contact.subtitle": "Vous avez une question ou un avis ? Nous aimerions avoir de vos nouvelles.",
        "contact.subject": "Sujet",
        "contact.message": "Message",
        "contact.send": "Envoyer le Message",
        "contact.namePlaceholder": "Jean Dupont",
        "contact.emailPlaceholder": "jean@exemple.com",
        "contact.subjectPlaceholder": "Comment pouvons-nous aider ?",
        "contact.messagePlaceholder": "Votre message ici...",

        "generator.title": "Générateur de Code QR",
        "generator.generate": "Générer QR",
        "generator.download": "Télécharger",

        "footer.copyright": "© 2026 ScanQR Premium.",
        "footer.privacy": "Confidentialité",
        "footer.terms": "Conditions",

        // FAQ
        "faq.title": "Questions Fréquentes",
        "faq.q1": "Comment scanner un code QR en ligne ?",
        "faq.a1": "Vous pouvez scanner de deux manières : Télécharger une image ou utiliser la caméra.",
        "faq.q2": "Mes données sont-elles privées ?",
        "faq.a2": "Oui, absolument. Vos images ne sont jamais téléchargées sur nos serveurs.",
        "faq.q3": "Quels types de codes QR puis-je scanner ?",
        "faq.a3": "Nous prenons en charge les URL, textes, WiFi, vCard et plus encore.",
        "faq.q4": "Est-ce gratuit ?",
        "faq.a4": "Oui ! ScanQR est 100% gratuit.",
        "faq.q5": "Cela fonctionne-t-il sur mobile ?",
        "faq.a5": "Oui, notre scanner est entièrement responsive.",
        "faq.q6": "Pourquoi mon QR ne scanne pas ?",
        "faq.a6": "Assurez-vous que l'image est claire et bien éclairée.",

        // Privacy Section
        // WiFi Scanner
        "wifi.title": "Scanner WiFi",
        "wifi.subtitle": "Téléchargez un QR pour révéler le mot de passe.",
        "wifi.upload": "Télécharger QR",
        "wifi.browse": "Cliquer pour parcourir",
        "wifi.formats": "JPG, PNG, WEBP supportés",
        "wifi.details": "Détails du Réseau",
        "wifi.ssid": "Nom du Réseau (SSID)",
        "wifi.password": "Mot de passe",
        "wifi.security": "Sécurité",
        "wifi.hidden": "Masqué",
        "wifi.privacy": "Traitement sécurisé : Local (navigateur). Votre mot de passe n'est jamais téléchargé.",

        // Mobile App
        "mobile.tag": "MOBILE & WEB",
        "mobile.title": "Scannez partout.",
        "mobile.subtitle": "Rapide et Sûr.",
        "mobile.description": "La même technologie puissante de scan maintenant en application Android native.",
        "mobile.version": "Version 1.1.1 Disponible",
        "mobile.download": "Télécharger APK",
        "mobile.dev": "En Développement",
        "mobile.comingSoon": "Bientôt",
        "mobile.webapp": "App Web",
        "mobile.noinstall": "Aucune installation requise",
        "mobile.launch": "Lancer le Scanner",
        "mobile.languages": "Langues Supportées",

        // Privacy & Terms Pages
        "privacy.title": "Politique de Confidentialité",
        "privacy.lastUpdated": "Dernière mise à jour : 14 mai 2026",
        "privacy.p1": "Votre vie privée est d'une importance capitale pour nous.",
        "privacy.p2": "Cette Politique de Confidentialité décrit comment vos informations personnelles sont collectées, utilisées et partagées lorsque vous visitez ou utilisez https://scanqr.org (le « Site »).",
        "privacy.h1": "1. Informations Personnelles que Nous Collectons",
        "privacy.c1": "Lorsque vous visitez le Site, nous collectons automatiquement certaines informations sur votre appareil, y compris des informations sur votre navigateur web, votre adresse IP, votre fuseau horaire et certains des cookies installés sur votre appareil.",
        "privacy.h2": "2. Comment Utilisons-nous Vos Informations Personnelles ?",
        "privacy.c2": "Nous utilisons les Informations sur l'Appareil que nous collectons pour nous aider à détecter les risques potentiels et les fraudes (en particulier, votre adresse IP), et plus généralement pour améliorer et optimiser notre Site.",
        "privacy.h3": "3. Partage de Vos Informations Personnelles",
        "privacy.c3": "Nous partageons vos Informations Personnelles avec des tiers pour nous aider à utiliser vos Informations Personnelles, comme décrit ci-dessus. Nous utilisons Google Analytics pour nous aider à comprendre comment nos clients utilisent le Site.",
        "privacy.h4": "4. Traitement Local",
        "privacy.c4": "<strong>Important :</strong> Lorsque vous utilisez notre Scanner de QR Code, le traitement de l'image se fait localement dans votre navigateur grâce à la technologie WebAssembly. Nous ne téléchargeons pas vos images sur nos serveurs pour le traitement. Cela garantit que vos données restent privées et sécurisées sur votre propre appareil.",
        "privacy.h5": "5. Nous Contacter",
        "privacy.c5": "Pour plus d'informations sur nos pratiques de confidentialité, si vous avez des questions, ou si vous souhaitez déposer une plainte, veuillez nous contacter par e-mail à <a href='mailto:support@scanqr.org'>support@scanqr.org</a>.",

        "terms.title": "Conditions d'Utilisation",
        "terms.lastUpdated": "Dernière mise à jour : 14 mai 2026",
        "terms.intro": "Veuillez lire attentivement ces Conditions d'Utilisation avant d'accéder à ou d'utiliser notre site web.",
        "terms.h1": "1. Aperçu",
        "terms.c1": "Ce site web est exploité par ScanQR. Partout sur le site, les termes « nous », « notre » et « nos » font référence à ScanQR. ScanQR propose ce site web, y compris toutes les informations, outils et services disponibles sur ce site pour vous, l'utilisateur, sous réserve de votre acceptation de tous les termes, conditions, politiques et avis énoncés ici.",
        "terms.h2": "2. Conditions Générales",
        "terms.c2a": "Nous nous réservons le droit de refuser le service à quiconque pour n'importe quelle raison à tout moment.",
        "terms.c2b": "Vous comprenez que votre contenu (à l'exclusion des informations de carte de crédit), peut être transféré sans chiffrement et impliquer (a) des transmissions sur divers réseaux ; et (b) des modifications pour se conformer et s'adapter aux exigences techniques des réseaux ou appareils de connexion.",
        "terms.h3": "3. Exactitude, Exhaustivité et Actualité des Informations",
        "terms.c3": "Nous ne sommes pas responsables si les informations mises à disposition sur ce site ne sont pas exactes, complètes ou à jour. Le matériel sur ce site est fourni à titre d'information générale uniquement.",
        "terms.h4": "4. Modifications du Service",
        "terms.c4": "Nous nous réservons le droit à tout moment de modifier ou d'interrompre le Service (ou toute partie ou contenu de celui-ci) sans préavis à tout moment.",
        "terms.h5": "5. Coordonnées",
        "terms.c5": "Les questions concernant les Conditions d'Utilisation doivent nous être envoyées à support@scanqr.org.",

        "privacy.firstTitle": "Confidentialité avant tout",
        "privacy.promise": "Vos données restent sur votre appareil.",
        "privacy.description": "Contrairement à d'autres scanners, nous traitons tout localement dans votre navigateur via WebAssembly.",
        "privacy.readPolicy": "Lire la Politique de Confidentialité",

        // Why ScanQR
        "whyScanQR.title": "Pourquoi ScanQR ?",
        "whyScanQR.secure": "Sécurisé",
        "whyScanQR.secureDesc": "Aucune conservation de données. Fermez l'onglet et tout disparaît.",
        "whyScanQR.free": "Toujours Gratuit",
        "whyScanQR.freeDesc": "Pas d'abonnement, pas de frais cachés.",
        "whyScanQR.fast": "Ultra Rapide",
        "whyScanQR.fastDesc": "Décodage instantané sur votre appareil.",

        // Generator Tabs
        "gen.wifi": "WiFi",
        "gen.phone": "Téléphone",
        "gen.location": "Localisation",
        "gen.email": "Email",
        "gen.text": "Texte",
        "gen.link": "Lien",
        "gen.websiteURL": "Site Web",

        // Why Use Image Scanner
        "why.title": "Pourquoi utiliser un scanner d'image ?",
        "why.phoneScreenshots": "Scanner des captures d'écran",
        "why.noSecondDevice": "Pas besoin d'un second appareil",
        "why.socialMedia": "Lire les QR codes sociaux",
        "why.howWorks": "Comment ça marche",
        "why.howWorksDesc": "Notre moteur lit les codes QR directement dans votre navigateur.",

        // QR Code Types
        "types.title": "Types supportés",
        "types.subtitle": "Nous supportons URL, Texte, WiFi, vCard et plus.",
        "types.wifi": "Code QR WiFi",
        "types.wifiDesc": "Connexion instantanée sans mot de passe.",
        "types.location": "Code QR Localisation",
        "types.locationDesc": "Ouvrir les coordonnées dans Maps.",
        "types.vcard": "Code QR Contact",
        "types.vcardDesc": "Enregistrer les contacts en un scan.",

        // Placeholders & Buttons
        "scan.scannedResult": "Résultat Scanné",
        "scan.resultPlaceholder": "...Le résultat apparaîtra ici",
        "webcam.cameraFeedPlaceholder": "Flux caméra ici",
        "webcam.resultPlaceholder": "...Résultat scan webcam",
        "btn.copy": "Copier",
        "btn.createQR": "→ Créer QR",

        // Stats
        "stats.latency": "Latence",
        "stats.scansDaily": "Scans Quotidiens"
    },

    // ==================== ITALIAN ====================
    it: {
        "currentLang": "Italiano",
        "contact.send": "Invia messaggio",
        "contact.namePlaceholder": "Mario Rossi",
        "contact.emailPlaceholder": "mario@esempio.com",
        "contact.subjectPlaceholder": "Come possiamo aiutare?",
        "contact.messagePlaceholder": "Il tuo messaggio qui...",

        "nav.scanner": "Scanner",
        "nav.generator": "Generatore",
        "nav.about": "Chi siamo",
        "nav.contact": "Contatti",

        "contact.title": "Contattaci",
        "contact.subtitle": "Hai domande o feedback? Ci piacerebbe sentirti.",
        "contact.name": "Nome",
        "contact.email": "Email",
        "contact.subject": "Oggetto",
        "contact.message": "Messaggio",

        "hero.title": "Scanner Codice QR Online",
        "hero.subtitle": "Lo scanner di codici QR più avanzato sul web.",
        "hero.webcam": "Usa Webcam",
        "hero.generateQR": "Genera QR",

        "scan.title": "Scansiona da Immagine",
        "scan.copyResults": "Copia",

        "webcam.title": "Scanner Webcam",
        "webcam.cameraFeed": "Feed fotocamera qui",
        "webcam.openCamera": "Avvia Camera",

        "about.title": "Chi Siamo",
        "about.subtitle": "Stiamo costruendo gli strumenti QR più accessibili e sicuri.",

        "generator.title": "Generatore Codice QR",
        "generator.generate": "Genera QR",
        "generator.download": "Scarica",

        "footer.copyright": "© 2026 ScanQR Premium.",
        "footer.privacy": "Privacy",
        "footer.terms": "Termini",

        // FAQ
        "faq.title": "Domande Frequenti",
        "faq.q1": "Come scansiono un codice QR online?",
        "faq.a1": "Puoi scansionare in due modi: Carica immagine o usa la fotocamera.",
        "faq.q2": "I miei dati sono privati?",
        "faq.a2": "Sì, assolutamente. Le tue immagini non vengono mai caricate sui nostri server.",
        "faq.q3": "Che tipi di QR posso scansionare?",
        "faq.a3": "Supportiamo URL, testo, WiFi, vCard e altro.",
        "faq.q4": "È gratuito?",
        "faq.a4": "Sì! ScanQR è gratuito al 100%.",
        "faq.q5": "Funziona su mobile?",
        "faq.a5": "Sì, è completamente reattivo.",
        "faq.q6": "Perché il mio QR non viene scansionato?",
        "faq.a6": "Assicurati che l'immagine sia chiara e ben illuminata.",

        // Privacy Section
        // WiFi Scanner
        "wifi.title": "Scanner WiFi",
        "wifi.subtitle": "Carica un QR per rivelare la password.",
        "wifi.upload": "Carica QR",
        "wifi.browse": "Clicca per sfogliare",
        "wifi.formats": "Supporta JPG, PNG, WEBP",
        "wifi.details": "Dettagli Rete",
        "wifi.ssid": "Nome Rete (SSID)",
        "wifi.password": "Password",
        "wifi.security": "Sicurezza",
        "wifi.hidden": "Nascosto",
        "wifi.privacy": "Elaborazione sicura: Locale (browser). La tua password non viene mai caricata.",

        // Mobile App
        "mobile.tag": "MOBILE & WEB",
        "mobile.title": "Scansiona ovunque.",
        "mobile.subtitle": "Veloce e Sicuro.",
        "mobile.description": "La stessa potente tecnologia di scansione ora disponibile come app Android nativa.",
        "mobile.version": "Versione 1.1.1 Disponibile",
        "mobile.download": "Scarica APK",
        "mobile.dev": "In Sviluppo",
        "mobile.comingSoon": "Presto disponibile",
        "mobile.webapp": "Web App",
        "mobile.noinstall": "Nessuna installazione",
        "mobile.launch": "Avvia Scanner Web",
        "mobile.languages": "Lingue Supportate",

        // Privacy & Terms Pages
        "privacy.title": "Informativa sulla Privacy",
        "privacy.lastUpdated": "Ultimo aggiornamento: 14 maggio 2026",
        "privacy.p1": "La tua privacy è di fondamentale importanza per noi.",
        "privacy.p2": "Questa Informativa sulla Privacy descrive come le tue informazioni personali vengono raccolte, utilizzate e condivise quando visiti o utilizzi https://scanqr.org (il “Sito”).",
        "privacy.h1": "1. Informazioni Personali che Raccogliamo",
        "privacy.c1": "Quando visiti il Sito, raccogliamo automaticamente determinate informazioni sul tuo dispositivo, incluse informazioni sul tuo browser web, indirizzo IP, fuso orario e alcuni dei cookie installati sul tuo dispositivo.",
        "privacy.h2": "2. Come Utilizziamo le Tue Informazioni Personali?",
        "privacy.c2": "Utilizziamo le Informazioni sul Dispositivo che raccogliamo per aiutarci a rilevare potenziali rischi e frodi (in particolare, il tuo indirizzo IP) e, più in generale, per migliorare e ottimizzare il nostro Sito.",
        "privacy.h3": "3. Condivisione delle Tue Informazioni Personali",
        "privacy.c3": "Condividiamo le tue Informazioni Personali con terze parti per aiutarci a utilizzare le tue Informazioni Personali, come descritto sopra. Utilizziamo Google Analytics per aiutarci a capire come i nostri clienti utilizzano il Sito.",
        "privacy.h4": "4. Elaborazione Locale",
        "privacy.c4": "<strong>Importante:</strong> Quando utilizzi il nostro Scanner di Codici QR, l'elaborazione delle immagini avviene localmente nel tuo browser utilizzando la tecnologia WebAssembly. Non carichiamo le tue immagini sui nostri server per l'elaborazione. Questo garantisce che i tuoi dati rimangano privati e sicuri sul tuo dispositivo.",
        "privacy.h5": "5. Contattaci",
        "privacy.c5": "Per ulteriori informazioni sulle nostre pratiche sulla privacy, se hai domande o se desideri presentare un reclamo, contattaci via e-mail all'indirizzo <a href='mailto:support@scanqr.org'>support@scanqr.org</a>.",

        "terms.title": "Termini di Servizio",
        "terms.lastUpdated": "Ultimo aggiornamento: 14 maggio 2026",
        "terms.intro": "Si prega di leggere attentamente questi Termini di Servizio prima di accedere o utilizzare il nostro sito web.",
        "terms.h1": "1. Panoramica",
        "terms.c1": "Questo sito web è gestito da ScanQR. In tutto il sito, i termini “noi”, “ci” e “nostro” si riferiscono a ScanQR. ScanQR offre questo sito web, incluse tutte le informazioni, gli strumenti e i servizi disponibili da questo sito a te, l'utente, a condizione che tu accetti tutti i termini, le condizioni, le politiche e gli avvisi qui riportati.",
        "terms.h2": "2. Condizioni Generali",
        "terms.c2a": "Ci riserviamo il diritto di rifiutare il servizio a chiunque per qualsiasi motivo in qualsiasi momento.",
        "terms.c2b": "Comprendi che i tuoi contenuti (escluse le informazioni sulla carta di credito), possono essere trasferiti non crittografati e comportare (a) trasmissioni su varie reti; e (b) modifiche per conformarsi e adattarsi ai requisiti tecnici delle reti o dei dispositivi di connessione.",
        "terms.h3": "3. Accuratezza, Completezza e Tempestività delle Informazioni",
        "terms.c3": "Non siamo responsabili se le informazioni rese disponibili su questo sito non sono accurate, complete o aggiornate. Il materiale su questo sito è fornito solo a scopo informativo generale.",
        "terms.h4": "4. Modifiche al Servizio",
        "terms.c4": "Ci riserviamo il diritto in qualsiasi momento di modificare o interrompere il Servizio (o qualsiasi parte o contenuto dello stesso) senza preavviso in qualsiasi momento.",
        "terms.h5": "5. Informazioni di Contatto",
        "terms.c5": "Le domande sui Termini di Servizio devono essere inviate a support@scanqr.org.",

        "privacy.firstTitle": "Privacy Prima di Tutto",
        "privacy.promise": "I tuoi dati rimangono sul tuo dispositivo.",
        "privacy.description": "A differenza di altri scanner, elaboriamo tutto localmente nel tuo browser con WebAssembly.",
        "privacy.readPolicy": "Leggi Privacy Policy",

        // Why ScanQR
        "whyScanQR.title": "Perché ScanQR?",
        "whyScanQR.secure": "Sicuro",
        "whyScanQR.secureDesc": "Nessuna conservazione dati.",
        "whyScanQR.free": "Sempre Gratis",
        "whyScanQR.freeDesc": "Nessun abbonamento, nessun costo nascosto.",
        "whyScanQR.fast": "Istantaneo",
        "whyScanQR.fastDesc": "Decodifica istantanea sul tuo dispositivo.",

        // Generator Tabs
        "gen.wifi": "WiFi",
        "gen.phone": "Telefono",
        "gen.location": "Posizione",
        "gen.email": "Email",
        "gen.text": "Testo",
        "gen.link": "Link",
        "gen.websiteURL": "Sito Web",

        // Why Use Image Scanner
        "why.title": "Perché usare uno scanner di immagini?",
        "why.phoneScreenshots": "Scansiona screenshot",
        "why.noSecondDevice": "Nessun secondo dispositivo necessario",
        "why.socialMedia": "Leggi QR code dai social",
        "why.howWorks": "Come funziona",
        "why.howWorksDesc": "Il nostro motore legge i codici QR direttamente nel tuo browser.",

        // QR Code Types
        "types.title": "Tipi supportati",
        "types.subtitle": "Supportiamo URL, Testo, WiFi, vCard e altro.",
        "types.wifi": "Codice QR WiFi",
        "types.wifiDesc": "Connetti senza password.",
        "types.location": "Codice QR Posizione",
        "types.locationDesc": "Apri coordinate su Maps.",
        "types.vcard": "Codice QR Contatto",
        "types.vcardDesc": "Salva contatti con una scansione.",

        // Placeholders & Buttons
        "scan.scannedResult": "Risultato Scansionato",
        "scan.resultPlaceholder": "...Il risultato apparirà qui",
        "webcam.cameraFeedPlaceholder": "Feed fotocamera qui",
        "webcam.resultPlaceholder": "...Risultato webcam",
        "btn.copy": "Copia",
        "btn.createQR": "→ Crea QR",

        // Stats
        "stats.latency": "Latenza",
        "stats.scansDaily": "Scansioni Giornaliere"
    },

    // ==================== POLISH ====================
    pl: {
        "currentLang": "Polski",

        "nav.scanner": "Skaner",
        "nav.generator": "Generator",
        "nav.about": "O nas",
        "webcam.title": "Skaner Kamerą",
        "webcam.cameraFeed": "Podgląd kamery tutaj",
        "webcam.openCamera": "Uruchom kamerę",

        "about.title": "O nas",
        "nav.contact": "Kontakt",

        "contact.name": "Imię",
        "contact.email": "Email",
        "contact.title": "Skontaktuj się z nami",
        "contact.subtitle": "Masz pytania lub opinie? Chcielibyśmy usłyszeć od Ciebie.",
        "contact.subject": "Temat",
        "contact.message": "Wiadomość",
        "contact.send": "Wyślij wiadomość",
        "contact.namePlaceholder": "Jan Kowalski",
        "contact.emailPlaceholder": "jan@przyklad.pl",
        "contact.subjectPlaceholder": "Jak możemy pomóc?",
        "contact.messagePlaceholder": "Twoja wiadomość tutaj...",

        "hero.title": "Skaner Kodów QR Online",
        "hero.subtitle": "Najbardziej zaawansowany skaner kodów QR w sieci.",
        "hero.webcam": "Użyj kamery",
        "hero.generateQR": "Generuj QR",

        "scan.title": "Skanuj z obrazu",
        "scan.copyResults": "Kopiuj",

        "webcam.title": "Skaner Kamerą",
        "webcam.cameraFeed": "Podgląd kamery tutaj",
        "webcam.openCamera": "Uruchom kamerę",

        "about.title": "O nas",
        "about.subtitle": "Tworzymy najbardziej dostępne i bezpieczne narzędzia QR.",

        "generator.title": "Generator Kodów QR",
        "generator.generate": "Generuj QR",
        "generator.download": "Pobierz",

        "footer.copyright": "© 2026 ScanQR Premium.",
        "footer.privacy": "Prywatność",
        "footer.terms": "Regulamin",

        // FAQ
        "faq.title": "Często Zadawane Pytania",
        "faq.q1": "Jak zeskanować kod QR online?",
        "faq.a1": "Możesz zeskanować na dwa sposoby: Prześlij obraz lub użyj kamery.",
        "faq.q2": "Czy moje dane są prywatne?",
        "faq.a2": "Tak, absolutnie. Twoje obrazy nigdy nie są przesyłane na nasze serwery.",
        "faq.q3": "Jakie typy kodów QR mogę skanować?",
        "faq.a3": "Obsługujemy URL, tekst, WiFi, vCard i więcej.",
        "faq.q4": "Czy to jest darmowe?",
        "faq.a4": "Tak! ScanQR jest w 100% darmowy.",
        "faq.q5": "Czy działa na telefonie?",
        "faq.a5": "Tak, jest w pełni responsywny.",
        "faq.q6": "Dlaczego mój QR nie skanuje?",
        "faq.a6": "Upewnij się, że obraz jest wyraźny i dobrze oświetlony.",

        // Privacy Section
        // WiFi Scanner
        "wifi.title": "Skaner WiFi",
        "wifi.subtitle": "Prześlij kod QR, aby odkryć hasło.",
        "wifi.upload": "Prześlij QR",
        "wifi.browse": "Kliknij, aby przeglądać",
        "wifi.formats": "Obsługiwane: JPG, PNG, WEBP",
        "wifi.details": "Szczegóły sieci",
        "wifi.ssid": "Nazwa sieci (SSID)",
        "wifi.password": "Hasło",
        "wifi.security": "Zabezpieczenia",
        "wifi.hidden": "Ukryta",
        "wifi.privacy": "Przetwarzanie bezpieczne: Lokalne (w przeglądarce). Twoje hasło nigdy nie jest wysyłane.",

        // Mobile App
        "mobile.tag": "MOBILNE I WEB",
        "mobile.title": "Skanuj wszędzie.",
        "mobile.subtitle": "Szybko i bezpiecznie.",
        "mobile.description": "Ta sama potężna technologia skanowania teraz jako natywna aplikacja na Androida.",
        "mobile.version": "Wersja 1.1.1 Dostępna",
        "mobile.download": "Pobierz APK",
        "mobile.dev": "W budowie",
        "mobile.comingSoon": "Wkrótce",
        "mobile.webapp": "Aplikacja Web",
        "mobile.noinstall": "Bez instalacji",
        "mobile.launch": "Uruchom Skaner Web",
        "mobile.languages": "Obsługiwane Języki",

        // Privacy & Terms Pages
        "privacy.title": "Polityka Prywatności",
        "privacy.lastUpdated": "Ostatnia aktualizacja: 14 maja 2026",
        "privacy.p1": "Twoja prywatność jest dla nas niezwykle ważna.",
        "privacy.p2": "Niniejsza Polityka Prywatności opisuje, w jaki sposób Twoje dane osobowe są gromadzone, wykorzystywane i udostępniane, gdy odwiedzasz lub korzystasz z https://scanqr.org („Witryna”).",
        "privacy.h1": "1. Dane Osobowe, które Gromadzimy",
        "privacy.c1": "Kiedy odwiedzasz Witrynę, automatycznie zbieramy określone informacje o Twoim urządzeniu, w tym informacje o Twojej przeglądarce internetowej, adresie IP, strefie czasowej i niektórych plikach cookie zainstalowanych na Twoim urządzeniu.",
        "privacy.h2": "2. Jak Wykorzystujemy Twoje Dane Osobowe?",
        "privacy.c2": "Wykorzystujemy zebrane Informacje o Urządzeniu, aby pomóc nam w monitorowaniu potencjalnego ryzyka i oszustw (w szczególności Twojego adresu IP), a ogólniej w celu ulepszania i optymalizacji naszej Witryny.",
        "privacy.h3": "3. Udostępnianie Twoich Danych Osobowych",
        "privacy.c3": "Udostępniamy Twoje Dane Osobowe stronom trzecim, aby pomóc nam w korzystaniu z Twoich Danych Osobowych, jak opisano powyżej. Używamy Google Analytics, aby pomóc nam zrozumieć, w jaki sposób nasi klienci korzystają z Witryny.",
        "privacy.h4": "4. Przetwarzanie Lokalne",
        "privacy.c4": "<strong>Ważne:</strong> Kiedy korzystasz z naszego Skanera Kodów QR, przetwarzanie obrazu odbywa się lokalnie w Twojej przeglądarce przy użyciu technologii WebAssembly. Nie przesyłamy Twoich obrazów na nasze serwery w celu przetworzenia. Gwarantuje to, że Twoje dane pozostają prywatne i bezpieczne na Twoim własnym urządzeniu.",
        "privacy.h5": "5. Skontaktuj się z Nami",
        "privacy.c5": "Aby uzyskać więcej informacji o naszych praktykach dotyczących prywatności, jeśli masz pytania lub chcesz złożyć skargę, skontaktuj się z nami pod adresem e-mail <a href='mailto:support@scanqr.org'>support@scanqr.org</a>.",

        "terms.title": "Warunki Usługi",
        "terms.lastUpdated": "Ostatnia aktualizacja: 14 maja 2026",
        "terms.intro": "Prosimy o dokładne zapoznanie się z niniejszymi Warunkami Usługi przed uzyskaniem dostępu do naszej witryny internetowej lub korzystaniem z niej.",
        "terms.h1": "1. Przegląd",
        "terms.c1": "Ta strona jest obsługiwana przez ScanQR. Na całej stronie terminy „my”, „nas” i „nasz” odnoszą się do ScanQR. ScanQR oferuje tę stronę internetową, w tym wszystkie informacje, narzędzia i usługi dostępne na tej stronie dla Ciebie, użytkownika, pod warunkiem zaakceptowania wszystkich warunków, zasad i powiadomień tutaj zawartych.",
        "terms.h2": "2. Warunki Ogólne",
        "terms.c2a": "Zastrzegamy sobie prawo do odmowy świadczenia usług każdemu z dowolnego powodu w dowolnym momencie.",
        "terms.c2b": "Rozumiesz, że Twoje treści (z wyłączeniem informacji o karcie kredytowej), mogą być przesyłane w formie niezaszyfrowanej i obejmować (a) transmisje w różnych sieciach; oraz (b) zmiany w celu dostosowania się do wymagań technicznych łączących się sieci lub urządzeń.",
        "terms.h3": "3. Dokładność, Kompletność i Aktualność Informacji",
        "terms.c3": "Nie ponosimy odpowiedzialności, jeśli informacje udostępnione na tej stronie nie są dokładne, kompletne lub aktualne. Materiały na tej stronie są dostarczane wyłącznie w celach informacyjnych.",
        "terms.h4": "4. Modyfikacje Usługi",
        "terms.c4": "Zastrzegamy sobie prawo do modyfikowania lub zaprzestania świadczenia Usługi (lub jakiejkolwiek jej części lub treści) bez powiadomienia w dowolnym momencie.",
        "terms.h5": "5. Informacje Kontaktowe",
        "terms.c5": "Pytania dotyczące Warunków Usługi należy kierować do nas na adres support@scanqr.org.",

        "privacy.firstTitle": "Prywatność przede wszystkim",
        "privacy.promise": "Twoje dane pozostają na twoim urządzeniu.",
        "privacy.description": "Przetwarzamy wszystko lokalnie w przeglądarce za pomocą WebAssembly.",
        "privacy.readPolicy": "Przeczytaj Politykę Prywatności",

        // Why ScanQR
        "whyScanQR.title": "Dlaczego ScanQR?",
        "whyScanQR.secure": "Bezpieczny",
        "whyScanQR.secureDesc": "Brak przechowywania danych.",
        "whyScanQR.free": "Zawsze Darmowy",
        "whyScanQR.freeDesc": "Bez subskrypcji, bez ukrytych opłat.",
        "whyScanQR.fast": "Błyskawiczny",
        "whyScanQR.fastDesc": "Natychmiastowe dekodowanie na twoim urządzeniu.",

        // Generator Tabs
        "gen.wifi": "WiFi",
        "gen.phone": "Telefon",
        "gen.location": "Lokalizacja",
        "gen.email": "Email",
        "gen.text": "Tekst",
        "gen.link": "Link",
        "gen.websiteURL": "Strona WWW",

        // Why Use Image Scanner
        "why.title": "Dlaczego skaner obrazów?",
        "why.phoneScreenshots": "Skanuj zrzuty ekranu",
        "why.noSecondDevice": "Nie potrzebujesz drugiego urządzenia",
        "why.socialMedia": "Czytaj kody QR z social media",
        "why.howWorks": "Jak to działa",
        "why.howWorksDesc": "Nasz silnik czyta kody QR bezpośrednio w przeglądarce.",

        // QR Code Types
        "types.title": "Obsługiwane typy",
        "types.subtitle": "Obsługujemy URL, Tekst, WiFi, vCard i inne.",
        "types.wifi": "Kod QR WiFi",
        "types.wifiDesc": "Połącz bez wpisywania hasła.",
        "types.location": "Kod QR Lokalizacji",
        "types.locationDesc": "Otwórz współrzędne w Mapach.",
        "types.vcard": "Kod QR Kontaktu",
        "types.vcardDesc": "Zapisz kontakty jednym skanem.",

        // Placeholders & Buttons
        "scan.scannedResult": "Zeskanowany Wynik",
        "scan.resultPlaceholder": "...Wynik pojawi się tutaj",
        "webcam.cameraFeedPlaceholder": "Podgląd kamery tutaj",
        "webcam.resultPlaceholder": "...Wynik z kamery",
        "btn.copy": "Kopiuj",
        "btn.createQR": "→ Utwórz QR",

        // Stats
        "stats.latency": "Opóźnienie",
        "stats.scansDaily": "Skanów Dziennie"
    },

    // ==================== PORTUGUESE ====================
    pt: {
        "currentLang": "Português",

        "nav.scanner": "Scanner",
        "nav.generator": "Gerador",
        "nav.about": "Sobre",
        "webcam.title": "Scanner de Webcam",
        "webcam.cameraFeed": "Câmera aparecerá aqui",
        "webcam.openCamera": "Iniciar Câmera",

        "about.title": "Sobre",
        "nav.contact": "Contato",

        "contact.name": "Nome",
        "contact.email": "Email",
        "contact.title": "Entre em contato",
        "contact.subtitle": "Tem alguma dúvida ou feedback? Adoraríamos ouvir de você.",
        "contact.subject": "Assunto",
        "contact.message": "Mensagem",
        "contact.send": "Enviar Mensagem",
        "contact.namePlaceholder": "João Silva",
        "contact.emailPlaceholder": "joao@exemplo.com",
        "contact.subjectPlaceholder": "Como podemos ajudar?",
        "contact.messagePlaceholder": "Sua mensagem aqui...",

        "hero.title": "Scanner de Código QR Online",
        "hero.subtitle": "O scanner de códigos QR mais avançado da web.",
        "hero.webcam": "Usar Webcam",
        "hero.generateQR": "Gerar QR",

        "scan.title": "Escanear de Imagem",
        "scan.copyResults": "Copiar",

        "webcam.title": "Scanner de Webcam",
        "webcam.cameraFeed": "Câmera aparecerá aqui",
        "webcam.openCamera": "Iniciar Câmera",

        "about.title": "Sobre Nós",
        "about.subtitle": "Estamos construindo as ferramentas QR mais acessíveis e seguras.",

        "generator.title": "Gerador de Código QR",
        "generator.generate": "Gerar QR",
        "generator.download": "Baixar",

        "footer.copyright": "© 2026 ScanQR Premium.",
        "footer.privacy": "Privacidade",
        "footer.terms": "Termos",

        // FAQ
        "faq.title": "Perguntas Frequentes",
        "faq.q1": "Como escaneio um código QR online?",
        "faq.a1": "Você pode escanear de duas formas: Enviar imagem ou usar câmera.",
        "faq.q2": "Meus dados são privados?",
        "faq.a2": "Sim, absolutamente. Suas imagens nunca são enviadas para nossos servidores.",
        "faq.q3": "Que tipos de QR posso escanear?",
        "faq.a3": "Suportamos URL, texto, WiFi, vCard e mais.",
        "faq.q4": "É gratuito?",
        "faq.a4": "Sim! ScanQR é 100% gratuito.",
        "faq.q5": "Funciona no celular?",
        "faq.a5": "Sim, é totalmente responsivo.",
        "faq.q6": "Por que meu QR não escaneia?",
        "faq.a6": "Certifique-se de que a imagem esteja clara e bem iluminada.",

        // Privacy Section
        // WiFi Scanner
        "wifi.title": "Scanner WiFi",
        "wifi.subtitle": "Envie um QR Code para ver a senha.",
        "wifi.upload": "Enviar QR",
        "wifi.browse": "Clique para navegar",
        "wifi.formats": "Suporta JPG, PNG, WEBP",
        "wifi.details": "Detalhes da Rede",
        "wifi.ssid": "Nome da Rede (SSID)",
        "wifi.password": "Senha",
        "wifi.security": "Segurança",
        "wifi.hidden": "Oculto",
        "wifi.privacy": "Processamento seguro: Local (no navegador). Sua senha nunca é enviada.",

        // Mobile App
        "mobile.tag": "MÓVEL E WEB",
        "mobile.title": "Escaneie em qualquer lugar.",
        "mobile.subtitle": "Rápido e Seguro.",
        "mobile.description": "A mesma tecnologia poderosa de escaneamento agora em app nativo para Android.",
        "mobile.version": "Versão 1.1.1 Disponível",
        "mobile.download": "Baixar APK",
        "mobile.dev": "Em Desenvolvimento",
        "mobile.comingSoon": "Em breve",
        "mobile.webapp": "App Web",
        "mobile.noinstall": "Sem instalação",
        "mobile.launch": "Iniciar Scanner Web",
        "mobile.languages": "Idiomas Suportados",

        // Privacy & Terms Pages
        "privacy.title": "Política de Privacidade",
        "privacy.lastUpdated": "Última atualização: 14 de maio de 2026",
        "privacy.p1": "Sua privacidade é extremamente importante para nós.",
        "privacy.p2": "Esta Política de Privacidade descreve como suas informações pessoais são coletadas, usadas e compartilhadas quando você visita ou utiliza https://scanqr.org (o “Site”).",
        "privacy.h1": "1. Informações Pessoais que Coletamos",
        "privacy.c1": "Quando você visita o Site, coletamos automaticamente certas informações sobre seu dispositivo, incluindo informações sobre seu navegador da web, endereço IP, fuso horário e alguns dos cookies instalados em seu dispositivo.",
        "privacy.h2": "2. Como Usamos Suas Informações Pessoais?",
        "privacy.c2": "Usamos as Informações do Dispositivo que coletamos para nos ajudar a identificar possíveis riscos e fraudes (em particular, seu endereço IP) e, de forma mais geral, para melhorar e otimizar nosso Site.",
        "privacy.h3": "3. Compartilhamento de Suas Informações Pessoais",
        "privacy.c3": "Compartilhamos suas Informações Pessoais com terceiros para nos ajudar a usar suas Informações Pessoais, conforme descrito acima. Usamos o Google Analytics para nos ajudar a entender como nossos clientes usam o Site.",
        "privacy.h4": "4. Processamento Local",
        "privacy.c4": "<strong>Importante:</strong> Quando você usa nosso Scanner de Código QR, o processamento de imagem acontece localmente em seu navegador usando a tecnologia WebAssembly. Não enviamos suas imagens para nossos servidores para processamento. Isso garante que seus dados permaneçam privados e seguros em seu próprio dispositivo.",
        "privacy.h5": "5. Fale Conosco",
        "privacy.c5": "Para mais informações sobre nossas práticas de privacidade, se você tiver dúvidas ou se quiser fazer uma reclamação, entre em contato conosco por e-mail em <a href='mailto:support@scanqr.org'>support@scanqr.org</a>.",

        "terms.title": "Termos de Serviço",
        "terms.lastUpdated": "Última atualização: 14 de maio de 2026",
        "terms.intro": "Por favor, leia estes Termos de Serviço cuidadosamente antes de acessar ou usar nosso site.",
        "terms.h1": "1. Visão Geral",
        "terms.c1": "Este site é operado pela ScanQR. Em todo o site, os termos “nós”, “nos” e “nosso” referem-se à ScanQR. A ScanQR oferece este site, incluindo todas as informações, ferramentas e serviços disponíveis neste site para você, o usuário, condicionado à sua aceitação de todos os termos, condições, políticas e avisos aqui estabelecidos.",
        "terms.h2": "2. Condições Gerais",
        "terms.c2a": "Reservamo-nos o direito de recusar o serviço a qualquer pessoa por qualquer motivo a qualquer momento.",
        "terms.c2b": "Você entende que seu conteúdo (não incluindo informações de cartão de crédito), pode ser transferido sem criptografia e envolver (a) transmissões por várias redes; e (b) alterações para se conformar e se adaptar aos requisitos técnicos de redes ou dispositivos de conexão.",
        "terms.h3": "3. Precisão, Integridade e Atualidade das Informações",
        "terms.c3": "Não somos responsáveis se as informações disponibilizadas neste site não forem precisas, completas ou atuais. O material neste site é fornecido apenas para informação geral.",
        "terms.h4": "4. Modificações no Serviço",
        "terms.c4": "Reservamo-nos o direito de a qualquer momento modificar ou descontinuar o Serviço (ou qualquer parte ou conteúdo dele) sem aviso prévio a qualquer momento.",
        "terms.h5": "5. Informações de Contato",
        "terms.c5": "Perguntas sobre os Termos de Serviço devem ser enviadas para nós em support@scanqr.org.",

        "privacy.firstTitle": "Privacidade em Primeiro",
        "privacy.promise": "Seus dados permanecem no seu dispositivo.",
        "privacy.description": "Processamos tudo localmente no seu navegador usando WebAssembly.",
        "privacy.readPolicy": "Ler Política de Privacidade",

        // Why ScanQR
        "whyScanQR.title": "Por que ScanQR?",
        "whyScanQR.secure": "Seguro",
        "whyScanQR.secureDesc": "Zero retenção de dados.",
        "whyScanQR.free": "Sempre Grátis",
        "whyScanQR.freeDesc": "Sem assinaturas, sem taxas ocultas.",
        "whyScanQR.fast": "Rápido",
        "whyScanQR.fastDesc": "Decodificação instantânea no seu dispositivo.",

        // Generator Tabs
        "gen.wifi": "WiFi",
        "gen.phone": "Telefone",
        "gen.location": "Local",
        "gen.email": "Email",
        "gen.text": "Texto",
        "gen.link": "Link",
        "gen.websiteURL": "Site",

        // Why Use Image Scanner
        "why.title": "Por que usar scanner de imagem?",
        "why.phoneScreenshots": "Escanear capturas de tela",
        "why.noSecondDevice": "Não precisa de outro dispositivo",
        "why.socialMedia": "Ler QRs de redes sociais",
        "why.howWorks": "Como funciona",
        "why.howWorksDesc": "Nosso motor lê códigos QR diretamente no seu navegador.",

        // QR Code Types
        "types.title": "Tipos suportados",
        "types.subtitle": "Suportamos URL, Texto, WiFi, vCard e mais.",
        "types.wifi": "Código QR WiFi",
        "types.wifiDesc": "Conecte sem digitar senhas.",
        "types.location": "Código QR Local",
        "types.locationDesc": "Abrir coordenadas no Maps.",
        "types.vcard": "Código QR Contato",
        "types.vcardDesc": "Salvar contatos com um scan.",

        // Placeholders & Buttons
        "scan.scannedResult": "Resultado Escaneado",
        "scan.resultPlaceholder": "...O resultado aparecerá aqui",
        "webcam.cameraFeedPlaceholder": "Câmera aparecerá aqui",
        "webcam.resultPlaceholder": "...Resultado da webcam",
        "btn.copy": "Copiar",
        "btn.createQR": "→ Criar QR",

        // Stats
        "stats.latency": "Latência",
        "stats.scansDaily": "Scans Diários"
    },

    // ==================== TURKISH ====================
    tr: {
        "currentLang": "Türkçe",

        "nav.scanner": "Tarayıcı",
        "nav.generator": "Oluşturucu",
        "nav.about": "Hakkında",
        "webcam.title": "Webcam Tarayıcı",
        "webcam.cameraFeed": "Kamera görüntüsü burada",
        "webcam.openCamera": "Kamerayı Başlat",

        "about.title": "Hakkında",
        "nav.contact": "İletişim",

        "contact.name": "İsim",
        "contact.email": "E-posta",
        "contact.title": "Bize Ulaşın",
        "contact.subtitle": "Sorunuz veya geri bildiriminiz mi var? Sizden duymak isteriz.",
        "contact.subject": "Konu",
        "contact.message": "Mesaj",
        "contact.send": "Mesaj Gönder",
        "contact.namePlaceholder": "Ahmet Yılmaz",
        "contact.emailPlaceholder": "ahmet@ornek.com",
        "contact.subjectPlaceholder": "Nasıl yardımcı olabiliriz?",
        "contact.messagePlaceholder": "Mesajınız burada...",

        "hero.title": "Çevrimiçi QR Kod Tarayıcı",
        "hero.subtitle": "Web'deki en gelişmiş QR kod tarayıcı.",
        "hero.webcam": "Webcam Kullan",
        "hero.generateQR": "QR Oluştur",

        "scan.title": "Görüntüden Tara",
        "scan.copyResults": "Kopyala",

        "webcam.title": "Webcam Tarayıcı",
        "webcam.cameraFeed": "Kamera görüntüsü burada",
        "webcam.openCamera": "Kamerayı Başlat",

        "about.title": "Hakkımızda",
        "about.subtitle": "Dünyanın en erişilebilir ve güvenli QR araçlarını yapıyoruz.",

        "generator.title": "QR Kod Oluşturucu",
        "generator.generate": "QR Oluştur",
        "generator.download": "İndir",

        "footer.copyright": "© 2026 ScanQR Premium.",
        "footer.privacy": "Gizlilik",
        "footer.terms": "Şartlar",

        // FAQ
        "faq.title": "Sıkça Sorulan Sorular",
        "faq.q1": "Online QR kod nasıl taratılır?",
        "faq.a1": "İki şekilde tarayabilirsiniz: Resim yükleyerek veya kamera kullanarak.",
        "faq.q2": "Verilerim gizli mi?",
        "faq.a2": "Evet, kesinlikle. Resimleriniz asla sunucularımıza yüklenmez.",
        "faq.q3": "Hangi QR tiplerini tarayabilirim?",
        "faq.a3": "URL, metin, WiFi, vCard ve daha fazlasını destekliyoruz.",
        "faq.q4": "Ücretsiz mi?",
        "faq.a4": "Evet! ScanQR %100 ücretsizdir.",
        "faq.q5": "Mobilde çalışır mı?",
        "faq.a5": "Evet, tamamen mobil uyumludur.",
        "faq.q6": "Neden QR kodum taranmıyor?",
        "faq.a6": "Resmin net ve iyi aydınlatılmış olduğundan emin olun.",

        // Privacy Section
        // WiFi Scanner
        "wifi.title": "WiFi Tarayıcı",
        "wifi.subtitle": "Şifreyi görmek için bir QR kodu yükleyin.",
        "wifi.upload": "QR Yükle",
        "wifi.browse": "Göz atmak için tıkla",
        "wifi.formats": "JPG, PNG, WEBP desteklenir",
        "wifi.details": "Ağ Detayları",
        "wifi.ssid": "Ağ Adı (SSID)",
        "wifi.password": "Şifre",
        "wifi.security": "Güvenlik",
        "wifi.hidden": "Gizli",
        "wifi.privacy": "Güvenli İşlem: Yerel (tarayıcıda). Şifreniz asla yüklenmez.",

        // Mobile App
        "mobile.tag": "MOBİL VE WEB",
        "mobile.title": "Her yerde tara.",
        "mobile.subtitle": "Hızlı ve Güvenli.",
        "mobile.description": "Web aracımızdaki aynı güçlü tarama teknolojisi şimdi Android için yerel uygulama olarak.",
        "mobile.version": "Sürüm 1.1.1 Mevcut",
        "mobile.download": "APK İndir",
        "mobile.dev": "Geliştiriliyor",
        "mobile.comingSoon": "Yakında",
        "mobile.webapp": "Web Uygulaması",
        "mobile.noinstall": "Kurulum gerekmez",
        "mobile.launch": "Web Tarayıcıyı Başlat",
        "mobile.languages": "Desteklenen Diller",

        // Privacy & Terms Pages
        "privacy.title": "Gizlilik Politikası",
        "privacy.lastUpdated": "Son Güncelleme: 14 Mayıs 2026",
        "privacy.p1": "Gizliliğiniz bizim için son derece önemlidir.",
        "privacy.p2": "Bu Gizlilik Politikası, https://scanqr.org ('Site') adresini ziyaret ettiğinizde veya kullandığınızda kişisel bilgilerinizin nasıl toplandığını, kullanıldığını ve paylaşıldığını açıklar.",
        "privacy.h1": "1. Topladığımız Kişisel Bilgiler",
        "privacy.c1": "Siteyi ziyaret ettiğinizde, web tarayıcınız, IP adresiniz, saat diliminiz ve cihazınızda yüklü bazı çerezler hakkında bilgiler dahil olmak üzere cihazınız hakkında belirli bilgileri otomatik olarak toplarız.",
        "privacy.h2": "2. Kişisel Bilgilerinizi Nasıl Kullanıyoruz?",
        "privacy.c2": "Topladığımız Cihaz Bilgilerini, potansiyel risk ve dolandırıcılığı (özellikle IP adresiniz) taramamıza yardımcı olmak ve daha genel olarak Sitemizi iyileştirmek ve optimize etmek için kullanıyoruz.",
        "privacy.h3": "3. Kişisel Bilgilerinizin Paylaşılması",
        "privacy.c3": "Kişisel Bilgilerinizi yukarıda açıklandığı gibi kullanmamıza yardımcı olmak için üçüncü taraflarla paylaşıyoruz. Müşterilerimizin Siteyi nasıl kullandığını anlamamıza yardımcı olması için Google Analytics kullanıyoruz.",
        "privacy.h4": "4. Yerel İşleme",
        "privacy.c4": "<strong>Önemli:</strong> QR Kod Tarayıcımızı kullandığınızda, görüntü işleme WebAssembly teknolojisi kullanılarak tarayıcınızda yerel olarak gerçekleşir. Görüntülerinizi işlemek için sunucularımıza yüklemeyiz. Bu, verilerinizin kendi cihazınızda özel ve güvenli kalmasını sağlar.",
        "privacy.h5": "5. Bizimle İletişime Geçin",
        "privacy.c5": "Gizlilik uygulamalarımız hakkında daha fazla bilgi için, sorularınız varsa veya şikayette bulunmak istiyorsanız, lütfen <a href='mailto:support@scanqr.org'>support@scanqr.org</a> adresinden e-posta yoluyla bizimle iletişime geçin.",

        "terms.title": "Hizmet Şartları",
        "terms.lastUpdated": "Son Güncelleme: 14 Mayıs 2026",
        "terms.intro": "Web sitemize erişmeden veya kullanmadan önce lütfen bu Hizmet Şartlarını dikkatlice okuyun.",
        "terms.h1": "1. Genel Bakış",
        "terms.c1": "Bu web sitesi ScanQR tarafından işletilmektedir. Site genelinde 'biz', 'bizi' ve 'bizim' terimleri ScanQR'ı ifade eder. ScanQR, burada belirtilen tüm şartları, koşulları, politikaları ve bildirimleri kabul etmeniz şartıyla, bu sitede bulunan tüm bilgiler, araçlar ve hizmetler dahil olmak üzere bu web sitesini size, kullanıcıya sunar.",
        "terms.h2": "2. Genel Koşullar",
        "terms.c2a": "Herhangi bir zamanda herhangi bir nedenle herhangi birine hizmet vermeyi reddetme hakkımızı saklı tutuyoruz.",
        "terms.c2b": "İçeriğinizin (kredi kartı bilgileri hariç), şifrelenmemiş olarak aktarılabileceğini ve (a) çeşitli ağlar üzerinden iletimleri; ve (b) bağlanan ağların veya cihazların teknik gereksinimlerine uymak ve uyum sağlamak için değişiklikleri içerebileceğini anlıyorsunuz.",
        "terms.h3": "3. Bilgilerin Doğruluğu, Tamlığı ve Güncelliği",
        "terms.c3": "Bu sitede sunulan bilgilerin doğru, tam veya güncel olmamasından sorumlu değiliz. Bu sitedeki materyaller yalnızca genel bilgi amaçlıdır.",
        "terms.h4": "4. Hizmette Değişiklikler",
        "terms.c4": "Hizmeti (veya herhangi bir parçasını veya içeriğini) herhangi bir zamanda bildirimde bulunmaksızın değiştirme veya durdurma hakkımızı saklı tutuyoruz.",
        "terms.h5": "5. İletişim Bilgileri",
        "terms.c5": "Hizmet Şartları ile ilgili sorular support@scanqr.org adresine gönderilmelidir.",

        "privacy.firstTitle": "Önce Gizlilik",
        "privacy.promise": "Verileriniz cihazınızda kalır.",
        "privacy.description": "Her şeyi tarayıcınızda yerel olarak WebAssembly ile işliyoruz.",
        "privacy.readPolicy": "Gizlilik Politikasını Oku",

        // Why ScanQR
        "whyScanQR.title": "Neden ScanQR?",
        "whyScanQR.secure": "Güvenli",
        "whyScanQR.secureDesc": "Sıfır veri tutma.",
        "whyScanQR.free": "Her Zaman Ücretsiz",
        "whyScanQR.freeDesc": "Abonelik yok, gizli ücret yok.",
        "whyScanQR.fast": "Işık Hızında",
        "whyScanQR.fastDesc": "Cihazınızda anında kod çözme.",

        // Generator Tabs
        "gen.wifi": "WiFi",
        "gen.phone": "Telefon",
        "gen.location": "Konum",
        "gen.email": "E-posta",
        "gen.text": "Metin",
        "gen.link": "Bağlantı",
        "gen.websiteURL": "Web Sitesi",

        // Why Use Image Scanner
        "why.title": "Neden resim tarayıcı?",
        "why.phoneScreenshots": "Ekran görüntülerini tara",
        "why.noSecondDevice": "İkinci cihaza gerek yok",
        "why.socialMedia": "Sosyal medya QR'larını oku",
        "why.howWorks": "Nasıl çalışır",
        "why.howWorksDesc": "Motorumuz QR kodlarını doğrudan tarayıcınızda okur.",

        // QR Code Types
        "types.title": "Desteklenen Tipler",
        "types.subtitle": "URL, Metin, WiFi, vCard ve daha fazlasını destekliyoruz.",
        "types.wifi": "WiFi QR Kodu",
        "types.wifiDesc": "Şifre girmeden bağlanın.",
        "types.location": "Konum QR Kodu",
        "types.locationDesc": "Koordinatları Haritalar'da açın.",
        "types.vcard": "Kişi vCard QR",
        "types.vcardDesc": "Kişileri tek taramayla kaydedin.",

        // Placeholders & Buttons
        "scan.scannedResult": "Taranan Sonuç",
        "scan.resultPlaceholder": "...Sonuç burada görünecek",
        "webcam.cameraFeedPlaceholder": "Kamera görüntüsü burada",
        "webcam.resultPlaceholder": "...Webcam sonucu",
        "btn.copy": "Kopyala",
        "btn.createQR": "→ QR Oluştur",

        // Stats
        "stats.latency": "Gecikme",
        "stats.scansDaily": "Günlük Tarama"
    },

    // ==================== CHINESE SIMPLIFIED ====================
    zh: {
        "currentLang": "简体中文",

        "nav.scanner": "扫描器",
        "nav.generator": "生成器",
        "nav.about": "关于我们",
        "webcam.title": "摄像头扫描器",
        "webcam.cameraFeed": "摄像头画面将显示在这里",
        "webcam.openCamera": "启动摄像头",

        "about.title": "关于我们",
        "nav.contact": "联系我们",

        "contact.name": "姓名",
        "contact.email": "邮箱",
        "contact.title": "联系我们",
        "contact.subtitle": "有问题或反馈？我们很乐意听取您的意见。",
        "contact.subject": "主题",
        "contact.message": "消息",
        "contact.send": "发送消息",
        "contact.namePlaceholder": "张三",
        "contact.emailPlaceholder": "zhangsan@example.com",
        "contact.subjectPlaceholder": "我们就如何帮助您？",
        "contact.messagePlaceholder": "在此输入您的消息...",

        "hero.title": "在线二维码扫描器",
        "hero.subtitle": "网络上最先进的二维码扫描器。",
        "hero.webcam": "使用摄像头",
        "hero.generateQR": "生成二维码",

        "scan.title": "从图像扫描",
        "scan.copyResults": "复制",
        "scan.dragDrop": "拖放二维码图片",
        "scan.orClick": "或点击浏览",
        "scan.scannedContent": "扫描内容",
        "scan.resultPlaceholder": "结果将显示在这里...",
        "scan.createQR": "创建二维码",
        "scan.clientSide": "客户端处理（安全）",

        "webcam.title": "摄像头扫描器",
        "webcam.cameraFeed": "摄像头画面将显示在这里",
        "webcam.openCamera": "启动摄像头",

        "about.title": "关于我们",
        "about.subtitle": "我们正在构建世界上最易用和最安全的二维码工具。",

        "generator.title": "二维码生成器",
        "generator.generate": "生成二维码",
        "generator.download": "下载",
        "generator.subtitle": "即时创建自定义的高级二维码。",
        "generator.yourQR": "您的二维码",
        "gen.link": "链接",
        "gen.text": "文本",
        "gen.email": "邮件",
        "gen.location": "位置",
        "gen.phone": "电话",
        "gen.wifi": "无线网络",
        "gen.plainText": "纯文本",
        "gen.websiteURL": "网址 URL",

        "footer.copyright": "© 2026 ScanQR Premium.",
        "footer.privacy": "隐私",
        "footer.terms": "条款",

        // FAQ
        // How It Works
        "how.title": "工作原理",
        "how.step1": "上传或拍摄",
        "how.step1Desc": "拖放图片或使用摄像头",
        "how.step2": "即时处理",
        "how.step2Desc": "我们的扫描器即时解码",
        "how.step3": "获取结果",
        "how.step3Desc": "复制或使用解码数据",

        "faq.title": "常见问题",
        "faq.q1": "如何在线扫描二维码？",
        "faq.a1": "您可以通过两种方式扫描：上传图片或使用摄像头。",
        "faq.q2": "我的数据私密吗？",
        "faq.a2": "是的，绝对私密。您的图片从未上传到我们的服务器。",
        "faq.q3": "我可以扫描哪些类型的二维码？",
        "faq.a3": "我们支持所有标准格式，包括网址、文本、WiFi、名片等。",
        "faq.q4": "这项服务免费吗？",
        "faq.a4": "是的！ScanQR 100% 免费。",
        "faq.q5": "可以在手机上使用吗？",
        "faq.a5": "是的，我们的扫描器完全响应式，适配所有设备。",
        "faq.q6": "为什么我的二维码无法扫描？",
        "faq.a6": "请确保图片清晰且光线充足。",

        // Privacy Section
        "privacy.firstTitle": "隐私至上",
        "privacy.promise": "ScanQR 基于一个简单的承诺：<strong>您的数据保留在您的设备上。</strong>",
        "privacy.description": "与其他将您的图像上传到云服务器进行处理的扫描器不同，我们使用先进的 WebAssembly 技术在您的浏览器中本地处理所有内容。这使其更快且无限安全。",
        "privacy.readPolicy": "阅读隐私政策",

        // Why ScanQR
        "whyScanQR.title": "为什么选择 ScanQR？",
        "whyScanQR.secure": "安全",
        "whyScanQR.secureDesc": "零数据保留。一旦关闭标签页，您的会话数据将永远消失。",
        "whyScanQR.free": "永远免费",
        "whyScanQR.freeDesc": "无订阅，无隐藏费用。每个人都可以使用的强大工具。",
        "whyScanQR.fast": "闪电般快速",
        "whyScanQR.fastDesc": "利用设备的本机处理能力进行即时解码。无网络延迟。",

        // Privacy Section
        // WiFi Scanner
        "wifi.title": "WiFi 扫描器",
        "wifi.subtitle": "上传 WiFi 二维码以显示密码。",
        "wifi.upload": "上传二维码",
        "wifi.browse": "点击浏览",
        "wifi.formats": "支持 JPG, PNG, WEBP",
        "wifi.details": "网络详情",
        "wifi.ssid": "网络名称 (SSID)",
        "wifi.password": "密码",
        "wifi.security": "安全",
        "wifi.hidden": "隐藏",
        "wifi.privacy": "安全处理：本地（浏览器内）。您的密码从未上传。",

        // Mobile App
        "mobile.tag": "移动端 & 网页",
        "mobile.title": "随时随地扫描。",
        "mobile.subtitle": "快速 & 安全。",
        "mobile.description": "我们在网页工具中使用的相同强大扫描技术现已作为原生 Android 应用程序提供。",
        "mobile.version": "版本 1.1.1 可用",
        "mobile.download": "下载 APK",
        "mobile.dev": "开发中",
        "mobile.comingSoon": "即将推出",
        "mobile.webapp": "网页应用",
        "mobile.noinstall": "无需安装",
        "mobile.launch": "启动网页扫描器",
        "mobile.languages": "支持语言",

        // Privacy & Terms Pages
        "privacy.title": "隐私政策",
        "privacy.lastUpdated": "最后更新：2026年5月14日",
        "privacy.p1": "您的隐私对我们至关重要。",
        "privacy.p2": "本隐私政策描述了当您访问或使用 https://scanqr.org（“网站”）时，我们如何收集、使用和共享您的个人信息。",
        "privacy.h1": "1. 我们收集的个人信息",
        "privacy.c1": "当您访问本网站时，我们会自动收集有关您设备的某些信息，包括有关您的网络浏览器、IP 地址、时区以及安装在您设备上的一些 cookie 的信息。",
        "privacy.h2": "2. 我们如何使用您的个人信息？",
        "privacy.c2": "我们使用收集到的设备信息来帮助我们要筛选潜在的风险和欺诈行为（特别是您的 IP 地址），并更广泛地用于改进和优化我们的网站。",
        "privacy.h3": "3. 共享您的个人信息",
        "privacy.c3": "我们与第三方共享您的个人信息，以帮助我们使用您的个人信息，如上所述。我们使用 Google Analytics 来帮助我们了解客户如何使用本网站。",
        "privacy.h4": "4. 本地处理",
        "privacy.c4": "<strong>重要提示：</strong>当您使用我们的二维码扫描器时，图像处理通过 WebAssembly 技术在您的浏览器中本地进行。我们不会将您的图像上传到我们的服务器进行处理。这确保了您的数据在您自己的设备上保持私密和安全。",
        "privacy.h5": "5. 联系我们",
        "privacy.c5": "有关我们隐私惯例的更多信息，如果您有疑问，或者如果您想提出投诉，请通过电子邮件联系我们：<a href='mailto:support@scanqr.org'>support@scanqr.org</a>。",

        "terms.title": "服务条款",
        "terms.lastUpdated": "最后更新：2026年5月14日",
        "terms.intro": "在访问或使用我们的网站之前，请仔细阅读这些服务条款。",
        "terms.h1": "1. 概述",
        "terms.c1": "本网站由 ScanQR 运营。在整个网站中，“我们”、“我们的”是指 ScanQR。ScanQR 向您（用户）提供本网站，包括本网站提供的所有信息、工具和服务，前提是您接受此处所述的所有条款、条件、政策和通知。",
        "terms.h2": "2. 一般条件",
        "terms.c2a": "我们保留随时以任何理由拒绝向任何人提供服务的权利。",
        "terms.c2b": "您了解您的内容（不包括信用卡信息）可能会在未加密的情况下传输，并涉及 (a) 通过各种网络的传输；(b) 为符合和适应连接网络或设备的技术要求而进行的更改。",
        "terms.h3": "3. 信息的准确性、完整性和及时性",
        "terms.c3": "如果本网站上提供的信息不准确、不完整或不是最新的，我们概不负责。本网站上的材料仅供一般信息参考。",
        "terms.h4": "4. 服务修改",
        "terms.c4": "我们保留随时修改或中断服务（或其任何部分或内容）的权利，恕不另行通知。",
        "terms.h5": "5. 联系信息",
        "terms.c5": "有关服务条款的问题应发送至 support@scanqr.org。",

        "privacy.firstTitle": "隐私至上",
        "privacy.promise": "您的数据保留在您的设备上。",
        "privacy.description": "我们要使用 WebAssembly 在您的浏览器中本地处理所有内容。",
        "privacy.readPolicy": "阅读隐私政策",

        // Why ScanQR
        "whyScanQR.title": "为什么选择 ScanQR？",
        "whyScanQR.secure": "安全",
        "whyScanQR.secureDesc": "零数据保留。",
        "whyScanQR.free": "永久免费",
        "whyScanQR.freeDesc": "无订阅，无隐藏费用。",
        "whyScanQR.fast": "闪电般快速",
        "whyScanQR.fastDesc": "利用设备原生处理能力即时解码。",

        // Generator Tabs
        "gen.wifi": "WiFi",
        "gen.phone": "电话",
        "gen.location": "位置",
        "gen.email": "电子邮件",
        "gen.text": "文本",
        "gen.link": "链接",
        "gen.websiteURL": "网站网址",

        // Why Use Image Scanner
        "why.title": "为什么要使用图片扫描仪？",
        "why.phoneScreenshots": "扫描手机截图",
        "why.noSecondDevice": "无需第二台设备",
        "why.socialMedia": "读取社交媒体二维码",
        "why.howWorks": "工作原理",
        "why.howWorksDesc": "我们的引擎直接在您的浏览器中读取二维码。",

        // QR Code Types
        "types.title": "支持的类型",
        "types.subtitle": "支持 URL、文本、WiFi、vCard 等。",
        "types.wifi": "WiFi 二维码",
        "types.wifiDesc": "无需输入密码即可连接。",
        "types.location": "位置二维码",
        "types.locationDesc": "在地图中直接打开坐标。",
        "types.vcard": "名片二维码",
        "types.vcardDesc": "一次扫描保存联系人。",

        // Placeholders & Buttons
        "scan.scannedResult": "扫描结果",
        "scan.resultPlaceholder": "...结果将显示在这里",
        "webcam.cameraFeedPlaceholder": "摄像头画面将显示在这里",
        "webcam.resultPlaceholder": "...摄像头扫描结果",
        "btn.copy": "复制",
        "btn.createQR": "→ 生成二维码",

        // Stats
        "stats.latency": "延迟",
        "stats.scansDaily": "每日扫描"
    }
};

// RTL Languages
const rtlLanguages = ['ar'];

// Initialize i18n system
const i18n = {
    currentLang: 'en',

    init() {
        const savedLang = localStorage.getItem('siteLanguage') || 'en';
        this.setLanguage(savedLang, false);
        this.setupDropdown();
    },

    setLanguage(lang, save = true) {
        if (!translations[lang]) {
            console.warn(`Language "${lang}" not found, defaulting to English.`);
            lang = 'en';
        }

        this.currentLang = lang;

        if (save) {
            localStorage.setItem('siteLanguage', lang);
        }

        // Handle RTL
        if (rtlLanguages.includes(lang)) {
            document.documentElement.setAttribute('dir', 'rtl');
            document.body.classList.add('rtl');
        } else {
            document.documentElement.setAttribute('dir', 'ltr');
            document.body.classList.remove('rtl');
        }

        this.updatePageContent();
        this.updateDropdownDisplay(lang);
    },

    t(key) {
        return translations[this.currentLang]?.[key] || translations['en']?.[key] || key;
    },

    updatePageContent() {
        // Handle regular text translations
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            const translation = this.t(key);

            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                if (el.hasAttribute('placeholder')) {
                    el.placeholder = translation;
                } else {
                    el.value = translation;
                }
            } else {
                el.innerHTML = translation;
            }
        });

        // Handle placeholder-specific translations
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            const translation = this.t(key);
            el.placeholder = translation;
        });
    },

    setupDropdown() {
        document.querySelectorAll('.lang-option').forEach(option => {
            option.addEventListener('click', (e) => {
                e.preventDefault();
                const lang = option.getAttribute('data-lang');
                this.setLanguage(lang);
            });
        });
    },

    updateDropdownDisplay(lang) {
        const currentLangSpan = document.querySelector('[data-i18n="currentLang"]');
        if (currentLangSpan) {
            currentLangSpan.textContent = this.t('currentLang');
        }
    }
};

// Auto-initialize
document.addEventListener('DOMContentLoaded', () => {
    i18n.init();
});
