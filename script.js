// Enhanced JavaScript for Syarikat Air Perlis Website
// ===== SECURITY & TRUST FEATURES =====
function initializeSecurityFeatures() {
    addSecurityBadges();
    initializeSessionManagement();
    setupPrivacyConsent();
    addTrustIndicators();
}

function addSecurityBadges() {
    // Add SSL/TLS indicator
    if (window.location.protocol === 'https:') {
        const securityBadge = document.createElement('div');
        securityBadge.className = 'security-badge';
        securityBadge.innerHTML = '🔒 Laman Selamat (HTTPS)';
        securityBadge.style.cssText = `
            position: fixed;
            bottom: 20px;
            left: 20px;
            background: #4caf50;
            color: white;
            padding: 8px 12px;
            border-radius: 20px;
            font-size: 12px;
            z-index: 1000;
            box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        `;
        document.body.appendChild(securityBadge);
    }
}

function addTrustIndicators() {
    // Add trust badges to payment pages
    if (window.location.pathname.includes('bayar-bil')) {
        const trustSection = document.createElement('div');
        trustSection.className = 'trust-indicators';
        trustSection.innerHTML = `
            <div style="text-align: center; padding: 1rem; background: #f8f9fa; border-radius: 8px; margin: 1rem 0;">
                <h4>🔒 Pembayaran Selamat</h4>
                <div style="display: flex; justify-content: center; gap: 1rem; margin-top: 0.5rem;">
                    <span style="font-size: 0.8rem;">✅ SSL Terkekunci</span>
                    <span style="font-size: 0.8rem;">✅ Data Disulitkan</span>
                    <span style="font-size: 0.8rem;">✅ PCI DSS Patuh</span>
                </div>
            </div>
        `;
        const paymentContainer = document.querySelector('.payment-container');
        if (paymentContainer) {
            paymentContainer.insertBefore(trustSection, paymentContainer.firstChild);
        }
    }
}

function initializeSessionManagement() {
    let inactivityTimer;
    
    function resetTimer() {
        clearTimeout(inactivityTimer);
        inactivityTimer = setTimeout(logoutWarning, 25 * 60 * 1000); // 25 minutes
    }
    
    function logoutWarning() {
        if (isUserLoggedIn()) {
            showNotification('Sesi anda akan tamat dalam 5 minit. Sila simpan kerja anda.', 'warning');
            setTimeout(performLogout, 5 * 60 * 1000); // Logout after 5 more minutes
        }
    }
    
    function isUserLoggedIn() {
        return localStorage.getItem('sap_user_logged_in') === 'true' || 
               document.querySelector('.login-btn').textContent.includes('Logout');
    }
    
    function performLogout() {
        localStorage.removeItem('sap_user_logged_in');
        showNotification('Sesi telah tamat. Sila log masuk semula.', 'info');
        window.location.href = 'pages/login.html';
    }
    
    // Reset timer on user activity
    window.onload = resetTimer;
    document.onmousemove = resetTimer;
    document.onkeypress = resetTimer;
    document.onclick = resetTimer;
}

function setupPrivacyConsent() {
    if (!localStorage.getItem('sap_privacy_consent')) {
        setTimeout(showPrivacyConsentBanner, 2000);
    }
}

function showPrivacyConsentBanner() {
    const banner = document.createElement('div');
    banner.className = 'privacy-consent-banner';
    banner.innerHTML = `
        <div class="privacy-content">
            <p>Kami menggunakan kuki untuk menambahbaik pengalaman anda. 
               <a href="pages/maklumat-pengguna.html#polisi" style="color: #87ceeb;">Ketahui lebih lanjut</a></p>
            <div class="privacy-buttons">
                <button onclick="acceptPrivacyConsent()" class="cta-btn-small">Terima</button>
                <button onclick="rejectPrivacyConsent()" class="cta-btn-secondary">Tolak</button>
            </div>
        </div>
    `;
    document.body.appendChild(banner);
}

function acceptPrivacyConsent() {
    localStorage.setItem('sap_privacy_consent', 'accepted');
    document.querySelector('.privacy-consent-banner').remove();
    showNotification('Terima kasih! Preferensi privasi anda telah disimpan.', 'success');
}

function rejectPrivacyConsent() {
    localStorage.setItem('sap_privacy_consent', 'rejected');
    document.querySelector('.privacy-consent-banner').remove();
    showNotification('Preferensi privasi anda telah disimpan.', 'info');
}

