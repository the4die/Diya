document.addEventListener('DOMContentLoaded', () => {
    const startBtn = document.getElementById('start-btn');
    const landing = document.getElementById('landing');
    const envelopeWrapper = document.getElementById('envelope-wrapper');
    const openHeart = document.getElementById('open-envelope');
    const envelopeContainer = document.getElementById('envelope-container');

    // Section 1: Landing to Envelope
    startBtn.addEventListener('click', () => {
        landing.style.opacity = '0';
        landing.style.transition = '0.5s';
        
        setTimeout(() => {
            landing.classList.add('hidden');
            envelopeWrapper.classList.remove('hidden');
            envelopeWrapper.classList.add('fade-in');
        }, 500);
    });

    // Section 2: Dramatic Open Letter
    openHeart.addEventListener('click', () => {
        // First flip the flap
        const flap = document.querySelector('.top-flap');
        flap.style.transform = 'rotateX(180deg)';
        
        // Then reveal letter and hide envelope parts
        setTimeout(() => {
            envelopeContainer.classList.add('open-reveal');
        }, 600);
    });
});
