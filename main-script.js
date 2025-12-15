// Online main page script with email functionality
// Check if user is logged in
if (!localStorage.getItem('isLoggedIn') && !localStorage.getItem('adminLoggedIn')) {
    window.location.href = 'index.html';
}

// Global logout function - must be accessible from HTML onclick
function logout() {
    console.log('Logout function called');
    if (confirm('Are you sure you want to logout? 💕')) {
        console.log('User confirmed logout');
        try {
            localStorage.removeItem('isLoggedIn');
            localStorage.removeItem('adminLoggedIn');
            localStorage.removeItem('userLoggedIn'); // Just in case
            console.log('LocalStorage cleared successfully');
            window.location.href = 'index.html';
        } catch (error) {
            console.error('Error during logout:', error);
            // Force redirect even if there's an error
            window.location.href = 'index.html';
        }
    } else {
        console.log('User cancelled logout');
    }
}

// Also attach to window for global access
window.logout = logout;

document.addEventListener('DOMContentLoaded', function() {
    // Show heart shower animation on page load
    showWelcomeHeartShower();
    
    // Load saved messages when page loads
    loadSavedMessages();
    
     // Initialize Love Counter
    initializeLoveCounter();
    
    // Show surprise romantic message after 10 seconds
    setTimeout(showRomanticSurprise, 10000);
    
    // Save and send message functionality
    document.getElementById('save-message-btn').addEventListener('click', function() {
        const messageText = document.getElementById('love-message').value.trim();
        
        if (messageText) {
            saveMessage(messageText);
            sendMessageEmail(messageText); // Send email to you
            document.getElementById('love-message').value = '';
            
            // Show confirmation message
            const savedMessage = document.getElementById('message-saved');
            savedMessage.style.display = 'block';
            
            // Hide confirmation after 3 seconds
            setTimeout(() => {
                savedMessage.style.display = 'none';
            }, 3000);
        } else {
            alert('Please write something sweet first! 💕');
        }
    });
    
    // Logout button event listener (backup to onclick)
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            logout();
        });
    }
    
    // Add animations and effects
    addRomanticAnimations();
    
    // Enable gallery lightbox
    setupGalleryLightbox();
});

// Function to save messages to localStorage (display only)
function saveMessage(message) {
    const messages = JSON.parse(localStorage.getItem('loveMessages') || '[]');
    const newMessage = {
        id: Date.now(),
        text: message,
        date: new Date().toLocaleString()
    };
    
    messages.unshift(newMessage);
    localStorage.setItem('loveMessages', JSON.stringify(messages));
    
    // Reload the messages display
    loadSavedMessages();
}

// Function to send message via email (using EmailJS)
function sendMessageEmail(message) {
    if (typeof emailjs !== 'undefined') {
        const emailData = {
            to_email: 'rishuchakravorty936@gmail.com', // CHANGE THIS TO YOUR EMAIL
            from_name: 'Khushi', // Customize sender name
            message: message,
            date: new Date().toLocaleString(),
            subject: '💕 New Love Message from Your Anniversary Website'
        };
        
        emailjs.send('service_feqr8te', 'template_22vis3v', emailData)
            .then(function(response) {
                console.log('Email sent successfully!', response.status, response.text);
            }, function(error) {
                console.log('Failed to send email:', error);
            });
    }
}

// Function to load and display saved messages
function loadSavedMessages() {
    const messages = JSON.parse(localStorage.getItem('loveMessages') || '[]');
    const messagesList = document.getElementById('messages-list');
    
    if (messages.length === 0) {
        messagesList.innerHTML = '<p style="text-align: center; color: #666; font-style: italic;">No messages yet. Write your first sweet message! 💕</p>';
        return;
    }
    
    messagesList.innerHTML = messages.map((message, index) => `
        <div class="message-item" data-message-id="${message.id}">
            <div class="message-header">
                <div class="message-date">${message.date}</div>
                <button class="delete-message-btn" onclick="deleteMessage(${message.id})" title="Delete this message">
                    🗑️
                </button>
            </div>
            <div class="message-content">${message.text}</div>
        </div>
    `).join('');
}