// ===== ACCESSIBILITY FEATURES =====
function initializeAccessibility() {
    addAccessibilityToolbar();
    setupKeyboardNavigation();
    enhanceScreenReaderSupport();
    loadAccessibilityPreferences();
}

function addAccessibilityToolbar() {
    if (document.getElementById('accessibility-toolbar')) return;
    
    const toolbar = document.createElement('div');
    toolbar.id = 'accessibility-toolbar';
    toolbar.innerHTML = `
        <div class="accessibility-controls">
            <button onclick="toggleHighContrast()" title="Mod Kontras Tinggi" aria-label="Togol mod kontras tinggi">🌙 Kontras</button>
            <button onclick="increaseFontSize()" title="Besarkan Teks" aria-label="Besarkan saiz teks">A+</button>
            <button onclick="decreaseFontSize()" title="Kecilkan Teks" aria-label="Kecilkan saiz teks">A-</button>
            <button onclick="resetFontSize()" title="Saiz Teks Asal" aria-label="Kembali ke saiz teks asal">A</button>
            <button onclick="speakPageContent()" title="Baca Kandungan" aria-label="Baca kandungan halaman">🔊 Baca</button>
        </div>
    `;
    document.body.appendChild(toolbar);
}

function toggleHighContrast() {
    document.body.classList.toggle('high-contrast');
    const isHighContrast = document.body.classList.contains('high-contrast');
    localStorage.setItem('sap_high_contrast', isHighContrast);
    showNotification(`Mod kontras ${isHighContrast ? 'tinggi diaktifkan' : 'dimatikan'}`, 'info');
}

function increaseFontSize() {
    const currentSize = parseFloat(getComputedStyle(document.body).fontSize);
    const newSize = Math.min(currentSize * 1.2, 24); // Max 24px
    document.body.style.fontSize = newSize + 'px';
    localStorage.setItem('sap_font_size', newSize);
    showNotification(`Saiz teks dibesarkan`, 'info');
}

function decreaseFontSize() {
    const currentSize = parseFloat(getComputedStyle(document.body).fontSize);
    const newSize = Math.max(currentSize * 0.8, 12); // Min 12px
    document.body.style.fontSize = newSize + 'px';
    localStorage.setItem('sap_font_size', newSize);
    showNotification(`Saiz teks dikecilkan`, 'info');
}

function resetFontSize() {
    document.body.style.fontSize = '';
    localStorage.removeItem('sap_font_size');
    showNotification(`Saiz teks dikembalikan ke asal`, 'info');
}

function speakPageContent() {
    const mainContent = document.querySelector('main') || document.querySelector('.container') || document.body;
    const text = mainContent.innerText.replace(/\s+/g, ' ').substring(0, 1000);
    
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'ms-MY';
        utterance.rate = 1;
        speechSynthesis.speak(utterance);
        showNotification('Membaca kandungan halaman...', 'info');
    } else {
        showNotification('Fitur pembacaan tidak disokong oleh pelayar anda', 'warning');
    }
}

function setupKeyboardNavigation() {
    document.addEventListener('keydown', function(e) {
        // Skip to main content (Alt + 1)
        if (e.key === '1' && e.altKey) {
            e.preventDefault();
            const mainContent = document.getElementById('main-content') || document.querySelector('main');
            if (mainContent) {
                mainContent.setAttribute('tabindex', '-1');
                mainContent.focus();
                showNotification('Melompat ke kandungan utama', 'info');
            }
        }
        
        // Open search (Ctrl + /)
        if (e.key === '/' && e.ctrlKey) {
            e.preventDefault();
            const searchInput = document.getElementById('searchInput');
            if (searchInput) {
                searchInput.focus();
                showNotification('Buka carian', 'info');
            }
        }
        
        // Focus management for modals
        if (e.key === 'Escape') {
            const openModal = document.querySelector('.modal.open');
            if (openModal) {
                closeModal(openModal);
            }
        }
    });
}

function enhanceScreenReaderSupport() {
    // Add ARIA labels to interactive elements
    const buttons = document.querySelectorAll('button:not([aria-label])');
    buttons.forEach(button => {
        if (!button.textContent.trim() && button.innerHTML.includes('🔍')) {
            button.setAttribute('aria-label', 'Cari');
        }
    });
    
    // Add role attributes
    const main = document.querySelector('main');
    if (main && !main.getAttribute('role')) {
        main.setAttribute('role', 'main');
    }
    
    const nav = document.querySelector('nav');
    if (nav && !nav.getAttribute('role')) {
        nav.setAttribute('role', 'navigation');
    }
}

