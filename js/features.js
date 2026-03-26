import { state } from './state.js';
import { openGallery, onHeartCaught, showToast } from './gallery.js';

// ─── Modal System ─────────────────────────────────────────────────
function openModal(html, onClose) {
    const container = document.getElementById('modal-container');
    container.innerHTML = `<div class="modal-content">${html}</div>`;
    container.classList.add('visible');
    container.classList.remove('hidden');
    
    // Close on backdrop click
    container.addEventListener('click', (e) => {
        if (e.target === container) {
            closeModal();
            if(onClose) onClose();
        }
    }, { once: true });
}

function closeModal() {
    const container = document.getElementById('modal-container');
    container.classList.remove('visible');
    container.classList.add('hidden');
}

// ─── Feature 1: "Miss Me?" Floating Widget ────────────────────────
export function initMissMe() {
    let widget = null;
    
    function showMissMe() {
        if (widget) return;
        
        // Random position on screen
        const top = Math.random() * 60 + 10;
        const left = Math.random() * 60 + 10;
        
        widget = document.createElement('div');
        widget.className = 'floating-widget';
        widget.style.top = top + 'vh';
        widget.style.left = left + 'vw';
        widget.innerHTML = `
            <p style="font-family:'Playfair Display',serif; font-size:1.3rem; color:#800f2f;">Do you miss me? 😏</p>
            <div style="display:flex; gap:1rem; flex-wrap:wrap; justify-content:center;">
                <button class="modal-btn btn-yes" id="miss-yes">Yes 😍</button>
                <button class="modal-btn btn-no" id="miss-no">No 🙄</button>
            </div>
        `;
        document.body.appendChild(widget);
        
        document.getElementById('miss-yes').addEventListener('click', () => {
            widget.innerHTML = `<p style="font-family:'Playfair Display',serif; font-size:1.4rem; color:#c9184a;">I knew it ❤️</p>`;
            setTimeout(() => { widget.remove(); widget = null; }, 2500);
        });
        
        document.getElementById('miss-no').addEventListener('click', (e) => {
            e.target.classList.add('shake-animation');
            e.target.textContent = "Sach bol na 😝";
            setTimeout(() => e.target.classList.remove('shake-animation'), 600);
        });
    }
    
    // Show after 8 seconds, then every 45 seconds
    setTimeout(showMissMe, 8000);
    setInterval(() => {
        if (!widget) showMissMe();
    }, 45000);
}

// ─── Feature 2: "Open a Secret 💌" ───────────────────────────────
export function initSecretButton() {
    // This is a rare floating button that appears randomly
    let btn = null;
    
    function showSecretBtn() {
        if (btn) return;
        
        btn = document.createElement('button');
        btn.className = 'feature-btn soft-glow';
        btn.style.cssText = 'position:fixed; bottom:2rem; right:2rem; z-index:60; animation: popIn 0.5s ease forwards;';
        btn.textContent = '💌 Open a Secret';
        
        btn.addEventListener('click', () => {
            const rand = Math.random();
            const msg = state.secretMessages[Math.floor(Math.random() * state.secretMessages.length)];
            
            // 30% chance to also show a photo!
            if (rand < 0.3 && state.staticPhotos.length > 0) {
                const photo = state.staticPhotos[Math.floor(Math.random() * state.staticPhotos.length)];
                openModal(`
                    <p class="modal-text">💌 A Secret For You</p>
                    <img src="${photo.src}" alt="secret" style="width:100%;border-radius:16px;margin-bottom:1rem;" onerror="this.src='images/placeholder.svg'">
                    <p style="font-family:'Playfair Display',serif;font-size:1.3rem;margin-bottom:1.5rem;color:#590d22;">"${msg}"</p>
                    <div class="modal-actions">
                        <button class="modal-btn btn-yes" onclick="document.getElementById('modal-container').classList.add('hidden')">💖 Aww</button>
                    </div>
                `);
            } else {
                openModal(`
                    <p class="modal-text">💌 A Secret For You</p>
                    <p style="font-family:'Playfair Display',serif;font-size:1.6rem;margin-bottom:2rem;color:#590d22;">"${msg}"</p>
                    <div class="modal-actions">
                        <button class="modal-btn btn-yes" onclick="document.getElementById('modal-container').classList.add('hidden')">💖 Aww</button>
                    </div>
                `);
            }
            btn.remove();
            btn = null;
        });
        
        document.body.appendChild(btn);
        setTimeout(() => { if(btn){ btn.remove(); btn = null; } }, 20000);
    }
    
    setTimeout(showSecretBtn, 15000);
    setInterval(() => { if(!btn) showSecretBtn(); }, 60000);
}

