/* ============================================================
   FEKRA — Bilingual Translation System  (AR / EN)
   ============================================================ */

(function (w) {
  var T = {
    ar: {
      'title.home':      'فكرة — وكالة إبداعية رقمية | بغداد',
      'title.about':     'من نحن — فكرة',
      'title.services':  'خدماتنا — فكرة',
      'title.portfolio': 'الأعمال — فكرة',
      'title.contact':   'تواصل — فكرة',

      'nav.home':      'الرئيسية',
      'nav.about':     'من نحن',
      'nav.services':  'خدماتنا',
      'nav.portfolio': 'الأعمال',
      'nav.contact':   'تواصل',
      'nav.cta':       'ابدأ مشروعك',
      'nav.menu':      'القائمة',

      'footer.tagline': 'وكالة إبداعية رقمية متخصصة في بناء التجارب الرقمية المتميزة.',
      'footer.address': 'بغداد — القادسية — مجاور مستشفى اليرموك',
      'footer.nav_h':   'التنقل',
      'footer.svc_h':   'الخدمات',
      'footer.svc_1':   'هوية بصرية',
      'footer.svc_2':   'محتوى إبداعي',
      'footer.svc_3':   'تجربة رقمية',
      'footer.svc_4':   'إنتاج فيديو',
      'footer.svc_5':   'استراتيجية علامة',
      'footer.copy':    '© 2025 فكرة. جميع الحقوق محفوظة.',

      'marquee.0': 'هوية بصرية',
      'marquee.1': 'تصميم مواقع',
      'marquee.2': 'محتوى إبداعي',
      'marquee.3': 'استراتيجية علامة',
      'marquee.4': 'إنتاج فيديو',
      'marquee.5': 'UI/UX',
      'marquee.6': 'موشن جرافيك',

      'home.badge':      'وكالة إبداعية رقمية — بغداد',
      'home.hero_title': 'فكرة...<br/><span class="hero-title-sub">مو للجميع</span>',
      'home.hero_sub':   'إلك إذا تعرف شتريد',
      'home.hero_desc':  'نصمم تجارب تبين من أول نظرة.<br/>نشتغل على التفاصيل اللي غيرك يتجاهلها…<br/>لأن الفرق الحقيقي هناك.',
      'home.hero_cta':   'ابدأ مشروعك',
      'home.hero_ghost': 'شوف شغلنا',
      'home.scroll':     'مرر',

      'home.ap_tag':   'من نحن',
      'home.ap_title': 'مو وكالة تقليدية.',
      'home.ap_text':  'إحنا فريق يشتغل بعقلية مختلفة — نختار مشاريعنا بعناية، ونبني كل شي كأنه إلنا.',
      'home.ap_btn':   'اقرأ المزيد',

      'home.sp_tag':      'ما نقدمه',
      'home.sp_title':    'خدماتنا',
      'home.sp_desc':     'كل خدمة مصممة حتى تخليك واضح… ومختلف.',
      'home.sp_s1_title': 'الهوية',
      'home.sp_s1_sub':   'هوية تنفهم من أول نظرة',
      'home.sp_s2_title': 'المحتوى',
      'home.sp_s2_sub':   'محتوى ينحس قبل لا ينقري',
      'home.sp_s3_title': 'التجربة الرقمية',
      'home.sp_s3_sub':   'تجربة رقمية ما تنسى',
      'home.sp_s4_title': 'الإنتاج',
      'home.sp_s4_sub':   'إنتاج بمستوى عالمي',
      'home.sp_s5_title': 'الاستراتيجية',
      'home.sp_s5_sub':   'استراتيجية تبني الفرق',
      'home.sp_btn':      'شوف الخدمات',

      'home.why_tag':    'السبب',
      'home.why_title':  'لماذا نحن',
      'home.why_desc':   'مو لأننا الأفضل…<br/>بس لان احنا ما نشتغل مثل الباقي.',
      'home.why1_title': 'نشتغل على الإحساس قبل الشكل',
      'home.why1_text':  'لأن أقوى التصاميم هي اللي تحسها قبل ما تشوفها',
      'home.why2_title': 'نركز على القيمة، مو الضجيج',
      'home.why2_text':  'كل قرار نتخذه مبني على هدف حقيقي',
      'home.why3_title': 'كل قرار محسوب',
      'home.why3_text':  'ماكو شي بالصدفة — من اللون للكلمة للخط',
      'home.why4_title': 'ما نسلم شغل "عادي"',
      'home.why4_text':  'إذا ما حسيت الفارق، نرجع نشتغل عليه من جديد',

      'home.pf_tag':   'المحفظة',
      'home.pf_title': 'الأعمال المختارة',
      'home.pf_desc':  'شغلنا يحجي بدلنا.<br/>وإذا فهمته… أنت جمهورنا.',
      'home.pf_cat':   'المشروع',
      'home.pf_p1':    'منصة عقاري',
      'home.pf_p2':    'مركز الرحمن للتدريب والتطوير المهني',
      'home.pf_p3':    'مجموعة الوطنية القابضة',
      'home.pf_btn':   'استكشف الأعمال',

      'home.cta_title': 'إذا مشروعك مهم بالنسبة إلك،<br/><span class="gradient-text">إحنا نريد نسمع عنه.</span>',
      'home.cta_sub':   'نشتغل مع أناس يعرفون شيريدون — وأنت؟',
      'home.cta_btn':   'تواصل ويانا',

      'about.label':      'من نحن',
      'about.hero_title': 'نشتغل على المشاريع<br/><span class="gradient-text">اللي تستحق تنعمل صح.</span>',
      'about.hero_text':  'نؤمن إن التفاصيل الصغيرة هي اللي تصنع الفرق الكبير.',
      'about.phil1_lbl':  'فلسفتنا',
      'about.phil1_text': 'الفخامة مو سعر..... الفخامة إحساس',
      'about.phil2_lbl':  'رؤيتنا',
      'about.phil2_text': 'نخلق تجارب تبقى… مو بس تنشاف',
      'about.val_tag':    'ما نؤمن فيه',
      'about.val_title':  'قيمنا',
      'about.val1_title': 'الوضوح',
      'about.val1_text':  'نقول اللي نقصده ونعمل اللي نقوله.ماكو تأويل ولا غموض.',
      'about.val2_title': 'الذوق',
      'about.val2_text':  'الجودة مو خيار — هي الحد الأدنى عندنا في كل قرار.',
      'about.val3_title': 'الالتزام',
      'about.val3_text':  'إذا قلنا نشتغل عليه — نشتغل عليه بالكامل. مو نص.',
      'about.val4_title': 'الاختلاف',
      'about.val4_text':  'مو مختلفين علمود نختلف — بس لأن الصح يختلف دائماً.',
      'about.cta_title':  'تعرف شتريد؟<br/><span class="gradient-text">إحنا جاهزين.</span>',
      'about.cta_sub':    'نشتغل مع أناس يعرفون شيريدون',
      'about.cta_btn':    'تواصل ويانا',

      'svc.label':      'خدماتنا',
      'svc.hero_title': 'نقدم خدمات…<br/><span class="gradient-text">بس مو بطريقة تقليدية.</span>',
      'svc.hero_text':  'كل شي مبني على فهم عميق لمشروعك.',
      'svc.s1_title':   'هوية مو بس شكل <br/><em>هوية تنفهم بدون شرح.</em>',
      'svc.s1_text':    'نبني علامات تجارية تُقرأ بنظرة واحدة. من الشعار إلى نظام الألوان إلى صوت العلامة — كل شي متناسق ومصمم ليبقى.',
      'svc.s1_tag1':    'هوية بصرية',
      'svc.s1_tag2':    'شعار',
      'svc.s1_tag3':    'نظام ألوان',
      'svc.s1_tag4':    'دليل العلامة',
      'svc.s2_title':   'نكتب ونصمم محتوى<br/><em>يخلي الناس توقف… وتكمل.</em>',
      'svc.s2_text':    'المحتوى مو مجرد كلام — هو طريقتك في التفكير أمام جمهورك. نكتب، ننتج، وننسّق رسائل تُحسّ قبل ما تُقرأ.',
      'svc.s2_tag1':    'كتابة إبداعية',
      'svc.s2_tag2':    'سوشيال ميديا',
      'svc.s2_tag3':    'تصميم جرافيك',
      'svc.s2_tag4':    'محتوى فيديو',
      'svc.s3_title':   'تجربة رقمية ناعمة،<br/><em>واضحة، ومقصودة.</em>',
      'svc.s3_text':    'مواقع وتطبيقات تُصمم بعقلية المستخدم أولاً. نجمع بين الجمال والوظيفة لنخلق تجارب رقمية تُعبّر عن علامتك.',
      'svc.s3_tag1':    'تصميم مواقع',
      'svc.s3_tag2':    'UI/UX',
      'svc.s3_tag3':    'تطوير',
      'svc.s3_tag4':    'تجربة مستخدم',
      'svc.s4_title':   'من الفكرة إلى التنفيذ —<br/><em>كل لقطة محسوبة.</em>',
      'svc.s4_text':    'فيديوهات، فوتوغرافيا، موشن جرافيك — كل شي بمعايير عالمية. لأن العين تحكم قبل العقل، وكل لقطة قرار.',
      'svc.s4_tag1':    'إنتاج فيديو',
      'svc.s4_tag2':    'تصوير',
      'svc.s4_tag3':    'موشن جرافيك',
      'svc.s4_tag4':    'مونتاج',
      'svc.s5_title':   'نرسم الطريق<br/><em>قبل ما نتحرك.</em>',
      'svc.s5_text':    'قبل ما نرسم خطاً، نفهم أين أنت وأين تريد أن تكون. استراتيجية العلامة التجارية ليست وثيقة — هي قرارات تُبنى على بيانات وفهم عميق للسوق والجمهور.',
      'svc.s5_tag1':    'استراتيجية علامة',
      'svc.s5_tag2':    'تحليل سوق',
      'svc.s5_tag3':    'تحديد جمهور',
      'svc.s5_tag4':    'خارطة طريق',
      'svc.radar1':     'تحليل السوق',
      'svc.radar2':     'تحديد الجمهور',
      'svc.radar3':     'خارطة الطريق',
      'svc.cta_title':  'عندك مشروع؟<br/><span class="gradient-text">نبدأ الحوار.</span>',
      'svc.cta_sub':    'تواصل ويانا وخبرنا عن مشروعك',
      'svc.cta_btn':    'تواصل ويانا',

      'pf.label':       'الأعمال',
      'pf.hero_title':  'أعمال مختارة',
      'pf.hero_text':   'شغلنا يحجي عنا.<br/>وإذا لكيت نفسك تفهمه… فأنت جمهورنا.',
      'pf.project':     'المشروع',
      'pf.p1':          'منصة عقاري',
      'pf.p2':          'مركز الرحمن للتدريب والتطوير المهني',
      'pf.p3':          'مجموعة الوطنية القابضة',
      'pf.p4':          'الشركة الوطنية لتكنولوجيا المعلومات',
      'pf.p5':          'معهد المعرفة الأهلي للدراسات العليا',
      'pf.p6':          'جامعة الشعب',
      'pf.p7':          'صندوق الرحمن',
      'pf.p8':          'شركة التعاون للإنشائية',
      'pf.p9':          'شركة الأويس للصناعات الغذائية',
      'pf.modal_eye':   'المشروع',
      'pf.modal_del':   'ما تم تسليمه',
      'pf.modal_close': 'إغلاق',
      'pf.cta_title':   'شغلك يستحق هذا المستوى؟<br/><span class="gradient-text">خلينا نثبت ذلك</span>',
      'pf.cta_sub':     'ابدأ مشروعك ويانا اليوم',
      'pf.cta_btn':     'ابدأ مشروعك',

      'ct.label':         'تواصل',
      'ct.hero_title':    'احچي ويانا',
     
      'ct.social_tag':    'تابعنا',
      'ct.social_title':  'تواصل معنا<br/><span class="gradient-text">على منصاتنا</span>',
      'ct.email_lbl':     'البريد الإلكتروني',
      'ct.email_btn':     'إرسال بريد',
      'ct.phone_lbl':     'رقم الهاتف',
      'ct.phone_btn':     'اتصال مباشر',
      'ct.addr_lbl':      'العنوان',
      'ct.addr_val':      'بغداد — القادسية — مجاور مستشفى اليرموك',
      'ct.map_btn':       'فتح الموقع',
      'ct.map_tag':       'موقعنا',
      'ct.map_title':     'بغداد — القادسية',
      'ct.map_address':   'مجاور مستشفى اليرموك، القادسية، بغداد، العراق',
    },

    en: {
      'title.home':      'Fekra — Digital Creative Agency | Baghdad',
      'title.about':     'About Us — Fekra',
      'title.services':  'Our Services — Fekra',
      'title.portfolio': 'Portfolio — Fekra',
      'title.contact':   'Contact — Fekra',

      'nav.home':      'Home',
      'nav.about':     'About Us',
      'nav.services':  'Services',
      'nav.portfolio': 'Portfolio',
      'nav.contact':   'Contact',
      'nav.cta':       'Start Your Project',
      'nav.menu':      'Menu',

      'footer.tagline': 'A digital creative agency specialized in building exceptional digital experiences.',
      'footer.address': 'Baghdad — Al Qadisiyah — Near Al Yarmouk Hospital',
      'footer.nav_h':   'Navigation',
      'footer.svc_h':   'Services',
      'footer.svc_1':   'Visual Identity',
      'footer.svc_2':   'Creative Content',
      'footer.svc_3':   'Digital Experience',
      'footer.svc_4':   'Video Production',
      'footer.svc_5':   'Brand Strategy',
      'footer.copy':    '© 2025 Fekra. All rights reserved.',

      'marquee.0': 'Visual Identity',
      'marquee.1': 'Web Design',
      'marquee.2': 'Creative Content',
      'marquee.3': 'Brand Strategy',
      'marquee.4': 'Video Production',
      'marquee.5': 'UI/UX',
      'marquee.6': 'Motion Graphics',

      'home.badge':      'Digital Creative Agency — Baghdad',
      'home.hero_title': 'Fekra...<br/><span class="hero-title-sub">Not For Everyone</span>',
      'home.hero_sub':   'For those who know what they want',
      'home.hero_desc':  'We craft experiences that stand out from the very first glance.<br/>We focus on the details others ignore...<br/>Because that\'s where the real difference lives.',
      'home.hero_cta':   'Start Your Project',
      'home.hero_ghost': 'View Our Work',
      'home.scroll':     'Scroll',

      'home.ap_tag':   'About Us',
      'home.ap_title': 'Not a Traditional Agency.',
      'home.ap_text':  'We are a team that thinks differently — We choose our projects carefully, and build everything as if it were our own.',
      'home.ap_btn':   'Read More',

      'home.sp_tag':      'What We Do',
      'home.sp_title':    'Our Services',
      'home.sp_desc':     'Every service is designed to make you clear… and unforgettable.',
      'home.sp_s1_title': 'Branding',
      'home.sp_s1_sub':   'Branding That Speaks Instantly',
      'home.sp_s2_title': 'Content',
      'home.sp_s2_sub':   'Content Felt Before It\'s Read',
      'home.sp_s3_title': 'Digital Experience',
      'home.sp_s3_sub':   'Digital Experiences That Last',
      'home.sp_s4_title': 'Production',
      'home.sp_s4_sub':   'Production With Global Standards',
      'home.sp_s5_title': 'Strategy',
      'home.sp_s5_sub':   'Strategy That Creates Difference',
      'home.sp_btn':      'View Services',

      'home.why_tag':    'Why Us',
      'home.why_title':  'Why Choose Us',
      'home.why_desc':   'Not because we claim to be the best…<br/>But because we don\'t work like the rest.',
      'home.why1_title': 'We Design Emotion Before Appearance',
      'home.why1_text':  'Because the strongest designs are the ones you feel before you see.',
      'home.why2_title': 'We Focus on Value, Not Noise',
      'home.why2_text':  'Every decision we make is built on purpose, not trends.',
      'home.why3_title': 'Every Decision Matters',
      'home.why3_text':  'Nothing is random — from the color to the wording to the typography.',
      'home.why4_title': 'We Don\'t Deliver "Average"',
      'home.why4_text':  'If you can\'t feel the difference, we rework it again.',

      'home.pf_tag':   'Portfolio',
      'home.pf_title': 'Selected Work',
      'home.pf_desc':  'Our work speaks for us.<br/>And if you understand it… you\'re our audience.',
      'home.pf_cat':   'Project',
      'home.pf_p1':    'Aqari Platform',
      'home.pf_p2':    'Al Rahman Vocational Training Center',
      'home.pf_p3':    'Al Watania Holding Group',
      'home.pf_btn':   'Explore Work',

      'home.cta_title': 'If your project matters to you,<br/><span class="gradient-text">We want to hear about it.</span>',
      'home.cta_sub':   'We work with people who know what they want — do you?',
      'home.cta_btn':   'Contact Us',

      'about.label':      'About Us',
      'about.hero_title': 'We work on projects<br/><span class="gradient-text">that deserve to be done right.</span>',
      'about.hero_text':  'We believe small details create the biggest difference.',
      'about.phil1_lbl':  'Our Philosophy',
      'about.phil1_text': 'Luxury is not a price. Luxury is a feeling.',
      'about.phil2_lbl':  'Our Vision',
      'about.phil2_text': 'We create experiences that stay... Not just ones that are seen.',
      'about.val_tag':    'What We Believe In',
      'about.val_title':  'Our Values',
      'about.val1_title': 'Clarity',
      'about.val1_text':  'We say what we mean and do what we say. No confusion. No ambiguity.',
      'about.val2_title': 'Taste',
      'about.val2_text':  'Quality isn\'t optional — it\'s the minimum standard in every decision.',
      'about.val3_title': 'Commitment',
      'about.val3_text':  'If we commit to it — we commit fully. No half work.',
      'about.val4_title': 'Difference',
      'about.val4_text':  'We\'re not different just to be different — but because the right path always stands apart.',
      'about.cta_title':  'Know what you want?<br/><span class="gradient-text">We\'re ready.</span>',
      'about.cta_sub':    'We work with people who know what they want',
      'about.cta_btn':    'Contact Us',

      'svc.label':      'Our Services',
      'svc.hero_title': 'We provide services...<br/><span class="gradient-text">but not in a traditional way.</span>',
      'svc.hero_text':  'Everything is built on a deep understanding of your project.',
      'svc.s1_title':   'Branding that\'s not just visual —<br/><em>understood without explanation.</em>',
      'svc.s1_text':    'We build brands recognized in a single glance. From the logo to the color system to the brand voice — everything is cohesive and designed to last.',
      'svc.s1_tag1':    'Visual Identity',
      'svc.s1_tag2':    'Logo',
      'svc.s1_tag3':    'Color System',
      'svc.s1_tag4':    'Brand Guidelines',
      'svc.s2_title':   'We write and design content<br/><em>that makes people stop… and stay.</em>',
      'svc.s2_text':    'Content is more than words — it\'s your way of thinking in front of your audience. We write, produce, and craft messages that are felt before they\'re read.',
      'svc.s2_tag1':    'Creative Writing',
      'svc.s2_tag2':    'Social Media',
      'svc.s2_tag3':    'Graphic Design',
      'svc.s2_tag4':    'Video Content',
      'svc.s3_title':   'Smooth digital experiences,<br/><em>clear and intentional.</em>',
      'svc.s3_text':    'Websites and apps designed with the user in mind first. We combine beauty and function to create digital experiences that represent your brand.',
      'svc.s3_tag1':    'Web Design',
      'svc.s3_tag2':    'UI/UX',
      'svc.s3_tag3':    'Development',
      'svc.s3_tag4':    'User Experience',
      'svc.s4_title':   'From concept to execution —<br/><em>every frame is intentional.</em>',
      'svc.s4_text':    'Videos, photography, motion graphics — everything to global standards. Because the eye judges before the mind, and every frame is a decision.',
      'svc.s4_tag1':    'Video Production',
      'svc.s4_tag2':    'Photography',
      'svc.s4_tag3':    'Motion Graphics',
      'svc.s4_tag4':    'Editing',
      'svc.s5_title':   'We map the road<br/><em>before we move.</em>',
      'svc.s5_text':    'Before we draw a line, we understand where you are and where you want to be. Brand strategy isn\'t a document — it\'s decisions built on data and a deep understanding of the market.',
      'svc.s5_tag1':    'Brand Strategy',
      'svc.s5_tag2':    'Market Analysis',
      'svc.s5_tag3':    'Audience Targeting',
      'svc.s5_tag4':    'Roadmap',
      'svc.radar1':     'Market Analysis',
      'svc.radar2':     'Audience Targeting',
      'svc.radar3':     'Roadmap',
      'svc.cta_title':  'Got a project?<br/><span class="gradient-text">Let\'s start the conversation.</span>',
      'svc.cta_sub':    'Contact us and tell us about your project',
      'svc.cta_btn':    'Contact Us',

      'pf.label':       'Portfolio',
      'pf.hero_title':  'Selected Work',
      'pf.hero_text':   'Our work speaks for us.<br/>And if you find yourself understanding it… you\'re our audience.',
      'pf.project':     'Project',
      'pf.p1':          'Aqari Platform',
      'pf.p2':          'Al Rahman Vocational Training Center',
      'pf.p3':          'Al Watania Holding Group',
      'pf.p4':          'National Information Technology Co.',
      'pf.p5':          'Al Maarifa Private Institute',
      'pf.p6':          'Al Shaab University',
      'pf.p7':          'Al Rahman Fund',
      'pf.p8':          'Al Taawon Construction Company',
      'pf.p9':          'Al Owais Food Industries Company',
      'pf.modal_eye':   'Project',
      'pf.modal_del':   'Deliverables',
      'pf.modal_close': 'Close',
      'pf.cta_title':   'Does your work deserve this level?<br/><span class="gradient-text">Let us prove it.</span>',
      'pf.cta_sub':     'Start your project with us today',
      'pf.cta_btn':     'Start Your Project',

      'ct.label':        'Contact',
      'ct.hero_title':   'Talk To Us',
      'ct.hero_text':    'Let\'s see if we\'re the right fit.',
      'ct.social_tag':   'Follow Us',
      'ct.social_title': 'Connect With Us<br/><span class="gradient-text">On Our Platforms</span>',
      'ct.email_lbl':    'Email',
      'ct.email_btn':    'Send Email',
      'ct.phone_lbl':    'Phone Number',
      'ct.phone_btn':    'Call Now',
      'ct.addr_lbl':     'Address',
      'ct.addr_val':     'Baghdad — Al Qadisiyah — Near Al Yarmouk Hospital',
      'ct.map_btn':      'View on Map',
      'ct.map_tag':      'Our Location',
      'ct.map_title':    'Baghdad — Al Qadisiyah',
      'ct.map_address':  'Near Al Yarmouk Hospital, Al Qadisiyah, Baghdad, Iraq',
    }
  };

  /* ── Portfolio English project data (used by portfolio.html modal) ── */
  w.PF_PROJECTS_EN = {
    aqari:    { title: 'Aqari Platform', desc: 'A digital experience and communication identity for a real estate platform aimed at making the property journey clearer and more trustworthy.', deliverables: ['Developed a clear visual direction for the platform', 'Designed introductory and marketing materials', 'Crafted targeted content messages for the audience', 'Built a cohesive digital presentation style', 'Strengthened visual trust around the service'] },
    alrahman: { title: 'Al Rahman Vocational Training Center', desc: 'A training project requiring a clear visual presence and direct messaging that reflects trust and professional development.', deliverables: ['Designed a communication identity for the center', 'Prepared introductory materials for courses', 'Created visual content for social media', 'Organized marketing messages', 'Highlighted the professional character of the center'] },
    wataniya: { title: 'Al Watania Holding Group', desc: 'An institutional project reflecting the scale and diversity of the group\'s sectors in a dignified and clear manner.', deliverables: ['Built an institutional visual language', 'Designed company introductory materials', 'Organized institutional content', 'Highlighted the group\'s sectors', 'Produced a cohesive visual presentation'] },
    nit:      { title: 'National Information Technology Co.', desc: 'A digital and technical presence that showcases the company\'s services in a clear and modern way.', deliverables: ['Designed digital interfaces', 'Organized technical content', 'Built a modern visual style', 'Highlighted services in a simplified manner'] },
    maarifa:  { title: 'Al Maarifa Private Institute', desc: 'An academic project requiring a clear formal language and a design that reflects trust and organization.', deliverables: ['Designed admission and introductory materials', 'Organized academic content', 'Highlighted application conditions and information', 'Built a clear and formal visual style'] },
    shaab:    { title: 'Al Shaab University', desc: 'Visual and introductory content supporting the university\'s presence and delivering its messages to the audience directly.', deliverables: ['Designed admission campaigns', 'Prepared introductory posts', 'Crafted advertising messages', 'Organized visual identity for content', 'Highlighted the academic environment'] },
    sandooq:  { title: 'Al Rahman Fund', desc: 'A social project requiring a clear humanitarian visual discourse that reflects trust and impact.', deliverables: ['Built a humanitarian visual style', 'Designed introductory materials', 'Crafted communication messages', 'Prepared social media content', 'Highlighted the project\'s impact'] },
    taawon:   { title: 'Al Taawon Construction Company', desc: 'A construction and commercial project requiring a strong visual presentation reflecting quality and product diversity.', deliverables: ['Designed marketing content', 'Highlighted sections and products', 'Created promotional posts', 'Built a unified visual style', 'Improved service presentation'] },
    janoob:   { title: 'Al Owais Food Industries Company', desc: 'is considered one of the leading companies supporting the Iraqi national economy through its diverse investments and commitment to transparency, with a strong focus on developing the food security sector and providing high-quality products and services.', deliverables: ['Designed banking communication materials', 'Organized marketing messages', 'Highlighted trust and clarity'] }
  };

  /* ── Apply language ─────────────────────────────────────── */
  function applyLang(lang) {
    var strings = T[lang];
    if (!strings) return;

    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (strings[key] !== undefined) el.textContent = strings[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-html');
      if (strings[key] !== undefined) el.innerHTML = strings[key];
    });

    /* aria-label attributes */
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      if (strings[key] !== undefined) el.setAttribute('aria-label', strings[key]);
    });

    /* Button active state */
    var btn = document.getElementById('langToggle');
    if (btn) {
      var arEl = btn.querySelector('.lt-ar');
      var enEl = btn.querySelector('.lt-en');
      if (arEl) arEl.classList.toggle('lt-active', lang === 'ar');
      if (enEl) enEl.classList.toggle('lt-active', lang === 'en');
    }

    w.FEKRA_LANG = lang;
  }

  /* ── Read saved preference ─────────────────────────────── */
  var saved = 'ar';
  try { saved = localStorage.getItem('fekra_lang') || 'ar'; } catch (e) {}

  /* Apply direction immediately (avoids layout flash) */
  document.documentElement.setAttribute('lang', saved);
  document.documentElement.setAttribute('dir', saved === 'ar' ? 'rtl' : 'ltr');
  w.FEKRA_LANG = saved;

  /* Apply text on DOM ready */
  document.addEventListener('DOMContentLoaded', function () {
    applyLang(saved);

    var btn = document.getElementById('langToggle');
    if (btn) {
      btn.addEventListener('click', function () {
        var next = (w.FEKRA_LANG === 'ar') ? 'en' : 'ar';
        try { localStorage.setItem('fekra_lang', next); } catch (e) {}
        applyLang(next);
      });
    }
  });

  w.FEKRA_I18N = { apply: applyLang, strings: T };

}(window));
