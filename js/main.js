import { initGallery } from './gallery.js';
import {
    initMissMe,
    initSecretButton,
    initClaimGift,
    initNextMemory,
    initPauseAndFeel,
    initAnnoyMe,
    initLoveQuiz,
    initPlaySong,
    initGalleryBtn,
    initSaySomething,
    initFutureButton,
    initDontClick,
    initUnlockHeart,
    initAreYouHappy,
    startFloatingHearts
} from './features.js';

// ── Initialization ──────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize gallery system
    initGallery();

    // 2. Start floating background hearts (catchable)
    startFloatingHearts();

    // 3. Init all 14 Features
    initClaimGift();       // Feature 3
    initPlaySong();        // Feature 8
    initGalleryBtn();      // Feature 9
    initNextMemory();      // Feature 4
    initAreYouHappy();     // Feature 14
    initLoveQuiz();        // Feature 7
    initDontClick();       // Feature 12
    initUnlockHeart();     // Feature 13
    initSaySomething();    // Feature 10
    initAnnoyMe();         // Feature 6
    initPauseAndFeel();    // Feature 5
    initFutureButton();    // Feature 11

    // 4. Timed surprise features (they appear automatically)
    initMissMe();          // Feature 1 - shows after 8s random
    initSecretButton();    // Feature 2 - shows after 15s rare
    
    // 5. Entrance animation for all buttons
    animateButtonsEntrance();

    // 6. Mouse/Touch trail sparkles
    initSparkleTrail();
});

function initSparkleTrail() {
    let lastX = 0;
    let lastY = 0;
    const threshold = 50; // pixels

    document.addEventListener('mousemove', (e) => {
        const dist = Math.sqrt(Math.pow(e.clientX - lastX, 2) + Math.pow(e.clientY - lastY, 2));
        if (dist > threshold) {
            import('./features.js').then(m => m.spawnSparkles(e.clientX, e.clientY, 1));
            lastX = e.clientX;
            lastY = e.clientY;
        }
    });

    document.addEventListener('touchstart', (e) => {
        const touch = e.touches[0];
        import('./features.js').then(m => m.spawnSparkles(touch.clientX, touch.clientY, 3));
    }, { passive: true });
}

function animateButtonsEntrance() {
    const btns = document.querySelectorAll('.feature-btn');
    btns.forEach((btn, i) => {
        btn.style.opacity = '0';
        btn.style.transform = 'translateY(30px)';
        setTimeout(() => {
            btn.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            btn.style.opacity = '1';
            btn.style.transform = 'translateY(0)';
        }, i * 120);
    });
}