// ─── Feature 3: "Claim Your Gift 🎁" ──────────────────────────────
export function initClaimGift() {
    document.getElementById('btn-claim-gift').addEventListener('click', () => {
        openModal(`
            <p class="modal-text">🎁 Claim Your Gift!</p>
            <p style="margin-bottom:1.5rem;color:#590d22;">Choose your reward 💕</p>
            <div class="modal-actions" style="flex-direction:column;">
                <button class="modal-btn btn-yes" id="gift-hug">Hug 🤗</button>
                <button class="modal-btn btn-yes" id="gift-kiss">Kiss 😘</button>
                <button class="modal-btn btn-yes" id="gift-surprise">Surprise 😍</button>
            </div>
        `);
        
        document.getElementById('gift-hug').addEventListener('click', () => {
            openModal(`<p class="modal-text" style="font-size:4rem;">🤗</p><p style="font-size:1.5rem;color:#c9184a;margin:1rem 0;">Sending virtual hug 🤗❤️</p><button class="modal-btn btn-yes" onclick="document.getElementById('modal-container').classList.add('hidden')">💖</button>`);
        });
        
        document.getElementById('gift-kiss').addEventListener('click', () => {
            openModal(`<p class="modal-text" style="font-size:4rem;">😘</p><p style="font-size:1.5rem;color:#c9184a;margin:1rem 0;">Caught you 😘</p><button class="modal-btn btn-yes" onclick="document.getElementById('modal-container').classList.add('hidden')">💖</button>`);
        });
        
        document.getElementById('gift-surprise').addEventListener('click', () => {
            // Trigger cute animation
            spawnHeartsExplosion();
            openModal(`<p class="modal-text" style="font-size:4rem;">✨💖✨</p><p style="font-size:1.5rem;color:#c9184a;margin:1rem 0;">You're the best surprise of my life 😍</p><button class="modal-btn btn-yes" onclick="document.getElementById('modal-container').classList.add('hidden')">💖</button>`);
        });
    });
}

// ─── Feature 4: "Choose Our Next Memory" ──────────────────────────
export function initNextMemory() {
    document.getElementById('btn-next-memory').addEventListener('click', () => {
        const btns = state.memories.map((m, i) => `<button class="modal-btn btn-yes" data-idx="${i}" style="width:100%">${m.label}</button>`).join('');
        openModal(`
            <p class="modal-text">🎯 Our Next Memory</p>
            <div class="modal-actions" style="flex-direction:column;">${btns}</div>
        `);
        
        document.querySelectorAll('[data-idx]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const mem = state.memories[parseInt(e.target.dataset.idx)];
                openModal(`
                    <img src="${mem.image}" alt="${mem.label}" style="width:100%;border-radius:16px;margin-bottom:1rem;" onerror="this.src='images/placeholder.svg'">
                    <p style="font-family:'Playfair Display',serif;font-size:1.5rem;color:#590d22;margin-bottom:1.5rem;">"${mem.message}"</p>
                    <button class="modal-btn btn-yes" onclick="document.getElementById('modal-container').classList.add('hidden')">💖 Can't wait!</button>
                `);
            });
        });
    });
}

// ─── Feature 5: "Pause & Feel ❤️" ─────────────────────────────────
export function initPauseAndFeel() {
    document.getElementById('btn-pause').addEventListener('click', () => {
        document.getElementById('app').classList.add('blur-active');
        
        openModal(`
            <p style="font-family:'Playfair Display',serif;font-size:1.8rem;color:#590d22;margin-bottom:1rem;">Take a moment…</p>
            <p style="font-size:1.5rem;line-height:1.7;margin-bottom:2rem;">You mean everything to me ❤️</p>
            <button class="modal-btn btn-yes" id="pause-close">Continue 💖</button>
        `);
        
        document.getElementById('pause-close').addEventListener('click', () => {
            closeModal();
            document.getElementById('app').classList.remove('blur-active');
        });
    });
}