// Function to delete a specific message
function deleteMessage(messageId) {
    if (confirm('Are you sure you want to delete this message? This cannot be undone! 💔')) {
        try {
            const messages = JSON.parse(localStorage.getItem('loveMessages') || '[]');
            const filteredMessages = messages.filter(message => message.id !== messageId);
            
            localStorage.setItem('loveMessages', JSON.stringify(filteredMessages));
            
            // Reload the messages display
            loadSavedMessages();
            
            // Show success message
            showDeleteSuccessMessage();
            
        } catch (error) {
            console.error('Error deleting message:', error);
            alert('Error deleting message. Please try again.');
        }
    }
}

// Function to show delete success message
function showDeleteSuccessMessage() {
    const successDiv = document.createElement('div');
    successDiv.className = 'delete-success-message';
    successDiv.innerHTML = '🗑️ Message deleted successfully!';
    successDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(40, 167, 69, 0.3);
        z-index: 1000;
        font-weight: bold;
        animation: slideIn 0.3s ease-out;
    `;
    
    document.body.appendChild(successDiv);
    
    // Remove after 3 seconds
    setTimeout(() => {
        successDiv.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => {
            if (successDiv.parentNode) {
                successDiv.parentNode.removeChild(successDiv);
            }
        }, 300);
    }, 3000);
}

// Function to add romantic animations and effects
function addRomanticAnimations() {
    createFloatingHearts();
    
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Function to create floating hearts
function createFloatingHearts() {
    setInterval(() => {
        // Create 3-5 hearts every interval for a beautiful heart shower
        const heartsToCreate = Math.floor(Math.random() * 3) + 3; // 3, 4, or 5 hearts
        
        for (let i = 0; i < heartsToCreate; i++) {
            const heart = document.createElement('div');
            const heartSymbols = ['💕', '💖', '💗', '💝', '💞', '💟', '❤️', '💘', '💙', '💜', '💚', '🧿'];
            heart.innerHTML = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
            heart.style.position = 'fixed';
            heart.style.fontSize = Math.random() * 18 + 16 + 'px'; // Varied sizes 16-34px
            heart.style.left = Math.random() * 100 + '%';
            heart.style.top = '100vh';
            heart.style.opacity = Math.random() * 0.3 + 0.5; // Varied opacity 0.5-0.8
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '1000';
            heart.style.transition = `all ${Math.random() * 2 + 5}s ease-out`; // Varied speed 5-7s
            
            document.body.appendChild(heart);
            
            // Staggered delay for natural flow
            setTimeout(() => {
                heart.style.top = '-50px';
                heart.style.opacity = '0';
                heart.style.transform = `scale(0.3) rotate(${Math.random() * 720}deg)`; // More rotation variety
            }, 100 + (i * 150)); // Reduced delay between hearts
            
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.parentNode.removeChild(heart);
                }
            }, 7000); // Slightly longer cleanup to accommodate varied speeds
        }
    }, 2500); // Set to 2.5 seconds for consistent every 2-3 second appearance
}

// LOVE COUNTER FUNCTIONS

// Initialize Love Counter
function initializeLoveCounter() {
    updateLoveCounter();
    // Update every second
    setInterval(updateLoveCounter, 1000);
}

// Update Love Counter
function updateLoveCounter() {
    // CHANGE THIS DATE TO YOUR ACTUAL ANNIVERSARY DATE
    const startDate = new Date('2024-12-15T18:43:00'); // Change to your real date!
    const now = new Date();
    const timeDiff = now - startDate;
    
    // Calculate time units
    const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);
    
     // Calculate years
    const years = Math.floor(days / 365);
    
    // Update display
    document.getElementById('days-together').textContent = days;
    document.getElementById('hours-together').textContent = hours;
    document.getElementById('minutes-together').textContent = minutes;
    document.getElementById('seconds-together').textContent = seconds;
    
     // Update anniversary message
    updateAnniversaryMessage(years, days);

    // Update milestone
    updateMilestone(days);
}

// Update Anniversary Message
function updateAnniversaryMessage(years, days) {
    const messageElement = document.getElementById('anniversary-message');
    
    if (years === 0) {
        // Less than 1 year
        if (days < 30) {
            messageElement.textContent = "Our Love Story Has Just Begun! 💕";
        } else if (days < 100) {
            messageElement.textContent = `${days} Days of Pure Love! 💖`;
        } else {
            messageElement.textContent = `${days} Amazing Days Together! 💕`;
        }
    } else if (years === 1) {
        messageElement.textContent = "Happy 1 Year Anniversary, My Love! 🎉";
    } else if (years === 2) {
        messageElement.textContent = "Happy 2 Years Anniversary, My Love! 🎉💕";
    } else if (years === 3) {
        messageElement.textContent = "Happy 3 Years Anniversary, My Love! 🎉💕💕";
    } else if (years === 4) {
        messageElement.textContent = "Happy 4 Years Anniversary, My Love! 🎉💕💕💕";
    } else if (years === 5) {
        messageElement.textContent = "Happy 5 Years Anniversary, My Love! 🎉✨";
    } else if (years >= 10) {
        messageElement.textContent = `Happy ${years} Years Anniversary, My Love! 🎉💕✨`;
    } else {
        messageElement.textContent = `Happy ${years} Years Anniversary, My Love! 🎉💕`;
    }
}

// Update Milestone Display
function updateMilestone(currentDays) {
    const milestones = [
        { days: 100, name: "100 Days Together! 💕" },
        { days: 200, name: "200 Days of Love! 💖" },
        { days: 365, name: "One Year Anniversary! 🎉" },
        { days: 500, name: "500 Days Strong! 💪" },
        { days: 730, name: "Two Years Together! 💕💕" },
        { days: 1000, name: "1000 Days of Love! 🎆" },
        { days: 1095, name: "Three Years! 💕💕💕" },
        { days: 1825, name: "Five Years! 💕✨" },
        { days: 3650, name: "Ten Years! 💕💕💕💕" }
    ];
    
    // Find next milestone
    const nextMilestone = milestones.find(milestone => milestone.days > currentDays);
    
    if (nextMilestone) {
        const daysToGo = nextMilestone.days - currentDays;
        const progress = ((currentDays % nextMilestone.days) / nextMilestone.days) * 100;
        
        document.getElementById('milestone-text').textContent = nextMilestone.name;
        document.getElementById('milestone-days').textContent = `${daysToGo} days to go!`;
        document.getElementById('milestone-progress').style.width = `${progress}%`;
    } else {
        document.getElementById('milestone-text').textContent = "You've reached all milestones! 🎆";
        document.getElementById('milestone-days').textContent = "Keep making memories!";
        document.getElementById('milestone-progress').style.width = "100%";
    }
}

// Welcome heart shower animation function
function showWelcomeHeartShower() {
    // Create overlay for hearts with semi-transparent background like login page
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        background: linear-gradient(135deg, rgba(255, 238, 248, 0.85) 0%, rgba(255, 224, 240, 0.85) 50%, rgba(255, 204, 224, 0.75) 100%);
        backdrop-filter: blur(2px);
        -webkit-backdrop-filter: blur(2px);
        z-index: 9999;
        pointer-events: none;
        opacity: 0;
        animation: overlayFadeIn 0.5s ease-in forwards;
    `;
    document.body.appendChild(overlay);
    
    // Create welcome message container
    const welcomeMessage = document.createElement('div');
    welcomeMessage.innerHTML = `
        <div class="welcome-main">💕 Welcome Home, My Beautiful Angel 💕</div>
        <div class="welcome-sub">You are my everything, my heart, my soul, my forever love</div>
        <div class="welcome-hearts">💖 💗 💝 💞 💖</div>
    `;
    welcomeMessage.style.cssText = `
        position: fixed;
        top: 35%;
        left: 50%;
        transform: translate(-50%, -50%);
        text-align: center;
        z-index: 10000;
        opacity: 0;
        animation: messageSlideIn 1.5s ease-out 0.5s forwards;
        pointer-events: none;
        font-family: Georgia, serif;
        max-width: 90%;
    `;
    
    // Add styles for welcome message parts
    const welcomeStyle = document.createElement('style');
    welcomeStyle.textContent = `
        .welcome-main {
            font-size: 2.5rem;
            color: #ff6b9d;
            font-weight: bold;
            text-shadow: 2px 2px 8px rgba(0, 0, 0, 0.3);
            margin-bottom: 1rem;
            background: linear-gradient(45deg, #ff6b9d, #ff8fab, #ff6b9d);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            animation: rainbow 3s ease-in-out infinite;
        }
        .welcome-sub {
            font-size: 1.3rem;
            color: #d63384;
            font-style: italic;
            text-shadow: 1px 1px 4px rgba(0, 0, 0, 0.2);
            margin-bottom: 1rem;
            opacity: 0;
            animation: subMessageFadeIn 2s ease-out 1.5s forwards;
        }
        .welcome-hearts {
            font-size: 2rem;
            opacity: 0;
            animation: heartsPulse 2s ease-out 2s forwards;
        }
        @keyframes rainbow {
            0%, 100% { filter: hue-rotate(0deg) brightness(1); }
            50% { filter: hue-rotate(20deg) brightness(1.2); }
        }
        @keyframes subMessageFadeIn {
            0% { opacity: 0; transform: translateY(20px); }
            100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes heartsPulse {
            0% { opacity: 0; transform: scale(0.5); }
            50% { opacity: 1; transform: scale(1.2); }
            100% { opacity: 1; transform: scale(1); }
        }
    `;
    document.head.appendChild(welcomeStyle);
    document.body.appendChild(welcomeMessage);
    
    // Create falling hearts
    const heartSymbols = ['💕', '💖', '💗', '💝', '💞', '💟', '❤️', '💘', '💙', '💜'];
    
    function createMainHeart() {
        const heart = document.createElement('div');
        heart.innerHTML = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        heart.style.cssText = `
            position: fixed;
            font-size: ${Math.random() * 25 + 25}px;
            left: ${Math.random() * 100}vw;
            top: -50px;
            z-index: 9999;
            pointer-events: none;
            animation: mainHeartFall ${Math.random() * 3 + 4}s ease-in-out forwards;
            filter: drop-shadow(2px 2px 4px rgba(0, 0, 0, 0.1));
        `;
        overlay.appendChild(heart);
        
        // Remove heart after animation
        setTimeout(() => {
            if (heart.parentNode) {
                heart.parentNode.removeChild(heart);
            }
        }, 7000);
    }
    
    // Create hearts continuously
    const heartInterval = setInterval(() => {
        createMainHeart();
        createMainHeart(); // Create multiple hearts at once
        if (Math.random() > 0.6) {
            createMainHeart(); // Extra hearts occasionally
            createMainHeart();
        }
    }, 150);
    
    // Stop creating hearts and start fade out after 4 seconds
    setTimeout(() => {
        clearInterval(heartInterval);
        
        // Add fade-out animation classes
        welcomeMessage.style.animation = 'messageFadeOut 2s ease-out forwards';
        overlay.style.animation = 'overlayFadeOut 3s ease-out 0.5s forwards';
        
        // Remove elements after animations complete
        setTimeout(() => {
            if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
            if (welcomeMessage.parentNode) welcomeMessage.parentNode.removeChild(welcomeMessage);
        }, 3500);
    }, 4000);
}

