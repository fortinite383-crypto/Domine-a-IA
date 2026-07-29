document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Handle typing animation sequence in mockup
    const typingIndicator = document.querySelector('.typing-indicator');
    
    // After typing animation is done, hide it completely to avoid layout shifts or hovering dots
    setTimeout(() => {
        if(typingIndicator) {
            typingIndicator.style.display = 'none';
        }
    }, 2500);

    // Countdown Timer (15 minutes)
    let timeInSeconds = 15 * 60;
    const countdownEl = document.getElementById('countdown');
    if (countdownEl) {
        const updateTimer = () => {
            const minutes = Math.floor(timeInSeconds / 60);
            const seconds = timeInSeconds % 60;
            countdownEl.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            if (timeInSeconds > 0) {
                timeInSeconds--;
            }
        };
        setInterval(updateTimer, 1000);
        updateTimer();
    }

    // Scarcity Bar Animation
    const scarcityFill = document.getElementById('scarcity-fill');
    const spotsPercent = document.getElementById('spots-percent');
    if (scarcityFill && spotsPercent) {
        setTimeout(() => {
            scarcityFill.style.width = '97%';
            spotsPercent.textContent = '97% preenchidas';
            spotsPercent.style.color = '#ff003c';
            spotsPercent.style.fontWeight = '800';
            spotsPercent.parentElement.parentElement.classList.add('shake-anim');
        }, 12000); // 12 seconds in, bump up the scarcity
    }

});