// ─── Feature 6: "Annoy Me 😝" ──────────────────────────────────────
export function initAnnoyMe() {
    document.getElementById('btn-annoy-me').addEventListener('click', () => {
        spawnHeartsSpam();
        showToast("Now handle this 😆");
    });
}

function spawnHeartsSpam() {
    const emojis = ['❤️','💕','💖','💗','💘','💝','🌹','✨'];
    for (let i = 0; i < 40; i++) {
        setTimeout(() => {
            const el = document.createElement('div');
            el.className = 'spam-heart';
            el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            const cx = window.innerWidth / 2;
            const cy = window.innerHeight / 2;
            el.style.left = cx + 'px';
            el.style.top = cy + 'px';
            const tx = (Math.random() - 0.5) * window.innerWidth;
            const ty = (Math.random() - 0.5) * window.innerHeight;
            el.style.setProperty('--tx', tx + 'px');
            el.style.setProperty('--ty', ty + 'px');
            document.body.appendChild(el);
            setTimeout(() => el.remove(), 1600);
        }, i * 40);
    }
}

function spawnHeartsExplosion() {
    spawnHeartsSpam();
    spawnSparkles(window.innerWidth / 2, window.innerHeight / 2, 20);
}

// ─── Sparkle Particles ──────────────────────────────────────────
export function spawnSparkles(x, y, count = 10) {
    const emojis = ['✨', '⭐', '🌟', '💫'];
    for (let i = 0; i < count; i++) {
        const el = document.createElement('div');
        el.className = 'sparkle-particle';
        el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        el.style.left = x + 'px';
        el.style.top = y + 'px';
        
        // Random velocity
        const tx = (Math.random() - 0.5) * 300;
        const ty = (Math.random() - 0.5) * 300;
        el.style.setProperty('--tx', tx + 'px');
        el.style.setProperty('--ty', ty + 'px');
        
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 1200);
    }
}

// ─── Feature 7: "Test Your Love 😏" ──────────────────────────────
export function initLoveQuiz() {
    let qIndex = 0;
    
    function showQuestion(index) {
        if (index >= state.quizQuestions.length) {
            openModal(`
                <p style="font-size:4rem;">🏆</p>
                <p class="modal-text">You passed the Love Test!</p>
                <p style="margin-bottom:1.5rem;color:#590d22;">You really do love me 🥺❤️</p>
                <button class="modal-btn btn-yes" onclick="document.getElementById('modal-container').classList.add('hidden')">Aww 💖</button>
            `);
            return;
        }
        
        const q = state.quizQuestions[index];
        const opts = q.options.map((o, i) => `<button class="modal-btn btn-yes" data-qopt="${i}" style="width:100%">${o}</button>`).join('');
        openModal(`
            <p style="font-size:0.9rem;color:#aaa;margin-bottom:0.5rem;">Question ${index+1}/${state.quizQuestions.length}</p>
            <p class="modal-text">${q.q}</p>
            <div class="modal-actions" style="flex-direction:column;">${opts}</div>
        `);
        
        document.querySelectorAll('[data-qopt]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const optIdx = parseInt(e.target.dataset.qopt);
                const reply = q.replies[optIdx];
                openModal(`
                    <p class="modal-text">💖</p>
                    <p style="font-size:1.4rem;color:#590d22;margin-bottom:1.5rem;">"${reply}"</p>
                    <button class="modal-btn btn-yes" id="quiz-next">Next ➜</button>
                `);
                document.getElementById('quiz-next').addEventListener('click', () => {
                    qIndex++;
                    showQuestion(qIndex);
                });
            });
        });
    }
    
    document.getElementById('btn-quiz').addEventListener('click', () => {
        qIndex = 0;
        showQuestion(qIndex);
    });
}