// Romantic surprise function
function showRomanticSurprise() {
    const surpriseOverlay = document.createElement('div');
    surpriseOverlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        background: rgba(0, 0, 0, 0.7);
        backdrop-filter: blur(3px);
        z-index: 15000;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        animation: surpriseOverlayFadeIn 1s ease-out forwards;
        cursor: pointer;
    `;
    
    const surpriseMessage = document.createElement('div');
    surpriseMessage.innerHTML = `
        <div class="surprise-content">
            <div class="surprise-title">💕 A Special Message For You 💕</div>
            <div class="surprise-text">
                "My love, every moment with you is a gift....<br>
                You make my world brighter just by being in it.<br>
                I love you more today than yesterday,<br>
                but not as much as I will tomorrow....<br><br>
                Thank you for being my everything.... 💖"
            </div>
            <div class="surprise-footer">Click anywhere to continue this beautiful journey together ✨</div>
        </div>
    `;
    
    const surpriseStyle = document.createElement('style');
    surpriseStyle.textContent = `
        @keyframes surpriseOverlayFadeIn {
            0% { opacity: 0; }
            100% { opacity: 1; }
        }
        .surprise-content {
            background: linear-gradient(135deg, #fff 0%, #ffeef8 100%);
            padding: 3rem;
            border-radius: 20px;
            text-align: center;
            max-width: 500px;
            margin: 2rem;
            box-shadow: 0 20px 50px rgba(255, 107, 157, 0.4);
            border: 3px solid #ff6b9d;
            animation: surpriseContentSlide 1s ease-out 0.5s both;
        }
        .surprise-title {
            font-size: 2rem;
            color: #ff6b9d;
            font-weight: bold;
            margin-bottom: 1.5rem;
            font-family: Georgia, serif;
        }
        .surprise-text {
            font-size: 1.3rem;
            color: #333;
            line-height: 1.6;
            font-style: italic;
            margin-bottom: 2rem;
            font-family: Georgia, serif;
        }
        .surprise-footer {
            font-size: 1rem;
            color: #666;
            opacity: 0.8;
        }
        @keyframes surpriseContentSlide {
            0% {
                opacity: 0;
                transform: scale(0.7) translateY(50px);
            }
            100% {
                opacity: 1;
                transform: scale(1) translateY(0);
            }
        }
    `;
    
    document.head.appendChild(surpriseStyle);
    surpriseOverlay.appendChild(surpriseMessage);
    document.body.appendChild(surpriseOverlay);
    
    // Remove on click
    surpriseOverlay.addEventListener('click', function() {
        surpriseOverlay.style.animation = 'surpriseOverlayFadeIn 0.5s ease-out reverse forwards';
        setTimeout(() => {
            if (surpriseOverlay.parentNode) {
                surpriseOverlay.parentNode.removeChild(surpriseOverlay);
            }
        }, 500);
    });
}

// Add CSS animations for main page heart shower
const mainHeartAnimationStyle = document.createElement('style');
mainHeartAnimationStyle.textContent = `
    @keyframes mainHeartFall {
        0% {
            transform: translateY(-50px) rotate(0deg) scale(0.5);
            opacity: 0;
        }
        15% {
            opacity: 1;
            transform: translateY(5vh) rotate(54deg) scale(1);
        }
        75% {
            opacity: 0.9;
            transform: translateY(70vh) rotate(270deg) scale(0.9);
        }
        85% {
            opacity: 0.6;
            transform: translateY(85vh) rotate(306deg) scale(0.7);
        }
        95% {
            opacity: 0.3;
            transform: translateY(95vh) rotate(342deg) scale(0.4);
        }
        100% {
            transform: translateY(100vh) rotate(360deg) scale(0.2);
            opacity: 0;
        }
    }
    
    @keyframes overlayFadeIn {
        0% {
            opacity: 0;
        }
        100% {
            opacity: 1;
        }
    }
    
    @keyframes messageSlideIn {
        0% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.5) translateY(-30px);
        }
        60% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1.1) translateY(0px);
        }
        100% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1) translateY(0px);
        }
    }
    
    @keyframes messageFadeOut {
        0% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
        100% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.7) translateY(20px);
        }
    }
    
    @keyframes overlayFadeOut {
        0% {
            opacity: 1;
        }
        100% {
            opacity: 0;
        }
    }
