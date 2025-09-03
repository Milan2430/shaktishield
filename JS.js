document.addEventListener('DOMContentLoaded', () => {
    // --- Language Translation Setup ---
    const translations = {
        en: {
            // General
            page_title: "SHAKTISHIELD- Anonymous Women's Safety Platform",
            brand_name: "SHAKTISHIELD",
            select_option: "Select an option",
            btn_next: "Next",
            btn_back: "Back",
            btn_submit_report: "Submit Report",
            notification_success_submit: "Your anonymous report has been submitted successfully!",
            notification_error_required_fields: "Please fill in all required fields for Incident Details.",
            notification_error_city_town: "Please provide the City/Town for the incident location.",
            notification_error_contact_details: "Please provide contact details for the selected contact method.",
            notification_error_review_fields: "Please review all fields before submitting.",
            
            // Navigation
            nav_home: "Home",
            nav_about: "About",
            nav_report: "Report",
            nav_resources: "Resources",
            nav_emergency_contacts: "Emergency Contacts",

            // Hero Section
            hero_title: "Your Safety Matters",
            hero_subtitle: "Report incidents anonymously and get the help you deserve without fear of exposure",
            btn_report_incident: "Report Incident",
            btn_emergency_help: "Emergency Help",

            // About Section
            about_title: "About SHAKTISHIELD",
            about_card1_title: "Anonymous Reporting",
            about_card1_text: "Your identity remains completely confidential. No personal information is required to submit a report.",
            about_card2_title: "Immediate Assistance",
            about_card2_text: "Your report is immediately sent to authorities who can help, with your location automatically shared.",
            about_card3_title: "Support Resources",
            about_card3_text: "Access to counseling, legal aid, and shelters regardless of whether you file an official report.",

            // How It Works Section
            how_it_works_title: "How It Works",
            how_it_works_step1_title: "Report Anonymously",
            how_it_works_step1_text: "Fill out our simple form with details of the incident. No personal information is required.",
            how_it_works_step2_title: "Location Tracking",
            how_it_works_step2_text: "Your approximate location is automatically shared with authorities (you can disable this).",
            how_it_works_step3_title: "Immediate Response",
            how_it_works_step3_text: "Local authorities receive your report and can respond to help you immediately.",
            how_it_works_step4_title: "Follow-up Support",
            how_it_works_step4_text: "Access to counseling, legal aid, and shelters whether you pursue official action or not.",

            // Report Section - Tabs
            report_title: "File an Anonymous Report",
            tab_incident_details: "Incident Details",
            tab_location: "Location",
            tab_additional_info: "Additional Info",
            tab_review: "Review",

            // Incident Tab
            incident_tab_title: "Tell us what happened",
            incident_type_label: "Type of Incident *",
            incident_type_harassment: "Verbal Harassment",
            incident_type_physical: "Physical Assault",
            incident_type_sexual: "Sexual Assault",
            incident_type_domestic: "Domestic Violence",
            incident_type_stalking: "Stalking",
            incident_type_other: "Other",
            incident_time_label: "When did it happen? *",
            incident_description_label: "Description of what happened *",
            incident_description_placeholder: "Provide as much detail as you feel comfortable sharing",
            know_perpetrator_label: "I know who did this",
            perpetrator_name_label: "Perpetrator's Name (if known)",
            perpetrator_name_placeholder: "Optional",
            perpetrator_relationship_label: "Relationship to Perpetrator",
            perpetrator_relationship_placeholder: "Optional",

            // Location Tab
            location_tab_title: "Where did it happen?",
            use_current_location_label: "Use my current location *",
            share_location_label: "Automatically share my approximate location",
            share_location_info: "We'll only share your approximate location (within 500m) to help authorities respond",
            location_city_label: "City/Town *",
            location_exact_label: "Exact Location",
            location_exact_placeholder: "Street address or landmark",
            map_placeholder_alt: "Map showing approximate location detection with privacy-protected radius",

            // Additional Info Tab
            additional_tab_title: "Additional Information",
            evidence_label: "Do you have any evidence?",
            evidence_photos: "Photos",
            evidence_videos: "Videos",
            evidence_messages: "Texts/Messages",
            evidence_witnesses: "Witnesses",
            support_resources_question: "Would you like to receive support resources?",
            support_counseling: "Counseling services",
            support_legal: "Legal assistance",
            support_shelter: "Shelter information",
            contact_method_question: "How would you like authorities to contact you?",
            contact_method_anonymous: "Anonymous (no contact)",
            contact_method_secure_message: "Secure message through this platform",
            contact_method_alternative_number: "Alternative phone number (not your personal number)",
            contact_details_label: "Contact Details",
            contact_details_placeholder: "Enter contact details",
            contact_details_info: "This will only be shared with authorities handling your case",

            // Review Tab
            review_tab_title: "Review Your Report",
            review_incident_type_label: "Incident Type:",
            review_when_label: "When:",
            review_description_label: "Description:",
            review_perpetrator_known_label: "Perpetrator Known:",
            review_perpetrator_name_label: "Perpetrator Name:",
            review_perpetrator_relationship_label: "Relationship:",
            review_location_shared_label: "Location Shared:",
            review_city_town_label: "City/Town:",
            review_exact_location_label: "Exact Location:",
            review_evidence_label: "Evidence:",
            review_support_resources_label: "Support Resources Requested:",
            review_contact_method_label: "Contact Method:",
            review_contact_details_label: "Contact Details:",
            review_not_provided: "Not provided",
            review_yes: "Yes",
            review_no: "No",
            review_yes_approximate: "Yes (Approximate)",
            review_none: "None",

            // Resources Section
            resources_title: "Resources & Support",
            resources_helplines_title: "Helplines & Hotlines",
            resources_helplines_women: "**National Women's Helpline:** 1091 (India) - 24/7 support for women in distress.",
            resources_helplines_childline: "**Childline India:** 1098 - For children in need of care and protection.",
            resources_helplines_cyber_crime: "**Cyber Crime Helpline (India):** 1930 / 155260 - For reporting cyber crimes against women and children.",
            resources_helplines_police: "**Women's Safety Cell / Police Helpline:** 112 (All India Emergency) - Integrated emergency services.",
            resources_legal_title: "Legal Aid & Rights",
            resources_legal_nalsa: "**National Legal Services Authority (NALSA) (India):** Provides free legal services to the weaker sections of society.",
            resources_legal_slsa: "**State Legal Services Authorities (SLSAs):** Contact your state's legal services authority for local support.",
            resources_legal_dlsa: "**District Legal Services Authorities (DLSAs):** For legal aid at the district level.",
            resources_legal_advocates: "**Women's Rights Advocates:** Connect with NGOs and legal organizations specializing in women's rights in India.",
            resources_legal_rights_info: "**Understanding Your Rights:** Information on laws related to domestic violence, sexual harassment, and assault under Indian Penal Code (IPC) and other relevant acts.",
            resources_counseling_title: "Counseling & Mental Health",
            resources_counseling_govt: "**Government Counseling Centers:** Many state governments offer free or subsidized counseling services.",
            resources_counseling_ngos: "**NGOs & Support Groups:** Organizations like Sneha (Chennai) or Sangath (Goa) offer mental health support. Search for local NGOs in your city.",
            resources_counseling_online: "**Online Counseling Platforms (India-based):** Look for platforms that connect you with licensed therapists in India.",
            resources_counseling_trauma: "**Trauma-Informed Care:** Seek out mental health professionals in India specializing in trauma recovery.",
            resources_self_defense_title: "Self-Defense & Safety Tips",
            resources_self_defense_academies: "**Local Self-Defense Academies:** Many cities in India offer self-defense classes specifically for women.",
            resources_self_defense_police: "**Police-led Self-Defense Programs:** Some police departments conduct workshops for women's safety.",
            resources_self_defense_awareness: "**Awareness & Prevention:** Stay vigilant, avoid isolated areas, and trust your instincts.",
            resources_self_defense_apps: "**Safety Apps (Indian Context):** Apps like 'Himmat Plus' (Delhi Police), 'Raksha', or 'VithU' can be useful for emergencies.",
            resources_self_defense_preparedness: "**Emergency Preparedness:** Share your live location with trusted contacts, keep emergency numbers on speed dial, and know your nearest safe spots.",

            // Emergency Contacts Section
            emergency_contacts_title: "Emergency Contacts",
            emergency_police_title: "Police Emergency",
            emergency_police_info: "(All India Emergency Number)",
            emergency_women_helpline_title: "National Women's Helpline",
            emergency_women_helpline_info: "(For women in distress)",
            emergency_fire_title: "Fire Services",
            emergency_fire_info: "(For fire emergencies)",
            emergency_ambulance_title: "Ambulance Services",
            emergency_ambulance_info: "(Medical emergencies)",
            emergency_childline_title: "Childline India",
            emergency_childline_info: "(For children in need)",
            emergency_disaster_title: "Disaster Management",
            emergency_disaster_info: "(National Disaster Response Force)",

            // Footer
            footer_copyright: "&copy; 2025 SHAKTISHIELD. All rights reserved. Your safety is our priority."
        },
        hi: {
            // General
            page_title: "शक्ति शील्ड - महिलाओं की सुरक्षा के लिए गुमनाम मंच",
            brand_name: "शक्ति शील्ड",
            select_option: "एक विकल्प चुनें",
            btn_next: "अगला",
            btn_back: "वापस",
            btn_submit_report: "रिपोर्ट सबमिट करें",
            notification_success_submit: "आपकी गुमनाम रिपोर्ट सफलतापूर्वक सबमिट कर दी गई है!",
            notification_error_required_fields: "कृपया घटना विवरण के लिए सभी आवश्यक फ़ील्ड भरें।",
            notification_error_city_town: "कृपया घटना के स्थान के लिए शहर/कस्बा प्रदान करें।",
            notification_error_contact_details: "कृपया चयनित संपर्क विधि के लिए संपर्क विवरण प्रदान करें।",
            notification_error_review_fields: "कृपया सबमिट करने से पहले सभी फ़ील्ड की समीक्षा करें।",

            // Navigation
            nav_home: "होम",
            nav_about: "हमारे बारे में",
            nav_report: "रिपोर्ट करें",
            nav_resources: "संसाधन",
            nav_emergency_contacts: "आपातकालीन संपर्क",

            // Hero Section
            hero_title: "आपकी सुरक्षा मायने रखती है",
            hero_subtitle: "बिना किसी डर के घटनाओं की गुमनाम रूप से रिपोर्ट करें और वह मदद प्राप्त करें जिसके आप हकदार हैं",
            btn_report_incident: "घटना की रिपोर्ट करें",
            btn_emergency_help: "आपातकालीन सहायता",

            // About Section
            about_title: "शक्ति शील्ड के बारे में",
            about_card1_title: "गुमनाम रिपोर्टिंग",
            about_card1_text: "आपकी पहचान पूरी तरह गोपनीय रहती है। रिपोर्ट सबमिट करने के लिए किसी व्यक्तिगत जानकारी की आवश्यकता नहीं है।",
            about_card2_title: "तत्काल सहायता",
            about_card2_text: "आपकी रिपोर्ट तुरंत अधिकारियों को भेजी जाती है जो मदद कर सकते हैं, आपके स्थान को स्वचालित रूप से साझा किया जाता है।",
            about_card3_title: "समर्थन संसाधन",
            about_card3_text: "आधिकारिक रिपोर्ट दर्ज करने या न करने के बावजूद परामर्श, कानूनी सहायता और आश्रयों तक पहुंच।",

            // How It Works Section
            how_it_works_title: "यह कैसे काम करता है",
            how_it_works_step1_title: "गुमनाम रूप से रिपोर्ट करें",
            how_it_works_step1_text: "घटना के विवरण के साथ हमारा सरल फॉर्म भरें। किसी व्यक्तिगत जानकारी की आवश्यकता नहीं है।",
            how_it_works_step2_title: "स्थान ट्रैकिंग",
            how_it_works_step2_text: "आपका अनुमानित स्थान स्वचालित रूप से अधिकारियों के साथ साझा किया जाता है (आप इसे अक्षम कर सकते हैं)।",
            how_it_works_step3_title: "तत्काल प्रतिक्रिया",
            how_it_works_step3_text: "स्थानीय अधिकारियों को आपकी रिपोर्ट प्राप्त होती है और वे तुरंत आपकी मदद के लिए प्रतिक्रिया दे सकते हैं।",
            how_it_works_step4_title: "अनुवर्ती सहायता",
            how_it_works_step4_text: "आधिकारिक कार्रवाई करने या न करने पर भी परामर्श, कानूनी सहायता और आश्रयों तक पहुंच।",

            // Report Section - Tabs
            report_title: "एक गुमनाम रिपोर्ट दर्ज करें",
            tab_incident_details: "घटना विवरण",
            tab_location: "स्थान",
            tab_additional_info: "अतिरिक्त जानकारी",
            tab_review: "समीक्षा",

            // Incident Tab
            incident_tab_title: "हमें बताएं कि क्या हुआ",
            incident_type_label: "घटना का प्रकार *",
            incident_type_harassment: "मौखिक उत्पीड़न",
            incident_type_physical: "शारीरिक हमला",
            incident_type_sexual: "यौन उत्पीड़न",
            incident_type_domestic: "घरेलू हिंसा",
            incident_type_stalking: "पीछा करना",
            incident_type_other: "अन्य",
            incident_time_label: "यह कब हुआ? *",
            incident_description_label: "जो हुआ उसका विवरण *",
            incident_description_placeholder: "जितना आप साझा करने में सहज महसूस करें, उतना विवरण प्रदान करें",
            know_perpetrator_label: "मैं जानता हूँ कि यह किसने किया",
            perpetrator_name_label: "अपराधी का नाम (यदि ज्ञात हो)",
            perpetrator_name_placeholder: "वैकल्पिक",
            perpetrator_relationship_label: "अपराधी से संबंध",
            perpetrator_relationship_placeholder: "वैकल्पिक",

            // Location Tab
            location_tab_title: "यह कहाँ हुआ?",
            use_current_location_label: "मेरे वर्तमान स्थान का उपयोग करें *",
            share_location_label: "मेरे अनुमानित स्थान को स्वचालित रूप से साझा करें",
            share_location_info: "हम अधिकारियों को प्रतिक्रिया देने में मदद करने के लिए केवल आपका अनुमानित स्थान (500 मीटर के भीतर) साझा करेंगे",
            location_city_label: "शहर/कस्बा *",
            location_exact_label: "सटीक स्थान",
            location_exact_placeholder: "सड़क का पता या मील का पत्थर",
            map_placeholder_alt: "गोपनीयता-संरक्षित त्रिज्या के साथ अनुमानित स्थान का पता लगाने वाला नक्शा",

            // Additional Info Tab
            additional_tab_title: "अतिरिक्त जानकारी",
            evidence_label: "क्या आपके पास कोई सबूत है?",
            evidence_photos: "तस्वीरें",
            evidence_videos: "वीडियो",
            evidence_messages: "टेक्स्ट/संदेश",
            evidence_witnesses: "गवाह",
            support_resources_question: "क्या आप सहायता संसाधन प्राप्त करना चाहेंगे?",
            support_counseling: "परामर्श सेवाएं",
            support_legal: "कानूनी सहायता",
            support_shelter: "आश्रय जानकारी",
            contact_method_question: "आप अधिकारियों से कैसे संपर्क करना चाहेंगे?",
            contact_method_anonymous: "गुमनाम (कोई संपर्क नहीं)",
            contact_method_secure_message: "इस मंच के माध्यम से सुरक्षित संदेश",
            contact_method_alternative_number: "वैकल्पिक फोन नंबर (आपका व्यक्तिगत नंबर नहीं)",
            contact_details_label: "संपर्क विवरण",
            contact_details_placeholder: "संपर्क विवरण दर्ज करें",
            contact_details_info: "यह केवल आपके मामले को संभालने वाले अधिकारियों के साथ साझा किया जाएगा",

            // Review Tab
            review_tab_title: "अपनी रिपोर्ट की समीक्षा करें",
            review_incident_type_label: "घटना का प्रकार:",
            review_when_label: "कब:",
            review_description_label: "विवरण:",
            review_perpetrator_known_label: "अपराधी ज्ञात:",
            review_perpetrator_name_label: "अपराधी का नाम:",
            review_perpetrator_relationship_label: "संबंध:",
            review_location_shared_label: "स्थान साझा किया गया:",
            review_city_town_label: "शहर/कस्बा:",
            review_exact_location_label: "सटीक स्थान:",
            review_evidence_label: "सबूत:",
            review_support_resources_label: "अनुरोधित सहायता संसाधन:",
            review_contact_method_label: "संपर्क विधि:",
            review_contact_details_label: "संपर्क विवरण:",
            review_not_provided: "प्रदान नहीं किया गया",
            review_yes: "हाँ",
            review_no: "नहीं",
            review_yes_approximate: "हाँ (अनुमानित)",
            review_none: "कोई नहीं",

            // Resources Section
            resources_title: "संसाधन और सहायता",
            resources_helplines_title: "हेल्पलाइन और हॉटलाइन",
            resources_helplines_women: "**राष्ट्रीय महिला हेल्पलाइन:** 1091 (भारत) - संकट में महिलाओं के लिए 24/7 सहायता।",
            resources_helplines_childline: "**चाइल्डलाइन इंडिया:** 1098 - देखभाल और सुरक्षा की आवश्यकता वाले बच्चों के लिए।",
            resources_helplines_cyber_crime: "**साइबर क्राइम हेल्पलाइन (भारत):** 1930 / 155260 - महिलाओं और बच्चों के खिलाफ साइबर अपराधों की रिपोर्ट करने के लिए।",
            resources_helplines_police: "**महिला सुरक्षा प्रकोष्ठ / पुलिस हेल्पलाइन:** 112 (अखिल भारतीय आपातकालीन) - एकीकृत आपातकालीन सेवाएं।",
            resources_legal_title: "कानूनी सहायता और अधिकार",
            resources_legal_nalsa: "**राष्ट्रीय कानूनी सेवा प्राधिकरण (नालसा) (भारत):** समाज के कमजोर वर्गों को मुफ्त कानूनी सेवाएं प्रदान करता है।",
            resources_legal_slsa: "**राज्य कानूनी सेवा प्राधिकरण (एसएलएसए):** स्थानीय सहायता के लिए अपने राज्य के कानूनी सेवा प्राधिकरण से संपर्क करें।",
            resources_legal_dlsa: "**जिला कानूनी सेवा प्राधिकरण (डीएलएसए):** जिला स्तर पर कानूनी सहायता के लिए।",
            resources_legal_advocates: "**महिला अधिकार अधिवक्ता:** भारत में महिला अधिकारों में विशेषज्ञता रखने वाले गैर सरकारी संगठनों और कानूनी संगठनों से जुड़ें।",
            resources_legal_rights_info: "**अपने अधिकारों को समझना:** भारतीय दंड संहिता (आईपीसी) और अन्य प्रासंगिक अधिनियमों के तहत घरेलू हिंसा, यौन उत्पीड़न और हमले से संबंधित कानूनों पर जानकारी।",
            resources_counseling_title: "परामर्श और मानसिक स्वास्थ्य",
            resources_counseling_govt: "**सरकारी परामर्श केंद्र:** कई राज्य सरकारें मुफ्त या रियायती परामर्श सेवाएं प्रदान करती हैं।",
            resources_counseling_ngos: "**गैर सरकारी संगठन और सहायता समूह:** स्नेहा (चेन्नई) या संगत (गोवा) जैसे संगठन मानसिक स्वास्थ्य सहायता प्रदान करते हैं। अपने शहर में स्थानीय गैर सरकारी संगठनों की तलाश करें।",
            resources_counseling_online: "**ऑनलाइन परामर्श मंच (भारत-आधारित):** ऐसे मंचों की तलाश करें जो आपको भारत में लाइसेंस प्राप्त चिकित्सकों से जोड़ते हैं।",
            resources_counseling_trauma: "**आघात-सूचित देखभाल:** भारत में आघात से उबरने में विशेषज्ञता रखने वाले मानसिक स्वास्थ्य पेशेवरों की तलाश करें।",
            resources_self_defense_title: "आत्मरक्षा और सुरक्षा युक्तियाँ",
            resources_self_defense_academies: "**स्थानीय आत्मरक्षा अकादमियां:** भारत के कई शहरों में विशेष रूप से महिलाओं के लिए आत्मरक्षा कक्षाएं प्रदान की जाती हैं।",
            resources_self_defense_police: "**पुलिस के नेतृत्व वाले आत्मरक्षा कार्यक्रम:** कुछ पुलिस विभाग महिलाओं की सुरक्षा के लिए कार्यशालाएं आयोजित करते हैं।",
            resources_self_defense_awareness: "**जागरूकता और रोकथाम:** सतर्क रहें, अलग-थलग क्षेत्रों से बचें, और अपनी प्रवृत्ति पर भरोसा करें।",
            resources_self_defense_apps: "**सुरक्षा ऐप्स (भारतीय संदर्भ):** 'हिम्मत प्लस' (दिल्ली पुलिस), 'रक्षा', या 'विथयू' जैसे ऐप्स आपात स्थिति के लिए उपयोगी हो सकते हैं।",
            resources_self_defense_preparedness: "**आपातकालीन तैयारी:** अपने विश्वसनीय संपर्कों के साथ अपना लाइव स्थान साझा करें, आपातकालीन नंबरों को स्पीड डायल पर रखें, और अपने निकटतम सुरक्षित स्थानों को जानें।",

            // Emergency Contacts Section
            emergency_contacts_title: "आपातकालीन संपर्क",
            emergency_police_title: "पुलिस आपातकाल",
            emergency_police_info: "(अखिल भारतीय आपातकालीन नंबर)",
            emergency_women_helpline_title: "राष्ट्रीय महिला हेल्पलाइन",
            emergency_women_helpline_info: "(संकट में महिलाओं के लिए)",
            emergency_fire_title: "अग्निशमन सेवाएं",
            emergency_fire_info: "(आग आपात स्थिति के लिए)",
            emergency_ambulance_title: "एम्बुलेंस सेवाएं",
            emergency_ambulance_info: "(चिकित्सा आपात स्थिति)",
            emergency_childline_title: "चाइल्डलाइन इंडिया",
            emergency_childline_info: "(जरूरतमंद बच्चों के लिए)",
            emergency_disaster_title: "आपदा प्रबंधन",
            emergency_disaster_info: "(राष्ट्रीय आपदा प्रतिक्रिया बल)",

            // Footer
            footer_copyright: "&copy; 2025 शक्ति शील्ड। सर्वाधिकार सुरक्षित। आपकी सुरक्षा हमारी प्राथमिकता है।"
        }
    };

    let currentLanguage = localStorage.getItem('shaktishieldLanguage') || 'en';

    // Function to apply translations
    function applyTranslations() {
        // Translate page title
        const pageTitleElement = document.querySelector('title[data-i18n="page_title"]');
        if (pageTitleElement && translations[currentLanguage] && translations[currentLanguage].page_title) {
            pageTitleElement.textContent = translations[currentLanguage].page_title;
        }

        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.dataset.i18n;
            if (translations[currentLanguage] && translations[currentLanguage][key]) {
                element.textContent = translations[currentLanguage][key];
            }
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
            const key = element.dataset.i18nPlaceholder; // Corrected: camelCase
            if (translations[currentLanguage] && translations[currentLanguage][key]) {
                element.placeholder = translations[currentLanguage][key];
            }
        });

        document.querySelectorAll('[data-i18n-alt]').forEach(element => {
            const key = element.dataset.i18nAlt; // Corrected: camelCase
            if (translations[currentLanguage] && translations[currentLanguage][key]) {
                element.alt = translations[currentLanguage][key];
            }
        });

        // Update select options
        const incidentTypeSelect = document.getElementById('incident-type');
        if (incidentTypeSelect) {
            Array.from(incidentTypeSelect.options).forEach(option => {
                const key = option.value ? `incident_type_${option.value}` : 'select_option';
                if (translations[currentLanguage] && translations[currentLanguage][key]) {
                    option.textContent = translations[currentLanguage][key];
                }
            });
        }

        const contactMethodSelect = document.getElementById('contact-method');
        if (contactMethodSelect) {
            Array.from(contactMethodSelect.options).forEach(option => {
                const key = `contact_method_${option.value.replace('-', '_')}`;
                if (translations[currentLanguage] && translations[currentLanguage][key]) {
                    option.textContent = translations[currentLanguage][key];
                }
            });
        }

        // Set selected language in switchers
        const desktopSwitcher = document.getElementById('language-switcher');
        const mobileSwitcher = document.getElementById('mobile-language-switcher');
        if (desktopSwitcher) desktopSwitcher.value = currentLanguage;
        if (mobileSwitcher) mobileSwitcher.value = currentLanguage;

        // Re-populate review details to ensure translated labels
        if (document.getElementById('review-tab').classList.contains('active')) {
            populateReviewDetails();
        }
    }

    // --- Mobile menu toggle ---
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    // --- Language Switcher Event Listeners ---
    const languageSwitchers = document.querySelectorAll('#language-switcher, #mobile-language-switcher');
    languageSwitchers.forEach(switcher => {
        switcher.addEventListener('change', (event) => {
            currentLanguage = event.target.value;
            localStorage.setItem('shaktishieldLanguage', currentLanguage);
            applyTranslations();
        });
    });

    // --- Notification handling ---
    const statusNotification = document.getElementById('status-notification');
    const notificationMessage = document.getElementById('notification-message');
    const notificationIcon = statusNotification.querySelector('i');

    function showNotification(messageKey, type = 'success') {
        const message = translations[currentLanguage][messageKey] || messageKey; // Fallback to key if translation not found
        notificationMessage.textContent = message;
        statusNotification.classList.remove('success', 'error');
        notificationIcon.className = 'fas'; // Reset icon class

        if (type === 'success') {
            statusNotification.classList.add('success');
            notificationIcon.classList.add('fa-check-circle');
        } else if (type === 'error') {
            statusNotification.classList.add('error');
            notificationIcon.classList.add('fa-times-circle');
        }
        
        statusNotification.classList.add('show');
        setTimeout(() => {
            statusNotification.classList.remove('show');
        }, 5000);
    }

    // --- Report Form Tab Navigation Logic ---
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    const nextButtons = document.querySelectorAll('.next-btn');
    const prevButtons = document.querySelectorAll('.prev-btn');
    const progressBarFill = document.getElementById('progress-fill');
    const reportForm = document.getElementById('report-form');

    const tabIds = ['incident', 'location', 'additional', 'review'];
    let currentTabIndex = 0;

    function updateProgressBar() {
        const progress = ((currentTabIndex + 1) / tabIds.length) * 100;
        progressBarFill.style.width = `${progress}%`;
    }

    function showTab(tabId) {
        // Hide all tab contents
        tabContents.forEach(content => content.classList.remove('active'));

        // Show the selected tab content
        const targetTab = document.getElementById(`${tabId}-tab`);
        if (targetTab) {
            targetTab.classList.add('active');
        }

        // Update active state for tab buttons
        tabButtons.forEach(button => {
            if (button.dataset.tab === tabId) {
                button.classList.add('text-purple-600', 'border-purple-600');
                button.classList.remove('text-gray-500', 'hover:text-purple-600');
            } else {
                button.classList.remove('text-purple-600', 'border-purple-600');
                button.classList.add('text-gray-500', 'hover:text-purple-600');
            }
        });

        // Update current tab index
        currentTabIndex = tabIds.indexOf(tabId);
        updateProgressBar();

        // If on the review tab, populate review details
        if (tabId === 'review') {
            populateReviewDetails();
        }
    }

    // Initial tab display
    showTab(tabIds[currentTabIndex]);

    // Event listeners for tab buttons
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabId = button.dataset.tab;
            // Only allow direct tab clicks if it's the current tab or a previous tab
            // For forward navigation, use next/prev buttons with validation
            const clickedIndex = tabIds.indexOf(tabId);
            if (clickedIndex <= currentTabIndex) {
                showTab(tabId);
            } else {
                showNotification('notification_error_required_fields', 'error'); // Use a generic error for now
            }
        });
    });

    // Event listeners for Next buttons
    nextButtons.forEach(button => {
        button.addEventListener('click', () => {
            const currentTabId = tabIds[currentTabIndex];
            // Perform validation for the current tab before moving forward
            if (!validateCurrentTab(currentTabId)) {
                return; // Stop if validation fails
            }

            const nextTabId = button.dataset.next;
            if (nextTabId) {
                showTab(nextTabId);
            }
        });
    });

    // Event listeners for Previous buttons
    prevButtons.forEach(button => {
        button.addEventListener('click', () => {
            const prevTabId = button.dataset.prev;
            if (prevTabId) {
                showTab(prevTabId);
            }
        });
    });

    // Validation function for each tab
    function validateCurrentTab(tabId) {
        let isValid = true;
        if (tabId === 'incident') {
            const incidentType = document.getElementById('incident-type').value;
            const incidentTime = document.getElementById('incident-time').value;
            const incidentDescription = document.getElementById('incident-description').value.trim();
            if (!incidentType || !incidentTime || !incidentDescription) {
                showNotification('notification_error_required_fields', 'error');
                isValid = false;
            }
        } else if (tabId === 'location') {
            const locationCity = document.getElementById('location-city').value.trim();
            if (!locationCity) {
                showNotification('notification_error_city_town', 'error');
                isValid = false;
            }
        } else if (tabId === 'additional') {
            const contactMethod = document.getElementById('contact-method').value;
            const alternativeContact = document.getElementById('alternative-contact').value.trim();
            if (contactMethod !== 'anonymous' && !alternativeContact && contactDetailsDiv.classList.contains('block')) {
                showNotification('notification_error_contact_details', 'error');
                isValid = false;
            }
        }
        return isValid;
    }

    // Logic for "I know who did this" checkbox
    const knowPerpetratorCheckbox = document.getElementById('know-perpetrator');
    const perpetratorDetailsDiv = document.getElementById('perpetrator-details');
    knowPerpetratorCheckbox.addEventListener('change', () => {
        if (knowPerpetratorCheckbox.checked) {
            perpetratorDetailsDiv.classList.remove('hidden');
        } else {
            perpetratorDetailsDiv.classList.add('hidden');
            document.getElementById('perpetrator-name').value = '';
            document.getElementById('perpetrator-relationship').value = '';
        }
    });

    // Logic for contact method dropdown
    const contactMethodSelect = document.getElementById('contact-method');
    const contactDetailsDiv = document.getElementById('contact-details');
    contactMethodSelect.addEventListener('change', () => {
        if (contactMethodSelect.value !== 'anonymous') {
            contactDetailsDiv.classList.remove('hidden');
            contactDetailsDiv.classList.add('block'); // Ensure it's block for display
        } else {
            contactDetailsDiv.classList.add('hidden');
            contactDetailsDiv.classList.remove('block');
            document.getElementById('alternative-contact').value = '';
        }
    });

    // Populate Review Details function
    function populateReviewDetails() {
        document.getElementById('review-incident-type').textContent = document.getElementById('incident-type').value ? translations[currentLanguage][`incident_type_${document.getElementById('incident-type').value}`] || document.getElementById('incident-type').value : translations[currentLanguage].review_not_provided;
        document.getElementById('review-incident-time').textContent = document.getElementById('incident-time').value || translations[currentLanguage].review_not_provided;
        document.getElementById('review-incident-description').textContent = document.getElementById('incident-description').value || translations[currentLanguage].review_not_provided;
        
        const knowPerpetrator = document.getElementById('know-perpetrator').checked;
        document.getElementById('review-know-perpetrator').textContent = knowPerpetrator ? translations[currentLanguage].review_yes : translations[currentLanguage].review_no;
        if (knowPerpetrator) {
            document.getElementById('review-perpetrator-name-row').classList.remove('hidden');
            document.getElementById('review-perpetrator-relationship-row').classList.remove('hidden');
            document.getElementById('review-perpetrator-name').textContent = document.getElementById('perpetrator-name').value || translations[currentLanguage].review_not_provided;
            document.getElementById('review-perpetrator-relationship').textContent = document.getElementById('perpetrator-relationship').value || translations[currentLanguage].review_not_provided;
        } else {
            document.getElementById('review-perpetrator-name-row').classList.add('hidden');
            document.getElementById('review-perpetrator-relationship-row').classList.add('hidden');
        }

        const useCurrentLocation = document.getElementById('use-current-location').checked;
        document.getElementById('review-use-current-location').textContent = useCurrentLocation ? translations[currentLanguage].review_yes_approximate : translations[currentLanguage].review_no;
        document.getElementById('review-location-city').textContent = document.getElementById('location-city').value || translations[currentLanguage].review_not_provided;
        const locationDetails = document.getElementById('location-details').value;
        if (locationDetails) {
            document.getElementById('review-location-details-row').classList.remove('hidden');
            document.getElementById('review-location-details').textContent = locationDetails;
        } else {
            document.getElementById('review-location-details-row').classList.add('hidden');
        }

        const evidence = [];
        if (document.getElementById('evidence-photos').checked) evidence.push(translations[currentLanguage].evidence_photos);
        if (document.getElementById('evidence-videos').checked) evidence.push(translations[currentLanguage].evidence_videos);
        if (document.getElementById('evidence-messages').checked) evidence.push(translations[currentLanguage].evidence_messages);
        if (document.getElementById('evidence-witnesses').checked) evidence.push(translations[currentLanguage].evidence_witnesses);
        document.getElementById('review-evidence').textContent = evidence.length > 0 ? evidence.join(', ') : translations[currentLanguage].review_none;

        const supportResources = [];
        if (document.getElementById('support-counseling').checked) supportResources.push(translations[currentLanguage].support_counseling);
        if (document.getElementById('support-legal').checked) supportResources.push(translations[currentLanguage].support_legal);
        if (document.getElementById('support-shelter').checked) supportResources.push(translations[currentLanguage].support_shelter);
        document.getElementById('review-support-resources').textContent = supportResources.length > 0 ? supportResources.join(', ') : translations[currentLanguage].review_none;

        const contactMethod = document.getElementById('contact-method').value;
        document.getElementById('review-contact-method').textContent = translations[currentLanguage][`contact_method_${contactMethod.replace('-', '_')}`] || contactMethod.replace('-', ' ');
        const alternativeContact = document.getElementById('alternative-contact').value;
        if (contactMethod !== 'anonymous' && alternativeContact) {
            document.getElementById('review-alternative-contact-row').classList.remove('hidden');
            document.getElementById('review-alternative-contact').textContent = alternativeContact;
        } else {
            document.getElementById('review-alternative-contact-row').classList.add('hidden');
        }
    }

    // Form submission handler
    reportForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Prevent default form submission

        // Final validation before submission
        if (!validateCurrentTab('review')) {
            showNotification('notification_error_review_fields', 'error');
            return;
        }

        const reportData = {
            incident: {
                type: document.getElementById('incident-type').value,
                time: document.getElementById('incident-time').value,
                description: document.getElementById('incident-description').value,
                knowPerpetrator: document.getElementById('know-perpetrator').checked,
                perpetratorName: document.getElementById('know-perpetrator').checked ? document.getElementById('perpetrator-name').value : '',
                perpetratorRelationship: document.getElementById('know-perpetrator').checked ? document.getElementById('perpetrator-relationship').value : ''
            },
            location: {
                useCurrentLocation: document.getElementById('use-current-location').checked,
                city: document.getElementById('location-city').value,
                details: document.getElementById('location-details').value,
                // In a real app, you'd get actual geolocation here if useCurrentLocation is true
                latitude: null, // Placeholder for actual lat/lon
                longitude: null // Placeholder for actual lat/lon
            },
            additionalInfo: {
                evidence: {
                    photos: document.getElementById('evidence-photos').checked,
                    videos: document.getElementById('evidence-videos').checked,
                    messages: document.getElementById('evidence-messages').checked,
                    witnesses: document.getElementById('evidence-witnesses').checked
                },
                supportResources: {
                    counseling: document.getElementById('support-counseling').checked,
                    legal: document.getElementById('support-legal').checked,
                    shelter: document.getElementById('support-shelter').checked
                },
                contactMethod: document.getElementById('contact-method').value,
                alternativeContact: document.getElementById('alternative-contact').value
            },
            timestamp: new Date().toISOString()
        };

        console.log('Submitted Report:', reportData);
        showNotification('notification_success_submit', 'success');

        // Reset form after submission
        reportForm.reset();
        showTab(tabIds[0]); // Go back to the first tab
        perpetratorDetailsDiv.classList.add('hidden'); // Hide perpetrator details
        contactDetailsDiv.classList.add('hidden'); // Hide contact details
    });

    // Geolocation for "use-current-location" (optional, for actual coordinates)
    const useCurrentLocationCheckbox = document.getElementById('use-current-location');
    useCurrentLocationCheckbox.addEventListener('change', () => {
        if (useCurrentLocationCheckbox.checked) {
            // In a real application, you would request geolocation here
            // For this demo, we just show/hide the manual fields
            document.getElementById('manual-location-fields').classList.remove('hidden');
        } else {
            document.getElementById('manual-location-fields').classList.add('hidden');
        }
    });
    // Initial state of manual location fields based on checkbox
    if (!useCurrentLocationCheckbox.checked) {
        document.getElementById('manual-location-fields').classList.add('hidden');
    }

    // Apply translations on initial load
    applyTranslations();
});