// Estado
let currentSlide = 0;
let itemsPerView = 3;
let teamPhotoIndex = 0;
const teamPhotos = [
    'assets/her-0.jpg',
    'assets/her-1.jpg',
    'assets/Screenshot_31-3-2026_191048_www.instagram.com.jpeg',
    'assets/Screenshot_31-3-2026_191131_www.instagram.com.jpeg',
    'assets/Screenshot_31-3-2026_19917_www.instagram.com.jpeg',
    'assets/Screenshot_31-3-2026_19952_www.instagram.com.jpeg',
];

// Elementos DOM
const carousel = document.getElementById('carousel');
const carouselWrapper = document.getElementById('carousel-wrapper');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const carouselDots = document.getElementById('carousel-dots');
const teamPhoto = document.getElementById('team-photo');
const whatsappBtn = document.getElementById('whatsapp-btn');

// Función para actualizar itemsPerView basado en ancho de pantalla
function updateItemsPerView() {
    if (window.innerWidth >= 1024) {
        itemsPerView = 3;
    } else if (window.innerWidth >= 768) {
        itemsPerView = 2;
    } else {
        itemsPerView = 1;
    }
    carouselWrapper.style.setProperty('--items-per-view', itemsPerView);
    document.querySelectorAll('.carousel-item').forEach(item => {
        item.style.setProperty('--items-per-view', itemsPerView);
    });
    updateCarousel();
    generateDots();
}

// Función para actualizar el carousel
function updateCarousel() {
    const translateX = -currentSlide * (100 / itemsPerView);
    carousel.style.transform = `translateX(${translateX}%)`;
}

// Función para generar dots
function generateDots() {
    const maxSlide = Math.ceil(4 / itemsPerView) - 1; // 4 cocktails
    carouselDots.innerHTML = '';
    for (let i = 0; i <= maxSlide; i++) {
        const dot = document.createElement('button');
        dot.className = `dot ${i === currentSlide ? 'active' : ''}`;
        dot.addEventListener('click', () => handleDotClick(i));
        carouselDots.appendChild(dot);
    }
}

// Función para cambiar slide
function nextSlide() {
    const maxSlide = Math.ceil(4 / itemsPerView) - 1;
    currentSlide = currentSlide >= maxSlide ? 0 : currentSlide + 1;
    updateCarousel();
    updateDots();
}

function prevSlide() {
    const maxSlide = Math.ceil(4 / itemsPerView) - 1;
    currentSlide = currentSlide <= 0 ? maxSlide : currentSlide - 1;
    updateCarousel();
    updateDots();
}

function handleDotClick(index) {
    currentSlide = index;
    updateCarousel();
    updateDots();
}

function updateDots() {
    const dots = carouselDots.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });
}

// Función para cambiar foto del equipo
function changeTeamPhoto() {
    if (teamPhotos.length <= 1) return;
    let next = teamPhotoIndex;
    while (next === teamPhotoIndex) {
        next = Math.floor(Math.random() * teamPhotos.length);
    }
    teamPhotoIndex = next;
    teamPhoto.src = teamPhotos[teamPhotoIndex];
}

// Función para WhatsApp
function openWhatsApp() {
    const adminWhatsAppPhone = '554598297294';
    const adminWhatsAppMessage = encodeURIComponent('Hola, quiero hacer una reserva para el bar y necesito información.');
    const whatsappUrl = `https://wa.me/${adminWhatsAppPhone}?text=${adminWhatsAppMessage}`;
    window.location.href = whatsappUrl;
}

// Event listeners
prevBtn.addEventListener('click', prevSlide);
nextBtn.addEventListener('click', nextSlide);
whatsappBtn.addEventListener('click', openWhatsApp);

// Inicialización
window.addEventListener('resize', updateItemsPerView);
updateItemsPerView();
generateDots();

// Carousel automático
setInterval(() => {
    nextSlide();
}, 4000);

// Cambio de foto del equipo
setInterval(changeTeamPhoto, 2000);

function iniciarMap() {
    var coord = { lat: -27.5972866, lng: -48.54829, };
    var map = new google.maps.Map(document.getElementById('map'), {
        zoom: 10,
        center: coord
    });
    var marker = new google.maps.Marker({
        position: coord,
        map: map
    });
}