`;
document.head.appendChild(mainHeartAnimationStyle);

// Gallery lightbox for viewing photos in full size
function setupGalleryLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    if (!galleryItems.length) return;

    const modal = document.createElement('div');
    modal.id = 'gallery-lightbox';
    modal.innerHTML = `
        <div class="lightbox-content">
            <button class="lightbox-close" aria-label="Close gallery">×</button>
            <div class="lightbox-body">
                <img class="lightbox-image" alt="Gallery view" />
                <div class="lightbox-placeholder">
                    <div class="lightbox-icon">💕</div>
                    <div class="lightbox-text">Add your photo</div>
                </div>
            </div>
            <div class="lightbox-caption"></div>
        </div>
    `;
    document.body.appendChild(modal);

    const lightboxImage = modal.querySelector('.lightbox-image');
    const lightboxPlaceholder = modal.querySelector('.lightbox-placeholder');
    const lightboxCaption = modal.querySelector('.lightbox-caption');
    const closeButton = modal.querySelector('.lightbox-close');

    const closeModal = () => {
        modal.classList.remove('open');
        setTimeout(() => {
            modal.style.display = 'none';
        }, 200);
    };

    closeButton.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    galleryItems.forEach((item) => {
        item.style.cursor = 'pointer';
        item.addEventListener('click', () => {
            const captionText = (item.querySelector('.gallery-caption')?.textContent || 'Our memory').trim();
            const img = item.querySelector('img');

            if (img && img.src) {
                lightboxImage.src = img.src;
                lightboxImage.style.display = 'block';
                lightboxPlaceholder.style.display = 'none';
            } else {
                const icon = item.querySelector('.gallery-icon')?.textContent || '💕';
                const text = item.querySelector('.gallery-placeholder-text')?.textContent || 'Add your photo';
                lightboxPlaceholder.querySelector('.lightbox-icon').textContent = icon;
                lightboxPlaceholder.querySelector('.lightbox-text').textContent = text;
                lightboxPlaceholder.style.display = 'flex';
                lightboxImage.style.display = 'none';
            }

            lightboxCaption.textContent = captionText;
            modal.style.display = 'flex';
            requestAnimationFrame(() => modal.classList.add('open'));
        });
    });
}
