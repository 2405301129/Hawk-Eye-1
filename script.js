/* ==========================================
   HAWK EYE ESPORTS — JAVASCRIPT ENGINE
   ========================================== */

(() => {
    'use strict';

    // ==========================================
    // LOADING SCREEN
    // ==========================================
    const loadingScreen = document.getElementById('loading-screen');
    const loadingBar = document.getElementById('loading-bar');
    const loadingText = document.getElementById('loading-text');

    const loadingMessages = [
        'Hawk Eye Scanning...',
        'Initializing HUD...',
        'Loading Arsenal...',
        'Calibrating Crosshair...',
        'Syncing Leaderboard...',
        'Systems Online.'
    ];

    let loadProgress = 0;
    const loadInterval = setInterval(() => {
        loadProgress += Math.random() * 15 + 5;
        if (loadProgress > 100) loadProgress = 100;

        loadingBar.style.width = loadProgress + '%';

        const msgIndex = Math.min(
            Math.floor((loadProgress / 100) * loadingMessages.length),
            loadingMessages.length - 1
        );
        loadingText.textContent = loadingMessages[msgIndex];

        if (loadProgress >= 100) {
            clearInterval(loadInterval);
            setTimeout(() => {
                loadingScreen.classList.add('hidden');
                document.body.style.overflow = 'auto';
            }, 500);
        }
    }, 200);

    // Prevent scroll during loading
    document.body.style.overflow = 'hidden';

    // ==========================================
    // PARTICLE BACKGROUND
    // ==========================================
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    let mouseX = 0;
    let mouseY = 0;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.5;
            this.speedY = (Math.random() - 0.5) * 0.5;
            this.opacity = Math.random() * 0.5 + 0.1;
            this.color = Math.random() > 0.5 ? '255, 10, 60' : '0, 212, 255';
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            // Mouse proximity glow
            const dx = mouseX - this.x;
            const dy = mouseY - this.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 150) {
                this.opacity = Math.min(0.8, this.opacity + 0.02);
                this.size = Math.min(3, this.size + 0.05);
            } else {
                this.opacity = Math.max(0.1, this.opacity - 0.005);
                this.size = Math.max(0.5, this.size - 0.02);
            }

            // Wrap around
            if (this.x < 0) this.x = canvas.width;
            if (this.x > canvas.width) this.x = 0;
            if (this.y < 0) this.y = canvas.height;
            if (this.y > canvas.height) this.y = 0;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${this.color}, ${this.opacity})`;
            ctx.fill();

            // Glow
            ctx.shadowBlur = 10;
            ctx.shadowColor = `rgba(${this.color}, ${this.opacity * 0.5})`;
        }
    }

    // Initialize particles
    const particleCount = Math.min(120, Math.floor(window.innerWidth / 12));
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function drawLines() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 120) {
                    const lineOpacity = (1 - dist / 120) * 0.15;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(255, 10, 60, ${lineOpacity})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.shadowBlur = 0;

        particles.forEach(p => {
            p.update();
            p.draw();
        });

        drawLines();
        requestAnimationFrame(animateParticles);
    }

    animateParticles();

    // ==========================================
    // CURSOR GLOW
    // ==========================================
    const cursorGlow = document.getElementById('cursor-glow');

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursorGlow.style.left = e.clientX + 'px';
        cursorGlow.style.top = e.clientY + 'px';
    });

    // ==========================================
    // NAVBAR
    // ==========================================
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');

    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close mobile menu on link click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // ==========================================
    // SMOOTH SCROLLING
    // ==========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ==========================================
    // SCROLL REVEAL ANIMATIONS
    // ==========================================
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('revealed');
                }, index * 100);
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ==========================================
    // STAT COUNTER ANIMATION
    // ==========================================
    const statNumbers = document.querySelectorAll('.stat-number');
    let statsCounted = false;

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsCounted) {
                statsCounted = true;
                animateCounters();
            }
        });
    }, { threshold: 0.3 });

    const aboutSection = document.getElementById('about');
    if (aboutSection) statsObserver.observe(aboutSection);

    function animateCounters() {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            const duration = 2000;
            const startTime = Date.now();

            function updateCount() {
                const elapsed = Date.now() - startTime;
                const progress = Math.min(elapsed / duration, 1);
                // easeOutExpo
                const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
                const current = Math.floor(eased * target);

                stat.textContent = current.toLocaleString();

                if (progress < 1) {
                    requestAnimationFrame(updateCount);
                } else {
                    stat.textContent = target.toLocaleString();
                }
            }
            updateCount();
        });
    }

    // ==========================================
    // LEADERBOARD DATA & DYNAMIC UPDATES
    // ==========================================
    const leaderboardData = [
        { rank: 1, name: 'ShadowStrike', game: 'Valorant', score: 98750, tier: 'Predator' },
        { rank: 2, name: 'PhantomAce', game: 'Counter-Strike 2', score: 96200, tier: 'Predator' },
        { rank: 3, name: 'BlazeFury', game: 'Apex Legends', score: 94100, tier: 'Diamond' },
        { rank: 4, name: 'NightViper', game: 'Call of Duty Warzone', score: 91850, tier: 'Diamond' },
        { rank: 5, name: 'IronClaw', game: 'PUBG Battlegrounds', score: 89400, tier: 'Master' },
        { rank: 6, name: 'StormBlade', game: 'Fortnite', score: 87600, tier: 'Master' },
        { rank: 7, name: 'VortexSniper', game: 'Valorant', score: 85300, tier: 'Diamond' },
        { rank: 8, name: 'GhostReaper', game: 'Counter-Strike 2', score: 83100, tier: 'Platinum' },
        { rank: 9, name: 'ThunderHawk', game: 'Apex Legends', score: 80750, tier: 'Platinum' },
        { rank: 10, name: 'DarkPhoenix', game: 'Call of Duty Warzone', score: 78900, tier: 'Platinum' }
    ];

    const leaderboardBody = document.getElementById('leaderboard-body');

    function getRankClass(rank) {
        if (rank === 1) return 'gold';
        if (rank === 2) return 'silver';
        if (rank === 3) return 'bronze';
        return '';
    }

    function getTierClass(tier) {
        return 'rank-' + tier.toLowerCase();
    }

    function renderLeaderboard() {
        leaderboardBody.innerHTML = '';
        leaderboardData.forEach(player => {
            const row = document.createElement('div');
            row.className = 'leaderboard-row';
            row.innerHTML = `
        <span class="rank ${getRankClass(player.rank)}">#${player.rank}</span>
        <span class="player-name">${player.name}</span>
        <span class="player-game">${player.game}</span>
        <span class="player-score" id="score-${player.rank}">${player.score.toLocaleString()}</span>
        <span class="player-rank-badge ${getTierClass(player.tier)}">${player.tier}</span>
      `;
            leaderboardBody.appendChild(row);
        });
    }

    renderLeaderboard();

    // Simulate live score updates every 5 seconds
    setInterval(() => {
        // Pick a random player and update their score
        const randomIndex = Math.floor(Math.random() * leaderboardData.length);
        const delta = Math.floor(Math.random() * 500) + 50;
        leaderboardData[randomIndex].score += delta;

        // Re-sort by score descending
        leaderboardData.sort((a, b) => b.score - a.score);

        // Re-assign ranks
        leaderboardData.forEach((player, i) => {
            player.rank = i + 1;
        });

        // Re-render
        renderLeaderboard();

        // Flash the score that changed
        const scoreEl = document.getElementById(`score-${leaderboardData[randomIndex].rank}`);
        if (scoreEl) {
            scoreEl.classList.add('score-flash');
            setTimeout(() => scoreEl.classList.remove('score-flash'), 600);
        }
    }, 5000);

    // ==========================================
    // BUTTON HOVER SOUND EFFECTS
    // ==========================================
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();

    function playHoverSound() {
        try {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(1200, audioContext.currentTime + 0.08);

            gainNode.gain.setValueAtTime(0.06, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.15);

            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.15);
        } catch (e) {
            // Silently fail if audio is blocked
        }
    }

    function playClickSound() {
        try {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            oscillator.type = 'square';
            oscillator.frequency.setValueAtTime(600, audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(200, audioContext.currentTime + 0.1);

            gainNode.gain.setValueAtTime(0.08, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.2);

            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.2);
        } catch (e) {
            // Silently fail
        }
    }

    // Attach hover sounds to all interactive elements
    const interactiveElements = document.querySelectorAll(
        '.btn-primary, .btn-secondary, .nav-cta, .game-card-btn, .form-submit, .nav-links a, .footer-social a'
    );

    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            if (audioContext.state === 'suspended') {
                audioContext.resume();
            }
            playHoverSound();
        });
        el.addEventListener('click', () => {
            playClickSound();
        });
    });

    // ==========================================
    // GAME CARD CLICK HIGHLIGHT
    // ==========================================
    const gameCards = document.querySelectorAll('.game-card');

    gameCards.forEach(card => {
        card.addEventListener('click', () => {
            // Remove highlight from all cards
            gameCards.forEach(c => c.style.borderColor = '');
            // Add highlight to clicked card
            card.style.borderColor = 'rgba(255, 10, 60, 0.8)';
            card.style.boxShadow = '0 0 40px rgba(255, 10, 60, 0.4), 0 0 80px rgba(255, 10, 60, 0.15)';

            setTimeout(() => {
                card.style.borderColor = '';
                card.style.boxShadow = '';
            }, 2000);
        });
    });

    // ==========================================
    // REGISTRATION FORM
    // ==========================================
    const registerForm = document.getElementById('register-form');
    const toast = document.getElementById('toast');

    function showToast(message, type = 'success') {
        toast.textContent = message;
        toast.style.borderColor = type === 'success'
            ? 'rgba(0, 255, 136, 0.3)'
            : 'rgba(255, 10, 60, 0.3)';
        toast.style.color = type === 'success' ? 'var(--neon-green)' : 'var(--neon-red)';
        toast.classList.add('show');

        setTimeout(() => {
            toast.classList.remove('show');
        }, 4000);
    }

    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const gamerTag = document.getElementById('gamer-tag').value.trim();
        const email = document.getElementById('email').value.trim();
        const gameSelect = document.getElementById('game-select').value;
        const skillLevel = document.getElementById('skill-level').value;

        if (!gamerTag || !email || !gameSelect || !skillLevel) {
            showToast('⚠ All fields are required, soldier!', 'error');
            return;
        }

        // Simulate registration
        const submitBtn = document.getElementById('form-submit');
        submitBtn.textContent = 'DEPLOYING...';
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.7';

        setTimeout(() => {
            showToast(`✅ Welcome, ${gamerTag}! You're now enlisted in Hawk Eye.`);
            registerForm.reset();
            submitBtn.textContent = '🎯 LOCK IN & DEPLOY';
            submitBtn.disabled = false;
            submitBtn.style.opacity = '1';
        }, 1500);
    });

    // ==========================================
    // INPUT FOCUS GLOW EFFECTS
    // ==========================================
    document.querySelectorAll('.form-group input, .form-group select').forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.style.transform = 'translateX(5px)';
        });
        input.addEventListener('blur', () => {
            input.parentElement.style.transform = 'translateX(0)';
        });
    });

    // ==========================================
    // PARALLAX EFFECT ON HERO
    // ==========================================
    const hero = document.getElementById('hero');
    const heroContent = document.querySelector('.hero-content');

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        if (scrolled < window.innerHeight) {
            const parallaxAmount = scrolled * 0.3;
            heroContent.style.transform = `translateY(${parallaxAmount}px)`;
            heroContent.style.opacity = 1 - (scrolled / window.innerHeight) * 0.8;
        }
    });

    // ==========================================
    // GAME CARD TILT EFFECT (Desktop only)
    // ==========================================
    if (window.innerWidth > 768) {
        gameCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = (y - centerY) / centerY * -5;
                const rotateY = (x - centerX) / centerX * 5;

                card.style.transform = `translateY(-10px) scale(1.02) perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
    }

    // ==========================================
    // ACTIVE NAV LINK HIGHLIGHTER
    // ==========================================
    const sections = document.querySelectorAll('section[id]');
    const allNavLinks = document.querySelectorAll('.nav-links a:not(.nav-cta)');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.pageYOffset >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        allNavLinks.forEach(link => {
            link.style.color = '';
            if (link.getAttribute('href') === '#' + current) {
                link.style.color = '#ff0a3c';
            }
        });
    });

})();
