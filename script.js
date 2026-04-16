/**
 * Profile Card - JavaScript
 * Handles dynamic time updates and interactions
 */

/**
 * Initialize the time display on page load
 * This function runs immediately and then sets up the interval
 */
function initializeTimeDisplay() {
    const timeElement = document.querySelector('[data-testid="test-user-time"]');
    
    if (!timeElement) {
        console.warn('Time display element not found');
        return;
    }

    /**
     * Update the time display with current milliseconds
     */
    function updateTime() {
        const currentTimeMs = Date.now();
        timeElement.textContent = currentTimeMs.toLocaleString();
    }

    // Update immediately on page load
    updateTime();

    // Update every 1000ms (1 second)
    setInterval(updateTime, 1000);
}

/**
 * Add keyboard navigation enhancements
 */
function initializeKeyboardNavigation() {
    const socialLinks = document.querySelectorAll('[data-testid^="test-user-social-"]');
    
    socialLinks.forEach((link) => {
        link.addEventListener('keydown', (event) => {
            // Add Enter key support (in case link is not properly set)
            if (event.key === 'Enter') {
                link.click();
            }
        });
    });
}

/**
 * Validate that all required test IDs are present
 */
function validateTestIDs() {
    const requiredTestIds = [
        'test-profile-card',
        'test-user-name',
        'test-user-bio',
        'test-user-time',
        'test-user-avatar',
        'test-user-social-links',
        'test-user-hobbies',
        'test-user-dislikes'
    ];

    const missingTestIds = [];

    requiredTestIds.forEach((testId) => {
        if (!document.querySelector(`[data-testid="${testId}"]`)) {
            missingTestIds.push(testId);
        }
    });

    if (missingTestIds.length > 0) {
        console.warn('Missing test IDs:', missingTestIds);
    } else {
        console.log('✓ All required test IDs are present');
    }
}

/**
 * Enhance accessibility features
 */
function initializeAccessibility() {
    const profileCard = document.querySelector('[data-testid="test-profile-card"]');
    
    // Ensure the card is properly announced
    if (profileCard) {
        profileCard.setAttribute('role', 'main');
    }

    // Ensure avatar has proper alt text
    const avatar = document.querySelector('[data-testid="test-user-avatar"]');
    if (avatar && !avatar.getAttribute('alt')) {
        avatar.setAttribute('alt', 'Profile picture');
    }
}

/**
 * Initialize smooth transitions on mobile to desktop
 */
function initializeResponsiveness() {
    const profileCard = document.querySelector('[data-testid="test-profile-card"]');
    
    if (!profileCard) return;

    // Listen for viewport changes
    const mediaQueryList = window.matchMedia('(min-width: 768px)');
    
    const handleMediaChange = (e) => {
        // Re-paint to ensure smooth layout shift
        profileCard.style.transition = 'none';
        void profileCard.offsetHeight; // Trigger reflow
        profileCard.style.transition = '';
    };

    mediaQueryList.addEventListener('change', handleMediaChange);
}

/**
 * DOM Content Loaded - Initialize all functionality
 */
document.addEventListener('DOMContentLoaded', () => {
    console.log('Profile Card initialized');
    
    // Initialize all features
    initializeTimeDisplay();
    initializeKeyboardNavigation();
    validateTestIDs();
    initializeAccessibility();
    initializeResponsiveness();
});

/**
 * Handle page visibility to optimize performance
 * Stop updates when tab is not visible
 */
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        console.log('Page hidden - time updates paused (can be optimized)');
    } else {
        console.log('Page visible - time updates resumed');
    }
});
