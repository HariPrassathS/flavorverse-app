/**
 * ================================================================
 * STARKBITES GLOBAL THEME SYSTEM
 * ================================================================
 * Dark mode toggle functionality for all pages
 * Works independently without page-specific scripts
 * ================================================================
 */

// Initialize theme immediately to prevent flash
(function() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    applyThemeImmediately(savedTheme);
})();

function applyThemeImmediately(theme) {
    if (theme === 'auto') {
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        document.documentElement.setAttribute('data-theme', systemPrefersDark ? 'dark' : 'light');
    } else {
        document.documentElement.setAttribute('data-theme', theme);
    }
}

// Initialize theme toggle when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    initGlobalThemeToggle();
});

function initGlobalThemeToggle() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    applyTheme(savedTheme);
    
    // Listen for system theme changes when in auto mode
    if (window.matchMedia) {
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
            const currentTheme = localStorage.getItem('theme');
            if (currentTheme === 'auto') {
                applyTheme('auto');
            }
        });
    }
}

function applyTheme(theme) {
    if (theme === 'auto') {
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        document.documentElement.setAttribute('data-theme', systemPrefersDark ? 'dark' : 'light');
    } else {
        document.documentElement.setAttribute('data-theme', theme);
    }
    updateThemeIcon(theme);
}

function updateThemeIcon(theme) {
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        const icons = {
            'light': '🌙',
            'dark': '🌓',
            'auto': '🌗'
        };
        themeToggle.innerHTML = icons[theme] || '🌙';
        themeToggle.title = `Theme: ${theme.charAt(0).toUpperCase() + theme.slice(1)}`;
    }
}

function toggleTheme() {
    const currentTheme = localStorage.getItem('theme') || 'light';
    
    // Cycle: light → dark → auto → light
    const themeOrder = ['light', 'dark', 'auto'];
    const currentIndex = themeOrder.indexOf(currentTheme);
    const newTheme = themeOrder[(currentIndex + 1) % themeOrder.length];
    
    localStorage.setItem('theme', newTheme);
    applyTheme(newTheme);
    
    // Show toast notification
    const themeNames = {
        'light': '☀️ Light Mode',
        'dark': '🌙 Dark Mode',
        'auto': '🌗 Auto Mode (System)'
    };
    
    showThemeToast(themeNames[newTheme]);
}

function showThemeToast(message) {
    if (typeof Toastify !== 'undefined') {
        Toastify({
            text: message,
            duration: 2000,
            gravity: 'top',
            position: 'right',
            style: { background: 'linear-gradient(to right, #667eea, #764ba2)' }
        }).showToast();
    } else {
        // Fallback notification if Toastify not available
        console.log(message);
    }
}
