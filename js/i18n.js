/* ==========================================================================
   AgriConnect — 3-Language i18n Engine (English, Hindi, Marathi)
   - Dedicated Devanagari / Sanskrit-inspired fonts for Hindi & Marathi:
     "Tiro Devanagari Hindi" (headings) + "Noto Sans Devanagari" (UI/body)
   - Brand name "AgriConnect" stays uniform in English across all 3 languages
   ========================================================================== */

(() => {
  "use strict";

  const LANG_KEY = "agriconnect_lang_v1";

  const LANGUAGES = [
    { code: "en", name: "English", native: "English", short: "EN", region: "Standard English", font: null },
    { code: "hi", name: "Hindi", native: "हिन्दी", short: "हिं", region: "देवनागरी लिपि", font: "devanagari" },
    { code: "mr", name: "Marathi", native: "मराठी", short: "मरा", region: "देवनागरी लिपि", font: "devanagari" },
  ];

  // Brand name "AgriConnect" ALWAYS stays uniform in English across all languages
  const BRAND_PARTS = {
    en: ["Agri", "Connect"],
    hi: ["Agri", "Connect"],
    mr: ["Agri", "Connect"],
  };

  /* ------------------------------------------------------------------------
     Translation Dictionaries
     ------------------------------------------------------------------------ */
  const DICT = {
    en: {
      brand_full: "AgriConnect",
      lang_modal_title: "Choose Your Preferred Language",
      lang_modal_sub: "Select your language. The entire AgriConnect platform, brand name, and dashboard will update together.",
      lang_continue: "Continue",
      lang_eyebrow: "Multi-Language Experience",

      // Titles
      title_home: "AgriConnect",
      title_login: "Login — AgriConnect",
      title_register: "Create Account — AgriConnect",
      title_verify: "Verify Account — AgriConnect",
      title_dashboard: "Dashboard — AgriConnect",

      // Navbar
      nav_home: "Home",
      nav_about: "About Us",
      nav_services: "Services",
      nav_how: "How It Works",
      nav_contact: "Contact",
      nav_login: "Login",
      nav_get_started: "Get Started",
      nav_dashboard: "Dashboard",
      nav_logout: "Logout",

      // Hero
      hero_eyebrow: "Integrated Rural Ag-Tech Platform",
      hero_title_1: "Connecting Farmers.",
      hero_title_2: "Empowering",
      hero_title_3: "Rural Communities.",
      hero_lead: "AgriConnect brings crop markets, skilled agricultural labour, machinery rentals, waste exchange, government schemes, and certified agronomists together in one modern, easy-to-use digital ecosystem built for rural growth.",
      hero_explore: "Explore Services",
      hero_join: "Join AgriConnect",
      hero_trust_1: "Direct Market Access",
      hero_trust_2: "Verified Rural Roles",
      hero_trust_3: "Simple, Accessible UI",
      float_1_label: "Unified Hub",
      float_1_val: "6 Core Ag-Services",
      float_2_label: "Transparent Trade",
      float_2_val: "Farmer-to-Buyer Direct",
      strip_1: "Fair Crop Trade",
      strip_2: "Skilled Workforce",
      strip_3: "On-Demand Machinery",
      strip_4: "Circular Farm Economy",

      // Services
      svc_eyebrow: "Platform Services",
      svc_title: "Everything rural agriculture needs, in one connected place",
      svc_sub: "From harvest sales to timely expert guidance, each module solves real everyday challenges across farming communities.",
      svc_all_btn: "Access All Services",
      svc_explore: "Explore",
      svc_tag_1: "Direct Trade",
      svc_tag_2: "Workforce",
      svc_tag_3: "Machinery",
      svc_tag_4: "Sustainability",
      svc_tag_5: "Public Support",
      svc_tag_6: "Advisory",
      svc_1_title: "Crop Marketplace",
      svc_1_desc: "List harvests directly, compare real-time buyer offers, and sell fresh produce transparently without losing margins to unnecessary middlemen.",
      svc_2_title: "Agricultural Labour",
      svc_2_desc: "Connect farm owners with reliable local workers during peak sowing, weeding, and harvesting seasons while offering steady livelihood opportunities.",
      svc_3_title: "Equipment Rental",
      svc_3_desc: "Rent tractors, harvesters, seed drills, and spraying equipment on flexible schedules—making modern mechanization affordable for small farms.",
      svc_4_title: "Waste Exchange",
      svc_4_desc: "Turn crop residue, husks, and organic farm waste into extra income by linking with biomass buyers, compost units, and livestock feed producers.",
      svc_5_title: "Government Schemes",
      svc_5_desc: "Discover subsidies, crop insurance programs, irrigation grants, and rural welfare initiatives with clear eligibility checklists and step-by-step guidance.",
      svc_6_title: "Agricultural Experts",
      svc_6_desc: "Consult qualified agronomists and soil specialists for practical advice on crop selection, pest management, soil health, and seasonal planning.",

      // How It Works
      how_eyebrow: "How It Works",
      how_title: "From sign-up to thriving harvests in four simple steps",
      how_sub: "Designed with clarity first so every member of the rural ecosystem can start collaborating within minutes.",
      step_1_t: "Create your account",
      step_1_d: "Register quickly with your basic profile details to set up a personalized, secure AgriConnect workspace.",
      step_2_t: "Choose your role",
      step_2_d: "Tailor your experience as a farmer, buyer, labourer, equipment owner, supplier, transporter, or expert.",
      step_3_t: "Access agricultural services",
      step_3_d: "Browse markets, book machinery, hire labour, trade residue, check schemes, and request expert advice.",
      step_4_t: "Connect and grow",
      step_4_d: "Build lasting local partnerships, reduce operational costs, and strengthen long-term village prosperity.",

      // Highlights
      hl_eyebrow: "Platform Highlights",
      hl_title: "Designed around resilient, self-sustaining rural communities",
      hl_sub: "AgriConnect unites practical farm economics with inclusive digital infrastructure so growth benefits the entire village ecosystem.",
      hl_1_t: "Farmers & rural communities",
      hl_1_d: "Strengthening household incomes, local dignity, and equal access to digital opportunities across farming villages.",
      hl_2_t: "Agricultural resources",
      hl_2_d: "Bringing shared machinery, dependable labour, soil guidance, and verified public support programs closer to every field.",
      hl_3_t: "Marketplace connectivity",
      hl_3_d: "Enabling direct discovery between growers, regional buyers, and residue recyclers for fairer pricing and less post-harvest loss.",
      hl_4_t: "Integrated village development",
      hl_4_d: "Turning fragmented rural workflows into a collaborative digital backbone that supports circular, sustainable village progress.",
      stat_1: "Integrated Service Modules",
      stat_2: "Connected Community Roles",
      stat_3: "Direct Stakeholder Focus",
      stat_4: "Platform Accessibility Vision",

      // About
      about_eyebrow: "About AgriConnect",
      about_title: "Bridging the gaps that hold rural agriculture back",
      about_p1: "Today, millions of hardworking farmers rely on disconnected informal networks to sell crops, hire seasonal help, rent expensive machines, dispose of crop residue, and understand government support schemes.",
      about_p2: "AgriConnect exists to change that. Our purpose is to provide one trustworthy, accessible digital platform where agricultural communities trade fairly, share resources, learn from experts, and grow together.",
      about_badge_t: "Purpose-Built AgTech",
      about_badge_s: "Solving real challenges from soil to market",
      about_cta: "Partner With Us",
      about_how: "See How It Works",

      // CTA & Contact & Footer
      cta_title: "Ready to be part of a smarter rural ecosystem?",
      cta_sub: "Join farmers, buyers, workers, equipment owners, and experts building the future of connected village agriculture with AgriConnect.",
      cta_btn: "Get Started Today",
      contact_eyebrow: "Contact Us",
      contact_title: "Let’s build stronger rural communities together",
      contact_sub: "Have questions about AgriConnect, partnerships, or onboarding? Reach out and our team will connect.",
      contact_info_title: "Contact Information",
      contact_info_sub: "Connect with the AgriConnect outreach team for general inquiries, community onboarding, or institutional collaborations.",
      contact_email_lbl: "Email Address",
      contact_phone_lbl: "Phone Number",
      contact_loc_lbl: "Location",
      contact_hours_lbl: "Support Hours",
      contact_form_title: "Send us a message",
      contact_name: "Full Name *",
      contact_email: "Email Address *",
      contact_phone: "Phone Number",
      contact_topic: "I am interested in *",
      contact_msg: "Message *",
      contact_send: "Send Message",
      footer_desc: "A modern agriculture-tech platform bridging crop markets, skilled labour, machinery, sustainable waste exchange, public schemes, and expert advisory to empower rural communities.",
      footer_quick: "Quick Links",
      footer_services: "Services",
      footer_contact: "Contact",
      footer_rights: "All rights reserved.",

      // Auth pages
      back_home: "Back to Home",
      back_login: "Back to Login",
      login_title: "Sign in to AgriConnect",
      login_sub: "Enter your email address or mobile number to continue.",
      login_identifier: "Email or Mobile Number *",
      login_password: "Password *",
      login_forgot: "Forgot password?",
      login_remember: "Remember me on this device",
      login_btn: "Sign In",
      login_new: "New to AgriConnect?",
      login_create: "Create an account",
      reg_title: "Create your AgriConnect account",
      reg_sub: "Complete the steps below to unlock your role-specific dashboard.",
      reg_have: "Already have an account?",
      reg_signin: "Sign in here",
      reg_step1: "Account Details",
      reg_step2: "Choose Role",
      reg_step3: "Review & Submit",
      verify_title: "Verify your account",
      verify_sub: "Choose Email or Mobile OTP verification to activate your AgriConnect account.",
      verify_btn: "Verify & Open Dashboard",
      verify_skip: "Skip for now",

      // Roles
      role_farmer: "Farmer",
      role_labour: "Labourer",
      role_equipment_owner: "Equipment Owner",
      role_buyer: "Buyer / Trader",
      role_waste_buyer: "Waste Buyer",
      role_supplier: "Supplier",
      role_transporter: "Transporter",
      role_village_coordinator: "Village Coordinator",
      role_expert: "Agricultural Expert",
      role_cooperative: "FPO / Cooperative",
      role_other: "Other Community Role",

      // Dashboard Chrome
      dash_overview: "Overview",
      dash_modules: "Workspace Modules",
      dash_account: "Account",
      dash_settings: "Profile & Settings",
      dash_public_home: "Public Home",
      dash_notifications: "Notifications",
      dash_mark_read: "Mark all read",
      dash_welcome: "Welcome back",
      dash_switch_role: "Switch Role",
      dash_pending_title: "Pending Requests & Actions",
      dash_recent_title: "Recent Activities",
      dash_all_caught_up: "No pending requests yet. Add records inside any module to track real-time work.",
      dash_no_data_chart: "No data yet — add records to view live analytics.",
      dash_live_chart_title: "Workspace Modules — Live Record Counts",
      dash_no_activity: "No activity recorded yet.",
      dash_total_records: "Total Records",
      dash_pending_open: "Pending / Open",
      dash_active_done: "Active / Done",
      dash_visible_rows: "Visible Rows",
      dash_all_statuses: "All Statuses",
      dash_sort: "Sort",
      dash_csv: "CSV",
      dash_add: "Add",
      dash_edit: "Edit",
      dash_delete: "Delete",
      dash_view: "View",
      dash_save: "Save Record",
      dash_cancel: "Cancel",
      dash_close: "Close",
      dash_no_records: "No records yet. Click Add to create your first real entry.",
      dash_clear_filters: "Clear Filters",
      dash_search_placeholder: "Search records...",
      dash_live_realtime: "Live Summary",
      dash_logout_q: "Logout from portal?",
      dash_logout_sub: "You’ll be signed out of your current AgriConnect session on this device.",
      dash_logout_confirm: "Yes, Logout",
      dash_delete_q: "Delete record?",
      dash_delete_confirm: "Yes, Delete",
      dash_profile_details: "Profile Details",
      dash_save_profile: "Save Profile Changes",
      dash_switch_role_title: "Switch Role Dashboard (10 Roles)",
      dash_data_controls: "Workspace Data Controls",
      dash_clear_data: "Clear This Role's Data",
    },

    hi: {
      brand_full: "एग्रीकनेक्ट",
      lang_modal_title: "अपनी पसंदीदा भाषा चुनें",
      lang_modal_sub: "अपनी भाषा चुनें। पूरा एग्रीकनेक्ट प्लेटफ़ॉर्म, नाम और डैशबोर्ड एक साथ उसी भाषा में बदल जाएँगे।",
      lang_continue: "आगे बढ़ें",
      lang_eyebrow: "बहुभाषी अनुभव",

      title_home: "AgriConnect",
      title_login: "लॉगिन — एग्रीकनेक्ट",
      title_register: "खाता बनाएँ — एग्रीकनेक्ट",
      title_verify: "खाता सत्यापन — एग्रीकनेक्ट",
      title_dashboard: "डैशबोर्ड — एग्रीकनेक्ट",

      nav_home: "होम",
      nav_about: "हमारे बारे में",
      nav_services: "सेवाएँ",
      nav_how: "कार्य प्रणाली",
      nav_contact: "संपर्क",
      nav_login: "लॉगिन",
      nav_get_started: "शुरू करें",
      nav_dashboard: "डैशबोर्ड",
      nav_logout: "लॉगआउट",

      hero_eyebrow: "एकीकृत ग्रामीण कृषि-प्रौद्योगिकी मंच",
      hero_title_1: "किसानों को जोड़ना।",
      hero_title_2: "सशक्त बनाना",
      hero_title_3: "ग्रामीण समुदायों को।",
      hero_lead: "एग्रीकनेक्ट फसल बाज़ार, कुशल कृषि श्रमिक, उपकरण किराया, अपशिष्ट विनिमय, सरकारी योजनाएँ और प्रमाणित कृषि विशेषज्ञों को एक आधुनिक और सरल डिजिटल मंच पर एकत्र करता है।",
      hero_explore: "सेवाएँ देखें",
      hero_join: "एग्रीकनेक्ट से जुड़ें",
      hero_trust_1: "सीधा बाज़ार संपर्क",
      hero_trust_2: "सत्यापित ग्रामीण भूमिकाएँ",
      hero_trust_3: "सरल और सुलभ डिज़ाइन",
      float_1_label: "एकीकृत केंद्र",
      float_1_val: "६ मुख्य कृषि सेवाएँ",
      float_2_label: "पारदर्शी व्यापार",
      float_2_val: "किसान से सीधा खरीदार",
      strip_1: "उचित फसल व्यापार",
      strip_2: "कुशल कार्यबल",
      strip_3: "मांग पर मशीनरी",
      strip_4: "चक्रीय कृषि अर्थव्यवस्था",

      svc_eyebrow: "प्लेटफ़ॉर्म सेवाएँ",
      svc_title: "ग्रामीण कृषि की हर आवश्यकता, एक ही जुड़े हुए स्थान पर",
      svc_sub: "उपज बिक्री से लेकर समय पर विशेषज्ञ सलाह तक, हर सेवा किसानों की वास्तविक चुनौतियों का समाधान करती है।",
      svc_all_btn: "सभी सेवाएँ देखें",
      svc_explore: "विवरण देखें",
      svc_tag_1: "सीधा व्यापार",
      svc_tag_2: "कार्यबल",
      svc_tag_3: "मशीनरी",
      svc_tag_4: "सतत कृषि",
      svc_tag_5: "सरकारी सहायता",
      svc_tag_6: "परामर्श",
      svc_1_title: "फसल बाज़ार",
      svc_1_desc: "अपनी उपज सीधे सूचीबद्ध करें, खरीदारों के प्रस्तावों की तुलना करें और बिचौलियों के बिना उचित मूल्य पाएँ।",
      svc_2_title: "कृषि श्रमिक",
      svc_2_desc: "बुवाई, निराई और कटाई के समय भरोसेमंद स्थानीय श्रमिकों को आसानी से जोड़ें और स्थायी रोज़गार को बढ़ावा दें।",
      svc_3_title: "उपकरण किराया",
      svc_3_desc: "ट्रैक्टर, हार्वेस्टर, सीड ड्रिल और स्प्रेयर किफायती किराए पर समय पर प्राप्त करें।",
      svc_4_title: "अपशिष्ट विनिमय",
      svc_4_desc: "पराली, भूसा और जैविक कृषि अवशेष को बायोमास व खाद इकाइयों को बेचकर अतिरिक्त आय अर्जित करें।",
      svc_5_title: "सरकारी योजनाएँ",
      svc_5_desc: "सब्सिडी, फसल बीमा और सिंचाई अनुदान की जानकारी स्पष्ट पात्रता सूची सहित जानें।",
      svc_6_title: "कृषि विशेषज्ञ",
      svc_6_desc: "फसल चयन, कीट नियंत्रण और मिट्टी स्वास्थ्य पर अनुभवी विशेषज्ञों से व्यावहारिक सलाह लें।",

      how_eyebrow: "कार्य प्रणाली",
      how_title: "चार सरल चरणों में समृद्ध खेती की शुरुआत करें",
      how_sub: "स्पष्ट और सरल प्रक्रिया ताकि हर ग्रामीण सदस्य कुछ ही मिनटों में सहयोग शुरू कर सके।",
      step_1_t: "अपना खाता बनाएँ",
      step_1_d: "अपने बुनियादी विवरण से शीघ्र पंजीकरण करें और सुरक्षित एग्रीकनेक्ट कार्यक्षेत्र पाएँ।",
      step_2_t: "अपनी भूमिका चुनें",
      step_2_d: "किसान, खरीदार, श्रमिक, उपकरण मालिक, आपूर्तिकर्ता, ट्रांसपोर्टर या विशेषज्ञ चुनें।",
      step_3_t: "कृषि सेवाओं का उपयोग करें",
      step_3_d: "बाज़ार, मशीनरी, श्रमिक, अवशेष व्यापार, योजनाएँ और सलाह एक ही डैशबोर्ड से संभालें।",
      step_4_t: "जुड़ें और आगे बढ़ें",
      step_4_d: "विश्वसनीय स्थानीय साझेदारी बनाएँ, लागत घटाएँ और ग्राम समृद्धि बढ़ाएँ।",

      hl_eyebrow: "प्रमुख विशेषताएँ",
      hl_title: "सशक्त और आत्मनिर्भर ग्रामीण समुदायों के लिए निर्मित",
      hl_sub: "एग्रीकनेक्ट व्यावहारिक कृषि अर्थशास्त्र को समावेशी डिजिटल संरचना से जोड़ता है।",
      hl_1_t: "किसान और ग्रामीण समुदाय",
      hl_1_d: "परिवारों की आय, सम्मान और डिजिटल अवसरों तक समान पहुँच को सशक्त बनाना।",
      hl_2_t: "कृषि संसाधन",
      hl_2_d: "साझा मशीनरी, भरोसेमंद श्रमिक, मिट्टी सलाह और सरकारी योजनाएँ हर खेत के निकट।",
      hl_3_t: "बाज़ार संपर्क",
      hl_3_d: "उत्पादकों और क्षेत्रीय खरीदारों के बीच सीधा व पारदर्शी जुड़ाव।",
      hl_4_t: "समग्र ग्राम विकास",
      hl_4_d: "बिखरे ग्रामीण कार्यों को एक सहयोगी डिजिटल ढाँचे में पिरोना।",
      stat_1: "एकीकृत सेवा मॉड्यूल",
      stat_2: "जुड़ी हुई ग्रामीण भूमिकाएँ",
      stat_3: "सीधा हितधारक केंद्र",
      stat_4: "सतत उपलब्धता लक्ष्य",

      about_eyebrow: "एग्रीकनेक्ट के बारे में",
      about_title: "ग्रामीण कृषि की बाधाओं को दूर करने की पहल",
      about_p1: "आज लाखों मेहनती किसान फसल बेचने, श्रमिक खोजने, महँगी मशीनें किराए पर लेने और सरकारी योजनाओं को जानने के लिए बिखरे माध्यमों पर निर्भर रहते हैं।",
      about_p2: "एग्रीकनेक्ट का उद्देश्य एक भरोसेमंद और सरल डिजिटल मंच देना है जहाँ ग्रामीण समुदाय निष्पक्ष व्यापार करें, संसाधन साझा करें और साथ मिलकर बढ़ें।",
      about_badge_t: "उद्देश्यपूर्ण कृषि तकनीक",
      about_badge_s: "मिट्टी से बाज़ार तक वास्तविक समाधान",
      about_cta: "हमारे साथ जुड़ें",
      about_how: "प्रक्रिया देखें",

      cta_title: "क्या आप एक उन्नत ग्रामीण तंत्र का हिस्सा बनने को तैयार हैं?",
      cta_sub: "किसानों, खरीदारों, श्रमिकों, उपकरण मालिकों और विशेषज्ञों के साथ एग्रीकनेक्ट में जुड़ें।",
      cta_btn: "आज ही शुरू करें",
      contact_eyebrow: "संपर्क करें",
      contact_title: "आइए मिलकर सशक्त ग्रामीण समुदाय बनाएँ",
      contact_sub: "एग्रीकनेक्ट, साझेदारी या नए मॉड्यूल के विषय में किसी भी प्रश्न के लिए संपर्क करें।",
      contact_info_title: "संपर्क जानकारी",
      contact_info_sub: "सामान्य पूछताछ, सामुदायिक जुड़ाव या संस्थागत सहयोग के लिए हमारी टीम से जुड़ें।",
      contact_email_lbl: "ईमेल पता",
      contact_phone_lbl: "फ़ोन नंबर",
      contact_loc_lbl: "स्थान",
      contact_hours_lbl: "सहायता समय",
      contact_form_title: "हमें संदेश भेजें",
      contact_name: "पूरा नाम *",
      contact_email: "ईमेल पता *",
      contact_phone: "फ़ोन नंबर",
      contact_topic: "मेरी रुचि इसमें है *",
      contact_msg: "संदेश *",
      contact_send: "संदेश भेजें",
      footer_desc: "एक आधुनिक कृषि-तकनीक मंच जो फसल बाज़ार, कुशल श्रमिक, मशीनरी, अपशिष्ट विनिमय, सरकारी योजनाओं और विशेषज्ञ सलाह को जोड़ता है।",
      footer_quick: "त्वरित लिंक",
      footer_services: "सेवाएँ",
      footer_contact: "संपर्क",
      footer_rights: "सर्वाधिकार सुरक्षित।",

      back_home: "होम पर लौटें",
      back_login: "लॉगिन पर लौटें",
      login_title: "एग्रीकनेक्ट में साइन इन करें",
      login_sub: "आगे बढ़ने के लिए अपना ईमेल या मोबाइल नंबर दर्ज करें।",
      login_identifier: "ईमेल या मोबाइल नंबर *",
      login_password: "पासवर्ड *",
      login_forgot: "पासवर्ड भूल गए?",
      login_remember: "इस डिवाइस पर याद रखें",
      login_btn: "साइन इन करें",
      login_new: "एग्रीकनेक्ट पर नए हैं?",
      login_create: "खाता बनाएँ",
      reg_title: "अपना एग्रीकनेक्ट खाता बनाएँ",
      reg_sub: "अपना भूमिका-आधारित डैशबोर्ड खोलने के लिए चरण पूरे करें।",
      reg_have: "पहले से खाता है?",
      reg_signin: "यहाँ साइन इन करें",
      reg_step1: "खाता विवरण",
      reg_step2: "भूमिका चुनें",
      reg_step3: "समीक्षा और सबमिट",
      verify_title: "अपना खाता सत्यापित करें",
      verify_sub: "अपना एग्रीकनेक्ट खाता सक्रिय करने के लिए ईमेल या मोबाइल ओटीपी चुनें।",
      verify_btn: "सत्यापित करें और डैशबोर्ड खोलें",
      verify_skip: "अभी छोड़ें",

      role_farmer: "किसान",
      role_labour: "कृषि श्रमिक",
      role_equipment_owner: "उपकरण मालिक",
      role_buyer: "खरीदार / व्यापारी",
      role_waste_buyer: "अपशिष्ट खरीदार",
      role_supplier: "आपूर्तिकर्ता",
      role_transporter: "ट्रांसपोर्टर",
      role_village_coordinator: "ग्राम समन्वयक",
      role_expert: "कृषि विशेषज्ञ",
      role_cooperative: "एफपीओ / सहकारी समिति",
      role_other: "अन्य सामुदायिक भूमिका",

      dash_overview: "सारांश",
      dash_modules: "कार्यक्षेत्र मॉड्यूल",
      dash_account: "खाता",
      dash_settings: "प्रोफ़ाइल और सेटिंग्स",
      dash_public_home: "मुख्य पृष्ठ",
      dash_notifications: "सूचनाएँ",
      dash_mark_read: "सभी पढ़ा चिह्नित करें",
      dash_welcome: "पुनः स्वागत है",
      dash_switch_role: "भूमिका बदलें",
      dash_pending_title: "लंबित अनुरोध और कार्य",
      dash_recent_title: "हाल की गतिविधियाँ",
      dash_all_caught_up: "अभी कोई लंबित अनुरोध नहीं है। रीयल-टाइम कार्य देखने के लिए किसी मॉड्यूल में रिकॉर्ड जोड़ें।",
      dash_no_data_chart: "अभी कोई डेटा नहीं — लाइव विश्लेषण देखने के लिए रिकॉर्ड जोड़ें।",
      dash_live_chart_title: "कार्यक्षेत्र मॉड्यूल — लाइव रिकॉर्ड संख्या",
      dash_no_activity: "अभी तक कोई गतिविधि दर्ज नहीं हुई।",
      dash_total_records: "कुल रिकॉर्ड",
      dash_pending_open: "लंबित / खुले",
      dash_active_done: "सक्रिय / पूर्ण",
      dash_visible_rows: "दिख रही पंक्तियाँ",
      dash_all_statuses: "सभी स्थितियाँ",
      dash_sort: "क्रमबद्ध",
      dash_csv: "सीएसवी",
      dash_add: "जोड़ें",
      dash_edit: "संपादित करें",
      dash_delete: "हटाएँ",
      dash_view: "देखें",
      dash_save: "रिकॉर्ड सहेजें",
      dash_cancel: "रद्द करें",
      dash_close: "बंद करें",
      dash_no_records: "अभी कोई रिकॉर्ड नहीं है। अपना पहला वास्तविक रिकॉर्ड जोड़ने के लिए 'जोड़ें' पर क्लिक करें।",
      dash_clear_filters: "फ़िल्टर साफ़ करें",
      dash_search_placeholder: "रिकॉर्ड खोजें...",
      dash_live_realtime: "लाइव सारांश",
      dash_logout_q: "पोर्टल से लॉगआउट करें?",
      dash_logout_sub: "आप इस डिवाइस पर अपने वर्तमान एग्रीकनेक्ट सत्र से साइन आउट हो जाएँगे।",
      dash_logout_confirm: "हाँ, लॉगआउट करें",
      dash_delete_q: "रिकॉर्ड हटाएँ?",
      dash_delete_confirm: "हाँ, हटाएँ",
      dash_profile_details: "प्रोफ़ाइल विवरण",
      dash_save_profile: "प्रोफ़ाइल सहेजें",
      dash_switch_role_title: "भूमिका डैशबोर्ड बदलें (१० भूमिकाएँ)",
      dash_data_controls: "डेटा नियंत्रण",
      dash_clear_data: "इस भूमिका का डेटा साफ़ करें",
    },

    mr: {
      brand_full: "अॅग्रीकनेक्ट",
      lang_modal_title: "तुमची आवडती भाषा निवडा",
      lang_modal_sub: "तुमची भाषा निवडा. संपूर्ण अॅग्रीकनेक्ट व्यासपीठ, नाव आणि डॅशबोर्ड एकाच भाषेत लगेच अद्ययावत होईल.",
      lang_continue: "पुढे जा",
      lang_eyebrow: "बहुभाषिक अनुभव",

      title_home: "AgriConnect",
      title_login: "लॉगिन — अॅग्रीकनेक्ट",
      title_register: "खाते तयार करा — अॅग्रीकनेक्ट",
      title_verify: "खाते पडताळणी — अॅग्रीकनेक्ट",
      title_dashboard: "डॅशबोर्ड — अॅग्रीकनेक्ट",

      nav_home: "होम",
      nav_about: "आमच्याबद्दल",
      nav_services: "सेवा",
      nav_how: "कार्यप्रणाली",
      nav_contact: "संपर्क",
      nav_login: "लॉगिन",
      nav_get_started: "सुरू करा",
      nav_dashboard: "डॅशबोर्ड",
      nav_logout: "लॉगआउट",

      hero_eyebrow: "एकात्मिक ग्रामीण कृषी-तंत्रज्ञान व्यासपीठ",
      hero_title_1: "शेतकऱ्यांना जोडणे.",
      hero_title_2: "सक्षम करणे",
      hero_title_3: "ग्रामीण समुदायांना.",
      hero_lead: "अॅग्रीकनेक्ट पीक बाजारपेठ, कुशल शेतमजूर, अवजारे भाडेतत्त्व, कृषी अवशेष देवाणघेवाण, सरकारी योजना आणि प्रमाणित कृषी तज्ज्ञांना एका आधुनिक व सोप्या डिजिटल मंचावर एकत्र आणते.",
      hero_explore: "सेवा पहा",
      hero_join: "अॅग्रीकनेक्टमध्ये सामील व्हा",
      hero_trust_1: "थेट बाजारपेठ संपर्क",
      hero_trust_2: "पडताळलेल्या ग्रामीण भूमिका",
      hero_trust_3: "सोपी व सुलभ रचना",
      float_1_label: "एकात्मिक केंद्र",
      float_1_val: "६ मुख्य कृषी सेवा",
      float_2_label: "पारदर्शक व्यापार",
      float_2_val: "शेतकरी ते थेट खरेदीदार",
      strip_1: "योग्य पीक व्यापार",
      strip_2: "कुशल कामगार",
      strip_3: "भाडेतत्त्वावरील यंत्रणा",
      strip_4: "पर्यावरणपूरक कृषी अर्थव्यवस्था",

      svc_eyebrow: "व्यासपीठावरील सेवा",
      svc_title: "ग्रामीण शेतीसाठी आवश्यक सर्वकाही एकाच ठिकाणी",
      svc_sub: "पीक विक्रीपासून वेळेवर तज्ज्ञ मार्गदर्शनापर्यंत प्रत्येक विभाग शेतकऱ्यांच्या दैनंदिन गरजा सोडवतो.",
      svc_all_btn: "सर्व सेवा पहा",
      svc_explore: "तपशील पहा",
      svc_tag_1: "थेट व्यापार",
      svc_tag_2: "कामगार",
      svc_tag_3: "यंत्रणा",
      svc_tag_4: "शाश्वत शेती",
      svc_tag_5: "सरकारी मदत",
      svc_tag_6: "सल्लागार",
      svc_1_title: "पीक बाजारपेठ",
      svc_1_desc: "आपले पीक थेट नोंदवा, खरेदीदारांच्या दरांची तुलना करा आणि मध्यस्थांशिवाय योग्य भाव मिळवा.",
      svc_2_title: "शेतमजूर सेवा",
      svc_2_desc: "पेरणी, खुरपणी आणि काढणीसाठी विश्वसनीय स्थानिक मजूर सहज जोडा आणि रोजगार संधी वाढवा.",
      svc_3_title: "अवजारे भाडेतत्त्व",
      svc_3_desc: "ट्रॅक्टर, हार्वेस्टर, पेरणी यंत्रे आणि फवारणी पंप परवडणाऱ्या भाड्याने वेळेवर मिळवा.",
      svc_4_title: "कृषी अवशेष देवाणघेवाण",
      svc_4_desc: "काडीकचरा व सेंद्रिय अवशेष बायोमास व खत उत्पादकांना विकून अतिरिक्त उत्पन्न मिळवा.",
      svc_5_title: "सरकारी योजना",
      svc_5_desc: "अनुदान, पीक विमा व सिंचन योजनांची माहिती पात्रता यादीसह स्पष्टपणे जाणून घ्या.",
      svc_6_title: "कृषी तज्ज्ञ",
      svc_6_desc: "पीक निवड, कीड नियंत्रण व माती आरोग्यासाठी अनुभवी तज्ज्ञांचा व्यावहारिक सल्ला घ्या.",

      how_eyebrow: "कार्यप्रणाली",
      how_title: "चार सोप्या टप्प्यांत समृद्ध शेतीची सुरुवात करा",
      how_sub: "प्रत्येक ग्रामीण सदस्याला काही मिनिटांत सहकार्य सुरू करता येईल अशी सोपी रचना.",
      step_1_t: "खाते तयार करा",
      step_1_d: "प्राथमिक माहिती भरून सुरक्षित अॅग्रीकनेक्ट खाते त्वरित तयार करा.",
      step_2_t: "तुमची भूमिका निवडा",
      step_2_d: "शेतकरी, खरेदीदार, मजूर, अवजारे मालक, पुरवठादार, वाहतूकदार किंवा तज्ज्ञ निवडा.",
      step_3_t: "कृषी सेवांचा लाभ घ्या",
      step_3_d: "विक्री, मजूर, यंत्रे, अवशेष व्यापार, योजना व सल्ला एकाच डॅशबोर्डवरून सांभाळा.",
      step_4_t: "जोडा आणि प्रगती करा",
      step_4_d: "विश्वासार्ह स्थानिक भागीदारी वाढवा आणि गावाची दीर्घकालीन समृद्धी साधा.",

      hl_eyebrow: "ठळक वैशिष्ट्ये",
      hl_title: "सशक्त व स्वावलंबी ग्रामीण समुदायांसाठी तयार केलेले",
      hl_sub: "अॅग्रीकनेक्ट शेती अर्थशास्त्र आणि डिजिटल सुविधांचा समतोल संगम साधते.",
      hl_1_t: "शेतकरी व ग्रामीण समुदाय",
      hl_1_d: "कुटुंबाचे उत्पन्न, सन्मान आणि डिजिटल संधींपर्यंत समान पोहोच वाढवणे.",
      hl_2_t: "कृषी संसाधने",
      hl_2_d: "यंत्रे, मजूर, माती सल्ला व सरकारी योजना प्रत्येक शेताजवळ.",
      hl_3_t: "बाजारपेठ जोडणी",
      hl_3_d: "उत्पादक आणि खरेदीदार यांच्यात थेट व पारदर्शक व्यवहार.",
      hl_4_t: "एकात्मिक ग्रामविकास",
      hl_4_d: "ग्रामीण गरजांना एका सहकार्यपूर्ण डिजिटल रचनेत एकत्र आणणे.",
      stat_1: "एकात्मिक सेवा विभाग",
      stat_2: "जोडलेल्या ग्रामीण भूमिका",
      stat_3: "थेट लाभार्थी केंद्र",
      stat_4: "सतत उपलब्धता दृष्टिकोन",

      about_eyebrow: "अॅग्रीकनेक्ट बद्दल",
      about_title: "ग्रामीण शेतीतील अडथळे दूर करणारा सेतू",
      about_p1: "आज अनेक शेतकऱ्यांना पीक विक्री, मजूर, महागडी यंत्रणा आणि सरकारी योजनांसाठी विखुरलेल्या माध्यमांवर अवलंबून राहावे लागते.",
      about_p2: "अॅग्रीकनेक्ट एक विश्वासार्ह डिजिटल व्यासपीठ देते जिथे ग्रामीण समुदाय निष्पक्ष व्यापार करून एकत्र प्रगती करू शकतात.",
      about_badge_t: "उद्देशपूर्ण कृषी तंत्रज्ञान",
      about_badge_s: "मातीपासून बाजारपेठेपर्यंत खरे समाधान",
      about_cta: "आमच्याशी भागीदारी करा",
      about_how: "कार्यप्रणाली पहा",

      cta_title: "स्मार्ट ग्रामीण व्यवस्थेचा भाग होण्यासाठी तयार आहात का?",
      cta_sub: "शेतकरी, खरेदीदार, मजूर, अवजारे मालक आणि तज्ज्ञांसह अॅग्रीकनेक्टमध्ये सामील व्हा.",
      cta_btn: "आजच सुरू करा",
      contact_eyebrow: "संपर्क साधा",
      contact_title: "चला मिळून मजबूत ग्रामीण समुदाय घडवूया",
      contact_sub: "अॅग्रीकनेक्ट किंवा भागीदारीबद्दल काहीही प्रश्न असल्यास आम्हाला संपर्क करा.",
      contact_info_title: "संपर्क माहिती",
      contact_info_sub: "सामान्य चौकशी, सामुदायिक सहभाग किंवा संस्थागत भागीदारीसाठी आमच्या टीमशी जोडा.",
      contact_email_lbl: "ईमेल पत्ता",
      contact_phone_lbl: "फोन नंबर",
      contact_loc_lbl: "स्थान",
      contact_hours_lbl: "सहायता वेळ",
      contact_form_title: "आम्हाला संदेश पाठवा",
      contact_name: "पूर्ण नाव *",
      contact_email: "ईमेल पत्ता *",
      contact_phone: "फोन नंबर",
      contact_topic: "मला यामध्ये रस आहे *",
      contact_msg: "संदेश *",
      contact_send: "संदेश पाठवा",
      footer_desc: "पीक बाजारपेठ, कुशल मजूर, यंत्रणा, अवशेष देवाणघेवाण, सरकारी योजना व तज्ज्ञ सल्ला जोडणारे आधुनिक कृषी-तंत्रज्ञान व्यासपीठ.",
      footer_quick: "जलद दुवे",
      footer_services: "सेवा",
      footer_contact: "संपर्क",
      footer_rights: "सर्व हक्क राखीव.",

      back_home: "होमवर परत जा",
      back_login: "लॉगिनवर परत जा",
      login_title: "अॅग्रीकनेक्टमध्ये साइन इन करा",
      login_sub: "पुढे जाण्यासाठी ईमेल किंवा मोबाईल नंबर टाका.",
      login_identifier: "ईमेल किंवा मोबाईल नंबर *",
      login_password: "पासवर्ड *",
      login_forgot: "पासवर्ड विसरलात?",
      login_remember: "या डिव्हाइसवर लक्षात ठेवा",
      login_btn: "साइन इन करा",
      login_new: "अॅग्रीकनेक्टवर नवीन आहात?",
      login_create: "खाते तयार करा",
      reg_title: "अॅग्रीकनेक्ट खाते तयार करा",
      reg_sub: "तुमचा भूमिका-आधारित डॅशबोर्ड सुरू करण्यासाठी टप्पे पूर्ण करा.",
      reg_have: "आधीच खाते आहे का?",
      reg_signin: "येथे साइन इन करा",
      reg_step1: "खाते तपशील",
      reg_step2: "भूमिका निवडा",
      reg_step3: "तपासा आणि सबमिट करा",
      verify_title: "तुमचे खाते पडताळून घ्या",
      verify_sub: "खाते सुरू करण्यासाठी ईमेल किंवा मोबाईल ओटीपी पडताळणी निवडा.",
      verify_btn: "पडताळणी करा व डॅशबोर्ड उघडा",
      verify_skip: "सध्या वगळा",

      role_farmer: "शेतकरी",
      role_labour: "शेतमजूर",
      role_equipment_owner: "अवजारे मालक",
      role_buyer: "खरेदीदार / व्यापारी",
      role_waste_buyer: "अवशेष खरेदीदार",
      role_supplier: "पुरवठादार",
      role_transporter: "वाहतूकदार",
      role_village_coordinator: "ग्राम समन्वयक",
      role_expert: "कृषी तज्ज्ञ",
      role_cooperative: "एफपीओ / सहकारी संस्था",
      role_other: "इतर सामुदायिक भूमिका",

      dash_overview: "सारांश",
      dash_modules: "कार्यक्षेत्र विभाग",
      dash_account: "खाते",
      dash_settings: "प्रोफाईल आणि सेटिंग्ज",
      dash_public_home: "मुख्य पान",
      dash_notifications: "सूचना",
      dash_mark_read: "सर्व वाचलेले करा",
      dash_welcome: "पुन्हा स्वागत आहे",
      dash_switch_role: "भूमिका बदला",
      dash_pending_title: "प्रलंबित विनंत्या व कामे",
      dash_recent_title: "अलीकडील घडामोडी",
      dash_all_caught_up: "सध्या कोणतीही प्रलंबित विनंती नाही. रिअल-टाइम काम पाहण्यासाठी नोंदी जोडा.",
      dash_no_data_chart: "अजून माहिती नाही — लाईव्ह आलेख पाहण्यासाठी नोंदी जोडा.",
      dash_live_chart_title: "कार्यक्षेत्र विभाग — लाईव्ह नोंद संख्या",
      dash_no_activity: "अजून कोणतीही घडामोड नोंदवलेली नाही.",
      dash_total_records: "एकूण नोंदी",
      dash_pending_open: "प्रलंबित / सुरू",
      dash_active_done: "सक्रिय / पूर्ण",
      dash_visible_rows: "दिसणाऱ्या ओळी",
      dash_all_statuses: "सर्व स्थिती",
      dash_sort: "क्रम लावा",
      dash_csv: "सीएसव्ही",
      dash_add: "जोडा",
      dash_edit: "संपादित करा",
      dash_delete: "हटवा",
      dash_view: "पहा",
      dash_save: "नोंद जतन करा",
      dash_cancel: "रद्द करा",
      dash_close: "बंद करा",
      dash_no_records: "अजून कोणतीही नोंद नाही. पहिली खरी नोंद जोडण्यासाठी 'जोडा' वर क्लिक करा.",
      dash_clear_filters: "फिल्टर काढा",
      dash_search_placeholder: "नोंदी शोधा...",
      dash_live_realtime: "लाईव्ह सारांश",
      dash_logout_q: "पोर्टलवरून लॉगआउट करायचे का?",
      dash_logout_sub: "तुम्ही या डिव्हाइसवरील सध्याच्या अॅग्रीकनेक्ट सत्रातून बाहेर पडाल.",
      dash_logout_confirm: "होय, लॉगआउट करा",
      dash_delete_q: "नोंद हटवायची का?",
      dash_delete_confirm: "होय, हटवा",
      dash_profile_details: "प्रोफाईल तपशील",
      dash_save_profile: "प्रोफाईल जतन करा",
      dash_switch_role_title: "भूमिका डॅशबोर्ड बदला (१० भूमिका)",
      dash_data_controls: "डेटा नियंत्रण",
      dash_clear_data: "या भूमिकेचा डेटा साफ करा",
    },
  };

  /* ------------------------------------------------------------------------
     State & Dynamic Indic Font Loader
     ------------------------------------------------------------------------ */
  function getLang() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      return DICT[saved] ? saved : "en";
    } catch {
      return "en";
    }
  }

  function hasChosenLanguage() {
    try {
      return Boolean(localStorage.getItem(LANG_KEY));
    } catch {
      return true;
    }
  }

  function getLangMeta(code) {
    return LANGUAGES.find((l) => l.code === code) || LANGUAGES[0];
  }

  function loadGoogleFontOnce(id, href) {
    if (document.getElementById(id)) return;
    const link = document.createElement("link");
    link.id = id;
    link.rel = "stylesheet";
    link.href = href;
    document.head.appendChild(link);
  }

  function ensureScriptFonts(lang) {
    // Always load Devanagari (Sanskrit-inspired Tiro Devanagari Hindi + crisp Noto Sans Devanagari)
    // whenever Hindi or Marathi is selected (or in the language picker modal!).
    if (lang === "hi" || lang === "mr" || lang === "picker") {
      loadGoogleFontOnce(
        "acFontDevanagari",
        "https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700;800&family=Tiro+Devanagari+Hindi:ital@0;1&display=swap"
      );
    }
    const meta = getLangMeta(lang);
    if (meta.font && meta.font !== "devanagari") {
      loadGoogleFontOnce(
        `acFont_${lang}`,
        `https://fonts.googleapis.com/css2?family=${meta.font}&display=swap`
      );
    }
  }

  function t(key, fallback) {
    const lang = getLang();
    return DICT[lang]?.[key] ?? DICT.en[key] ?? fallback ?? key;
  }

  function getBrandHtml(accentClass = "ac-brand-accent") {
    const parts = BRAND_PARTS[getLang()] || BRAND_PARTS.en;
    return `${parts[0]}<span class="${accentClass}">${parts[1]}</span>`;
  }

  function applyPageTitle() {
    const page = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    const map = {
      "index.html": "title_home",
      "": "title_home",
      "login.html": "title_login",
      "register.html": "title_register",
      "verify.html": "title_verify",
      "dashboard.html": "title_dashboard",
    };
    const key = map[page];
    if (key) document.title = t(key, document.title);
  }

  function label(text) {
    const lang = getLang();
    return window.AgriDashLabels?.[lang]?.[text] || text;
  }

  function applyTranslations(root = document) {
    const lang = getLang();
    ensureScriptFonts(lang);
    document.documentElement.lang = lang;
    document.documentElement.setAttribute("data-ac-lang", lang);

    // Keep brand wordmark uniform "AgriConnect" across all languages
    root.querySelectorAll("[data-i18n-brand]").forEach((el) => {
      const accent = el.getAttribute("data-brand-accent") || "ac-brand-accent";
      el.innerHTML = getBrandHtml(accent);
    });

    // Localize plain text keys (keep website name AgriConnect in English)
    root.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = t(key, null);
      if (val !== null) el.textContent = normalizeBrandWord(val);
    });

    // Localize placeholders
    root.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      const val = t(key, null);
      if (val !== null) el.setAttribute("placeholder", normalizeBrandWord(val));
    });

    // Update page title & switcher pill labels
    applyPageTitle();
    document.title = normalizeBrandWord(document.title);
    const meta = getLangMeta(lang);
    root.querySelectorAll("[data-current-lang-label]").forEach((el) => {
      el.textContent = meta.native;
    });
  }

  function normalizeBrandWord(str) {
    return String(str)
      .replace(/एग्रीकनेक्ट|अॅग्रीकनेक्ट/g, "AgriConnect")
      .replace(/AgriConnectमध्ये/g, "AgriConnect मध्ये")
      .replace(/AgriConnectवर/g, "AgriConnect वर");
  }

  const listeners = new Set();

  function setLang(code) {
    if (!DICT[code]) return;
    try {
      localStorage.setItem(LANG_KEY, code);
    } catch {
      // Ignore storage errors
    }
    applyTranslations();
    listeners.forEach((cb) => {
      try { cb(code); } catch { /* ignore */ }
    });
  }

  function onChange(cb) {
    listeners.add(cb);
  }

  /* ------------------------------------------------------------------------
     Inject Devanagari / Sanskrit-Style Typography Rules & Language Switcher CSS
     ------------------------------------------------------------------------ */
  function injectStyles() {
    if (document.getElementById("acI18nStyles")) return;
    const style = document.createElement("style");
    style.id = "acI18nStyles";
    style.textContent = `
      /* Explicit English Typography & Anti-Bleed Rules (Poppins) */
      html[lang="en"] body,
      html[lang="en"] button,
      html[lang="en"] input,
      html[lang="en"] select,
      html[lang="en"] textarea {
        font-family: "Poppins", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
        line-height: 1.6;
      }

      html[lang="en"] h1,
      html[lang="en"] h2,
      html[lang="en"] .ac-hero-title,
      html[lang="en"] .section-title {
        font-family: "Poppins", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
        letter-spacing: -0.028em !important;
        text-wrap: balance;
      }

      html[lang="en"] .ac-hero-title {
        font-size: clamp(2.15rem, 4.1vw, 3.45rem) !important;
        line-height: 1.12 !important;
      }

      html[lang="en"] .section-title {
        font-size: clamp(1.75rem, 2.8vw, 2.45rem) !important;
        line-height: 1.2 !important;
      }

      html[lang="en"] h3,
      html[lang="en"] h4,
      html[lang="en"] h5,
      html[lang="en"] h6 {
        font-family: "Poppins", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
        letter-spacing: -0.015em !important;
        line-height: 1.28;
      }

      html[lang="en"] p {
        text-wrap: pretty;
      }

      /* Always keep English brand wordmark "AgriConnect" crisp in Poppins across all 3 languages */
      [data-i18n-brand] {
        font-family: "Poppins", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
        letter-spacing: -0.025em !important;
        line-height: 1.1 !important;
        white-space: nowrap;
      }

      /* Dedicated Devanagari / Sanskrit-inspired Typography for Hindi & Marathi */
      html[lang="hi"] body,
      html[lang="mr"] body,
      html[lang="hi"] button,
      html[lang="mr"] button,
      html[lang="hi"] input,
      html[lang="mr"] input,
      html[lang="hi"] select,
      html[lang="mr"] select,
      html[lang="hi"] textarea {
        font-family: "Noto Sans Devanagari", "Poppins", sans-serif !important;
        line-height: 1.72;
      }

      html[lang="hi"] h1,
      html[lang="mr"] h1,
      html[lang="hi"] h2,
      html[lang="mr"] h2,
      html[lang="hi"] .ac-hero-title,
      html[lang="mr"] .ac-hero-title,
      html[lang="hi"] .section-title,
      html[lang="mr"] .section-title {
        font-family: "Tiro Devanagari Hindi", "Noto Sans Devanagari", serif !important;
        letter-spacing: 0.005em !important;
        line-height: 1.3 !important;
      }

      html[lang="hi"] h3, html[lang="mr"] h3,
      html[lang="hi"] h4, html[lang="mr"] h4,
      html[lang="hi"] h5, html[lang="mr"] h5 {
        font-family: "Noto Sans Devanagari", "Poppins", sans-serif !important;
        letter-spacing: 0 !important;
        line-height: 1.38;
      }

      /* Prevent awkward wrapping on navbar links & action buttons in every language */
      .ac-nav-link,
      .btn-ac-primary,
      .btn-ac-secondary,
      .btn-ac-gold,
      .btn-ac-logout,
      .ac-lang-btn {
        white-space: nowrap;
        flex-shrink: 0;
      }

      /* End Typography rules */

      .ac-lang-btn {
        display: inline-flex;
        align-items: center;
        gap: 0.4rem;
        height: 38px;
        padding: 0 0.85rem;
        border-radius: 999px;
        border: 1.5px solid rgba(15, 61, 46, 0.16);
        background-color: #ffffff;
        color: #0f3d2e;
        font-size: 0.83rem;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.2s ease;
        white-space: nowrap;
      }
      .ac-lang-btn:hover {
        border-color: #1b6b4a;
        background-color: #f2f8f5;
      }
      .ac-lang-menu {
        min-width: 230px;
        max-height: 360px;
        overflow-y: auto;
        border-radius: 16px;
        border: 1px solid rgba(15, 61, 46, 0.12);
        box-shadow: 0 18px 42px rgba(9, 37, 28, 0.16);
        padding: 0.45rem;
      }
      .ac-lang-option {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.65rem;
        width: 100%;
        padding: 0.55rem 0.78rem;
        border: none;
        border-radius: 10px;
        background: transparent;
        color: #11221c;
        font-size: 0.86rem;
        text-align: left;
        cursor: pointer;
      }
      .ac-lang-option:hover { background-color: #f2f8f5; }
      .ac-lang-option.active {
        background-color: #e7f4ed;
        color: #0f3d2e;
        font-weight: 700;
      }
      .ac-lang-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 0.85rem;
      }
      @media (max-width: 767.98px) {
        .ac-lang-grid { grid-template-columns: 1fr; }
      }
      .ac-lang-card {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;
        padding: 1.15rem 1.2rem;
        border-radius: 16px;
        border: 1.5px solid rgba(15, 61, 46, 0.16);
        background-color: #fbfcfb;
        cursor: pointer;
        text-align: left;
        transition: all 0.2s ease;
      }
      .ac-lang-card:hover {
        border-color: #22845a;
        background-color: #f2f8f5;
        transform: translateY(-2px);
      }
      .ac-lang-card.selected {
        border-color: #0f3d2e;
        background-color: #e7f4ed;
        box-shadow: 0 0 0 3px rgba(46, 158, 109, 0.16);
      }
      .ac-lang-native {
        font-size: 1.06rem;
        font-weight: 700;
        color: #09251c;
        line-height: 1.25;
      }
      .ac-lang-en {
        font-size: 0.76rem;
        color: #5b7068;
      }
    `;
    document.head.appendChild(style);
  }

  function renderDropdowns() {
    document.querySelectorAll("[data-lang-switcher]").forEach((host) => {
      const current = getLang();
      const meta = getLangMeta(current);
      host.innerHTML = `
        <div class="dropdown">
          <button type="button" class="ac-lang-btn dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false" aria-label="Change language">
            <i class="bi bi-translate text-emerald"></i>
            <span data-current-lang-label>${meta.native}</span>
          </button>
          <div class="dropdown-menu dropdown-menu-end ac-lang-menu">
            ${LANGUAGES.map(
              (l) => `
                <button type="button" class="ac-lang-option ${l.code === current ? "active" : ""}" data-pick-lang="${l.code}">
                  <span><strong>${l.native}</strong> <span class="text-muted small">(${l.name})</span></span>
                  ${l.code === current ? '<i class="bi bi-check2 text-emerald"></i>' : ""}
                </button>
              `
            ).join("")}
          </div>
        </div>
      `;
      host.querySelectorAll("[data-pick-lang]").forEach((btn) => {
        btn.addEventListener("click", () => {
          setLang(btn.dataset.pickLang);
          renderDropdowns();
        });
      });
    });
  }

  function openLanguagePicker(forceOpen = false) {
    if (!forceOpen && hasChosenLanguage()) return;
    if (typeof window.bootstrap === "undefined") return;
    ensureScriptFonts("picker");

    let modalEl = document.getElementById("startupLangModal");
    if (!modalEl) {
      modalEl = document.createElement("div");
      modalEl.id = "startupLangModal";
      modalEl.className = "modal fade";
      modalEl.tabIndex = -1;
      modalEl.setAttribute("data-bs-backdrop", "static");
      modalEl.setAttribute("data-bs-keyboard", "false");
      modalEl.setAttribute("aria-labelledby", "startupLangTitle");
      modalEl.innerHTML = `
        <div class="modal-dialog modal-dialog-centered modal-lg">
          <div class="modal-content" style="border:none;border-radius:26px;overflow:hidden;box-shadow:0 28px 64px rgba(9,37,28,0.22);">
            <div class="modal-header border-0 text-white" style="background:linear-gradient(135deg,#09251c 0%,#1b6b4a 100%);padding:1.6rem 1.85rem;">
              <div>
                <div class="small fw-semibold text-uppercase mb-1" style="color:#f0b85b;letter-spacing:0.06em;">
                  <i class="bi bi-translate me-1"></i> <span data-i18n-brand data-brand-accent="text-white">AgriConnect</span> · <span data-i18n="lang_eyebrow">Multi-Language Experience</span>
                </div>
                <h5 class="modal-title fw-bold mb-1" id="startupLangTitle" data-i18n="lang_modal_title">Choose Your Preferred Language</h5>
                <div class="small text-white-50" data-i18n="lang_modal_sub">Select your language. The entire platform, brand name, and dashboard will update together.</div>
              </div>
            </div>
            <div class="modal-body p-4">
              <div class="ac-lang-grid" id="startupLangGrid"></div>
              <div class="d-flex justify-content-end mt-4 pt-2 border-top">
                <button type="button" id="startupLangConfirm" class="btn-ac-primary btn-ac-lg">
                  <span data-i18n="lang_continue">Continue</span> <i class="bi bi-arrow-right"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(modalEl);
    }

    let pendingLang = getLang();
    const grid = modalEl.querySelector("#startupLangGrid");

    const drawGrid = () => {
      grid.innerHTML = LANGUAGES.map(
        (l) => `
          <button type="button" class="ac-lang-card ${l.code === pendingLang ? "selected" : ""}" data-startup-lang="${l.code}">
            <div>
              <div class="ac-lang-native">${l.native}</div>
              <div class="ac-lang-en">${l.name} · ${l.region}</div>
            </div>
            <i class="bi ${l.code === pendingLang ? "bi-check-circle-fill text-emerald fs-5" : "bi-circle text-muted"}"></i>
          </button>
        `
      ).join("");

      grid.querySelectorAll("[data-startup-lang]").forEach((btn) => {
        btn.addEventListener("click", () => {
          pendingLang = btn.dataset.startupLang;
          setLang(pendingLang);
          renderDropdowns();
          drawGrid();
        });
      });
    };

    drawGrid();
    applyTranslations(modalEl);

    const modal = window.bootstrap.Modal.getOrCreateInstance(modalEl);
    modalEl.querySelector("#startupLangConfirm").onclick = () => {
      setLang(pendingLang);
      renderDropdowns();
      modal.hide();
    };
    modal.show();
  }

  function init() {
    injectStyles();
    renderDropdowns();
    applyTranslations();
    // Disable right-click context menu & dragging across all pages
    document.addEventListener("contextmenu", (e) => e.preventDefault());
    document.addEventListener("dragstart", (e) => {
      if (e.target && (e.target.tagName === "IMG" || e.target.tagName === "A")) {
        e.preventDefault();
      }
    });
    document.addEventListener("selectstart", (e) => {
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || e.target?.isContentEditable) return;
      e.preventDefault();
    });
    if (!hasChosenLanguage() || !DICT[getLang()]) {
      openLanguagePicker(true);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.AgriI18n = {
    LANGUAGES,
    BRAND_PARTS,
    getLang,
    setLang,
    t,
    label,
    getBrandHtml,
    applyTranslations,
    renderDropdowns,
    openLanguagePicker,
    onChange,
  };
})();