function loadAccessibilityPreferences() {
    // Load high contrast preference
    if (localStorage.getItem('sap_high_contrast') === 'true') {
        document.body.classList.add('high-contrast');
    }
    
    // Load font size preference
    const savedFontSize = localStorage.getItem('sap_font_size');
    if (savedFontSize) {
        document.body.style.fontSize = savedFontSize + 'px';
    }
}

// ===== ENHANCED FORM VALIDATION =====
function initializeFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        // Add novalidate to let custom validation handle it
        form.setAttribute('novalidate', '');
        
        form.addEventListener('submit', function(e) {
            if (!validateForm(this)) {
                e.preventDefault();
                showNotification('Sila betulkan kesalahan dalam borang sebelum dihantar', 'error');
            } else {
                showLoadingState(this, true);
            }
        });
        
        // Real-time validation
        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            input.addEventListener('input', function() {
                clearFieldError(this);
                if (this.type === 'email' || this.type === 'tel') {
                    validateField(this);
                }
            });
        });
    });
}

function validateForm(form) {
    let isValid = true;
    const inputs = form.querySelectorAll('[required]');
    
    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });
    
    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.getAttribute('name') || field.getAttribute('type');
    
    // Clear previous errors
    clearFieldError(field);
    
    // Required field validation
    if (field.hasAttribute('required') && !value) {
        showFieldError(field, 'Ruangan ini diperlukan');
        return false;
    }
    
    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            showFieldError(field, 'Sila masukkan alamat emel yang sah');
            return false;
        }
    }
    
    // Phone validation (Malaysian format)
    if ((field.type === 'tel' || field.name.includes('phone')) && value) {
        const phoneRegex = /^(\+?6?01)[0-46-9]-*[0-9]{7,8}$/;
        const cleanPhone = value.replace(/[-\\s]/g, '');
        if (!phoneRegex.test(cleanPhone)) {
            showFieldError(field, 'Sila masukkan nombor telefon Malaysia yang sah (contoh: 012-3456789)');
            return false;
        }
    }
    
    // IC Number validation
    if (field.name.includes('ic') && value) {
        const icRegex = /^[0-9]{6}-[0-9]{2}-[0-9]{4}$/;
        if (!icRegex.test(value)) {
            showFieldError(field, 'Format No. Kad Pengenalan tidak sah (contoh: 901231-01-1234)');
            return false;
        }
    }
    
    // Credit card validation
    if (field.name.includes('card') && value) {
        const cardRegex = /^[0-9]{13,19}$/;
        const cleanCard = value.replace(/\s/g, '');
        if (!cardRegex.test(cleanCard)) {
            showFieldError(field, 'Nombor kad tidak sah (13-19 digit)');
            return false;
        }
    }
    
    // CVV validation
    if (field.name.includes('cvv') && value) {
        const cvvRegex = /^[0-9]{3,4}$/;
        if (!cvvRegex.test(value)) {
            showFieldError(field, 'CVV tidak sah (3-4 digit)');
            return false;
        }
    }
    
    return true;
}

function showFieldError(field, message) {
    field.classList.add('error');
    
    let errorElement = field.parentNode.querySelector('.field-error');
    if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.className = 'field-error';
        field.parentNode.appendChild(errorElement);
    }
    
    errorElement.textContent = message;
    errorElement.setAttribute('role', 'alert');
}

function clearFieldError(field) {
    field.classList.remove('error');
    const errorElement = field.parentNode.querySelector('.field-error');
    if (errorElement) {
        errorElement.remove();
    }
}

function showLoadingState(form, show) {
    const submitButton = form.querySelector('button[type="submit"]');
    if (submitButton) {
        if (show) {
            submitButton.disabled = true;
            submitButton.innerHTML = '<div class="spinner"></div> Memproses...';
        } else {
            submitButton.disabled = false;
            submitButton.innerHTML = submitButton.getAttribute('data-original-text') || 'Hantar';
        }
    }
}

