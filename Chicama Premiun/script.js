// ============================================
// CONFIGURACIÓN DEL CARRUSEL AUTOMÁTICO
// ============================================

class CarouselManager {
    constructor() {
        this.slides = document.querySelectorAll('.carousel-slide');
        this.dots = document.querySelectorAll('.carousel-dot');
        this.currentIndex = 0;
        this.autoPlayInterval = 5000; // 5 segundos
        this.transitionDuration = 800;
        this.init();
    }

    init() {
        // Agregar event listeners a los dots
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => this.goToSlide(index));
        });

        // Iniciar reproducción automática
        this.startAutoPlay();

        // Pausar en hover
        const carouselContainer = document.querySelector('.carousel-container');
        carouselContainer.addEventListener('mouseenter', () => this.stopAutoPlay());
        carouselContainer.addEventListener('mouseleave', () => this.startAutoPlay());
    }

    goToSlide(index) {
        // Remover clase active de todos
        this.slides.forEach(slide => slide.classList.remove('active'));
        this.dots.forEach(dot => dot.classList.remove('active'));

        // Añadir clase active al slide y dot seleccionado
        this.currentIndex = index;
        this.slides[this.currentIndex].classList.add('active');
        this.dots[this.currentIndex].classList.add('active');

        // Reiniciar el auto play
        this.stopAutoPlay();
        this.startAutoPlay();
    }

    nextSlide() {
        this.currentIndex = (this.currentIndex + 1) % this.slides.length;
        this.goToSlide(this.currentIndex);
    }

    startAutoPlay() {
        this.autoPlayTimer = setInterval(() => this.nextSlide(), this.autoPlayInterval);
    }

    stopAutoPlay() {
        clearInterval(this.autoPlayTimer);
    }
}

// Inicializar carrusel cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    new CarouselManager();
});

// ============================================
// MENÚ MÓVIL
// ============================================

const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Cerrar menú cuando se hace clic en un link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// ============================================
// INTEGRACIÓN WHATSAPP
// ============================================

const WHATSAPP_NUMBER = '51914801132'; // Número de WhatsApp en formato internacional
const WHATSAPP_MESSAGE = '¡Hola! Me gustaría obtener más información sobre los servicios de viaje.';

function abrirWhatsApp(paquete = '') {
    let mensaje = WHATSAPP_MESSAGE;
    
    if (paquete) {
        mensaje = `¡Hola! Me interesa el paquete "${paquete}" de Chicama Premium. Me gustaría más información y disponibilidad.`;
    }

    // Codificar el mensaje para URL
    const mensajeCodificado = encodeURIComponent(mensaje);
    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${mensajeCodificado}`;
    
    window.open(whatsappURL, '_blank');
}

// Botones de reserva en navbar y hero
const navReserveBtn = document.getElementById('navReserveBtn');
const heroReserveBtn = document.getElementById('heroReserveBtn');
const finalReserveBtn = document.getElementById('finalReserveBtn');

if (navReserveBtn) {
    navReserveBtn.addEventListener('click', () => abrirWhatsApp());
}

if (heroReserveBtn) {
    heroReserveBtn.addEventListener('click', () => abrirWhatsApp());
}

if (finalReserveBtn) {
    finalReserveBtn.addEventListener('click', () => abrirWhatsApp());
}

// Botones de paquetes específicos
document.querySelectorAll('.btn-paquete').forEach(btn => {
    btn.addEventListener('click', function() {
        const paquete = this.getAttribute('data-paquete');
        abrirWhatsApp(paquete);
    });
});

// ============================================
// SCROLL SUAVE Y EFECTOS
// ============================================

// Detectar scroll para cambiar estilos del navbar
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 8px 24px rgba(0, 116, 217, 0.12)';
    } else {
        navbar.style.boxShadow = '0 2px 8px rgba(0, 116, 217, 0.08)';
    }
});

// ============================================
// ANIMACIONES AL HACER SCROLL (IntersectionObserver)
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar tarjetas de destino
document.querySelectorAll('.destino-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Observar tarjetas de características
document.querySelectorAll('.feature-card.modern').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
    observer.observe(card);
});

// Observar tarjetas de paquetes
document.querySelectorAll('.paquete-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
    observer.observe(card);
});

// ============================================
// EFECTO RIPPLE EN BOTONES
// ============================================

document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        // No aplicar ripple en botones que abren WhatsApp
        if (this.classList.contains('btn-paquete') || 
            this.id === 'navReserveBtn' || 
            this.id === 'heroReserveBtn' || 
            this.id === 'finalReserveBtn' ||
            this.classList.contains('btn-nav')) {
            return;
        }

        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: radial-gradient(circle, rgba(255,255,255,0.5) 0%, transparent 70%);
            border-radius: 50%;
            pointer-events: none;
            left: ${x}px;
            top: ${y}px;
            animation: rippleEffect 0.6s ease-out;
        `;

        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

// Agregar animación CSS dinámicamente
const style = document.createElement('style');
style.textContent = `
    @keyframes rippleEffect {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
`;
document.head.appendChild(style);

// ============================================
// LOGS
// ============================================

console.log('[v0] Landing page Chicama Premium cargada correctamente');
console.log('[v0] Carrusel automático iniciado - Destinos: Puerto Malabrigo y Trujillo');
console.log('[v0] Integración WhatsApp activa - Número: ' + WHATSAPP_NUMBER);
