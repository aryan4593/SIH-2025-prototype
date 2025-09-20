// Multi-language support and interactive features
class AgriculturalSupplyChain {
    constructor() {
        this.currentLanguage = 'en';
        this.translations = {
            en: {
                // Header
                title: "Blockchain Agricultural Supply Chain",
                subtitle: "Government of Odisha",
                
                // Hero
                hero_title: "Transparent Agricultural Supply Chain for Odisha",
                hero_description: "Empowering farmers, ensuring fair pricing, and building consumer trust through blockchain technology. Track your produce from farm to table with complete transparency.",
                farmer_portal_btn: "Farmer Portal",
                consumer_portal_btn: "Consumer Portal",
                
                // Supply Chain Steps
                step_farm: "Farm",
                step_collection: "Collection",
                step_transport: "Transport",
                step_retail: "Retail",
                
                // Features
                features_title: "Key Features",
                feature_farmer_title: "Farmer Registration",
                feature_farmer_desc: "Register produce batches with quality details and get fair pricing through transparent transactions.",
                feature_qr_title: "QR Code Tracking",
                feature_qr_desc: "Scan QR codes to view complete produce journey from farm to consumer with real-time updates.",
                feature_analytics_title: "Analytics Dashboard",
                feature_analytics_desc: "Government monitoring and analytics for fraud prevention and policy making.",
                feature_multilang_title: "Multi-Language Support",
                feature_multilang_desc: "Available in English, Hindi, and Odia for better accessibility across communities.",
                
                // Farmer Portal
                farmer_portal_title: "Farmer Portal",
                register_produce: "Register New Produce Batch",
                farmer_name: "Farmer Name",
                produce_type: "Produce Type",
                select_produce: "Select Produce Type",
                rice: "Rice",
                wheat: "Wheat",
                vegetables: "Vegetables",
                fruits: "Fruits",
                quantity: "Quantity (kg)",
                quality_grade: "Quality Grade",
                select_grade: "Select Grade",
                grade_a: "Grade A (Premium)",
                grade_b: "Grade B (Good)",
                grade_c: "Grade C (Standard)",
                harvest_date: "Harvest Date",
                register_batch: "Register Batch",
                farmer_benefits: "Benefits for Farmers",
                benefit_fair_pricing: "Fair and transparent pricing",
                benefit_fast_payment: "Faster payment settlements",
                benefit_quality_recognition: "Quality recognition and premium pricing",
                benefit_traceability: "Complete traceability of produce",
                
                // Consumer Portal
                consumer_portal_title: "Consumer Portal",
                scan_qr: "Scan QR Code or Enter Code",
                qr_placeholder: "Enter QR Code or Scan",
                lookup_produce: "Lookup Produce",
                produce_details: "Produce Details",
                consumer_benefits: "Benefits for Consumers",
                benefit_trust: "Trusted quality and pricing information",
                benefit_origin: "Complete origin and journey tracking",
                benefit_freshness: "Freshness and quality assurance",
                benefit_transparency: "Transparent supply chain",
                
                // Admin Dashboard
                admin_dashboard_title: "Government Monitoring Dashboard",
                kpi_traceable: "Traceable Batches",
                kpi_price_reduction: "Price Spread Reduction",
                kpi_farmer_adoption: "Farmer Adoption",
                kpi_payment_time: "Avg. Payment Time",
                kpi_spoilage: "Spoilage Reduction",
                kpi_fraud_cases: "Fraud Cases Detected",
                
                // Benefits
                benefits_title: "Expected Benefits",
                benefit_farmers: "For Farmers",
                benefit_farmers_1: "Fairer pricing through transparent transactions",
                benefit_farmers_2: "Faster payment settlements",
                benefit_farmers_3: "Quality recognition and premium pricing",
                benefit_distributors: "For Distributors/Retailers",
                benefit_distributors_1: "Reduced disputes and conflicts",
                benefit_distributors_2: "Better inventory management",
                benefit_distributors_3: "Improved supply chain efficiency",
                benefit_consumers: "For Consumers",
                benefit_consumers_1: "Trusted quality and pricing information",
                benefit_consumers_2: "Complete origin and journey tracking",
                benefit_consumers_3: "Freshness and quality assurance",
                benefit_government: "For Government",
                benefit_government_1: "Fraud reduction and prevention",
                benefit_government_2: "Better policy-making with data insights",
                benefit_government_3: "Improved subsidy targeting",
                benefit_environmental: "Environmental Impact",
                benefit_env_1: "Reduced spoilage through better tracking",
                benefit_env_2: "Optimized supply chain routes",
                benefit_env_3: "Reduced food waste",
                
                // Risks
                risks_title: "Risks & Mitigation",
                risk_connectivity: "Connectivity Issues",
                risk_connectivity_desc: "Limited internet access in rural areas",
                risk_tampering: "Data Tampering",
                risk_tampering_desc: "Potential manipulation of supply chain data",
                risk_adoption: "Adoption Resistance",
                risk_adoption_desc: "Reluctance to adopt new technology",
                risk_privacy: "Privacy Concerns",
                risk_privacy_desc: "Protection of personal information",
                mitigation: "Mitigation:",
                mitigation_connectivity: "Offline-first approach with SMS/USSD integration",
                mitigation_tampering: "Operator signatures, GPS verification, and photo hashes",
                mitigation_adoption: "Local language support, training programs, and incentives",
                mitigation_privacy: "Hashed IDs on-chain, PII stored off-chain",
                
                // Footer
                footer_contact: "Contact Information",
                footer_address: "Government of Odisha<br>Department of Agriculture & Farmers' Empowerment<br>Bhubaneswar, Odisha - 751001",
                footer_links: "Quick Links",
                link_farmer: "Farmer Portal",
                link_consumer: "Consumer Portal",
                link_dashboard: "Dashboard",
                link_help: "Help & Support",
                footer_support: "Support",
                footer_helpline: "Helpline: 1800-XXX-XXXX",
                footer_email: "Email: support@odisha-agri.gov.in",
                footer_copyright: "© 2024 Government of Odisha. All rights reserved.",
                
                // Messages
                batch_registered: "Produce batch registered successfully!",
                qr_not_found: "QR code not found. Please check the code and try again.",
                sample_produce: "Sample Produce Information",
                sample_farmer: "Sample Farmer",
                sample_origin: "Bhubaneswar, Odisha",
                sample_harvest: "2024-01-15",
                sample_grade: "Grade A (Premium)"
            },
            hi: {
                // Header
                title: "ब्लॉकचेन कृषि आपूर्ति श्रृंखला",
                subtitle: "ओडिशा सरकार",
                
                // Hero
                hero_title: "ओडिशा के लिए पारदर्शी कृषि आपूर्ति श्रृंखला",
                hero_description: "ब्लॉकचेन तकनीक के माध्यम से किसानों को सशक्त बनाना, निष्पक्ष मूल्य निर्धारण सुनिश्चित करना और उपभोक्ता विश्वास का निर्माण करना। खेत से मेज तक अपनी उपज को पूर्ण पारदर्शिता के साथ ट्रैक करें।",
                farmer_portal_btn: "किसान पोर्टल",
                consumer_portal_btn: "उपभोक्ता पोर्टल",
                
                // Supply Chain Steps
                step_farm: "खेत",
                step_collection: "संग्रह",
                step_transport: "परिवहन",
                step_retail: "खुदरा",
                
                // Features
                features_title: "मुख्य विशेषताएं",
                feature_farmer_title: "किसान पंजीकरण",
                feature_farmer_desc: "गुणवत्ता विवरण के साथ उपज बैच पंजीकृत करें और पारदर्शी लेनदेन के माध्यम से निष्पक्ष मूल्य प्राप्त करें।",
                feature_qr_title: "QR कोड ट्रैकिंग",
                feature_qr_desc: "वास्तविक समय अपडेट के साथ खेत से उपभोक्ता तक पूर्ण उपज यात्रा देखने के लिए QR कोड स्कैन करें।",
                feature_analytics_title: "विश्लेषण डैशबोर्ड",
                feature_analytics_desc: "धोखाधड़ी रोकथाम और नीति निर्माण के लिए सरकारी निगरानी और विश्लेषण।",
                feature_multilang_title: "बहु-भाषा समर्थन",
                feature_multilang_desc: "समुदायों में बेहतर पहुंच के लिए अंग्रेजी, हिंदी और ओडिया में उपलब्ध।",
                
                // Farmer Portal
                farmer_portal_title: "किसान पोर्टल",
                register_produce: "नया उपज बैच पंजीकृत करें",
                farmer_name: "किसान का नाम",
                produce_type: "उपज प्रकार",
                select_produce: "उपज प्रकार चुनें",
                rice: "चावल",
                wheat: "गेहूं",
                vegetables: "सब्जियां",
                fruits: "फल",
                quantity: "मात्रा (किलो)",
                quality_grade: "गुणवत्ता ग्रेड",
                select_grade: "ग्रेड चुनें",
                grade_a: "ग्रेड ए (प्रीमियम)",
                grade_b: "ग्रेड बी (अच्छा)",
                grade_c: "ग्रेड सी (मानक)",
                harvest_date: "फसल तिथि",
                register_batch: "बैच पंजीकृत करें",
                farmer_benefits: "किसानों के लिए लाभ",
                benefit_fair_pricing: "निष्पक्ष और पारदर्शी मूल्य निर्धारण",
                benefit_fast_payment: "तेज़ भुगतान निपटान",
                benefit_quality_recognition: "गुणवत्ता मान्यता और प्रीमियम मूल्य निर्धारण",
                benefit_traceability: "उपज की पूर्ण ट्रेसबिलिटी",
                
                // Consumer Portal
                consumer_portal_title: "उपभोक्ता पोर्टल",
                scan_qr: "QR कोड स्कैन करें या कोड दर्ज करें",
                qr_placeholder: "QR कोड दर्ज करें या स्कैन करें",
                lookup_produce: "उपज खोजें",
                produce_details: "उपज विवरण",
                consumer_benefits: "उपभोक्ताओं के लिए लाभ",
                benefit_trust: "विश्वसनीय गुणवत्ता और मूल्य जानकारी",
                benefit_origin: "पूर्ण मूल और यात्रा ट्रैकिंग",
                benefit_freshness: "ताजगी और गुणवत्ता आश्वासन",
                benefit_transparency: "पारदर्शी आपूर्ति श्रृंखला",
                
                // Admin Dashboard
                admin_dashboard_title: "सरकारी निगरानी डैशबोर्ड",
                kpi_traceable: "ट्रेस करने योग्य बैच",
                kpi_price_reduction: "मूल्य प्रसार में कमी",
                kpi_farmer_adoption: "किसान अपनाना",
                kpi_payment_time: "औसत भुगतान समय",
                kpi_spoilage: "बर्बादी में कमी",
                kpi_fraud_cases: "धोखाधड़ी के मामले पाए गए",
                
                // Benefits
                benefits_title: "अपेक्षित लाभ",
                benefit_farmers: "किसानों के लिए",
                benefit_farmers_1: "पारदर्शी लेनदेन के माध्यम से निष्पक्ष मूल्य निर्धारण",
                benefit_farmers_2: "तेज़ भुगतान निपटान",
                benefit_farmers_3: "गुणवत्ता मान्यता और प्रीमियम मूल्य निर्धारण",
                benefit_distributors: "वितरक/खुदरा विक्रेताओं के लिए",
                benefit_distributors_1: "विवादों और संघर्षों में कमी",
                benefit_distributors_2: "बेहतर इन्वेंटरी प्रबंधन",
                benefit_distributors_3: "बेहतर आपूर्ति श्रृंखला दक्षता",
                benefit_consumers: "उपभोक्ताओं के लिए",
                benefit_consumers_1: "विश्वसनीय गुणवत्ता और मूल्य जानकारी",
                benefit_consumers_2: "पूर्ण मूल और यात्रा ट्रैकिंग",
                benefit_consumers_3: "ताजगी और गुणवत्ता आश्वासन",
                benefit_government: "सरकार के लिए",
                benefit_government_1: "धोखाधड़ी में कमी और रोकथाम",
                benefit_government_2: "डेटा अंतर्दृष्टि के साथ बेहतर नीति निर्माण",
                benefit_government_3: "बेहतर सब्सिडी लक्ष्यीकरण",
                benefit_environmental: "पर्यावरणीय प्रभाव",
                benefit_env_1: "बेहतर ट्रैकिंग के माध्यम से बर्बादी में कमी",
                benefit_env_2: "अनुकूलित आपूर्ति श्रृंखला मार्ग",
                benefit_env_3: "खाद्य अपशिष्ट में कमी",
                
                // Risks
                risks_title: "जोखिम और न्यूनीकरण",
                risk_connectivity: "कनेक्टिविटी समस्याएं",
                risk_connectivity_desc: "ग्रामीण क्षेत्रों में सीमित इंटरनेट पहुंच",
                risk_tampering: "डेटा छेड़छाड़",
                risk_tampering_desc: "आपूर्ति श्रृंखला डेटा के हेरफेर की संभावना",
                risk_adoption: "अपनाने में प्रतिरोध",
                risk_adoption_desc: "नई तकनीक अपनाने में अनिच्छा",
                risk_privacy: "गोपनीयता चिंताएं",
                risk_privacy_desc: "व्यक्तिगत जानकारी की सुरक्षा",
                mitigation: "न्यूनीकरण:",
                mitigation_connectivity: "SMS/USSD एकीकरण के साथ ऑफलाइन-प्रथम दृष्टिकोण",
                mitigation_tampering: "ऑपरेटर हस्ताक्षर, GPS सत्यापन, और फोटो हैश",
                mitigation_adoption: "स्थानीय भाषा समर्थन, प्रशिक्षण कार्यक्रम, और प्रोत्साहन",
                mitigation_privacy: "चेन पर हैश्ड आईडी, चेन से बाहर PII संग्रहीत",
                
                // Footer
                footer_contact: "संपर्क जानकारी",
                footer_address: "ओडिशा सरकार<br>कृषि और किसान सशक्तिकरण विभाग<br>भुवनेश्वर, ओडिशा - 751001",
                footer_links: "त्वरित लिंक",
                link_farmer: "किसान पोर्टल",
                link_consumer: "उपभोक्ता पोर्टल",
                link_dashboard: "डैशबोर्ड",
                link_help: "सहायता और समर्थन",
                footer_support: "समर्थन",
                footer_helpline: "हेल्पलाइन: 1800-XXX-XXXX",
                footer_email: "ईमेल: support@odisha-agri.gov.in",
                footer_copyright: "© 2024 ओडिशा सरकार। सभी अधिकार सुरक्षित।",
                
                // Messages
                batch_registered: "उपज बैच सफलतापूर्वक पंजीकृत!",
                qr_not_found: "QR कोड नहीं मिला। कृपया कोड जांचें और पुनः प्रयास करें।",
                sample_produce: "नमूना उपज जानकारी",
                sample_farmer: "नमूना किसान",
                sample_origin: "भुवनेश्वर, ओडिशा",
                sample_harvest: "2024-01-15",
                sample_grade: "ग्रेड ए (प्रीमियम)"
            },
            or: {
                // Header
                title: "ବ୍ଲକଚେନ କୃଷି ଯୋଗାଣ ଶୃଙ୍ଖଳା",
                subtitle: "ଓଡ଼ିଶା ସରକାର",
                
                // Hero
                hero_title: "ଓଡ଼ିଶା ପାଇଁ ସ୍ୱଚ୍ଛ କୃଷି ଯୋଗାଣ ଶୃଙ୍ଖଳା",
                hero_description: "ବ୍ଲକଚେନ ଟେକ୍ନୋଲୋଜି ମାଧ୍ୟମରେ କୃଷକମାନଙ୍କୁ ସଶକ୍ତ କରିବା, ନ୍ୟାୟପୂର୍ଣ୍ଣ ମୂଲ୍ୟ ନିର୍ଧାରଣ ନିଶ୍ଚିତ କରିବା ଏବଂ ଉପଭୋକ୍ତା ବିଶ୍ୱାସ ଗଠନ କରିବା। ଖେତରୁ ଟେବୁଲ୍ ପର୍ଯ୍ୟନ୍ତ ଆପଣଙ୍କର ଉତ୍ପାଦକୁ ସମ୍ପୂର୍ଣ୍ଣ ସ୍ୱଚ୍ଛତା ସହିତ ଟ୍ରାକ୍ କରନ୍ତୁ।",
                farmer_portal_btn: "କୃଷକ ପୋର୍ଟାଲ",
                consumer_portal_btn: "ଉପଭୋକ୍ତା ପୋର୍ଟାଲ",
                
                // Supply Chain Steps
                step_farm: "ଖେତ",
                step_collection: "ସଂଗ୍ରହ",
                step_transport: "ପରିବହନ",
                step_retail: "ଖୁଦରା",
                
                // Features
                features_title: "ମୁଖ୍ୟ ବିଶେଷତା",
                feature_farmer_title: "କୃଷକ ପଞ୍ଜିକରଣ",
                feature_farmer_desc: "ଗୁଣବତ୍ତା ବିବରଣୀ ସହିତ ଉତ୍ପାଦ ବ୍ୟାଚ୍ ପଞ୍ଜିକରଣ କରନ୍ତୁ ଏବଂ ସ୍ୱଚ୍ଛ ଲିବିବାହାର ମାଧ୍ୟମରେ ନ୍ୟାୟପୂର୍ଣ୍ଣ ମୂଲ୍ୟ ପ୍ରାପ୍ତ କରନ୍ତୁ।",
                feature_qr_title: "QR କୋଡ୍ ଟ୍ରାକିଂ",
                feature_qr_desc: "ବାସ୍ତବ ସମୟ ଅପଡେଟ୍ ସହିତ ଖେତରୁ ଉପଭୋକ୍ତା ପର୍ଯ୍ୟନ୍ତ ସମ୍ପୂର୍ଣ୍ଣ ଉତ୍ପାଦ ଯାତ୍ରା ଦେଖିବା ପାଇଁ QR କୋଡ୍ ସ୍କ୍ୟାନ୍ କରନ୍ତୁ।",
                feature_analytics_title: "ବିଶ୍ଳେଷଣ ଡ୍ୟାସବୋର୍ଡ",
                feature_analytics_desc: "ଧୋକାଧଡ଼ି ରୋକଥାମ ଏବଂ ନୀତି ନିର୍ମାଣ ପାଇଁ ସରକାରୀ ନିରୀକ୍ଷଣ ଏବଂ ବିଶ୍ଳେଷଣ।",
                feature_multilang_title: "ବହୁ-ଭାଷା ସମର୍ଥନ",
                feature_multilang_desc: "ସମୁଦାୟଗୁଡ଼ିକରେ ଉନ୍ନତ ପ୍ରବେଶ ପାଇଁ ଇଂରାଜୀ, ହିନ୍ଦୀ ଏବଂ ଓଡ଼ିଆରେ ଉପଲବ୍ଧ।",
                
                // Farmer Portal
                farmer_portal_title: "କୃଷକ ପୋର୍ଟାଲ",
                register_produce: "ନୂତନ ଉତ୍ପାଦ ବ୍ୟାଚ୍ ପଞ୍ଜିକରଣ କରନ୍ତୁ",
                farmer_name: "କୃଷକର ନାମ",
                produce_type: "ଉତ୍ପାଦ ପ୍ରକାର",
                select_produce: "ଉତ୍ପାଦ ପ୍ରକାର ବାଛନ୍ତୁ",
                rice: "ଚାଉଳ",
                wheat: "ଗହମ",
                vegetables: "ପନିପରିବା",
                fruits: "ଫଳ",
                quantity: "ପରିମାଣ (କି.ଗ୍ରା.)",
                quality_grade: "ଗୁଣବତ୍ତା ଗ୍ରେଡ୍",
                select_grade: "ଗ୍ରେଡ୍ ବାଛନ୍ତୁ",
                grade_a: "ଗ୍ରେଡ୍ ଏ (ପ୍ରିମିୟମ୍)",
                grade_b: "ଗ୍ରେଡ୍ ବି (ଭଲ)",
                grade_c: "ଗ୍ରେଡ୍ ସି (ମାନକ)",
                harvest_date: "ଫସଲ ତାରିଖ",
                register_batch: "ବ୍ୟାଚ୍ ପଞ୍ଜିକରଣ କରନ୍ତୁ",
                farmer_benefits: "କୃଷକମାନଙ୍କ ପାଇଁ ଲାଭ",
                benefit_fair_pricing: "ନ୍ୟାୟପୂର୍ଣ୍ଣ ଏବଂ ସ୍ୱଚ୍ଛ ମୂଲ୍ୟ ନିର୍ଧାରଣ",
                benefit_fast_payment: "ଦ୍ରୁତ ଦେୟ ନିଷ୍ପତ୍ତି",
                benefit_quality_recognition: "ଗୁଣବତ୍ତା ମାନ୍ୟତା ଏବଂ ପ୍ରିମିୟମ୍ ମୂଲ୍ୟ ନିର୍ଧାରଣ",
                benefit_traceability: "ଉତ୍ପାଦର ସମ୍ପୂର୍ଣ୍ଣ ଟ୍ରେସବିଲିଟି",
                
                // Consumer Portal
                consumer_portal_title: "ଉପଭୋକ୍ତା ପୋର୍ଟାଲ",
                scan_qr: "QR କୋଡ୍ ସ୍କ୍ୟାନ୍ କରନ୍ତୁ କିମ୍ବା କୋଡ୍ ଦାଖଲ କରନ୍ତୁ",
                qr_placeholder: "QR କୋଡ୍ ଦାଖଲ କରନ୍ତୁ କିମ୍ବା ସ୍କ୍ୟାନ୍ କରନ୍ତୁ",
                lookup_produce: "ଉତ୍ପାଦ ଖୋଜନ୍ତୁ",
                produce_details: "ଉତ୍ପାଦ ବିବରଣୀ",
                consumer_benefits: "ଉପଭୋକ୍ତାମାନଙ୍କ ପାଇଁ ଲାଭ",
                benefit_trust: "ବିଶ୍ୱସନୀୟ ଗୁଣବତ୍ତା ଏବଂ ମୂଲ୍ୟ ସୂଚନା",
                benefit_origin: "ସମ୍ପୂର୍ଣ୍ଣ ଉତ୍ପତ୍ତି ଏବଂ ଯାତ୍ରା ଟ୍ରାକିଂ",
                benefit_freshness: "ତାଜାଗତା ଏବଂ ଗୁଣବତ୍ତା ନିଶ୍ଚିତତା",
                benefit_transparency: "ସ୍ୱଚ୍ଛ ଯୋଗାଣ ଶୃଙ୍ଖଳା",
                
                // Admin Dashboard
                admin_dashboard_title: "ସରକାରୀ ନିରୀକ୍ଷଣ ଡ୍ୟାସବୋର୍ଡ",
                kpi_traceable: "ଟ୍ରେସ୍ ଯୋଗ୍ୟ ବ୍ୟାଚ୍",
                kpi_price_reduction: "ମୂଲ୍ୟ ପ୍ରସାର ହ୍ରାସ",
                kpi_farmer_adoption: "କୃଷକ ଗ୍ରହଣ",
                kpi_payment_time: "ହାରାହାରି ଦେୟ ସମୟ",
                kpi_spoilage: "ବର୍ବାଦ ହ୍ରାସ",
                kpi_fraud_cases: "ଧୋକାଧଡ଼ି ମାମଲା ଚିହ୍ନଟ",
                
                // Benefits
                benefits_title: "ଆଶା କରାଯାଉଥିବା ଲାଭ",
                benefit_farmers: "କୃଷକମାନଙ୍କ ପାଇଁ",
                benefit_farmers_1: "ସ୍ୱଚ୍ଛ ଲିବିବାହାର ମାଧ୍ୟମରେ ନ୍ୟାୟପୂର୍ଣ୍ଣ ମୂଲ୍ୟ ନିର୍ଧାରଣ",
                benefit_farmers_2: "ଦ୍ରୁତ ଦେୟ ନିଷ୍ପତ୍ତି",
                benefit_farmers_3: "ଗୁଣବତ୍ତା ମାନ୍ୟତା ଏବଂ ପ୍ରିମିୟମ୍ ମୂଲ୍ୟ ନିର୍ଧାରଣ",
                benefit_distributors: "ବିତରକ/ଖୁଦରା ବିକ୍ରେତାମାନଙ୍କ ପାଇଁ",
                benefit_distributors_1: "ବିବାଦ ଏବଂ ବିବାଦର ହ୍ରାସ",
                benefit_distributors_2: "ଉନ୍ନତ ଇନଭେଣ୍ଟରି ପରିଚାଳନା",
                benefit_distributors_3: "ଉନ୍ନତ ଯୋଗାଣ ଶୃଙ୍ଖଳା ଦକ୍ଷତା",
                benefit_consumers: "ଉପଭୋକ୍ତାମାନଙ୍କ ପାଇଁ",
                benefit_consumers_1: "ବିଶ୍ୱସନୀୟ ଗୁଣବତ୍ତା ଏବଂ ମୂଲ୍ୟ ସୂଚନା",
                benefit_consumers_2: "ସମ୍ପୂର୍ଣ୍ଣ ଉତ୍ପତ୍ତି ଏବଂ ଯାତ୍ରା ଟ୍ରାକିଂ",
                benefit_consumers_3: "ତାଜାଗତା ଏବଂ ଗୁଣବତ୍ତା ନିଶ୍ଚିତତା",
                benefit_government: "ସରକାର ପାଇଁ",
                benefit_government_1: "ଧୋକାଧଡ଼ି ହ୍ରାସ ଏବଂ ରୋକଥାମ",
                benefit_government_2: "ଡାଟା ଅନ୍ତର୍ଦୃଷ୍ଟି ସହିତ ଉନ୍ନତ ନୀତି ନିର୍ମାଣ",
                benefit_government_3: "ଉନ୍ନତ ସବସିଡି ଲକ୍ଷ୍ୟ",
                benefit_environmental: "ପରିବେଶ ପ୍ରଭାବ",
                benefit_env_1: "ଉନ୍ନତ ଟ୍ରାକିଂ ମାଧ୍ୟମରେ ବର୍ବାଦ ହ୍ରାସ",
                benefit_env_2: "ଅନୁକୂଳ ଯୋଗାଣ ଶୃଙ୍ଖଳା ପଥ",
                benefit_env_3: "ଖାଦ୍ୟ ଅପଚୟ ହ୍ରାସ",
                
                // Risks
                risks_title: "ବିପଦ ଏବଂ ନ୍ୟୁନୀକରଣ",
                risk_connectivity: "କନେକ୍ଟିଭିଟି ସମସ୍ୟା",
                risk_connectivity_desc: "ଗ୍ରାମାଞ୍ଚଳରେ ସୀମିତ ଇଣ୍ଟରନେଟ୍ ପ୍ରବେଶ",
                risk_tampering: "ଡାଟା ଛେଡ଼ଛାଡ଼",
                risk_tampering_desc: "ଯୋଗାଣ ଶୃଙ୍ଖଳା ଡାଟାର ହେରଫେରର ସମ୍ଭାବନା",
                risk_adoption: "ଗ୍ରହଣ ପ୍ରତିରୋଧ",
                risk_adoption_desc: "ନୂତନ ଟେକ୍ନୋଲୋଜି ଗ୍ରହଣ କରିବାରେ ଅନିଚ୍ଛା",
                risk_privacy: "ଗୋପନୀୟତା ଚିନ୍ତା",
                risk_privacy_desc: "ବ୍ୟକ୍ତିଗତ ସୂଚନାର ସୁରକ୍ଷା",
                mitigation: "ନ୍ୟୁନୀକରଣ:",
                mitigation_connectivity: "SMS/USSD ଏକୀକରଣ ସହିତ ଅଫଲାଇନ-ପ୍ରଥମ ଦୃଷ୍ଟିକୋଣ",
                mitigation_tampering: "ଅପରେଟର ସ୍ୱାକ୍ଷର, GPS ଯାଞ୍ଚ, ଏବଂ ଫଟୋ ହ୍ୟାସ୍",
                mitigation_adoption: "ସ୍ଥାନୀୟ ଭାଷା ସମର୍ଥନ, ପ୍ରଶିକ୍ଷଣ କାର୍ଯ୍ୟକ୍ରମ, ଏବଂ ପ୍ରୋତ୍ସାହନ",
                mitigation_privacy: "ଚେନରେ ହ୍ୟାସ୍ ଆଇଡି, ଚେନ ବାହାରେ PII ସଂରକ୍ଷିତ",
                
                // Footer
                footer_contact: "ଯୋଗାଯୋଗ ସୂଚନା",
                footer_address: "ଓଡ଼ିଶା ସରକାର<br>କୃଷି ଏବଂ କୃଷକ ସଶକ୍ତିକରଣ ବିଭାଗ<br>ଭୁବନେଶ୍ୱର, ଓଡ଼ିଶା - 751001",
                footer_links: "ଦ୍ରୁତ ଲିଙ୍କ୍",
                link_farmer: "କୃଷକ ପୋର୍ଟାଲ",
                link_consumer: "ଉପଭୋକ୍ତା ପୋର୍ଟାଲ",
                link_dashboard: "ଡ୍ୟାସବୋର୍ଡ",
                link_help: "ସାହାଯ୍ୟ ଏବଂ ସମର୍ଥନ",
                footer_support: "ସମର୍ଥନ",
                footer_helpline: "ହେଲ୍ପଲାଇନ୍: 1800-XXX-XXXX",
                footer_email: "ଇମେଲ୍: support@odisha-agri.gov.in",
                footer_copyright: "© 2024 ଓଡ଼ିଶା ସରକାର। ସମସ୍ତ ଅଧିକାର ସୁରକ୍ଷିତ।",
                
                // Messages
                batch_registered: "ଉତ୍ପାଦ ବ୍ୟାଚ୍ ସଫଳତାର ସହିତ ପଞ୍ଜିକରଣ!",
                qr_not_found: "QR କୋଡ୍ ମିଳିଲା ନାହିଁ। ଦୟାକରି କୋଡ୍ ଯାଞ୍ଚ କରନ୍ତୁ ଏବଂ ପୁନର୍ବାର ଚେଷ୍ଟା କରନ୍ତୁ।",
                sample_produce: "ନମୁନା ଉତ୍ପାଦ ସୂଚନା",
                sample_farmer: "ନମୁନା କୃଷକ",
                sample_origin: "ଭୁବନେଶ୍ୱର, ଓଡ଼ିଶା",
                sample_harvest: "2024-01-15",
                sample_grade: "ଗ୍ରେଡ୍ ଏ (ପ୍ରିମିୟମ୍)"
            }
        };
        
        this.init();
    }
    
