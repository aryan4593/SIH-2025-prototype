// Consumer Portal JavaScript
class ConsumerPortal {
    constructor() {
        this.currentLanguage = 'en';
        this.isLoggedIn = false;
        this.consumerData = {
            name: 'Demo Consumer',
            username: 'consumer123',
            searchHistory: []
        };
        
        this.produceDatabase = {
            'FARM001-RICE-2024': {
                id: 'FARM001-RICE-2024',
                farmer: 'Rajesh Kumar',
                produce: 'rice',
                origin: 'Bhubaneswar, Odisha',
                harvestDate: '2024-01-15',
                grade: 'A',
                quantity: '50 kg',
                price: '₹2,500',
                status: 'in_transit',
                journey: [
                    { location: 'Farm - Bhubaneswar', date: '2024-01-15', status: 'Harvested' },
                    { location: 'Collection Center', date: '2024-01-16', status: 'Quality Checked' },
                    { location: 'Transport Hub', date: '2024-01-17', status: 'In Transit' },
                    { location: 'Retail Store', date: '2024-01-18', status: 'Expected Delivery' }
                ]
            },
            'FARM002-WHEAT-2024': {
                id: 'FARM002-WHEAT-2024',
                farmer: 'Priya Singh',
                produce: 'wheat',
                origin: 'Cuttack, Odisha',
                harvestDate: '2024-01-10',
                grade: 'B',
                quantity: '75 kg',
                price: '₹3,375',
                status: 'delivered',
                journey: [
                    { location: 'Farm - Cuttack', date: '2024-01-10', status: 'Harvested' },
                    { location: 'Collection Center', date: '2024-01-11', status: 'Quality Checked' },
                    { location: 'Transport Hub', date: '2024-01-12', status: 'In Transit' },
                    { location: 'Retail Store', date: '2024-01-13', status: 'Delivered' }
                ]
            },
            'FARM003-VEG-2024': {
                id: 'FARM003-VEG-2024',
                farmer: 'Amit Das',
                produce: 'vegetables',
                origin: 'Puri, Odisha',
                harvestDate: '2024-01-20',
                grade: 'A',
                quantity: '25 kg',
                price: '₹1,250',
                status: 'registered',
                journey: [
                    { location: 'Farm - Puri', date: '2024-01-20', status: 'Harvested' },
                    { location: 'Collection Center', date: '2024-01-21', status: 'Quality Checked' },
                    { location: 'Processing Center', date: '2024-01-22', status: 'Processing' }
                ]
            }
        };
        
        this.translations = {
            en: {
                // Login
                consumer_login_title: "Consumer Login",
                login_subtitle: "Track your produce and verify authenticity",
                username: "Username/Phone",
                password: "Password",
                login_btn: "Login",
                demo_credentials: "Demo Credentials",
                demo_username: "Username:",
                demo_password: "Password:",
                use_demo: "Use Demo",
                logout: "Logout",
                
                // Dashboard
                welcome_consumer: "Welcome,",
                dashboard_subtitle: "Track your produce and verify its authenticity",
                scan_qr: "Scan QR Code or Enter Code",
                qr_placeholder: "Enter QR Code or Scan",
                lookup_produce: "Lookup Produce",
                search_history: "Recent Searches",
                produce_details: "Produce Details",
                
                // Demo
                demo_qr_codes: "Demo QR Codes to Try:",
                demo_data_title: "How It Works",
                demo_data_desc: "See how produce tracking works with blockchain technology",
                step_scan: "Scan QR Code",
                step_scan_desc: "Scan the QR code on your produce package",
                step_verify: "Verify Details",
                step_verify_desc: "View complete journey from farm to your table",
                step_trust: "Trust & Quality",
                step_trust_desc: "Ensure authenticity and quality of your food",
                demo_features: "What You Can Track:",
                feature_farm: "Farm Origin",
                feature_farm_desc: "Know exactly where your food comes from",
                feature_harvest: "Harvest Date",
                feature_harvest_desc: "Check when the produce was harvested",
                feature_quality: "Quality Grade",
                feature_quality_desc: "Verify the quality grade of your produce",
                feature_journey: "Journey Tracking",
                feature_journey_desc: "See the complete supply chain journey",
                
                // Produce Details
                farmer: "Farmer",
                produce: "Produce",
                origin: "Origin",
                harvest_date: "Harvest Date",
                grade: "Grade",
                quantity: "Quantity",
                price: "Price",
                status: "Status",
                journey: "Journey",
                location: "Location",
                date: "Date",
                no_searches: "No recent searches",
                
                // Status
                registered: "Registered",
                in_transit: "In Transit",
                delivered: "Delivered",
                sold: "Sold",
                
                // Messages
                login_success: "Login successful!",
                login_error: "Invalid credentials. Please try again.",
                qr_not_found: "QR code not found. Please check the code and try again.",
                qr_found: "Produce found! Here are the details:",
                
                // Footer
                footer_contact: "Contact Information",
                footer_address: "Government of Odisha<br>Department of Agriculture & Farmers' Empowerment<br>Bhubaneswar, Odisha - 751001",
                footer_links: "Quick Links",
                link_home: "Home",
                link_farmer: "Farmer Portal",
                link_help: "Help & Support",
                footer_support: "Support",
                footer_helpline: "Helpline: 1800-XXX-XXXX",
                footer_email: "Email: support@odisha-agri.gov.in",
                footer_copyright: "© 2024 Government of Odisha. All rights reserved."
            },
            hi: {
                // Login
                consumer_login_title: "उपभोक्ता लॉगिन",
                login_subtitle: "अपने उत्पाद को ट्रैक करें और प्रामाणिकता सत्यापित करें",
                username: "उपयोगकर्ता नाम/फोन",
                password: "पासवर्ड",
                login_btn: "लॉगिन",
                demo_credentials: "डेमो क्रेडेंशियल्स",
                demo_username: "उपयोगकर्ता नाम:",
                demo_password: "पासवर्ड:",
                use_demo: "डेमो उपयोग करें",
                logout: "लॉगआउट",
                
                // Dashboard
                welcome_consumer: "स्वागत है,",
                dashboard_subtitle: "अपने उत्पाद को ट्रैक करें और इसकी प्रामाणिकता सत्यापित करें",
                scan_qr: "QR कोड स्कैन करें या कोड दर्ज करें",
                qr_placeholder: "QR कोड दर्ज करें या स्कैन करें",
                lookup_produce: "उत्पाद खोजें",
                search_history: "हाल की खोजें",
                produce_details: "उत्पाद विवरण",
                
                // Demo
                demo_qr_codes: "आजमाने के लिए डेमो QR कोड:",
                demo_data_title: "यह कैसे काम करता है",
                demo_data_desc: "ब्लॉकचेन तकनीक के साथ उत्पाद ट्रैकिंग कैसे काम करती है देखें",
                step_scan: "QR कोड स्कैन करें",
                step_scan_desc: "अपने उत्पाद पैकेज पर QR कोड स्कैन करें",
                step_verify: "विवरण सत्यापित करें",
                step_verify_desc: "खेत से आपकी मेज तक पूरी यात्रा देखें",
                step_trust: "विश्वास और गुणवत्ता",
                step_trust_desc: "अपने भोजन की प्रामाणिकता और गुणवत्ता सुनिश्चित करें",
                demo_features: "आप क्या ट्रैक कर सकते हैं:",
                feature_farm: "खेत की उत्पत्ति",
                feature_farm_desc: "जानें कि आपका भोजन कहाँ से आता है",
                feature_harvest: "फसल तिथि",
                feature_harvest_desc: "जांचें कि उत्पाद कब काटा गया था",
                feature_quality: "गुणवत्ता ग्रेड",
                feature_quality_desc: "अपने उत्पाद के गुणवत्ता ग्रेड को सत्यापित करें",
                feature_journey: "यात्रा ट्रैकिंग",
                feature_journey_desc: "पूरी आपूर्ति श्रृंखला यात्रा देखें",
                
                // Produce Details
                farmer: "किसान",
                produce: "उत्पाद",
                origin: "उत्पत्ति",
                harvest_date: "फसल तिथि",
                grade: "ग्रेड",
                quantity: "मात्रा",
                price: "मूल्य",
                status: "स्थिति",
                journey: "यात्रा",
                location: "स्थान",
                date: "तिथि",
                no_searches: "कोई हाल की खोज नहीं",
                
                // Status
                registered: "पंजीकृत",
                in_transit: "पारगमन में",
                delivered: "डिलीवर",
                sold: "बेचा गया",
                
                // Messages
                login_success: "लॉगिन सफल!",
                login_error: "अमान्य क्रेडेंशियल्स। कृपया पुनः प्रयास करें।",
                qr_not_found: "QR कोड नहीं मिला। कृपया कोड जांचें और पुनः प्रयास करें।",
                qr_found: "उत्पाद मिला! यहाँ विवरण हैं:",
                
                // Footer
                footer_contact: "संपर्क जानकारी",
                footer_address: "ओडिशा सरकार<br>कृषि और किसान सशक्तिकरण विभाग<br>भुवनेश्वर, ओडिशा - 751001",
                footer_links: "त्वरित लिंक",
                link_home: "होम",
                link_farmer: "किसान पोर्टल",
                link_help: "सहायता और समर्थन",
                footer_support: "समर्थन",
                footer_helpline: "हेल्पलाइन: 1800-XXX-XXXX",
                footer_email: "ईमेल: support@odisha-agri.gov.in",
                footer_copyright: "© 2024 ओडिशा सरकार। सभी अधिकार सुरक्षित।"
            },
            or: {
                // Login
                consumer_login_title: "ଉପଭୋକ୍ତା ଲଗଇନ୍",
                login_subtitle: "ଆପଣଙ୍କର ଉତ୍ପାଦକୁ ଟ୍ରାକ୍ କରନ୍ତୁ ଏବଂ ପ୍ରାମାଣିକତା ଯାଞ୍ଚ କରନ୍ତୁ",
                username: "ଉପଯୋଗକର୍ତ୍ତା ନାମ/ଫୋନ୍",
                password: "ପାସୱାର୍ଡ",
                login_btn: "ଲଗଇନ୍",
                demo_credentials: "ଡେମୋ କ୍ରେଡେନ୍ସିଆଲ୍",
                demo_username: "ଉପଯୋଗକର୍ତ୍ତା ନାମ:",
                demo_password: "ପାସୱାର୍ଡ:",
                use_demo: "ଡେମୋ ବ୍ୟବହାର କରନ୍ତୁ",
                logout: "ଲଗଆଉଟ୍",
                
                // Dashboard
                welcome_consumer: "ସ୍ୱାଗତ,",
                dashboard_subtitle: "ଆପଣଙ୍କର ଉତ୍ପାଦକୁ ଟ୍ରାକ୍ କରନ୍ତୁ ଏବଂ ଏହାର ପ୍ରାମାଣିକତା ଯାଞ୍ଚ କରନ୍ତୁ",
                scan_qr: "QR କୋଡ୍ ସ୍କ୍ୟାନ୍ କରନ୍ତୁ କିମ୍ବା କୋଡ୍ ଦାଖଲ କରନ୍ତୁ",
                qr_placeholder: "QR କୋଡ୍ ଦାଖଲ କରନ୍ତୁ କିମ୍ବା ସ୍କ୍ୟାନ୍ କରନ୍ତୁ",
                lookup_produce: "ଉତ୍ପାଦ ଖୋଜନ୍ତୁ",
                search_history: "ସାମ୍ପ୍ରତିକ ଖୋଜ",
                produce_details: "ଉତ୍ପାଦ ବିବରଣୀ",
                
                // Demo
                demo_qr_codes: "ଚେଷ୍ଟା କରିବା ପାଇଁ ଡେମୋ QR କୋଡ୍:",
                demo_data_title: "ଏହା କିପରି କାମ କରେ",
                demo_data_desc: "ବ୍ଲକଚେନ ଟେକ୍ନୋଲୋଜି ସହିତ ଉତ୍ପାଦ ଟ୍ରାକିଂ କିପରି କାମ କରେ ଦେଖନ୍ତୁ",
                step_scan: "QR କୋଡ୍ ସ୍କ୍ୟାନ୍ କରନ୍ତୁ",
                step_scan_desc: "ଆପଣଙ୍କର ଉତ୍ପାଦ ପ୍ୟାକେଜରେ QR କୋଡ୍ ସ୍କ୍ୟାନ୍ କରନ୍ତୁ",
                step_verify: "ବିବରଣୀ ଯାଞ୍ଚ କରନ୍ତୁ",
                step_verify_desc: "ଖେତରୁ ଆପଣଙ୍କର ଟେବୁଲ୍ ପର୍ଯ୍ୟନ୍ତ ସମ୍ପୂର୍ଣ୍ଣ ଯାତ୍ରା ଦେଖନ୍ତୁ",
                step_trust: "ବିଶ୍ୱାସ ଏବଂ ଗୁଣବତ୍ତା",
                step_trust_desc: "ଆପଣଙ୍କର ଖାଦ୍ୟର ପ୍ରାମାଣିକତା ଏବଂ ଗୁଣବତ୍ତା ନିଶ୍ଚିତ କରନ୍ତୁ",
                demo_features: "ଆପଣ କଣ ଟ୍ରାକ୍ କରିପାରିବେ:",
                feature_farm: "ଖେତର ଉତ୍ପତ୍ତି",
                feature_farm_desc: "ଜାଣନ୍ତୁ ଯେ ଆପଣଙ୍କର ଖାଦ୍ୟ କେଉଁଠାରୁ ଆସେ",
                feature_harvest: "ଫସଲ ତାରିଖ",
                feature_harvest_desc: "ଯାଞ୍ଚ କରନ୍ତୁ ଯେ ଉତ୍ପାଦ କେବେ କାଟା ଯାଇଥିଲା",
                feature_quality: "ଗୁଣବତ୍ତା ଗ୍ରେଡ୍",
                feature_quality_desc: "ଆପଣଙ୍କର ଉତ୍ପାଦର ଗୁଣବତ୍ତା ଗ୍ରେଡ୍ ଯାଞ୍ଚ କରନ୍ତୁ",
                feature_journey: "ଯାତ୍ରା ଟ୍ରାକିଂ",
                feature_journey_desc: "ସମ୍ପୂର୍ଣ୍ଣ ଯୋଗାଣ ଶୃଙ୍ଖଳା ଯାତ୍ରା ଦେଖନ୍ତୁ",
                
                // Produce Details
                farmer: "କୃଷକ",
                produce: "ଉତ୍ପାଦ",
                origin: "ଉତ୍ପତ୍ତି",
                harvest_date: "ଫସଲ ତାରିଖ",
                grade: "ଗ୍ରେଡ୍",
                quantity: "ପରିମାଣ",
                price: "ମୂଲ୍ୟ",
                status: "ସ୍ଥିତି",
                journey: "ଯାତ୍ରା",
                location: "ସ୍ଥାନ",
                date: "ତାରିଖ",
                no_searches: "କୌଣସି ସାମ୍ପ୍ରତିକ ଖୋଜ ନାହିଁ",
                
                // Status
                registered: "ପଞ୍ଜିକରଣ",
                in_transit: "ପାରଗମନରେ",
                delivered: "ଡିଲିଭର",
                sold: "ବିକ୍ରି",
                
                // Messages
                login_success: "ଲଗଇନ୍ ସଫଳ!",
                login_error: "ଅବୈଧ କ୍ରେଡେନ୍ସିଆଲ୍। ଦୟାକରି ପୁନର୍ବାର ଚେଷ୍ଟା କରନ୍ତୁ।",
                qr_not_found: "QR କୋଡ୍ ମିଳିଲା ନାହିଁ। ଦୟାକରି କୋଡ୍ ଯାଞ୍ଚ କରନ୍ତୁ ଏବଂ ପୁନର୍ବାର ଚେଷ୍ଟା କରନ୍ତୁ।",
                qr_found: "ଉତ୍ପାଦ ମିଳିଲା! ଏଠାରେ ବିବରଣୀ ଅଛି:",
                
                // Footer
                footer_contact: "ଯୋଗାଯୋଗ ସୂଚନା",
                footer_address: "ଓଡ଼ିଶା ସରକାର<br>କୃଷି ଏବଂ କୃଷକ ସଶକ୍ତିକରଣ ବିଭାଗ<br>ଭୁବନେଶ୍ୱର, ଓଡ଼ିଶା - 751001",
                footer_links: "ଦ୍ରୁତ ଲିଙ୍କ୍",
                link_home: "ହୋମ",
                link_farmer: "କୃଷକ ପୋର୍ଟାଲ",
                link_help: "ସାହାଯ୍ୟ ଏବଂ ସମର୍ଥନ",
                footer_support: "ସମର୍ଥନ",
                footer_helpline: "ହେଲ୍ପଲାଇନ୍: 1800-XXX-XXXX",
                footer_email: "ଇମେଲ୍: support@odisha-agri.gov.in",
                footer_copyright: "© 2024 ଓଡ଼ିଶା ସରକାର। ସମସ୍ତ ଅଧିକାର ସୁରକ୍ଷିତ।"
            }
        };
        
        this.init();
    }
    
