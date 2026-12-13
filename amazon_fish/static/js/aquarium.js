const API = {
    fish: '/api/fishes/',
    bg:   '/api/backgrounds/'
};

const aquarium  = document.getElementById('aquarium');
const bgSelect  = document.getElementById('bg-select');
const modal     = document.getElementById('fish-modal');
const modalImg  = document.getElementById('modal-img');
const modalName = document.getElementById('modal-name');
const modalLatin = document.getElementById('modal-latin');
const modalHabitat = document.getElementById('modal-habitat');
const modalDescription = document.getElementById('modal-description');
const modalClose = document.querySelector('.modal-close');

let fishes = [];
let backgrounds = [];

/* ═══════════════════════════════════════
   ЗАГРУЗКА ФОНОВ
   ═══════════════════════════════════════ */
async function loadBackgrounds() {
    const res = await fetch(API.bg);
    backgrounds = await res.json();
    bgSelect.innerHTML =
        '<option value="">-- Фон по умолчанию --</option>' +
        backgrounds.map(b =>
            `<option value="${b.id}"
                     data-css="${b.css_color || ''}"
                     data-img="${b.image || ''}">
                ${b.name}
             </option>`
        ).join('');
    bgSelect.onchange = applyBackground;
}

function applyBackground() {
    const opt = bgSelect.selectedOptions[0];
    if (!opt || !opt.value) {
        aquarium.style.background =
            'linear-gradient(180deg, #1e4d6b 0%, #0a2540 100%)';
        return;
    }
    const css = opt.dataset.css;
    const img = opt.dataset.img;
    if (img) {
        aquarium.style.background = `url(${img}) center/cover no-repeat`;
    } else if (css) {
        aquarium.style.background = css;
    }
}

/* ═══════════════════════════════════════
   ЗАГРУЗКА РЫБ
   ═══════════════════════════════════════ */
async function loadFishes() {
    const res = await fetch(API.fish);
    fishes = await res.json();
    renderAquarium();
}

function renderAquarium() {
    aquarium.innerHTML = '';
    fishes
        .filter(f => f.is_active)
        .forEach(f => {
            const el = document.createElement('div');
            el.className = 'fish';
            el.style.width = f.size + 'px';
            el.style.left  = f.x + '%';
            el.style.top   = f.y + '%';
            el.innerHTML   = `<img src="${f.image}" alt="${f.name}" title="Нажмите — узнать о ${f.name}">`;
            el.dataset.id  = f.id;
            el.dataset.dir = f.direction;
            aquarium.appendChild(el);
            animateFish(el, f);

            el.addEventListener('click', () => openModal(f));
        });
}

/* ═══════════════════════════════════════
   АНИМАЦИЯ С СИНУСОИДАЛЬНОЙ ТРАЕКТОРИЕЙ
   ═══════════════════════════════════════ */
function animateFish(el, data) {
    let x   = data.x;
    let dir = data.direction;
    const speed       = data.speed * 0.05;
    const amplitude   = data.amplitude || 10;   // амплитуда колебаний Y (%)
    const waveSpeed   = data.wave_speed || 1.0; // частота волны
    const centerY     = data.y;                 // центр траектории по Y (%)
    let time = Math.random() * Math.PI * 2;     // случайная фаза для каждой рыбы

    setInterval(() => {
        // Горизонтальное движение
        x += speed * dir;
        if (x > 95) { x = 95; dir = -1; el.style.transform = 'scaleX(-1)'; }
        if (x < 0)  { x = 0;  dir =  1; el.style.transform = 'scaleX(1)';  }

        // Вертикальное движение (синусоида)
        time += 0.02 * waveSpeed;
        const yOffset = Math.sin(time) * amplitude;
        const currentY = centerY + yOffset;

        el.style.left = x + '%';
        el.style.top  = currentY + '%';
        el.dataset.dir = dir;
    }, 50);
}

/* ═══════════════════════════════════════
   МОДАЛЬНОЕ ОКНО
   ═══════════════════════════════════════ */
function openModal(fish) {
    modalImg.src             = fish.image;
    modalName.textContent    = fish.name;
    modalLatin.textContent   = fish.latin_name || '';
    modalHabitat.textContent = fish.habitat || '';
    modalDescription.textContent = fish.description || '';
    modal.classList.add('active');
}

function closeModal() {
    modal.classList.remove('active');
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

/* ═══════════════════════════════════════
   ЗАПУСК
   ═══════════════════════════════════════ */
loadBackgrounds();
loadFishes();
