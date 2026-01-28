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
        "faq.a1": "You can scan a QR code in two ways: Upload an image or use your camera.",
        "faq.q2": "Is my data private?",
        "faq.a2": "Yes, absolutely. Your images and data are never uploaded to our servers.",
        "faq.q3": "What types of QR codes can I scan?",
        "faq.a3": "Our scanner supports all standard QR code types including URLs, text, WiFi, vCard, and more.",
        "faq.q4": "Is this service free to use?",
        "faq.a4": "Yes! ScanQR is 100% free to use.",
        "faq.q5": "Does it work on mobile devices?",
        "faq.a5": "Yes, our scanner is fully responsive and works on all devices.",
        "faq.q6": "Why isn't my QR code scanning?",
        "faq.a6": "Ensure the image is clear and well-lit.",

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
        "terms.title": "Terms of Service",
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
        "faq.a1": "يمكنك مسح رمز QR بطريقتين: تحميل صورة أو استخدام الكاميرا.",
        "faq.q2": "هل بياناتي خاصة؟",
        "faq.a2": "نعم، بالتأكيد. لا يتم أبداً تحميل صورك وبياناتك إلى خوادمنا.",
        "faq.q3": "ما أنواع رموز QR التي يمكنني مسحها؟",
        "faq.a3": "يدعم الماسح جميع أنواع رموز QR بما في ذلك الروابط والنصوص والواي فاي وغيرها.",
        "faq.q4": "هل هذه الخدمة مجانية؟",
        "faq.a4": "نعم! ScanQR مجاني 100%.",
        "faq.q5": "هل يعمل على الأجهزة المحمولة؟",
        "faq.a5": "نعم، الماسح متجاوب بالكامل ويعمل على جميع الأجهزة.",
        "faq.q6": "لماذا لا يتم مسح رمز QR الخاص بي؟",
        "faq.a6": "تأكد من أن الصورة واضحة ومضاءة جيداً.",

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
        "terms.title": "شروط الخدمة",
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

        "footer.privacy": "Datenschutz",
        "footer.terms": "AGB",

        // FAQ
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

        "webcam.title": "Escáner de Webcam",
        "webcam.cameraFeed": "La cámara aparecerá aquí",
        "webcam.openCamera": "Iniciar Cámara",

        "about.title": "Sobre Nosotros",
        "contact.title": "Contáctanos",
        "contact.name": "Nombre",
        "contact.email": "Correo electrónico",
        "contact.send": "Enviar Mensaje",
        "contact.namePlaceholder": "Juan Pérez",
        "contact.emailPlaceholder": "juan@ejemplo.com",
        "contact.subjectPlaceholder": "¿Cómo podemos ayudar?",
        "contact.messagePlaceholder": "Tu mensaje aquí...",

        "generator.title": "Generador de Código QR",
        "generator.generate": "Generar QR",
        "generator.download": "Descargar",

        "footer.copyright": "© 2026 ScanQR Premium.",
        "footer.privacy": "Privacidad",
        "footer.terms": "Términos",

        // FAQ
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
        "webcam.title": "Skaner Kamerą",
        "webcam.cameraFeed": "Podgląd kamery tutaj",
        "webcam.openCamera": "Uruchom kamerę",

        "about.title": "O nas",
        "nav.contact": "Kontakt",

        "contact.name": "Imię",
        "contact.email": "Email",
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
        "webcam.title": "Scanner de Webcam",
        "webcam.cameraFeed": "Câmera aparecerá aqui",
        "webcam.openCamera": "Iniciar Câmera",

        "about.title": "Sobre",
        "nav.contact": "Contato",

        "contact.name": "Nome",
        "contact.email": "Email",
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
        "webcam.title": "Webcam Tarayıcı",
        "webcam.cameraFeed": "Kamera görüntüsü burada",
        "webcam.openCamera": "Kamerayı Başlat",

        "about.title": "Hakkında",
        "nav.contact": "İletişim",

        "contact.name": "İsim",
        "contact.email": "E-posta",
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
        "webcam.title": "摄像头扫描器",
        "webcam.cameraFeed": "摄像头画面将显示在这里",
        "webcam.openCamera": "启动摄像头",

        "about.title": "关于我们",
        "nav.contact": "联系我们",

        "contact.name": "姓名",
        "contact.email": "邮箱",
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

        "webcam.title": "摄像头扫描器",
        "webcam.cameraFeed": "摄像头画面将显示在这里",
        "webcam.openCamera": "启动摄像头",

        "about.title": "关于我们",
        "about.subtitle": "我们正在构建世界上最易用和最安全的二维码工具。",

        "generator.title": "二维码生成器",
        "generator.generate": "生成二维码",
        "generator.download": "下载",

        "footer.copyright": "© 2026 ScanQR Premium.",
        "footer.privacy": "隐私",
        "footer.terms": "条款",

        // FAQ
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