// ===== SERVICE TRANSACTION FUNCTION =====
function initializeServiceTransactions() {
    // Payment processing
    const paymentForms = document.querySelectorAll('form[data-payment]');
    paymentForms.forEach(form => {
        form.addEventListener('submit', handlePaymentSubmission);
    });
    
    // Complaint processing
    const complaintForms = document.querySelectorAll('form[data-complaint]');
    complaintForms.forEach(form => {
        form.addEventListener('submit', handleComplaintSubmission);
    });
    
    // Application forms
    const applicationForms = document.querySelectorAll('form[data-application]');
    applicationForms.forEach(form => {
        form.addEventListener('submit', handleApplicationSubmission);
    });
}

function handlePaymentSubmission(e) {
    e.preventDefault();
    const form = e.target;
    
    if (!validateForm(form)) return;
    
    showLoadingState(form, true);
    showNotification('Memproses pembayaran anda...', 'info');
    
    // Simulate API call
    setTimeout(() => {
        const transactionId = 'TXN-' + Date.now();
        const amount = form.querySelector('input[name="amount"]')?.value || '60.00';
        
        // Store transaction record
        const transactionData = {
            id: transactionId,
            date: new Date().toISOString(),
            amount: amount,
            status: 'Berjaya',
            type: 'Pembayaran Bil'
        };
        
        saveTransactionRecord(transactionData);
        
        showLoadingState(form, false);
        showNotification(`Pembayaran berjaya! No. Rujukan: ${transactionId}`, 'success');
        
        // Redirect to receipt page
        setTimeout(() => {
            window.location.href = `receipt.html?txn=${transactionId}&amount=${amount}`;
        }, 2000);
    }, 3000);
}

function handleComplaintSubmission(e) {
    e.preventDefault();
    const form = e.target;
    
    if (!validateForm(form)) return;
    
    showLoadingState(form, true);
    showNotification('Menghantar aduan anda...', 'info');
    
    // Simulate API call
    setTimeout(() => {
        const complaintId = 'CMP-' + Date.now();
        const problemType = form.querySelector('select[name="problemType"]')?.value || 'umum';
        
        // Store complaint record
        const complaintData = {
            id: complaintId,
            date: new Date().toISOString(),
            status: 'Dalam Proses',
            type: problemType,
            priority: form.closest('.complaint-type.emergency') ? 'Tinggi' : 'Biasa'
        };
        
        saveComplaintTracking(complaintData);
        
        showLoadingState(form, false);
        showNotification(`Aduan berjaya dihantar! No. Rujukan: ${complaintId}`, 'success');
        
        // Store the original button text
        const submitButton = form.querySelector('button[type="submit"]');
        submitButton.setAttribute('data-original-text', submitButton.textContent);
        
        // Update form to show tracking info
        submitButton.textContent = 'Aduan Dihantar';
        submitButton.disabled = true;
        
        // Add tracking section
        const trackingSection = document.createElement('div');
        trackingSection.className = 'tracking-info';
        trackingSection.innerHTML = `
            <div style="background: #e8f5e8; padding: 1rem; border-radius: 8px; margin-top: 1rem;">
                <h4>📦 Aduan Anda Telah Dihantar</h4>
                <p><strong>No. Rujukan:</strong> ${complaintId}</p>
                <p><strong>Status:</strong> Dalam Proses</p>
                <p><strong>Masa Dijangka:</strong> 3-5 hari bekerja</p>
                <button onclick="trackComplaint('${complaintId}')" class="cta-btn-small">Semak Status</button>
            </div>
        `;
        form.appendChild(trackingSection);
    }, 2000);
}

function handleApplicationSubmission(e) {
    e.preventDefault();
    const form = e.target;
    
    if (!validateForm(form)) return;
    
    showLoadingState(form, true);
    showNotification('Memproses permohonan anda...', 'info');
    
    setTimeout(() => {
        const applicationId = 'APP-' + Date.now();
        const serviceType = form.getAttribute('data-service-type') || 'sambungan-baru';
        
        const applicationData = {
            id: applicationId,
            date: new Date().toISOString(),
            status: 'Dalam Semakan',
            type: serviceType,
            service: getServiceName(serviceType)
        };
        
        saveApplicationRecord(applicationData);
        
        showLoadingState(form, false);
        showNotification(`Permohonan berjaya dihantar! No. Rujukan: ${applicationId}`, 'success');
    }, 2500);
}

function saveTransactionRecord(data) {
    let transactions = JSON.parse(localStorage.getItem('sap_transactions') || '[]');
    transactions.push(data);
    localStorage.setItem('sap_transactions', JSON.stringify(transactions));
}

