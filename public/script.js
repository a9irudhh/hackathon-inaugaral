const curtain = document.getElementById('curtain');
const scissor = document.getElementById('scissor');
const message = document.getElementById('message');
const timerElement = document.getElementById('timer');
const confettiCanvas = document.getElementById('confetti-canvas');

const confetti = window.confetti.create(confettiCanvas, {
  resize: true,
  useWorker: true,
});

document.addEventListener('mousemove', (e) => {
    if (!curtain.classList.contains('open')) {
        scissor.style.left = `${e.clientX}px`;
        scissor.style.top = `${e.clientY}px`;
    }
});

curtain.addEventListener('click', () => {
    if (!curtain.classList.contains('open')) {
        curtain.classList.add('open');
        scissor.style.display = 'none';
        
        setTimeout(() => {
            message.style.display = 'block';
            timerElement.style.display = 'block';
            fireConfetti();
            startCountdown();
        }, 2000); // Wait for curtain to open
    }
});

function startCountdown() {
    const totalSeconds = 30 * 60 * 60; // 30 hours in seconds
    let secondsLeft = totalSeconds;
    
    function updateTimer() {
        const hours = Math.floor(secondsLeft / 3600);
        const minutes = Math.floor((secondsLeft % 3600) / 60);
        const seconds = secondsLeft % 60;
        
        timerElement.textContent = 
            `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        
        if (secondsLeft > 0) {
            secondsLeft--;
            setTimeout(updateTimer, 1000);
        } else {
            timerElement.textContent = '00:00:00';
        }
    }
    
    updateTimer();
}

// Enhanced confetti animation
function fireConfetti() {
    const duration = 7 * 1000; // Extended duration for a more vibrant celebration
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 40, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 100 * (timeLeft / duration); // Increased particle count
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
}