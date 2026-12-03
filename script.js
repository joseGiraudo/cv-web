/* ==========================================================================
   Main Interaction Logic
   ========================================================================== */

// ---- Estado de idioma ----
const SUPPORTED_LANGS = ['es', 'en'];
let currentLang = (() => {
    const saved = localStorage.getItem('lang');
    if (saved && SUPPORTED_LANGS.includes(saved)) return saved;
    const nav = (navigator.language || 'es').slice(0, 2).toLowerCase();
    return SUPPORTED_LANGS.includes(nav) ? nav : 'es';
})();

// Devuelve el texto de un campo que puede ser string o { es, en }
const pick = (field) => {
    if (field && typeof field === 'object' && !Array.isArray(field)) {
        return field[currentLang] ?? field.es ?? '';
    }
    return field;
};

// Devuelve una etiqueta de interfaz traducida
const t = (key) => (uiStrings[currentLang] && uiStrings[currentLang][key]) || key;

// Escapa texto para evitar romper el HTML inyectado
const esc = (str) => String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

// Función para inyectar datos del CV en el HTML
function renderCVData() {
    // ---- Profile ----
    document.getElementById('profile-name').textContent = cvData.profile.name;
    document.getElementById('footer-name').textContent = cvData.profile.name;
    document.getElementById('profile-role').textContent = pick(cvData.profile.role);
    document.getElementById('profile-focus').textContent = pick(cvData.profile.focus);
    document.getElementById('profile-bio').textContent = pick(cvData.profile.bio);

    const monogram = document.getElementById('profile-monogram');
    if (monogram) monogram.textContent = cvData.profile.initials;

    // Contacto en texto (solo impresión): limpiamos el esquema de las URLs
    const printContact = document.getElementById('print-contact');
    if (printContact) {
        const clean = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');
        printContact.innerHTML = `
            <span><i class="fa-solid fa-envelope"></i> ${esc(cvData.profile.email)}</span>
            <span><i class="fa-brands fa-linkedin-in"></i> ${esc(clean(cvData.profile.linkedin))}</span>
            <span><i class="fa-brands fa-github"></i> ${esc(clean(cvData.profile.github))}</span>
        `;
    }

    const linksContainer = document.getElementById('profile-links');
    linksContainer.innerHTML = `
        <a href="mailto:${esc(cvData.profile.email)}" class="hero-link hero-link--accent">
            <i class="fa-solid fa-arrow-right"></i> ${t('btn.contact')}
        </a>
        <a href="${esc(cvData.profile.cvPdf)}" target="_blank" rel="noopener" class="hero-link">
            <i class="fa-solid fa-arrow-down"></i> ${t('btn.downloadCv')}
        </a>
        <a href="${esc(cvData.profile.linkedin)}" target="_blank" rel="noopener" class="hero-link">
            LinkedIn <i class="fa-solid fa-arrow-up-right-from-square"></i>
        </a>
        <a href="${esc(cvData.profile.github)}" target="_blank" rel="noopener" class="hero-link">
            GitHub <i class="fa-solid fa-arrow-up-right-from-square"></i>
        </a>
    `;

    // ---- Skills ----
    const renderTags = (skills, containerId) => {
        const container = document.getElementById(containerId);
        container.innerHTML = skills.map(skill => `<span class="tech-tag">${esc(skill)}</span>`).join('');
    };
    renderTags(cvData.skills.backend, 'skills-backend');
    renderTags(cvData.skills.frontend, 'skills-frontend');

    // ---- Education ----
    const eduContainer = document.getElementById('education-list');
    eduContainer.innerHTML = cvData.education.map(edu => `
        <div class="timeline-item">
            <div class="timeline-dot"></div>
            <div class="timeline-content">
                <div class="timeline-date">${esc(edu.period)}</div>
                <h3 class="timeline-title">${esc(pick(edu.title))}</h3>
                <div class="timeline-subtitle">${esc(edu.institution)}</div>
                <p class="timeline-text">${esc(pick(edu.description))}</p>
            </div>
        </div>
    `).join('');

    // ---- Courses ----
    const coursesContainer = document.getElementById('courses-list');
    coursesContainer.innerHTML = cvData.courses.map(course => `
        <li class="course">
            <span class="course-year">${esc(course.year)}</span>
            <div class="course-info">
                <h4 class="course-title">${esc(pick(course.title))}</h4>
                <span class="course-inst">${esc(course.institution)}</span>
            </div>
        </li>
    `).join('');

    // ---- Languages ----
    const langContainer = document.getElementById('languages-list');
    langContainer.innerHTML = cvData.languages.map(lang => `
        <div class="lang-item">
            <div class="lang-info">
                <span class="lang-name">${esc(pick(lang.name))}</span>
                <span class="lang-level">${esc(pick(lang.level))}</span>
            </div>
            <div class="progress-bar"><div class="progress" style="width: ${Number(lang.percentage)}%;"></div></div>
        </div>
    `).join('');

    // ---- Projects ----
    const projectsContainer = document.getElementById('projects-list');
    if (cvData.projects && cvData.projects.length > 0) {
        projectsContainer.innerHTML = cvData.projects.map((proj, index) => `
            <article class="project">
                <div class="project-info">
                    <div class="project-head">
                        <span class="project-index">${String(index + 1).padStart(2, '0')}</span>
                        <h3 class="project-name">${esc(proj.title)}</h3>
                    </div>
                    <ul class="project-tech">
                        ${(proj.tech || []).map(tech => `<li>${esc(tech)}</li>`).join('')}
                    </ul>
                    <p class="project-desc">${esc(pick(proj.description))}</p>
                    <div class="project-links">
                        ${proj.githubLink ? `<a href="${esc(proj.githubLink)}" target="_blank" rel="noopener" class="project-link"><i class="fa-brands fa-github"></i> ${t('btn.repo')}</a>` : ''}
                        ${proj.demoLink ? `<a href="${esc(proj.demoLink)}" target="_blank" rel="noopener" class="project-link project-link--accent">${t('btn.demo')} <i class="fa-solid fa-arrow-up-right-from-square"></i></a>` : ''}
                    </div>
                </div>
                ${proj.image ? `
                <a class="project-thumb" href="${esc(proj.demoLink || proj.githubLink || '#')}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">
                    <img src="${esc(proj.image)}" alt="${esc(proj.title)}" loading="lazy">
                </a>` : ''}
            </article>
        `).join('');
    }
}

