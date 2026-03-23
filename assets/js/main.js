// assets/js/main.js
document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Live Date & Time Tracker ---
    const dateElement = document.getElementById('current-date');
    
    if (dateElement) {
        // Update immediately, then every second
        const updateTime = () => {
            const now = new Date();
            const options = { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            };
            dateElement.textContent = now.toLocaleDateString('en-US', options);
        };
        
        updateTime();
        setInterval(updateTime, 1000);
    }

    // --- 2. Mobile Sidebar Toggle ---
    const mobileMenuBtn = document.querySelector('button.md\\:hidden');
    const sidebar = document.querySelector('aside');

    if (mobileMenuBtn && sidebar) {
        mobileMenuBtn.addEventListener('click', () => {
            // Toggle visibility classes for mobile
            sidebar.classList.toggle('hidden');
            sidebar.classList.toggle('absolute');
            sidebar.classList.toggle('z-50');
            sidebar.classList.toggle('h-full');
            sidebar.classList.toggle('shadow-2xl');
        });
    }
});