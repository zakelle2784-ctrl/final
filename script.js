let currentSlide = 0;
let messageIndex = 0;
let prideIndex = 0;
let happyIndex = 0;
let soonIndex = 0;
let introPhotoIndex = 0;
let musicEnabled = false;
const totalSlides = 9;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    showSlide(0);
    createFloatingHearts();
    setupEventListeners();
    updateProgressBar();
    displayDate();
}

function setupEventListeners() {
    // Music toggle
    const musicToggle = document.getElementById('musicToggle');
    musicToggle.addEventListener('click', toggleMusic);

    // Allow music play on any user interaction
    document.addEventListener('click', playBackgroundMusicOnce, { once: true });
    document.addEventListener('touchstart', playBackgroundMusicOnce, { once: true });

    // Keyboard navigation
    document.addEventListener('keydown', handleKeyboard);
}

function handleKeyboard(e) {
    if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
    } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
    } else if (e.key === 'm' || e.key === 'M') {
        toggleMusic();
    }
}

function displayDate() {
    const today = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateString = today.toLocaleDateString('en-US', options);
    const dateDisplay = document.getElementById('dateDisplay');
    if (dateDisplay) {
        dateDisplay.textContent = `Today: ${dateString}`;
    }
}

function showSlide(n) {
    const slides = document.querySelectorAll('.slide');
    
    if (n >= totalSlides) n = 0;
    if (n < 0) n = totalSlides - 1;
    
    slides.forEach(slide => slide.classList.remove('active'));
    slides[n].classList.add('active');
    
    currentSlide = n;
    updateProgressBar();
    window.scrollTo(0, 0);
    
    // Reset states for specific slides
    resetSlideState(n);
    
    // Play slide transition sound
    playSound('transition');
}

function resetSlideState(n) {
    switch(n) {
        case 1: // Message slide
            messageIndex = 0;
            resetMessageLines(['messageLine1', 'messageLine2', 'messageLine3', 'messageLine4']);
            document.getElementById('messageBtn').textContent = 'Continue';
            document.getElementById('messageBtn').onclick = showNextMessage;
            break;
        case 2: // Pride slide
            prideIndex = 0;
            resetMessageLines(['prideLine1', 'prideLine2', 'prideLine3', 'prideLine4']);
            document.getElementById('prideBtn').textContent = 'Continue';
            document.getElementById('prideBtn').onclick = showNextPrideMessage;
            break;
        case 3: // Happiness slide
            happyIndex = 0;
            resetMessageLines(['happyLine1', 'happyLine2', 'happyLine3', 'happyLine4']);
            document.getElementById('happyBtn').textContent = 'Continue';
            document.getElementById('happyBtn').onclick = showNextHappyMessage;
            break;
        case 5: // Interactive slide
            document.querySelectorAll('.answer').forEach(answer => {
                answer.style.display = 'none';
            });
            document.querySelectorAll('.question').forEach(question => {
                question.style.display = 'block';
            });
            break;
        case 6: // Game slide
            document.getElementById('gameMessage').style.display = 'none';
            resetNoButton();
            break;
        case 7: // Soon slide
            soonIndex = 0;
            resetMessageLines(['soonLine1', 'soonLine2', 'soonLine3', 'soonLine4']);
            document.getElementById('soonBtn').textContent = 'Continue';
            document.getElementById('soonBtn').onclick = showNextSoonMessage;
            break;
    }
}

function resetMessageLines(lineIds) {
    lineIds.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
    });
}

function nextSlide() {
    if (currentSlide === 6) {
        // Skip game slide if they already clicked yes
        if (document.getElementById('gameMessage').style.display === 'block') {
            showSlide(currentSlide + 1);
        }
    } else {
        showSlide(currentSlide + 1);
    }
}

function prevSlide() {
    showSlide(currentSlide - 1);
}

function updateProgressBar() {
    const progress = ((currentSlide + 1) / totalSlides) * 100;
    const progressFill = document.querySelector('.progress-fill');
    if (progressFill) {
        progressFill.style.width = progress + '%';
    }
}

// Message display functions
function showNextMessage() {
    showNextMessageLine(messageIndex, ['messageLine1', 'messageLine2', 'messageLine3', 'messageLine4'], 'messageBtn', () => { messageIndex++ });
}

function showNextPrideMessage() {
    showNextMessageLine(prideIndex, ['prideLine1', 'prideLine2', 'prideLine3', 'prideLine4'], 'prideBtn', () => { prideIndex++ });
}

function showNextHappyMessage() {
    showNextMessageLine(happyIndex, ['happyLine1', 'happyLine2', 'happyLine3', 'happyLine4'], 'happyBtn', () => { happyIndex++ });
}

function showNextSoonMessage() {
    showNextMessageLine(soonIndex, ['soonLine1', 'soonLine2', 'soonLine3', 'soonLine4'], 'soonBtn', () => { soonIndex++ });
}

function showNextMessageLine(index, lines, btnId, incrementIndex) {
    const elements = lines.map(id => document.getElementById(id));
    
    if (index < elements.length) {
        elements[index].style.display = 'block';
        playSound('message');
        incrementIndex();
    }
    
    if (index >= elements.length - 1) {
        const btn = document.getElementById(btnId);
        btn.textContent = 'Continue';
        btn.onclick = nextSlide;
    }
}

// Gallery functions
let currentPhoto = 0;
const totalPhotos = 4;