// ─── Feature 8: "Play Our Song 🎧" ───────────────────────────────
export function initPlaySong() {
    const audio = document.getElementById('bg-music');
    
    document.getElementById('btn-play-song').addEventListener('click', () => {
        if (state.isSongPlaying) {
            audio.pause();
            state.isSongPlaying = false;
            document.getElementById('app').classList.remove('blur-active');
            document.getElementById('btn-play-song').textContent = '🎧 Play Our Song';
        } else {
            // Use the user's uploaded song
            audio.src = 'audio/suprise song.mpeg';  
            audio.play().catch(() => {
                // Fallback: show toast if no song file found
                showToast("Drop your song.mp3 in /audio folder! 🎶");
            });
            state.isSongPlaying = true;
            document.getElementById('app').classList.add('blur-active');
            document.getElementById('btn-play-song').textContent = '⏸️ Pause Song';
        }
    });
}

// ─── Feature 9: "See Us ❤️" ──────────────────────────────────────
export function initGalleryBtn() {
    document.getElementById('btn-gallery').addEventListener('click', () => {
        openGallery();
    });
}

// ─── Feature 10: "Say Something To Me 💬" ─────────────────────────
export function initSaySomething() {
    document.getElementById('btn-say-something').addEventListener('click', () => {
        openModal(`
            <p class="modal-text">💬 Say Something To Me</p>
            <input type="text" class="styled-input" id="say-input" placeholder="Type anything ❤️..." autofocus>
            <div class="modal-actions">
                <button class="modal-btn btn-yes" id="say-send">Send 💌</button>
                <button class="modal-btn btn-no" onclick="document.getElementById('modal-container').classList.add('hidden')">Cancel</button>
            </div>
        `);
        
        document.getElementById('say-send').addEventListener('click', () => {
            const val = document.getElementById('say-input').value.trim();
            if (!val) return;
            const reply = state.sayResponses[Math.floor(Math.random() * state.sayResponses.length)];
            openModal(`
                <p style="font-size:3rem;margin-bottom:1rem;">💌</p>
                <p style="font-size:1rem;color:#999;margin-bottom:0.5rem;">You said: "${val}"</p>
                <p style="font-family:'Playfair Display',serif;font-size:1.6rem;color:#590d22;margin-bottom:1.5rem;">"${reply}"</p>
                <button class="modal-btn btn-yes" onclick="document.getElementById('modal-container').classList.add('hidden')">💖</button>
            `);
        });
    });
}

// ─── Feature 11: "Future Button 💍" ──────────────────────────────
export function initFutureButton() {
    const btn = document.getElementById('btn-future');
    
    // Reveal the button after 30 seconds
    setTimeout(() => {
        btn.classList.remove('hidden');
    }, 30000);
    
    btn.addEventListener('click', () => {
        spawnHeartsExplosion();
        openModal(`
            <p style="font-size:4rem;margin-bottom:0.5rem;">💍</p>
            <p class="modal-text">See Our Future?</p>
            <p style="font-family:'Playfair Display',serif;font-size:1.5rem;line-height:1.7;color:#590d22;margin-bottom:2rem;">
                "I see you in every part of my future ❤️<br>
                In every sunrise, every smile,<br>
                every beautiful moment — you're there."
            </p>
            <button class="modal-btn btn-yes" onclick="document.getElementById('modal-container').classList.add('hidden')">Forever 💍❤️</button>
        `);
    });
}

// ─── Feature 12: "Don't Click Me 😏" ─────────────────────────────
export function initDontClick() {
    document.getElementById('btn-dont-click').addEventListener('click', () => {
        spawnHeartsExplosion();
        openModal(`
            <p style="font-size:4rem;margin-bottom:0.5rem;">😂</p>
            <p class="modal-text">I knew you would click 😂❤️</p>
            <p style="margin-bottom:1.5rem;color:#590d22;">You can never resist me 😏💕</p>
            <button class="modal-btn btn-yes" onclick="document.getElementById('modal-container').classList.add('hidden')">Okay fine 😂💖</button>
        `);
    });
}

