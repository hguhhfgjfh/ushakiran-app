// Screen Management
let currentScreen = 'loadingScreen';

function showScreen(screenId) {
    // Hide all screens
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Show target screen
    document.getElementById(screenId).classList.add('active');
    currentScreen = screenId;
    
    // Scroll to top when changing screens
    window.scrollTo(0, 0);
    
    // Special screen handling
    if (screenId === 'dashboardScreen') {
        updateDashboard();
    }
}

// Simulate loading screen
setTimeout(() => {
    showScreen('welcomeScreen');
}, 2500);

// Voice Login Simulation
function simulateVoiceLogin() {
    const voiceStatus = document.querySelector('.voice-status p');
    const voiceWaves = document.querySelector('.voice-waves');
    const voiceBtn = document.querySelector('.voice-btn');
    
    // Show listening state
    voiceStatus.textContent = "Listening... Speak now";
    voiceWaves.classList.add('animated');
    voiceBtn.style.background = 'var(--accent)';
    
    // Simulate processing
    setTimeout(() => {
        voiceStatus.textContent = "Processing...";
        voiceWaves.classList.remove('animated');
        
        // Simulate successful login
        setTimeout(() => {
            voiceStatus.innerHTML = '<i class="fas fa-check-circle" style="color: var(--secondary);"></i> Login Successful!';
            voiceBtn.style.background = 'var(--secondary)';
            
            // Redirect to dashboard
            setTimeout(() => {
                showScreen('dashboardScreen');
                // Reset voice login state
                setTimeout(() => {
                    voiceStatus.textContent = "Listening...";
                    voiceBtn.style.background = 'var(--primary)';
                }, 1000);
            }, 1000);
        }, 1500);
    }, 3000);
}

// Dashboard Updates
function updateDashboard() {
    // Update balance with animation
    const balanceElement = document.querySelector('.balance-info h2');
    if (balanceElement) {
        balanceElement.style.transform = 'scale(1.1)';
        setTimeout(() => {
            balanceElement.style.transform = 'scale(1)';
        }, 300);
    }
}

// Product Description
function startProductDescription() {
    const transcript = document.getElementById('productTranscript');
    const voiceWaves = document.querySelector('.voice-input-container .voice-waves');
    const voiceBtn = document.querySelector('.voice-input-btn');
    
    // Show recording state
    transcript.textContent = "Listening... Please describe your product";
    voiceWaves.classList.add('animated');
    voiceBtn.style.background = 'var(--accent)';
    
    // Simulate voice processing
    setTimeout(() => {
        voiceWaves.classList.remove('animated');
        voiceBtn.style.background = 'var(--primary)';
        
        // Show transcribed text
        transcript.textContent = '"मेरे पास पांच किलो ऑर्गेनिक हल्दी है, ताजा कटी हुई, बहुत अच्छी क्वालिटी की"';
        
        // Show product preview
        document.querySelector('.product-preview').style.display = 'flex';
    }, 3000);
}

function retryDescription() {
    const transcript = document.getElementById('productTranscript');
    const productPreview = document.querySelector('.product-preview');
    
    transcript.textContent = '"मेरे पास पांच किलो ऑर्गेनिक हल्दी है, ताजा कटी हुई..."';
    productPreview.style.display = 'flex';
}

// Buyer Selection
function selectBuyer(buyerCard) {
    // Remove selection from all buyers
    document.querySelectorAll('.buyer-card').forEach(card => {
        card.style.borderColor = '#e0e0e0';
        card.style.background = 'var(--white)';
    });
    
    // Select clicked buyer
    buyerCard.style.borderColor = 'var(--secondary)';
    buyerCard.style.background = '#f8fff9';
    
    // Update CTA button
    const buyerName = buyerCard.querySelector('h4').textContent;
    const ctaButton = document.querySelector('.cta-btn.full-width');
    ctaButton.innerHTML = `Sell to ${buyerName} <i class="fas fa-arrow-right"></i>`;
}

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    // Add click handlers for demo navigation
    document.querySelectorAll('.login-option').forEach(option => {
        option.addEventListener('click', function() {
            if (!this.onclick) {
                showScreen('dashboardScreen');
            }
        });
    });
    
    // Language selection handler
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Prevent default behavior on all buttons
    document.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', function(e) {
            if (this.type !== 'submit') {
                e.preventDefault();
            }
        });
    });
    
    // Prevent form submission
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
        });
    });
    
    // Initialize first buyer as selected
    setTimeout(() => {
        const firstBuyer = document.querySelector('.buyer-card');
        if (firstBuyer) {
            selectBuyer(firstBuyer);
        }
    }, 100);
});

// Add smooth transitions and animations
document.addEventListener('DOMContentLoaded', function() {
    // Add loading animation to balance card
    const balanceCard = document.querySelector('.balance-card');
    if (balanceCard) {
        setInterval(() => {
            balanceCard.style.transform = 'scale(1.02)';
            setTimeout(() => {
                balanceCard.style.transform = 'scale(1)';
            }, 300);
        }, 5000);
    }
    
    // Handle all internal navigation
    document.addEventListener('click', function(e) {
        const target = e.target;
        const button = target.closest('button');
        
        if (button && button.onclick && button.onclick.toString().includes('showScreen')) {
            e.preventDefault();
        }
    });
});
// Login functionality
function proceedWithLogin() {
    const selectedMethod = document.querySelector('input[name="loginMethod"]:checked');
    
    if (!selectedMethod) {
        alert('Please select a login method');
        return;
    }
    
    const methodId = selectedMethod.id;
    let nextScreen = 'dashboardScreen';
    
    // Show appropriate screen based on selection
    switch(methodId) {
        case 'phoneLogin':
            // For phone login, we'd normally show OTP screen
            // For demo, go directly to dashboard
            showScreen('dashboardScreen');
            break;
        case 'bioLogin':
            // Simulate biometric authentication
            simulateBiometricLogin();
            break;
        case 'voiceLogin':
            showScreen('voiceLoginScreen');
            break;
        default:
            showScreen('dashboardScreen');
    }
}

function simulateBiometricLogin() {
    // Show loading state
    const continueBtn = document.querySelector('.login-actions .cta-btn');
    const originalText = continueBtn.innerHTML;
    
    continueBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Authenticating...';
    continueBtn.disabled = true;
    
    // Simulate biometric scan
    setTimeout(() => {
        continueBtn.innerHTML = '<i class="fas fa-check-circle"></i> Success!';
        
        setTimeout(() => {
            showScreen('dashboardScreen');
            // Reset button
            setTimeout(() => {
                continueBtn.innerHTML = originalText;
                continueBtn.disabled = false;
            }, 1000);
        }, 1000);
    }, 2000);
}

// Add search functionality
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                // For demo purposes, just show an alert
                if (this.value.trim()) {
                    alert(`Searching for: "${this.value}"\n\nThis would open search results in a real app.`);
                    this.value = '';
                }
            }
        });
    }
    
    // Auto-select first option by default
    const firstOption = document.getElementById('phoneLogin');
    if (firstOption) {
        firstOption.checked = true;
    }
});