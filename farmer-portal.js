// Farmer Portal JavaScript
class FarmerPortal {
    constructor() {
        this.currentLanguage = 'en';
        this.isLoggedIn = false;
        this.farmerData = {
            name: 'Demo Farmer',
            username: 'farmer123',
            batches: [],
            totalEarnings: 0,
            totalBatches: 0,
            avgRating: 0,
            inTransit: 0
        };
        
        this.translations = {
            en: {
                // Login
                farmer_login_title: "Farmer Login",
                login_subtitle: "Access your agricultural supply chain dashboard",
                username: "Username/Phone",
                password: "Password",
                login_btn: "Login",
                demo_credentials: "Demo Credentials",
                demo_username: "Username:",
                demo_password: "Password:",
                use_demo: "Use Demo",
                logout: "Logout",
                
                // Dashboard
                welcome_farmer: "Welcome,",
                dashboard_subtitle: "Manage your produce batches and track your earnings",
                total_batches: "Total Batches",
                total_earnings: "Total Earnings",
                avg_rating: "Average Rating",
                in_transit: "In Transit",
                register_new_batch: "Register New Batch",
                view_batches: "View All Batches",
                
                // Form
                register_produce: "Register New Produce Batch",
                produce_type: "Produce Type",
                select_produce: "Select Produce Type",
                rice: "Rice",
                wheat: "Wheat",
                vegetables: "Vegetables",
                fruits: "Fruits",
                pulses: "Pulses",
                spices: "Spices",
                quantity: "Quantity (kg)",
                quality_grade: "Quality Grade",
                select_grade: "Select Grade",
                grade_a: "Grade A (Premium)",
                grade_b: "Grade B (Good)",
                grade_c: "Grade C (Standard)",
                harvest_date: "Harvest Date",
                location: "Farm Location",
                expected_price: "Expected Price per kg (₹)",
                register_batch: "Register Batch",
                cancel: "Cancel",
                
                // Batches
                your_batches: "Your Produce Batches",
                batch_id: "Batch ID",
                status: "Status",
                registered_date: "Registered Date",
                actions: "Actions",
                view_details: "View Details",
                
                // Status
                registered: "Registered",
                in_transit: "In Transit",
                delivered: "Delivered",
                sold: "Sold",
                
                // Demo
                demo_data_title: "Demo Data Preview",
                demo_data_desc: "This shows how your data will look after registration",
                sample_batch: "Sample Batch",
                qr_code: "QR Code",
                
                // Messages
                login_success: "Login successful!",
                login_error: "Invalid credentials. Please try again.",
                batch_registered: "Produce batch registered successfully!",
                batch_id_generated: "Batch ID generated:",
                
                // Footer
                footer_contact: "Contact Information",
                footer_address: "Government of Odisha<br>Department of Agriculture & Farmers' Empowerment<br>Bhubaneswar, Odisha - 751001",
                footer_links: "Quick Links",
                link_home: "Home",
                link_consumer: "Consumer Portal",
                link_help: "Help & Support",
                footer_support: "Support",
                footer_helpline: "Helpline: 1800-XXX-XXXX",
                footer_email: "Email: support@odisha-agri.gov.in",
                footer_copyright: "© 2024 Government of Odisha. All rights reserved."
            },
            hi: {
                // Login
                farmer_login_title: "किसान लॉगिन",
                login_subtitle: "अपने कृषि आपूर्ति श्रृंखला डैशबोर्ड तक पहुंचें",
                username: "उपयोगकर्ता नाम/फोन",
                password: "पासवर्ड",
                login_btn: "लॉगिन",
                demo_credentials: "डेमो क्रेडेंशियल्स",
                demo_username: "उपयोगकर्ता नाम:",
                demo_password: "पासवर्ड:",
                use_demo: "डेमो उपयोग करें",
                logout: "लॉगआउट",
                
                // Dashboard
                welcome_farmer: "स्वागत है,",
                dashboard_subtitle: "अपने उत्पाद बैच प्रबंधित करें और अपनी कमाई ट्रैक करें",
                total_batches: "कुल बैच",
                total_earnings: "कुल कमाई",
                avg_rating: "औसत रेटिंग",
                in_transit: "पारगमन में",
                register_new_batch: "नया बैच पंजीकृत करें",
                view_batches: "सभी बैच देखें",
                
                // Form
                register_produce: "नया उत्पाद बैच पंजीकृत करें",
                produce_type: "उत्पाद प्रकार",
                select_produce: "उत्पाद प्रकार चुनें",
                rice: "चावल",
                wheat: "गेहूं",
                vegetables: "सब्जियां",
                fruits: "फल",
                pulses: "दालें",
                spices: "मसाले",
                quantity: "मात्रा (किलो)",
                quality_grade: "गुणवत्ता ग्रेड",
                select_grade: "ग्रेड चुनें",
                grade_a: "ग्रेड ए (प्रीमियम)",
                grade_b: "ग्रेड बी (अच्छा)",
                grade_c: "ग्रेड सी (मानक)",
                harvest_date: "फसल तिथि",
                location: "खेत स्थान",
                expected_price: "प्रति किलो अपेक्षित मूल्य (₹)",
                register_batch: "बैच पंजीकृत करें",
                cancel: "रद्द करें",
                
                // Batches
                your_batches: "आपके उत्पाद बैच",
                batch_id: "बैच आईडी",
                status: "स्थिति",
                registered_date: "पंजीकरण तिथि",
                actions: "कार्य",
                view_details: "विवरण देखें",
                
                // Status
                registered: "पंजीकृत",
                in_transit: "पारगमन में",
                delivered: "डिलीवर",
                sold: "बेचा गया",
                
                // Demo
                demo_data_title: "डेमो डेटा पूर्वावलोकन",
                demo_data_desc: "यह दिखाता है कि पंजीकरण के बाद आपका डेटा कैसा दिखेगा",
                sample_batch: "नमूना बैच",
                qr_code: "QR कोड",
                
                // Messages
                login_success: "लॉगिन सफल!",
                login_error: "अमान्य क्रेडेंशियल्स। कृपया पुनः प्रयास करें।",
                batch_registered: "उत्पाद बैच सफलतापूर्वक पंजीकृत!",
                batch_id_generated: "बैच आईडी जेनरेट:",
                
                // Footer
                footer_contact: "संपर्क जानकारी",
                footer_address: "ओडिशा सरकार<br>कृषि और किसान सशक्तिकरण विभाग<br>भुवनेश्वर, ओडिशा - 751001",
                footer_links: "त्वरित लिंक",
                link_home: "होम",
                link_consumer: "उपभोक्ता पोर्टल",
                link_help: "सहायता और समर्थन",
                footer_support: "समर्थन",
                footer_helpline: "हेल्पलाइन: 1800-XXX-XXXX",
                footer_email: "ईमेल: support@odisha-agri.gov.in",
                footer_copyright: "© 2024 ओडिशा सरकार। सभी अधिकार सुरक्षित।"
            },
            or: {
                // Login
                farmer_login_title: "କୃଷକ ଲଗଇନ୍",
                login_subtitle: "ଆପଣଙ୍କର କୃଷି ଯୋଗାଣ ଶୃଙ୍ଖଳା ଡ୍ୟାସବୋର୍ଡକୁ ପ୍ରବେଶ କରନ୍ତୁ",
                username: "ଉପଯୋଗକର୍ତ୍ତା ନାମ/ଫୋନ୍",
                password: "ପାସୱାର୍ଡ",
                login_btn: "ଲଗଇନ୍",
                demo_credentials: "ଡେମୋ କ୍ରେଡେନ୍ସିଆଲ୍",
                demo_username: "ଉପଯୋଗକର୍ତ୍ତା ନାମ:",
                demo_password: "ପାସୱାର୍ଡ:",
                use_demo: "ଡେମୋ ବ୍ୟବହାର କରନ୍ତୁ",
                logout: "ଲଗଆଉଟ୍",
                
                // Dashboard
                welcome_farmer: "ସ୍ୱାଗତ,",
                dashboard_subtitle: "ଆପଣଙ୍କର ଉତ୍ପାଦ ବ୍ୟାଚ୍ ପରିଚାଳନା କରନ୍ତୁ ଏବଂ ଆପଣଙ୍କର ଆୟ ଟ୍ରାକ୍ କରନ୍ତୁ",
                total_batches: "ମୋଟ ବ୍ୟାଚ୍",
                total_earnings: "ମୋଟ ଆୟ",
                avg_rating: "ହାରାହାରି ରେଟିଂ",
                in_transit: "ପାରଗମନରେ",
                register_new_batch: "ନୂତନ ବ୍ୟାଚ୍ ପଞ୍ଜିକରଣ କରନ୍ତୁ",
                view_batches: "ସମସ୍ତ ବ୍ୟାଚ୍ ଦେଖନ୍ତୁ",
                
                // Form
                register_produce: "ନୂତନ ଉତ୍ପାଦ ବ୍ୟାଚ୍ ପଞ୍ଜିକରଣ କରନ୍ତୁ",
                produce_type: "ଉତ୍ପାଦ ପ୍ରକାର",
                select_produce: "ଉତ୍ପାଦ ପ୍ରକାର ବାଛନ୍ତୁ",
                rice: "ଚାଉଳ",
                wheat: "ଗହମ",
                vegetables: "ପନିପରିବା",
                fruits: "ଫଳ",
                pulses: "ଡାଲି",
                spices: "ମସଲା",
                quantity: "ପରିମାଣ (କି.ଗ୍ରା.)",
                quality_grade: "ଗୁଣବତ୍ତା ଗ୍ରେଡ୍",
                select_grade: "ଗ୍ରେଡ୍ ବାଛନ୍ତୁ",
                grade_a: "ଗ୍ରେଡ୍ ଏ (ପ୍ରିମିୟମ୍)",
                grade_b: "ଗ୍ରେଡ୍ ବି (ଭଲ)",
                grade_c: "ଗ୍ରେଡ୍ ସି (ମାନକ)",
                harvest_date: "ଫସଲ ତାରିଖ",
                location: "ଖେତ ସ୍ଥାନ",
                expected_price: "ପ୍ରତି କି.ଗ୍ରା. ଆଶା କରାଯାଉଥିବା ମୂଲ୍ୟ (₹)",
                register_batch: "ବ୍ୟାଚ୍ ପଞ୍ଜିକରଣ କରନ୍ତୁ",
                cancel: "ବାତିଲ୍ କରନ୍ତୁ",
                
                // Batches
                your_batches: "ଆପଣଙ୍କର ଉତ୍ପାଦ ବ୍ୟାଚ୍",
                batch_id: "ବ୍ୟାଚ୍ ଆଇଡି",
                status: "ସ୍ଥିତି",
                registered_date: "ପଞ୍ଜିକରଣ ତାରିଖ",
                actions: "କାର୍ଯ୍ୟ",
                view_details: "ବିବରଣୀ ଦେଖନ୍ତୁ",
                
                // Status
                registered: "ପଞ୍ଜିକରଣ",
                in_transit: "ପାରଗମନରେ",
                delivered: "ଡିଲିଭର",
                sold: "ବିକ୍ରି",
                
                // Demo
                demo_data_title: "ଡେମୋ ଡାଟା ପୂର୍ବାବଲୋକନ",
                demo_data_desc: "ଏହା ଦେଖାଏ ଯେ ପଞ୍ଜିକରଣ ପରେ ଆପଣଙ୍କର ଡାଟା କିପରି ଦେଖାଯିବ",
                sample_batch: "ନମୁନା ବ୍ୟାଚ୍",
                qr_code: "QR କୋଡ୍",
                
                // Messages
                login_success: "ଲଗଇନ୍ ସଫଳ!",
                login_error: "ଅବୈଧ କ୍ରେଡେନ୍ସିଆଲ୍। ଦୟାକରି ପୁନର୍ବାର ଚେଷ୍ଟା କରନ୍ତୁ।",
                batch_registered: "ଉତ୍ପାଦ ବ୍ୟାଚ୍ ସଫଳତାର ସହିତ ପଞ୍ଜିକରଣ!",
                batch_id_generated: "ବ୍ୟାଚ୍ ଆଇଡି ଜେନେରେଟ୍:",
                
                // Footer
                footer_contact: "ଯୋଗାଯୋଗ ସୂଚନା",
                footer_address: "ଓଡ଼ିଶା ସରକାର<br>କୃଷି ଏବଂ କୃଷକ ସଶକ୍ତିକରଣ ବିଭାଗ<br>ଭୁବନେଶ୍ୱର, ଓଡ଼ିଶା - 751001",
                footer_links: "ଦ୍ରୁତ ଲିଙ୍କ୍",
                link_home: "ହୋମ",
                link_consumer: "ଉପଭୋକ୍ତା ପୋର୍ଟାଲ",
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
        this.setupFarmerForm();
        this.updateLanguage('en');
        this.loadDemoData();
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
        if (username === 'farmer123' && password === 'demo123') {
            this.login();
        } else {
            alert(this.translations[this.currentLanguage].login_error);
        }
    }
    
    useDemoCredentials() {
        document.getElementById('username').value = 'farmer123';
        document.getElementById('password').value = 'demo123';
    }
    
    login() {
        this.isLoggedIn = true;
        document.getElementById('login-section').style.display = 'none';
        document.getElementById('dashboard-section').style.display = 'block';
        document.getElementById('farmer-name-display').textContent = this.farmerData.name;
        
        alert(this.translations[this.currentLanguage].login_success);
        this.updateDashboard();
    }
    
    logout() {
        this.isLoggedIn = false;
        document.getElementById('login-section').style.display = 'block';
        document.getElementById('dashboard-section').style.display = 'none';
        document.getElementById('farmer-form').reset();
        document.getElementById('register-modal').style.display = 'none';
        document.getElementById('batches-section').style.display = 'none';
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
            id: 'FARM' + String(this.farmerData.batches.length + 1).padStart(3, '0') + '-' + 
                document.getElementById('produce-type').value.toUpperCase() + '-' + 
                new Date().getFullYear(),
            produceType: document.getElementById('produce-type').value,
            quantity: parseInt(document.getElementById('quantity').value),
            qualityGrade: document.getElementById('quality-grade').value,
            harvestDate: document.getElementById('harvest-date').value,
            location: document.getElementById('location').value,
            expectedPrice: parseInt(document.getElementById('expected-price').value),
            registeredDate: new Date().toISOString().split('T')[0],
            status: 'registered'
        };
        
        // Add to farmer data
        this.farmerData.batches.push(formData);
        this.farmerData.totalBatches++;
        this.farmerData.totalEarnings += formData.quantity * formData.expectedPrice;
        this.farmerData.avgRating = 4.2; // Demo rating
        this.farmerData.inTransit = this.farmerData.batches.filter(b => b.status === 'in_transit').length;
        
        // Show success message
        alert(this.translations[this.currentLanguage].batch_registered + '\n' + 
              this.translations[this.currentLanguage].batch_id_generated + ' ' + formData.id);
        
        // Reset form and close modal
        document.getElementById('farmer-form').reset();
        this.closeModal();
        this.updateDashboard();
    }
    
    updateDashboard() {
        document.getElementById('total-batches').textContent = this.farmerData.totalBatches;
        document.getElementById('total-earnings').textContent = '₹' + this.farmerData.totalEarnings.toLocaleString();
        document.getElementById('avg-rating').textContent = this.farmerData.avgRating.toFixed(1);
        document.getElementById('in-transit').textContent = this.farmerData.inTransit;
    }
    
    showRegisterForm() {
        document.getElementById('register-modal').style.display = 'block';
    }
    
    showBatchesList() {
        const batchesSection = document.getElementById('batches-section');
        const batchesList = document.getElementById('batches-list');
        
        if (batchesSection.style.display === 'none') {
            batchesSection.style.display = 'block';
            this.renderBatchesList();
        } else {
            batchesSection.style.display = 'none';
        }
    }
    
    renderBatchesList() {
        const batchesList = document.getElementById('batches-list');
        
        if (this.farmerData.batches.length === 0) {
            batchesList.innerHTML = '<p data-translate="no_batches">No batches registered yet.</p>';
            return;
        }
        
        batchesList.innerHTML = this.farmerData.batches.map(batch => `
            <div class="batch-card">
                <div class="batch-header">
                    <h4>${batch.id}</h4>
                    <span class="status ${batch.status}">${this.translations[this.currentLanguage][batch.status] || batch.status}</span>
                </div>
                <div class="batch-details">
                    <p><strong data-translate="produce_type">Produce:</strong> ${this.translations[this.currentLanguage][batch.produceType] || batch.produceType}</p>
                    <p><strong data-translate="quantity">Quantity:</strong> ${batch.quantity} kg</p>
                    <p><strong data-translate="quality_grade">Grade:</strong> ${this.translations[this.currentLanguage]['grade_' + batch.qualityGrade.toLowerCase()] || batch.qualityGrade}</p>
                    <p><strong data-translate="registered_date">Registered:</strong> ${batch.registeredDate}</p>
                </div>
            </div>
        `).join('');
    }
    
    closeModal() {
        document.getElementById('register-modal').style.display = 'none';
    }
    
    loadDemoData() {
        // Add some demo batches
        this.farmerData.batches = [
            {
                id: 'FARM001-RICE-2024',
                produceType: 'rice',
                quantity: 50,
                qualityGrade: 'A',
                harvestDate: '2024-01-15',
                location: 'Bhubaneswar, Odisha',
                expectedPrice: 50,
                registeredDate: '2024-01-16',
                status: 'in_transit'
            },
            {
                id: 'FARM002-WHEAT-2024',
                produceType: 'wheat',
                quantity: 75,
                qualityGrade: 'B',
                harvestDate: '2024-01-10',
                location: 'Cuttack, Odisha',
                expectedPrice: 45,
                registeredDate: '2024-01-11',
                status: 'delivered'
            }
        ];
        
        this.farmerData.totalBatches = this.farmerData.batches.length;
        this.farmerData.totalEarnings = this.farmerData.batches.reduce((sum, batch) => 
            sum + (batch.quantity * batch.expectedPrice), 0);
        this.farmerData.avgRating = 4.2;
        this.farmerData.inTransit = this.farmerData.batches.filter(b => b.status === 'in_transit').length;
    }
}

// Global functions
function useDemoCredentials() {
    if (window.farmerPortal) {
        window.farmerPortal.useDemoCredentials();
    }
}

function logout() {
    if (window.farmerPortal) {
        window.farmerPortal.logout();
    }
}

function showRegisterForm() {
    if (window.farmerPortal) {
        window.farmerPortal.showRegisterForm();
    }
}

function showBatchesList() {
    if (window.farmerPortal) {
        window.farmerPortal.showBatchesList();
    }
}

function closeModal() {
    if (window.farmerPortal) {
        window.farmerPortal.closeModal();
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.farmerPortal = new FarmerPortal();
});