// ─── Feature 13: "Unlock My Heart 🔐" ────────────────────────────
export function initUnlockHeart() {
    document.getElementById('btn-unlock-heart').addEventListener('click', () => {
        openModal(`
            <p style="font-size:3rem;margin-bottom:0.5rem;">🔐</p>
            <p class="modal-text">Unlock My Heart</p>
            <p style="color:#888;margin-bottom:1rem;">Hint: Our special date 💌</p>
            <input type="text" class="styled-input" id="pass-input" placeholder="Enter the password..." autofocus>
            <p class="error-msg hidden" id="pass-error" style="color:#c9184a;margin-bottom:1rem;">Wrong answer! Think again 😏</p>
            <div class="modal-actions">
                <button class="modal-btn btn-yes" id="pass-submit">Unlock 💕</button>
                <button class="modal-btn btn-no" onclick="document.getElementById('modal-container').classList.add('hidden')">Close</button>
            </div>
        `);
        
        document.getElementById('pass-submit').addEventListener('click', () => {
            const val = document.getElementById('pass-input').value.trim().toLowerCase();
            if (val === state.secretPassword) {
                spawnHeartsExplosion();
                openModal(`
                    <p style="font-size:3rem;margin-bottom:0.5rem;">💝</p>
                    <p class="modal-text">You unlocked my heart ❤️</p>
                    <p style="font-family:'Playfair Display',serif;font-size:1.4rem;color:#590d22;margin-bottom:2rem; line-height:1.7;">
                        "This heart is yours and only yours — always has been ❤️"
                    </p>
                    <button class="modal-btn btn-yes" onclick="document.getElementById('modal-container').classList.add('hidden')">Keep it forever 💍</button>
                `);
            } else {
                document.getElementById('pass-error').classList.remove('hidden');
                document.getElementById('pass-input').classList.add('shake-animation');
                setTimeout(() => document.getElementById('pass-input').classList.remove('shake-animation'), 600);
            }
        });
    });
}

// ─── Feature 14: "Are You Happy With Me? 🥺" ──────────────────────
export function initAreYouHappy() {
    document.getElementById('btn-happy').addEventListener('click', () => {
        openModal(`
            <p style="font-size:3rem;margin-bottom:0.5rem;">🥺</p>
            <p class="modal-text">Are You Happy With Me?</p>
            <div class="modal-actions" style="flex-direction:column;">
                <button class="modal-btn btn-yes" id="happy-yes">Yes ❤️</button>
                <button class="modal-btn btn-yes" id="happy-very">Very very yes 😍</button>
            </div>
        `);
        
        const respond = () => {
            spawnHeartsExplosion();
            openModal(`
                <p style="font-size:3rem;margin-bottom:0.5rem;">🥺❤️</p>
                <p style="font-family:'Playfair Display',serif;font-size:1.6rem;color:#590d22;margin-bottom:2rem;">
                    "That's all I ever want 🥺❤️"
                </p>
                <button class="modal-btn btn-yes" onclick="document.getElementById('modal-container').classList.add('hidden')">💖</button>
            `);
        };
        
        document.getElementById('happy-yes').addEventListener('click', respond);
        document.getElementById('happy-very').addEventListener('click', respond);
    });
}

// ─── Floating Hearts Generator ────────────────────────────────────
export function startFloatingHearts() {
    const container = document.getElementById('hearts-container');
    const emojis = ['❤️','💕','💖','💗','💘','🌹','✨','💝'];
    
    function spawnHeart() {
        const el = document.createElement('div');
        el.className = 'floating-heart';
        el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        el.style.left = Math.random() * 100 + 'vw';
        el.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
        el.style.animationDuration = (Math.random() * 4 + 5) + 's';
        
        // Hearts are catchable
        el.addEventListener('click', (e) => {
            onHeartCaught();
            
            // Tiny burst effect
            e.target.style.transform = 'scale(2)';
            e.target.style.opacity = '0';
            setTimeout(() => el.remove(), 300);
            
            showToast(`+1 Heart caught 💖 (${state.heartsCollected}/10)`);
        });
        
        container.appendChild(el);
        setTimeout(() => el.remove(), 10000);
    }
    
    // Spawn every 3 seconds
    setInterval(spawnHeart, 3000);
    // Spawn a few immediately
    for (let i = 0; i < 4; i++) {
        setTimeout(spawnHeart, i * 800);
    }
}
