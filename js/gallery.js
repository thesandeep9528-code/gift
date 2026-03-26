import { state } from './state.js';

// ─── Gallery Module ───────────────────────────────────────────────
// Handles Hybrid photo approach: static images + user uploads
// Shows polaroid cards in a full-screen overlay

export function initGallery() {
    const galleryContainer = document.getElementById('gallery-container');
    
    // Build the gallery HTML structure
    galleryContainer.innerHTML = `
        <div class="gallery-overlay" id="gallery-overlay">
            <button class="gallery-close-btn" id="gallery-close">✕</button>
            <h2 class="gallery-title">My Favorite Moments With You 💖</h2>
            <p class="gallery-subtitle" id="hearts-progress">Catch floating hearts to unlock more memories! 💌 Unlocked: <span id="hearts-count">0</span>/10</p>
            <div class="polaroid-grid" id="polaroid-grid"></div>
            
            <!-- Upload Section -->
            <div class="upload-section">
                <label class="upload-btn" for="photo-upload">📲 Upload Our Photos ❤️</label>
                <input type="file" id="photo-upload" accept="image/*" multiple style="display:none">
            </div>
            
            <!-- Slideshow Button -->
            <button class="slideshow-btn" id="slideshow-btn">▶️ Play Our Story Slideshow</button>
        </div>
        
        <!-- Slideshow Overlay -->
        <div class="slideshow-overlay hidden" id="slideshow-overlay">
            <button class="gallery-close-btn" id="slideshow-close">✕</button>
            <img class="slideshow-img blur-to-clear" id="slideshow-img" src="" alt="memory">
            <p class="slideshow-caption" id="slideshow-caption"></p>
        </div>
    `;

    // Upload handler
    document.getElementById('photo-upload').addEventListener('change', handleUpload);
    document.getElementById('gallery-close').addEventListener('click', closeGallery);
    document.getElementById('slideshow-btn').addEventListener('click', startSlideshow);
    document.getElementById('slideshow-close').addEventListener('click', stopSlideshow);
}

function getAllPhotos() {
    // Merge static + user-uploaded
    const all = [...state.staticPhotos];
    state.uploadedPhotos.forEach(p => all.push(p));
    // Also add unlocked hearts-based reveals
    return all;
}

export function openGallery() {
    const container = document.getElementById('gallery-container');
    container.classList.remove('hidden');
    renderPolaroids();
    
    // Trigger entrance animation
    setTimeout(() => document.getElementById('gallery-overlay').classList.add('gallery-visible'), 10);
}

function closeGallery() {
    const overlay = document.getElementById('gallery-overlay');
    overlay.classList.remove('gallery-visible');
    setTimeout(() => {
        document.getElementById('gallery-container').classList.add('hidden');
    }, 400);
}

function renderPolaroids() {
    const grid = document.getElementById('polaroid-grid');
    const heartsCount = document.getElementById('hearts-count');
    grid.innerHTML = '';
    heartsCount.textContent = state.heartsCollected;
    
    const photos = getAllPhotos();
    const visibleCount = Math.min(photos.length, state.currentLevel + 2 + Math.floor(state.heartsCollected / 3));
    
    photos.slice(0, visibleCount).forEach((photo, i) => {
        const rotation = (Math.random() * 10 - 5).toFixed(2);
        const card = document.createElement('div');
        card.className = 'polaroid-card';
        card.style.setProperty('--rotation', `${rotation}deg`);
        card.style.animationDelay = `${i * 0.1}s`;
        card.innerHTML = `
            <img src="${photo.src}" alt="memory" loading="lazy" onerror="this.src='images/placeholder.svg'">
            <p class="polaroid-caption">${photo.caption}</p>
        `;
        
        // Tap to reveal hidden message
        card.addEventListener('click', () => {
            showMemoryReveal(photo);
        });
        
        grid.appendChild(card);
    });
    
    // Show locked slots
    const locked = photos.length - visibleCount;
    if (locked > 0) {
        const lockCard = document.createElement('div');
        lockCard.className = 'polaroid-card locked-card';
        lockCard.innerHTML = `<p style="font-size:2rem">🔒</p><p class="polaroid-caption">Catch more hearts!</p>`;
        grid.appendChild(lockCard);
    }
}

function showMemoryReveal(photo) {
    const revealDiv = document.createElement('div');
    revealDiv.className = 'memory-reveal-popup';
    revealDiv.innerHTML = `
        <div class="memory-reveal-inner">
            <p>🎁 You unlocked a memory</p>
            <img src="${photo.src}" alt="memory" style="width:100%;border-radius:12px;margin:1rem 0" onerror="this.src='images/placeholder.svg'">
            <p class="memory-caption">"${photo.caption}"</p>
            <button class="modal-btn btn-yes" onclick="this.closest('.memory-reveal-popup').remove()">Close 💖</button>
        </div>
    `;
    document.body.appendChild(revealDiv);
}

function handleUpload(e) {
    const files = Array.from(e.target.files);
    files.forEach(file => {
        const reader = new FileReader();
        reader.onload = (ev) => {
            state.uploadedPhotos.push({
                src: ev.target.result,
                caption: "Our special moment 💖"
            });
            renderPolaroids();
            showToast("Photo added! 🥺❤️");
        };
        reader.readAsDataURL(file);
    });
}

let slideshowInterval = null;
let slideshowIndex = 0;

function startSlideshow() {
    const photos = getAllPhotos();
    if (photos.length === 0) return;
    
    const overlay = document.getElementById('slideshow-overlay');
    overlay.classList.remove('hidden');
    slideshowIndex = 0;
    showSlide(photos, slideshowIndex);
    
    slideshowInterval = setInterval(() => {
        slideshowIndex = (slideshowIndex + 1) % photos.length;
        showSlide(photos, slideshowIndex);
    }, 3500);
}

function showSlide(photos, index) {
    const img = document.getElementById('slideshow-img');
    const caption = document.getElementById('slideshow-caption');
    img.className = 'slideshow-img blur-to-clear';
    img.src = photos[index].src;
    img.onerror = () => img.src = 'images/placeholder.svg';
    caption.textContent = photos[index].caption;
}

function stopSlideshow() {
    clearInterval(slideshowInterval);
    document.getElementById('slideshow-overlay').classList.add('hidden');
}

// Called from features.js when heart is caught
export function onHeartCaught() {
    state.heartsCollected++;
    const heartsCountEl = document.getElementById('hearts-count');
    if (heartsCountEl) heartsCountEl.textContent = state.heartsCollected;
    
    if (state.heartsCollected === 10) {
        showToast("🎁 You unlocked a new memory!");
    }
}

// Globally used toast function
export function showToast(msg) {
    const existing = document.querySelector('.toast-msg');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.className = 'toast-msg';
    toast.textContent = msg;
    document.body.appendChild(toast);
    setTimeout(() => toast.classList.add('toast-visible'), 10);
    setTimeout(() => {
        toast.classList.remove('toast-visible');
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}