    init() {
        this.setupLanguageToggle();
        this.setupLoginForm();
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
    
    setupLoginForm() {
        const form = document.getElementById('login-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin();
            });
        }
    }
    
    handleLogin() {
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        
        // Demo credentials
        if (username === 'consumer123' && password === 'demo123') {
            this.login();
        } else {
            alert(this.translations[this.currentLanguage].login_error);
        }
    }
    
    useDemoCredentials() {
        document.getElementById('username').value = 'consumer123';
        document.getElementById('password').value = 'demo123';
    }
    
    login() {
        this.isLoggedIn = true;
        document.getElementById('login-section').style.display = 'none';
        document.getElementById('dashboard-section').style.display = 'block';
        document.getElementById('consumer-name-display').textContent = this.consumerData.name;
        
        alert(this.translations[this.currentLanguage].login_success);
        this.updateSearchHistory();
    }
    
    logout() {
        this.isLoggedIn = false;
        document.getElementById('login-section').style.display = 'block';
        document.getElementById('dashboard-section').style.display = 'none';
        document.getElementById('qr-code').value = '';
        document.getElementById('produce-modal').style.display = 'none';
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
        
        if (!qrCode) {
            alert('Please enter a QR code');
            return;
        }
        
        if (this.produceDatabase[qrCode]) {
            this.showProduceDetails(qrCode);
            this.addToSearchHistory(qrCode);
        } else {
            alert(this.translations[this.currentLanguage].qr_not_found);
        }
    }
    
    useDemoQR(qrCode) {
        document.getElementById('qr-code').value = qrCode;
        this.lookupProduce();
    }
    
    showProduceDetails(qrCode) {
        const produce = this.produceDatabase[qrCode];
        const modal = document.getElementById('produce-modal');
        const produceInfo = document.getElementById('produce-info');
        
        produceInfo.innerHTML = `
            <div class="produce-header">
                <h4>${produce.id}</h4>
                <span class="status ${produce.status}">${this.translations[this.currentLanguage][produce.status] || produce.status}</span>
            </div>
            <div class="produce-details">
                <div class="detail-row">
                    <div class="detail-item">
                        <strong>${this.translations[this.currentLanguage].farmer}:</strong>
                        <span>${produce.farmer}</span>
                    </div>
                    <div class="detail-item">
                        <strong>${this.translations[this.currentLanguage].produce}:</strong>
                        <span>${this.translations[this.currentLanguage][produce.produce] || produce.produce}</span>
                    </div>
                </div>
                <div class="detail-row">
                    <div class="detail-item">
                        <strong>${this.translations[this.currentLanguage].origin}:</strong>
                        <span>${produce.origin}</span>
                    </div>
                    <div class="detail-item">
                        <strong>${this.translations[this.currentLanguage].harvest_date}:</strong>
                        <span>${produce.harvestDate}</span>
                    </div>
                </div>
                <div class="detail-row">
                    <div class="detail-item">
                        <strong>${this.translations[this.currentLanguage].grade}:</strong>
                        <span>${this.translations[this.currentLanguage]['grade_' + produce.grade.toLowerCase()] || produce.grade}</span>
                    </div>
                    <div class="detail-item">
                        <strong>${this.translations[this.currentLanguage].quantity}:</strong>
                        <span>${produce.quantity}</span>
                    </div>
                </div>
                <div class="detail-row">
                    <div class="detail-item">
                        <strong>${this.translations[this.currentLanguage].price}:</strong>
                        <span>${produce.price}</span>
                    </div>
                </div>
            </div>
            <div class="journey-section">
                <h5>${this.translations[this.currentLanguage].journey}</h5>
                <div class="journey-timeline">
                    ${produce.journey.map(step => `
                        <div class="journey-step">
                            <div class="step-dot"></div>
                            <div class="step-content">
                                <div class="step-location">${step.location}</div>
                                <div class="step-date">${step.date}</div>
                                <div class="step-status">${step.status}</div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
        
        modal.style.display = 'block';
    }
    
    addToSearchHistory(qrCode) {
        if (!this.consumerData.searchHistory.includes(qrCode)) {
            this.consumerData.searchHistory.unshift(qrCode);
            if (this.consumerData.searchHistory.length > 5) {
                this.consumerData.searchHistory.pop();
            }
            this.updateSearchHistory();
        }
    }
    
    updateSearchHistory() {
        const historyContainer = document.getElementById('search-history');
        
        if (this.consumerData.searchHistory.length === 0) {
            historyContainer.innerHTML = `<p>${this.translations[this.currentLanguage].no_searches}</p>`;
            return;
        }
        
        historyContainer.innerHTML = this.consumerData.searchHistory.map(qrCode => {
            const produce = this.produceDatabase[qrCode];
            return `
                <div class="history-item" onclick="useDemoQR('${qrCode}')">
                    <div class="history-qr">${qrCode}</div>
                    <div class="history-details">
                        <div class="history-produce">${this.translations[this.currentLanguage][produce.produce] || produce.produce}</div>
                        <div class="history-farmer">${produce.farmer}</div>
                    </div>
                </div>
            `;
        }).join('');
    }
    
    closeModal() {
        document.getElementById('produce-modal').style.display = 'none';
    }
}

// Global functions
function useDemoCredentials() {
    if (window.consumerPortal) {
        window.consumerPortal.useDemoCredentials();
    }
}

function useDemoQR(qrCode) {
    if (window.consumerPortal) {
        window.consumerPortal.useDemoQR(qrCode);
    }
}

function logout() {
    if (window.consumerPortal) {
        window.consumerPortal.logout();
    }
}

function lookupProduce() {
    if (window.consumerPortal) {
        window.consumerPortal.lookupProduce();
    }
}

function closeModal() {
    if (window.consumerPortal) {
        window.consumerPortal.closeModal();
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.consumerPortal = new ConsumerPortal();
});