    init() {
        this.setupLanguageToggle();
        this.setupFarmerForm();
        this.setupQRLookup();
        this.updateLanguage('en');
    }
    
    setupLanguageToggle() {
        const langButtons = document.querySelectorAll('.lang-btn');
        langButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const lang = e.target.getAttribute('data-lang');
                this.updateLanguage(lang);
                
                // Update active button
                langButtons.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
            });
        });
    }
    
    updateLanguage(lang) {
        this.currentLanguage = lang;
        document.documentElement.lang = lang;
        
        // Update all elements with data-translate attribute
        const elements = document.querySelectorAll('[data-translate]');
        elements.forEach(element => {
            const key = element.getAttribute('data-translate');
            if (this.translations[lang] && this.translations[lang][key]) {
                element.textContent = this.translations[lang][key];
            }
        });
        
        // Update placeholder attributes
        const placeholderElements = document.querySelectorAll('[data-translate-placeholder]');
        placeholderElements.forEach(element => {
            const key = element.getAttribute('data-translate-placeholder');
            if (this.translations[lang] && this.translations[lang][key]) {
                element.placeholder = this.translations[lang][key];
            }
        });
    }
    
    setupFarmerForm() {
        const form = document.getElementById('farmer-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleFarmerFormSubmit();
            });
        }
    }
    
    handleFarmerFormSubmit() {
        const formData = {
            farmerName: document.getElementById('farmer-name').value,
            produceType: document.getElementById('produce-type').value,
            quantity: document.getElementById('quantity').value,
            qualityGrade: document.getElementById('quality-grade').value,
            harvestDate: document.getElementById('harvest-date').value
        };
        
        // Simulate form submission
        console.log('Farmer form submitted:', formData);
        
        // Show success message
        alert(this.translations[this.currentLanguage].batch_registered);
        
        // Reset form
        document.getElementById('farmer-form').reset();
    }
    
    setupQRLookup() {
        const qrInput = document.getElementById('qr-code');
        if (qrInput) {
            qrInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.lookupProduce();
                }
            });
        }
    }
    
    lookupProduce() {
        const qrCode = document.getElementById('qr-code').value.trim();
        const resultDiv = document.getElementById('qr-result');
        const produceInfoDiv = document.getElementById('produce-info');
        
        if (!qrCode) {
            alert('Please enter a QR code');
            return;
        }
        
        // Simulate QR code lookup
        if (qrCode.toLowerCase().includes('sample') || qrCode === '123456789') {
            // Show sample produce information
            const sampleData = {
                farmer: this.translations[this.currentLanguage].sample_farmer,
                produce: 'Rice',
                origin: this.translations[this.currentLanguage].sample_origin,
                harvestDate: this.translations[this.currentLanguage].sample_harvest,
                grade: this.translations[this.currentLanguage].sample_grade,
                quantity: '50 kg',
                price: '₹2,500',
                status: 'In Transit'
            };
            
            produceInfoDiv.innerHTML = `
                <div class="produce-info-item">
                    <strong>Farmer:</strong> ${sampleData.farmer}
                </div>
                <div class="produce-info-item">
                    <strong>Produce:</strong> ${sampleData.produce}
                </div>
                <div class="produce-info-item">
                    <strong>Origin:</strong> ${sampleData.origin}
                </div>
                <div class="produce-info-item">
                    <strong>Harvest Date:</strong> ${sampleData.harvestDate}
                </div>
                <div class="produce-info-item">
                    <strong>Grade:</strong> ${sampleData.grade}
                </div>
                <div class="produce-info-item">
                    <strong>Quantity:</strong> ${sampleData.quantity}
                </div>
                <div class="produce-info-item">
                    <strong>Price:</strong> ${sampleData.price}
                </div>
                <div class="produce-info-item">
                    <strong>Status:</strong> ${sampleData.status}
                </div>
            `;
            
            resultDiv.style.display = 'block';
        } else {
            alert(this.translations[this.currentLanguage].qr_not_found);
        }
    }
}

// Global function for QR lookup (called from HTML)
function lookupProduce() {
    if (window.agriculturalApp) {
        window.agriculturalApp.lookupProduce();
    }
}

// Global function for smooth scrolling
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.agriculturalApp = new AgriculturalSupplyChain();
});

// Add some interactive animations
document.addEventListener('DOMContentLoaded', () => {
    // Animate KPI cards on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe dashboard cards
    const dashboardCards = document.querySelectorAll('.dashboard-card');
    dashboardCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
    
    // Observe feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});