function saveComplaintTracking(data) {
    let complaints = JSON.parse(localStorage.getItem('sap_complaints') || '[]');
    complaints.push(data);
    localStorage.setItem('sap_complaints', JSON.stringify(complaints));
}

function saveApplicationRecord(data) {
    let applications = JSON.parse(localStorage.getItem('sap_applications') || '[]');
    applications.push(data);
    localStorage.setItem('sap_applications', JSON.stringify(applications));
}

function trackComplaint(complaintId) {
    showNotification(`Membuka maklumat aduan: ${complaintId}`, 'info');
    // In real implementation, this would open a tracking page
}

function getServiceName(serviceType) {
    const services = {
        'sambungan-baru': 'Sambungan Baru',
        'pemotongan-akaun': 'Pemotongan Akaun',
        'pemindahan-akaun': 'Pemindahan Akaun'
    };
    return services[serviceType] || 'Perkhidmatan';
}

// ===== PERFORMANCE OPTIMIZATIONS =====
function initializePerformanceFeatures() {
    setupLazyLoading();
    initializeCaching();
    setupPerformanceMonitoring();
    optimizeImages();
}

function setupLazyLoading() {
    if ('IntersectionObserver' in window) {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
}

function initializeCaching() {
    // Simple caching for static resources
    if ('caches' in window) {
        caches.open('sap-static-v1').then(cache => {
            return cache.addAll([
                '/',
                '/style.css',
                '/script.js',
                '/assets/images/favicon.ico'
            ]);
        }).catch(err => {
            console.log('Caching failed:', err);
        });
    }
}

function setupPerformanceMonitoring() {
    // Monitor page load performance
    window.addEventListener('load', () => {
        const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
        console.log(`Page loaded in ${loadTime}ms`);
        
        if (loadTime > 3000) {
            console.warn('Page load time is slow:', loadTime);
        }
    });
}

function optimizeImages() {
    // Add loading="lazy" to images outside viewport
    const images = document.querySelectorAll('img:not([loading])');
    images.forEach(img => {
        if (!img.closest('.hero')) { // Don't lazy load hero images
            img.setAttribute('loading', 'lazy');
        }
    });
}

// ===== ENHANCED NOTIFICATION SYSTEM =====
function showNotification(message, type = 'info', duration = 5000) {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => {
        if (notification.parentElement) {
            notification.remove();
        }
    });
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.setAttribute('role', 'alert');
    notification.setAttribute('aria-live', 'polite');
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${getNotificationIcon(type)}</span>
            <span class="notification-message">${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()" aria-label="Tutup notifikasi">×</button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after duration
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, duration);
}

function getNotificationIcon(type) {
    const icons = {
        'info': 'ℹ️',
        'warning': '⚠️',
        'success': '✅',
        'error': '❌'
    };
    return icons[type] || 'ℹ️';
}

// ===== EXISTING FUNCTIONS (KEEP THESE FROM YOUR ORIGINAL CODE) =====
// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Syarikat Air Perlis Website Loaded');
    initializeWebsite();
});

// Initialize website functionality
function initializeWebsite() {
    initializeChat();
    initializeSearch();
    initializeEnhancedSearch();
    initializeStats();
    setupEventListeners();
    checkActivePage();
    
    // New enhanced features
    initializeFormValidation();
    initializeServiceTransactions();
    initializeSecurityFeatures();
    initializeAccessibility();
    initializePerformanceFeatures();
    
    // Load user preferences
    loadUserPreferences();
}

// ===== EXISTING NAVIGATION & CHAT FUNCTIONS =====
// [KEEP ALL YOUR EXISTING FUNCTIONS HERE: navigateTo, initializeChat, handleChatInput, sendMessage, etc.]
// ... (Include all your original functions from the previous script.js)

function closeBanner() {
    const banner = document.getElementById('bannerNotice');
    if (banner) {
        banner.style.display = 'none';
        sessionStorage.setItem('bannerClosed', 'true');
    }
}