function nextPhoto() {
    currentPhoto = (currentPhoto + 1) % totalPhotos;
    updateGallery();
    playSound('transition');
}

function prevPhoto() {
    currentPhoto = (currentPhoto - 1 + totalPhotos) % totalPhotos;
    updateGallery();
    playSound('transition');
}

function updateGallery() {
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`[data-index="${currentPhoto}"]`).classList.add('active');
    document.getElementById('photoCount').textContent = `${currentPhoto + 1} / ${totalPhotos}`;
}

// Intro photo carousel
function goToIntroPhoto(index) {
    introPhotoIndex = index;
    updateIntroPhotos();
    playSound('transition');
}

function updateIntroPhotos() {
    document.querySelectorAll('.intro-photo-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`.intro-photo-item[data-photo="${introPhotoIndex}"]`).classList.add('active');
    
    document.querySelectorAll('.intro-photo-dots .dot').forEach((dot, index) => {
        dot.classList.toggle('active', index === introPhotoIndex);
    });
}

// Interactive buttons
function revealAnswer(index) {
    const buttons = document.querySelectorAll('.interactive-btn');
    const button = buttons[index];
    const question = button.querySelector('.question');
    const answer = button.querySelector('.answer');
    
    if (answer.style.display === 'none') {
        answer.style.display = 'block';
        question.style.display = 'none';
        button.classList.add('revealed');
        playSound('reveal');
        createParticles(button);
    } else {
        answer.style.display = 'none';
        question.style.display = 'block';
        button.classList.remove('revealed');
    }
}

// Game functions
function yesClick() {
    playSound('success');
    triggerConfetti();
    document.getElementById('gameMessage').style.display = 'block';
    createParticles(event.target);
    setTimeout(nextSlide, 2000);
}

function moveButton() {
    const noBtn = document.getElementById('noBtn');
    const randomX = Math.random() * 250 - 125;
    const randomY = Math.random() * 250 - 125;
    
    noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
    playSound('move');
}

function resetNoButton() {
    const noBtn = document.getElementById('noBtn');
    noBtn.style.transform = 'translate(0, 0)';
}

// Restart
function restart() {
    messageIndex = 0;
    prideIndex = 0;
    happyIndex = 0;
    soonIndex = 0;
    currentPhoto = 0;
    introPhotoIndex = 0;
    showSlide(0);
    playSound('restart');
    triggerConfetti();
}

// Floating hearts
function createFloatingHearts() {
    const container = document.querySelector('.floating-hearts');
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = '💜';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
        heart.style.animationDelay = (Math.random() * 0.5) + 's';
        container.appendChild(heart);
        
        setTimeout(() => heart.remove(), 7000);
    }, 800);
}

// Confetti
function triggerConfetti() {
    const container = document.getElementById('confetti');
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = ['#d946a6', '#f0abfc', '#fda4af', '#f472b6'][Math.floor(Math.random() * 4)];
        confetti.style.animationDelay = Math.random() * 0.3 + 's';
        container.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 3000);
    }
}

// Particle effects
function createParticles(element) {
    const rect = element.getBoundingClientRect();
    const container = document.body;
    
    for (let i = 0; i < 8; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.innerHTML = '✨';
        particle.style.left = rect.left + rect.width / 2 + 'px';
        particle.style.top = rect.top + rect.height / 2 + 'px';
        particle.style.color = '#d946a6';
        container.appendChild(particle);
        
        const angle = (Math.PI * 2 * i) / 8;
        const distance = 100;
        particle.style.setProperty('--tx', Math.cos(angle) * distance + 'px');
        particle.style.setProperty('--ty', Math.sin(angle) * distance + 'px');
        
        setTimeout(() => particle.remove(), 1000);
    }
}

// Music control
function toggleMusic() {
    const audio = document.getElementById('bgMusic');
    const musicToggle = document.getElementById('musicToggle');
    
    if (musicEnabled) {
        audio.pause();
        musicEnabled = false;
        musicToggle.classList.remove('playing');
        musicToggle.textContent = '🔇';
    } else {
        audio.volume = 0.3;
        audio.play().catch(err => console.log('Audio play prevented:', err));
        musicEnabled = true;
        musicToggle.classList.add('playing');
        musicToggle.textContent = '🔊';
    }
}

function playBackgroundMusicOnce() {
    if (!musicEnabled) {
        toggleMusic();
    }
}

// Sound effects
function playSound(type) {
    // Using Web Audio API for simple beeps
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const now = audioContext.currentTime;
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    const frequencies = {
        'transition': 800,
        'message': 600,
        'reveal': 900,
        'success': 1200,
        'move': 400,
        'restart': 700
    };
    
    const duration = {
        'transition': 0.1,
        'message': 0.08,
        'reveal': 0.15,
        'success': 0.3,
        'move': 0.05,
        'restart': 0.2
    };
    
    oscillator.frequency.value = frequencies[type] || 800;
    gainNode.gain.setValueAtTime(0.3, now);
    gainNode.gain.exponentialRampToValueAtTime(0.01, now + (duration[type] || 0.1));
    
    oscillator.start(now);
    oscillator.stop(now + (duration[type] || 0.1));
}

// Touch optimization
document.addEventListener('touchmove', function(e) {
    if (e.target.closest('.gallery-wrapper') || e.target.closest('.intro-photo-wrapper')) return;
    e.preventDefault();
}, { passive: false });