// Aplica las traducciones a los elementos estáticos marcados con data-i18n
function applyStaticI18n() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = t(el.getAttribute('data-i18n'));
    });
}

// Cambia el idioma, re-renderiza y persiste la elección
function setLang(lang) {
    if (!SUPPORTED_LANGS.includes(lang)) return;
    currentLang = lang;
    localStorage.setItem('lang', lang);
    document.documentElement.setAttribute('lang', lang);

    renderCVData();
    applyStaticI18n();

    const toggle = document.getElementById('lang-toggle');
    if (toggle) {
        toggle.textContent = t('lang.toggle');
        toggle.setAttribute('aria-label', t('lang.toggleLabel'));
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // 0. Render inicial con el idioma detectado/guardado
    setLang(currentLang);

    // 1. Toggle de idioma
    const toggle = document.getElementById('lang-toggle');
    if (toggle) {
        toggle.addEventListener('click', () => {
            setLang(currentLang === 'es' ? 'en' : 'es');
        });
    }

    // 2. Año actual en el footer
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // 3. IntersectionObserver para animaciones al hacer scroll
    const animatedElements = document.querySelectorAll('.fade-in, .slide-up');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                if (entry.target.id === 'languages') {
                    animateProgressBars();
                }

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => scrollObserver.observe(el));

    // 4. Animar las barras de progreso de idiomas
    function animateProgressBars() {
        const progressBars = document.querySelectorAll('.progress');
        progressBars.forEach(bar => {
            const targetWidth = bar.style.width;
            bar.style.width = '0%';
            void bar.offsetWidth; // Force reflow
            bar.style.transition = 'width 1s cubic-bezier(0.4, 0, 0.2, 1) 0.3s';
            bar.style.width = targetWidth;
        });
    }

    // 5. Smooth scroll para enlaces internos (navegación)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // 6. Halo de luz que sigue al cursor (suavizado con lerp)
    const glow = document.getElementById('cursor-glow');
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (glow && finePointer && !reduceMotion) {
        let targetX = window.innerWidth / 2;
        let targetY = window.innerHeight * 0.25;
        let currentX = targetX;
        let currentY = targetY;
        let started = false;

        window.addEventListener('pointermove', (e) => {
            targetX = e.clientX;
            targetY = e.clientY;
            if (!started) {
                started = true;
                glow.classList.add('active');
            }
        }, { passive: true });

        const render = () => {
            currentX += (targetX - currentX) * 0.12;
            currentY += (targetY - currentY) * 0.12;
            glow.style.setProperty('--mx', `${currentX}px`);
            glow.style.setProperty('--my', `${currentY}px`);
            requestAnimationFrame(render);
        };
        requestAnimationFrame(render);
    }
});