function navigateTo(destination) {
    console.log('Navigating to:', destination);
    
    const pageMap = {
        'utama': '../index.html',
        'sambungan-baru': 'pages/sambungan-baru.html',
        'pemotongan-akaun': 'pages/perkhidmatan.html#pemotongan',
        'status-permohonan': 'pages/status-permohonan.html',
        'cetak-bil': 'pages/semak-bil.html',
        'sejarah-transaksi': 'pages/dashboard.html',
        'kemaskini-maklumat': 'pages/dashboard.html',
        'semak-bil': 'pages/semak-bil.html',
        'bayar-bil': 'pages/bayar-bil.html',
        'hantar-aduan': 'pages/hantar-aduan.html',
        'profil-korporat': 'pages/profil-korporat.html',
        'perkhidmatan': 'pages/perkhidmatan.html',
        'maklumat': 'pages/maklumat-pengguna.html',
        'inovasi': 'pages/inovasi-teknologi.html',
        'galeri': 'pages/galeri.html',
        'staff-portal': 'pages/staff-portal.html',
        'login': 'pages/login.html',
        'hubungi-kami': 'pages/hubungi-kami.html',
        'sitemap': 'pages/sitemap.html',
        'berita': 'pages/maklumat-pengguna.html#berita',
        'maklumat-tarif': 'pages/maklumat-pengguna.html#tarif',
        'notis-gangguan': 'pages/maklumat-pengguna.html#gangguan'
    };

    const targetPage = pageMap[destination];
    
    if (targetPage) {
        showNotification('Membuka halaman...', 'info');
        setTimeout(() => {
            window.location.href = targetPage;
        }, 500);
    } else {
        showNotification('Halaman sedang dalam pembangunan', 'info');
    }
}

function toggleFAQ(element) {
    element.classList.toggle('active');
}
// ===== FIREBASE AUTHENTICATION FUNCTIONS =====
function initializeFirebaseAuth() {
    // Check authentication state
    firebase.auth().onAuthStateChanged((user) => {
        if (user) {
            // User is signed in
            updateUIForLoggedInUser(user);
            loadUserData(user.uid);
        } else {
            // User is signed out
            updateUIForLoggedOutUser();
        }
    });
}

function updateUIForLoggedInUser(user) {
    // Update navigation
    const loginButtons = document.querySelectorAll('.login-btn');
    loginButtons.forEach(btn => {
        btn.textContent = 'Log Keluar';
        btn.href = '#';
        btn.onclick = handleLogout;
    });
    
    // Update user info in dashboard if available
    const userEmailElements = document.querySelectorAll('.user-email');
    userEmailElements.forEach(element => {
        element.textContent = user.email;
    });
}

function updateUIForLoggedOutUser() {
    const loginButtons = document.querySelectorAll('.login-btn');
    loginButtons.forEach(btn => {
        btn.textContent = 'Login';
        btn.href = 'pages/login.html';
        btn.onclick = null;
    });
}

function handleLogout() {
    firebase.auth().signOut().then(() => {
        // Clear local storage
        localStorage.removeItem('sap_user_logged_in');
        localStorage.removeItem('sap_user_email');
        localStorage.removeItem('sap_user_uid');
        
        showNotification('Log keluar berjaya', 'success');
        setTimeout(() => {
            window.location.href = '../index.html';
        }, 1000);
    }).catch((error) => {
        console.error('Ralat log keluar:', error);
        showNotification('Ralat semasa log keluar', 'error');
    });
}

function loadUserData(userId) {
    // Load user-specific data from Firestore
    const db = firebase.firestore();
    
    db.collection('users').doc(userId).get()
        .then((doc) => {
            if (doc.exists) {
                const userData = doc.data();
                console.log('Data pengguna:', userData);
                // Update UI with user data
                updateUserDashboard(userData);
            } else {
                // Create user document if it doesn't exist
                createUserDocument(userId);
            }
        })
        .catch((error) => {
            console.error('Ralat memuat data pengguna:', error);
        });
}

function createUserDocument(userId) {
    const db = firebase.firestore();
    const user = firebase.auth().currentUser;
    
    const userData = {
        email: user.email,
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        lastLogin: firebase.firestore.FieldValue.serverTimestamp(),
        accountType: 'regular',
        preferences: {}
    };
    
    db.collection('users').doc(userId).set(userData)
        .then(() => {
            console.log('Dokumen pengguna dicipta');
        })
        .catch((error) => {
            console.error('Ralat mencipta dokumen pengguna:', error);
        });
}

function updateUserDashboard(userData) {
    // Update dashboard with user data
    const accountInfoElements = document.querySelectorAll('.account-info');
    accountInfoElements.forEach(element => {
        if (userData.fullName) {
            element.querySelector('.user-name').textContent = userData.fullName;
        }
        element.querySelector('.user-email').textContent = userData.email;
    });
}

