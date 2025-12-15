// Login credentials - EDIT THESE VALUES FOR YOUR WEBSITE
const LOGIN_USERNAME = "MyAlien";  // Change this to your desired username
const LOGIN_PASSWORD = "Forever"; // Change this to your desired password

// Admin credentials - EDIT THESE VALUES FOR ADMIN ACCESS
const ADMIN_USERNAME = "mrsoul";      // Change this to your admin username
const ADMIN_PASSWORD = "ILOVEYOU"; // Change this to your admin password

document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorMessage = document.getElementById('error-message');
    
    if (username === LOGIN_USERNAME && password === LOGIN_PASSWORD) {
        // Successful login
        localStorage.setItem('isLoggedIn', 'true');
        showHeartShower('main.html');
    } else if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
        // Successful admin login
        localStorage.setItem('adminLoggedIn', 'true');
        showHeartShower('admin.html');
    } else {
        // Failed login
        errorMessage.textContent = 'Invalid username or password. Try again! 💕';
        errorMessage.style.display = 'block';
        
        // Add shake animation
        const loginBox = document.querySelector('.login-box');
        loginBox.style.animation = 'shake 0.5s ease-in-out';
        
        // Clear the error message after 3 seconds
        setTimeout(() => {
            errorMessage.style.display = 'none';
            loginBox.style.animation = '';
        }, 3000);
    }
});

// Add shake animation CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);

// Add romantic touches when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Add subtle animations to inputs
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.style.borderColor = '#ff6b9d';
            this.style.transform = 'scale(1.02)';
        });
        
        input.addEventListener('blur', function() {
            this.style.borderColor = '#ffcce0';
            this.style.transform = 'scale(1)';
        });
    });
    
    // Add floating hearts effect
    createFloatingHearts();
});

// Function to create floating hearts
function createFloatingHearts() {
    setInterval(() => {
        if (Math.random() < 0.3) { // 30% chance every 3 seconds
            const heart = document.createElement('div');
            heart.innerHTML = '💕';
            heart.style.position = 'fixed';
            heart.style.fontSize = '20px';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.top = '100vh';
            heart.style.opacity = '0.7';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '1000';
            heart.style.transition = 'all 8s ease-out';
            
            document.body.appendChild(heart);
            
            // Animate the heart
            setTimeout(() => {
                heart.style.top = '-50px';
                heart.style.opacity = '0';
                heart.style.transform = 'scale(0.5) rotate(360deg)';
            }, 100);
            
            // Remove the heart after animation
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.parentNode.removeChild(heart);
                }
            }, 8000);
        }
    }, 3000);
}

// Heart shower animation function
function showHeartShower(redirectUrl) {
    // Create overlay for hearts
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        background: rgba(255, 240, 248, 0.85);
        z-index: 9999;
        pointer-events: none;
        opacity: 0;
        animation: loginOverlayFadeIn 0.5s ease-in forwards;
    `;
    document.body.appendChild(overlay);
    
    // Create success message
    const successMessage = document.createElement('div');
    successMessage.innerHTML = '💕 Welcome to Our Love Story! 💕';
    successMessage.style.cssText = `
        position: fixed;
        top: 40%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 2.2rem;
        color: #ff6b9d;
        font-weight: bold;
        text-align: center;
        z-index: 10000;
        opacity: 0;
        animation: loginMessageSlideIn 1s ease-out 0.3s forwards;
        pointer-events: none;
        text-shadow: 2px 2px 6px rgba(0, 0, 0, 0.2);
        font-family: Georgia, serif;
    `;
    document.body.appendChild(successMessage);
    
    // Create falling hearts
    const heartSymbols = ['💕', '💖', '💗', '💝', '💞', '💟', '❤️', '💘'];
    
    function createLoginHeart() {
        const heart = document.createElement('div');
        heart.innerHTML = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        heart.style.cssText = `
            position: fixed;
            font-size: ${Math.random() * 22 + 22}px;
            left: ${Math.random() * 100}vw;
            top: -50px;
            z-index: 9999;
            pointer-events: none;
            animation: loginHeartFall ${Math.random() * 2.5 + 3.5}s ease-in-out forwards;
            filter: drop-shadow(1px 1px 3px rgba(0, 0, 0, 0.1));
        `;
        overlay.appendChild(heart);
        
        // Remove heart after animation
        setTimeout(() => {
            if (heart.parentNode) {
                heart.parentNode.removeChild(heart);
            }
        }, 6000);
    }
    
    // Create hearts continuously
    const heartInterval = setInterval(() => {
        createLoginHeart();
        createLoginHeart(); // Create multiple hearts at once
        if (Math.random() > 0.7) {
            createLoginHeart(); // Extra hearts occasionally
        }
    }, 120);
    
    // Stop creating hearts and start fade out after 3 seconds
    setTimeout(() => {
        clearInterval(heartInterval);
        
        // Add smooth fade-out animations
        successMessage.style.animation = 'loginMessageFadeOut 1.5s ease-out forwards';
        overlay.style.animation = 'loginOverlayFadeOut 2s ease-out 0.5s forwards';
        
        // Redirect after animations complete
        setTimeout(() => {
            window.location.href = redirectUrl;
        }, 2500);
    }, 3000);
}

// Add CSS animations for login page
const heartAnimationStyle = document.createElement('style');
heartAnimationStyle.textContent = `
    @keyframes heartFall {
        0% {
            transform: translateY(-50px) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0.5;
        }
    }
    
    @keyframes loginHeartFall {
        0% {
            transform: translateY(-50px) rotate(0deg) scale(0.5);
            opacity: 0;
        }
        20% {
            opacity: 1;
            transform: translateY(10vh) rotate(72deg) scale(1.1);
        }
        80% {
            opacity: 0.7;
            transform: translateY(75vh) rotate(288deg) scale(0.8);
        }
        95% {
            opacity: 0.3;
            transform: translateY(95vh) rotate(342deg) scale(0.5);
        }
        100% {
            transform: translateY(100vh) rotate(360deg) scale(0.3);
            opacity: 0;
        }
    }
    
    @keyframes loginMessageSlideIn {
        0% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.5) translateY(-20px);
        }
        50% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1.1) translateY(0px);
        }
        100% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
    }
    
    @keyframes loginMessageFadeOut {
        0% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
        100% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.6) translateY(20px);
        }
    }
    
    @keyframes loginOverlayFadeIn {
        0% {
            opacity: 0;
        }
        100% {
            opacity: 1;
        }
    }
    
    @keyframes loginOverlayFadeOut {
        0% {
            opacity: 1;
        }
        100% {
            opacity: 0;
        }
    }
`;
document.head.appendChild(heartAnimationStyle);
