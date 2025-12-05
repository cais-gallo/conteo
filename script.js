// Set your important dates here (YYYY, MM-1, DD, HH, MM, SS)
const importantDates = {
    relationship: new Date(2024, 0, 1, 12, 0, 0), // Example: Jan 1, 2024, 12:00:00
    firstKiss: new Date(2024, 0, 1, 18, 30, 0),   // Example: Jan 1, 2024, 18:30:00
    firstDate: new Date(2023, 11, 25, 19, 0, 0)   // Example: Dec 25, 2023, 19:00:00
};

// Format date for display
function formatDate(date) {
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Update all timers
function updateTimers() {
    const now = new Date();
    
    // Relationship timer
    updateTimer('relationship', now);
    
    // First kiss timer
    updateTimer('kiss', now);
    
    // First date timer
    updateTimer('date', now);
}

function updateTimer(type, now) {
    const startDate = importantDates[type];
    const diff = now - startDate;
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    // Update display
    document.getElementById(`${type}-days`).textContent = days;
    document.getElementById(`${type}-hours`).textContent = hours;
    document.getElementById(`${type}-minutes`).textContent = minutes;
    
    if (type === 'relationship') {
        document.getElementById(`${type}-seconds`).textContent = seconds;
    }
    
    // Update date display
    document.getElementById(`${type}-date`).textContent = formatDate(startDate);
}

// Share function
function shareLove() {
    const relationshipDays = document.getElementById('relationship-days').textContent;
    
    if (navigator.share) {
        navigator.share({
            title: 'Our Love Story 💕',
            text: `We've been together for ${relationshipDays} amazing days! 💖`,
            url: window.location.href
        });
    } else {
        // Fallback: copy to clipboard
        const text = `Check out our love story! We've been together for ${relationshipDays} days! 💕\n${window.location.href}`;
        navigator.clipboard.writeText(text).then(() => {
            alert('Love message copied to clipboard! 💖 Share it with your loved ones!');
        });
    }
}

// Create floating hearts
function createFloatingHearts() {
    const heartsContainer = document.querySelector('.floating-hearts');
    const emojis = ['💖', '💕', '💗', '💓', '💞', '💘', '💝'];
    
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 6 + 's';
        heart.style.fontSize = (Math.random() * 1 + 1.5) + 'rem';
        heartsContainer.appendChild(heart);
    }
}

// Initialize everything when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Set your actual dates here
    importantDates.relationship = new Date(2025, 10, 22, 10, 0, 0); // Replace with your relationship start date
    importantDates.firstKiss = new Date(2023, 10, 15, 20, 30, 0);   // Replace with your first kiss date
    importantDates.firstDate = new Date(2025, 09, 10, 19, 0, 0);    // Replace with your first date
    
    updateTimers();
    setInterval(updateTimers, 1000);
    
    createFloatingHearts();
    
    // Add click effects to memory cards
    document.querySelectorAll('.memory-card').forEach(card => {
        card.addEventListener('click', function() {
            this.style.animation = 'pulse 0.5s';
            setTimeout(() => {
                this.style.animation = '';
            }, 500);
        });
    });
});

// Add pulse animation for clicks
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.1); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(style);