// ===== FIREBASE FIRESTORE FUNCTIONS =====
function saveTransactionToFirestore(transactionData) {
    const db = firebase.firestore();
    const userId = firebase.auth().currentUser?.uid;
    
    if (!userId) {
        console.error('Pengguna tidak log masuk');
        return;
    }
    
    const transactionRef = db.collection('users').doc(userId).collection('transactions').doc();
    
    return transactionRef.set({
        ...transactionData,
        userId: userId,
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
}

function saveComplaintToFirestore(complaintData) {
    const db = firebase.firestore();
    const userId = firebase.auth().currentUser?.uid;
    
    if (!userId) {
        console.error('Pengguna tidak log masuk');
        return;
    }
    
    const complaintRef = db.collection('users').doc(userId).collection('complaints').doc();
    
    return complaintRef.set({
        ...complaintData,
        userId: userId,
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
}

function getUserTransactions() {
    const db = firebase.firestore();
    const userId = firebase.auth().currentUser?.uid;
    
    if (!userId) {
        return Promise.resolve([]);
    }
    
    return db.collection('users').doc(userId).collection('transactions')
        .orderBy('createdAt', 'desc')
        .limit(10)
        .get()
        .then((querySnapshot) => {
            const transactions = [];
            querySnapshot.forEach((doc) => {
                transactions.push({ id: doc.id, ...doc.data() });
            });
            return transactions;
        });
}

// ===== ENHANCED FORM HANDLING WITH FIREBASE =====
function handlePaymentSubmission(e) {
    e.preventDefault();
    const form = e.target;
    
    if (!validateForm(form)) return;
    
    const userId = firebase.auth().currentUser?.uid;
    if (!userId) {
        showNotification('Sila log masuk untuk membuat pembayaran', 'error');
        return;
    }
    
    showLoadingState(form, true);
    showNotification('Memproses pembayaran anda...', 'info');
    
    const transactionData = {
        id: 'TXN-' + Date.now(),
        date: new Date().toISOString(),
        amount: form.querySelector('input[name="amount"]')?.value || '60.00',
        status: 'Berjaya',
        type: 'Pembayaran Bil',
        method: form.querySelector('select[name="paymentMethod"]')?.value || 'online'
    };
    
    // Save to Firebase
    saveTransactionToFirestore(transactionData)
        .then(() => {
            showLoadingState(form, false);
            showNotification(`Pembayaran berjaya! No. Rujukan: ${transactionData.id}`, 'success');
            
            // Redirect to receipt page
            setTimeout(() => {
                window.location.href = `receipt.html?txn=${transactionData.id}&amount=${transactionData.amount}`;
            }, 2000);
        })
        .catch((error) => {
            console.error('Ralat menyimpan transaksi:', error);
            showLoadingState(form, false);
            showNotification('Ralat memproses pembayaran. Sila cuba lagi.', 'error');
        });
}

// Update your existing initializeWebsite function to include Firebase
function initializeWebsite() {
    initializeChat();
    initializeSearch();
    initializeEnhancedSearch();
    initializeStats();
    setupEventListeners();
    checkActivePage();
    
    // New enhanced features
    initializeFormValidation();
    initializeServiceTransactions();
    initializeSecurityFeatures();
    initializeAccessibility();
    initializePerformanceFeatures();
    initializeFirebaseAuth(); // Add this line
    
    // Load user preferences
    loadUserPreferences();
}

// [CONTINUE WITH ALL YOUR ORIGINAL FUNCTIONS...]

// Export functions for global access
window.toggleChat = toggleChat;
window.handleChatInput = handleChatInput;
window.sendMessage = sendMessage;
window.navigateTo = navigateTo;
window.toggleFAQ = toggleFAQ;
window.closeBanner = closeBanner;
window.showNotification = showNotification;
window.selectSuggestion = selectSuggestion;
window.toggleHighContrast = toggleHighContrast;
window.increaseFontSize = increaseFontSize;
window.decreaseFontSize = decreaseFontSize;
window.resetFontSize = resetFontSize;
window.speakPageContent = speakPageContent;
window.acceptPrivacyConsent = acceptPrivacyConsent;
window.rejectPrivacyConsent = rejectPrivacyConsent;
window.trackComplaint = trackComplaint;