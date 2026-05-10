
gsap.registerPlugin(ScrollTrigger);


const cursor = document.getElementById('cursor');
const cursorDot = document.getElementById('cursor-dot');
let mouseX = 0, mouseY = 0;
let posX = 0, posY = 0;
let isHovering = false;

if (cursor && cursorDot && !('ontouchstart' in window)) {
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateCursor() {
        posX += (mouseX - posX) * 0.1;
        posY += (mouseY - posY) * 0.1;
        cursor.style.left = posX + 'px';
        cursor.style.top = posY + 'px';
        cursorDot.style.left = mouseX + 'px';
        cursorDot.style.top = mouseY + 'px';
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    const hoverTargets = document.querySelectorAll('a, button, .video-card, .contact-card, .modal-close, .btn-primary, .btn-outline, .logo');
    hoverTargets.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
            cursorDot.style.opacity = '0';
            isHovering = true;
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
            cursorDot.style.opacity = '1';
            isHovering = false;
        });
    });
}


const videoData = [
    { title: "Blady - Zaufanie", description: "Cut / Color Grading" },
    { title: "DEXX - 1P+X", description: "Cut / Color Grading" },
    { title: "Jimmy* ft. Kosjusz - NIEBO NIE JEST LIMITEM", description: "Co-Director / Cut / Color Grading / VFX" },
    { title: "Antos - Obrażę Cię", description: "Cut / Color Grading" },
    { title: "Blady - Perła", description: "Beat Production / Cut / Color Grading" },
    { title: "Stvs - Pakistan (Unreleased)", description: "Co-Director / Cut / Color Grading / VFX" },
    { title: "Antoś - MAM TO", description: "Co-Director / Cut / Color Grading / VFX / Title Card" },
    { title: "Rydawarrior - NOWE CIOCIE", description: "VHS Camera Operator" },
    { title: "GOBI - Wait now feat. DEXX", description: "Cut" },
    { title: "Zuziula - 2SEXY", description: "Color Grading" },
    { title: "stvs - od dawna (unreleased)", description: "Director / Cut / VFX" },
    { title: "stvs - RELIGIA", description: "Co-Director / Gaffer / Cut" },
    { title: "Gottastral - Box Chevy", description: "Cut" },
    { title: "Jimmy* ft. Bobin - SALDO", description: "Co-Directed / Cut / Color Grade<br>Błąd artysty przy uploadingu, stąd straty w jakości." }
];

const playlist = ["67CTCgzfpjI", "2dk6ZX5sdCE", "1l2W7EtWD3g", "1VtFT6kg_QU", "jOZIGxLnmzQ", "e2AgfLht_pU", "XhTv1uLztMg", "f2WYLQxQZUY", "L1LgiTRN_n0", "l4AhdfbHRKw", "ZNV_I_Ce8Qk", "reARs2O__g8", "SIgZOc7F5ms", "oPLELODfiss"];


const grid = document.getElementById('video-grid');
if (grid) {
    playlist.forEach((videoId, index) => {
        const card = document.createElement('div');
        card.className = 'video-card';
        card.dataset.index = index;
        card.innerHTML = `
            <img src="https://img.youtube.com/vi/${videoId}/maxresdefault.jpg" 
                 onerror="this.src='https://img.youtube.com/vi/${videoId}/mqdefault.jpg'" 
                 alt="${videoData[index]?.title || 'Teledysk'}" 
                 loading="lazy">
            <div class="play-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="5,3 19,12 5,21"/>
                </svg>
            </div>
            <div class="video-title-card">${videoData[index]?.title || ''}</div>
        `;

        card.addEventListener('click', () => openModal(index, videoId));

        gsap.fromTo(card, 
            { opacity: 0, y: 40 },
            {
                opacity: 1, y: 0,
                duration: 0.7,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: card,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                },
                delay: index * 0.03
            }
        );

        grid.appendChild(card);
    });
}


const modal = document.getElementById('video-modal');
const modalThumb = document.getElementById('modal-thumb');
const modalTitle = document.querySelector('.modal-title');
const modalDescription = document.querySelector('.modal-description');
const modalYoutubeBtn = document.querySelector('.modal-youtube-btn');
const modalClose = document.querySelector('.modal-close');
const modalOverlay = document.querySelector('.modal-overlay');

function openModal(index, videoId) {
    if (!modal || !videoData[index]) return;
    modalThumb.src = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
    modalThumb.onerror = () => { modalThumb.src = `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`; };
    modalTitle.textContent = videoData[index].title;
    modalDescription.innerHTML = videoData[index].description;
    modalYoutubeBtn.href = `https://youtube.com/watch?v=${videoId}`;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    if (!modal) return;
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

if (modalClose) modalClose.addEventListener('click', closeModal);
if (modalOverlay) modalOverlay.addEventListener('click', closeModal);
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
        closeModal();
    }
});

const modalPlayOverlay = document.querySelector('.modal-play-overlay');
if (modalPlayOverlay) {
    modalPlayOverlay.addEventListener('click', () => {
        if (modalYoutubeBtn.href) {
            window.open(modalYoutubeBtn.href, '_blank');
        }
    });
}


gsap.fromTo('.title-line', 
    { y: 40, opacity: 1 },
    { y: 0, opacity: 1, duration: 1, stagger: 0.2, delay: 0.3, ease: 'power3.out' }
);
gsap.fromTo('.hero-sub', 
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.8, delay: 1, ease: 'power3.out' }
);
gsap.fromTo('.hero-buttons', 
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.8, delay: 1.2, ease: 'power3.out' }
);


const heroThumbs = [
    "67CTCgzfpjI", "2dk6ZX5sdCE", "1l2W7EtWD3g", "1VtFT6kg_QU", 
    "jOZIGxLnmzQ", "e2AgfLht_pU", "XhTv1uLztMg", "f2WYLQxQZUY",
    "oPLELODfiss", "l4AhdfbHRKw", "ZNV_I_Ce8Qk", "reARs2O__g8", 
    "SIgZOc7F5ms", "L1LgiTRN_n0"
];
const cols = [
    document.getElementById('thumb-col-1'),
    document.getElementById('thumb-col-2'),
    document.getElementById('thumb-col-3')
];
cols.forEach(col => {
    if (col) {
        heroThumbs.forEach((id, i) => {
            const img = document.createElement('img');
            img.src = `https://img.youtube.com/vi/${id}/mqdefault.jpg`;
            img.alt = 'Video thumbnail';
            img.loading = 'lazy';
            if (col.id === 'thumb-col-1' && i % 3 === 0) col.appendChild(img);
            if (col.id === 'thumb-col-2' && i % 3 === 1) col.appendChild(img);
            if (col.id === 'thumb-col-3' && i % 3 === 2) col.appendChild(img);
        });
    }
});

document.querySelector('.watch-btn')?.addEventListener('click', () => {
    document.querySelector('#videos')?.scrollIntoView({ behavior: 'smooth' });
});


const sectionTitles = document.querySelectorAll('.section-title');
sectionTitles.forEach((title, i) => {
    gsap.fromTo(title, 
        { opacity: 0, y: 40 },
        {
            opacity: 1, y: 0,
            duration: 0.8,
            scrollTrigger: {
                trigger: title,
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            delay: i * 0.1
        }
    );
});


const aboutCards = document.querySelectorAll('.about-card');
aboutCards.forEach((card, i) => {
    gsap.fromTo(card, 
        { opacity: 0, y: 40 },
        {
            opacity: 1, y: 0,
            duration: 0.7,
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            delay: i * 0.1
        }
    );
});


const contactCards = document.querySelectorAll('.contact-card');
contactCards.forEach((card, i) => {
    gsap.fromTo(card, 
        { opacity: 0, y: 20 },
        {
            opacity: 1, y: 0,
            duration: 0.5,
            scrollTrigger: {
                trigger: card,
                start: 'top 90%',
                toggleActions: 'play none none none'
            },
            delay: i * 0.08
        }
    );
});


const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
const allNavLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar?.classList.add('scrolled');
    } else {
        navbar?.classList.remove('scrolled');
    }
});

hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks?.classList.toggle('active');
    document.body.style.overflow = navLinks?.classList.contains('active') ? 'hidden' : '';
});

allNavLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger?.classList.remove('active');
        navLinks?.classList.remove('active');
        document.body.style.overflow = '';
    });
});


const bgMusic = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-btn');

if (bgMusic && musicBtn) {
    bgMusic.volume = 0.04;      // glosnosc 
    bgMusic.loop = true;

    let started = false;

    function tryPlay() {
        if (!started) {
            bgMusic.play().then(() => {
                started = true;
                console.log('Muzyka gra w tle');
            }).catch(() => {
                console.log('Kliknij gdziekolwiek, by włączyć muzykę');
            });
        }
    }

   
    document.addEventListener('click', tryPlay, { once: true });

   
    musicBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!started) {
            tryPlay(); 
        }
        bgMusic.muted = !bgMusic.muted;
        musicBtn.classList.toggle('muted');
    });
}

console.log('Marek Walecki | Portfolio gotowe');