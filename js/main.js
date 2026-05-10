/**
 * ============================================================================
 * SINUCAN - LÓGICA PRINCIPAL DEL SITIO
 * ============================================================================
 */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();        // Manejo de navegación y scroll
  initSlider();        // Slider informativo del Hero
  initTabs();          // Sistema de pestañas de servicios
  initDynamicGallery(); // Galería dinámica de mascotas
  initContactForm();   // Validación y envío de formulario a WhatsApp
  initScrollReveal();  // Animaciones de aparición al hacer scroll
  initSmoothScroll();  // Scroll suave para enlaces internos
  initCart();          // Sistema de carrito de compras
  initBackToTop();     // Botón para volver arriba
  initTips();          // Interacción de la sección de tips
});

function initTips() {
  // Initialization for tips if needed
}

function toggleTip(btn) {
  const card = btn.closest('.tip-card');
  card.classList.toggle('expanded');
  const icon = card.classList.contains('expanded') ? 'up' : 'down';
  const label = card.classList.contains('expanded') ? 'Leer menos' : 'Leer más';
  btn.innerHTML = `${label} <i class="fas fa-chevron-${icon}"></i>`;
}

function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  const answer = item.querySelector('.faq-answer');
  const isOpen = btn.classList.contains('active');
  // Close all
  document.querySelectorAll('.faq-question.active').forEach(q => {
    q.classList.remove('active');
    q.closest('.faq-item').querySelector('.faq-answer').classList.remove('open');
  });
  if (!isOpen) {
    btn.classList.add('active');
    answer.classList.add('open');
  }
}

/**
 * Maneja el comportamiento de la barra de navegación:
 * - Cambio de estilo al hacer scroll.
 * - Menú hamburguesa para dispositivos móviles.
 * - Enlaces activos dinámicos.
 */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-menu');
  const links = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    updateActiveLink();
  });

  toggle.addEventListener('click', () => {
    menu.classList.toggle('active');
    toggle.classList.toggle('active');
  });

  links.forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('active');
      toggle.classList.remove('active');
    });
  });
}

function updateActiveLink() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-link');
  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 120;
    if (window.scrollY >= top) current = section.getAttribute('id');
  });
  links.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) link.classList.add('active');
  });
}

/**
 * Inicializa el slider principal con soporte para navegación por puntos,
 * flechas y reproducción automática optimizada.
 */
function initSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  const contents = document.querySelectorAll('.hero-slide-content');
  const prevBtn = document.querySelector('.hero-nav.prev');
  const nextBtn = document.querySelector('.hero-nav.next');
  
  if (!slides.length) return;
  
  let currentSlide = 0;
  let interval;

  function goToSlide(n) {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    if (contents[currentSlide]) contents[currentSlide].classList.remove('active');
    currentSlide = (n + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
    if (contents[currentSlide]) contents[currentSlide].classList.add('active');
  }

  function startAutoplay() {
    interval = setInterval(() => goToSlide(currentSlide + 1), 5000);
  }

  function resetAutoplay() {
    clearInterval(interval);
    startAutoplay();
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => { goToSlide(i); resetAutoplay(); });
  });

  if (prevBtn) prevBtn.addEventListener('click', () => { goToSlide(currentSlide - 1); resetAutoplay(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { goToSlide(currentSlide + 1); resetAutoplay(); });

  startAutoplay();
}

/**
 * Maneja el sistema de pestañas para las secciones de planes y servicios.
 */
function initTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(target).classList.add('active');
    });
  });
}

// ===== Gallery Lightbox =====
function initGallery() {
  const items = document.querySelectorAll('.gallery-item:not(.video-item)');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = lightbox?.querySelector('img');
  const closeBtn = lightbox?.querySelector('.lightbox-close');

  items.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (lightboxImg && img) {
        lightboxImg.src = img.src;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeLightbox);
  }
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }
}

/**
 * Gestión del formulario de contacto:
 * - Validación de campos obligatorios.
 * - Construcción de mensaje estructurado.
 * - Apertura de WhatsApp con la información del cliente.
 */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    // Basic validation
    let valid = true;
    form.querySelectorAll('[required]').forEach(field => {
      if (!field.value.trim()) {
        field.style.borderColor = '#ff4444';
        valid = false;
      } else {
        field.style.borderColor = '';
      }
    });

    if (!valid) return;

    // Build WhatsApp message with all details
    let msg = `¡Hola Sinucan! 🐾\n\n`;
    msg += `*Nombre:* ${data.name}\n`;
    msg += `*Teléfono:* ${data.phone}\n`;
    msg += `*Dirección:* ${data.address}\n`;
    msg += `*Raza:* ${data.breed}\n`;
    msg += `*Edad:* ${data.age}\n`;
    msg += `*Servicio:* ${data.service || 'No especificado'}\n\n`;
    
    if (data.condition) {
      msg += `*Enfermedades/Condiciones:* ${data.condition}\n\n`;
    }
    
    if (data.message) {
      msg += `*Mensaje Adicional:* ${data.message}`;
    }

    const waURL = `https://wa.me/573045635985?text=${encodeURIComponent(msg)}`;
    
    // Redirect immediately
    window.open(waURL, '_blank');

    // Show success feedback briefly
    form.reset();
    document.querySelector('.form-success').classList.add('show');
    setTimeout(() => {
      document.querySelector('.form-success').classList.remove('show');
    }, 4000);
  });
}

// ===== Scroll Reveal =====
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ===== Smooth Scroll =====
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

// ===== Counter Animation =====
function animateCounters() {
  const counters = document.querySelectorAll('.counter');
  counters.forEach(counter => {
    const target = +counter.dataset.target;
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        counter.textContent = target + '+';
        clearInterval(timer);
      } else {
        counter.textContent = Math.floor(current) + '+';
      }
    }, 16);
  });
}

// Trigger counter when stats section is visible
const statsSection = document.querySelector('.hero-stat-bar');
if (statsSection) {
  const obs = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      animateCounters();
      obs.disconnect();
    }
  }, { threshold: 0.1 });
  obs.observe(statsSection);
}

/**
 * SISTEMA DE CARRITO DE COMPRAS
 * Gestiona la selección de productos de la tienda y la integración con WhatsApp.
 */
let cart = [];

function addToCart(name, price) {
  const existing = cart.find(item => item.name === name);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ name, price, quantity: 1 });
  }
  updateCartUI();
  
  // Show cart sidebar when adding item
  document.getElementById('cartSidebar').classList.add('active');
  document.getElementById('cartOverlay').classList.add('active');
}

function removeFromCart(name) {
  cart = cart.filter(item => item.name !== name);
  updateCartUI();
}

function updateQuantity(name, change) {
  const item = cart.find(item => item.name === name);
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      removeFromCart(name);
    } else {
      updateCartUI();
    }
  }
}

function updateCartUI() {
  const cartBtn = document.getElementById('cartBtn');
  const cartCount = document.getElementById('cartCount');
  const cartItems = document.getElementById('cartItems');
  const cartTotal = document.getElementById('cartTotal');
  
  // Update count
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalItems;
  
  // Toggle button visibility
  if (totalItems > 0) {
    cartBtn.style.display = 'flex';
  } else {
    cartBtn.style.display = 'none';
    document.getElementById('cartSidebar').classList.remove('active');
    document.getElementById('cartOverlay').classList.remove('active');
  }
  
  // Update items HTML
  cartItems.innerHTML = '';
  let total = 0;
  
  if (cart.length === 0) {
    cartItems.innerHTML = '<p style="text-align:center;color:var(--text-muted);margin-top:20px;">Tu carrito está vacío.</p>';
  } else {
    cart.forEach(item => {
      const itemTotal = item.price * item.quantity;
      total += itemTotal;
      
      cartItems.innerHTML += `
        <div class="cart-item">
          <div class="cart-item-info">
            <h4>${item.name}</h4>
            <p>$${item.price.toLocaleString('es-CO')} x ${item.quantity}</p>
          </div>
          <div class="cart-item-actions">
            <div class="quantity-controls">
              <button class="qty-btn" onclick="updateQuantity('${item.name}', -1)"><i class="fas fa-minus"></i></button>
              <span class="qty-display">${item.quantity}</span>
              <button class="qty-btn" onclick="updateQuantity('${item.name}', 1)"><i class="fas fa-plus"></i></button>
            </div>
            <span style="font-weight:600; margin-left: 10px;">$${itemTotal.toLocaleString('es-CO')}</span>
            <button class="remove-btn" onclick="removeFromCart('${item.name}')"><i class="fas fa-trash"></i></button>
          </div>
        </div>
      `;
    });
  }
  
  // Update total
  cartTotal.textContent = total.toLocaleString('es-CO');
}

function initCart() {
  const cartBtn = document.getElementById('cartBtn');
  const closeCart = document.getElementById('closeCart');
  const cartSidebar = document.getElementById('cartSidebar');
  const cartOverlay = document.getElementById('cartOverlay');
  const checkoutBtn = document.getElementById('checkoutBtn');
  
  if (!cartBtn) return;
  
  cartBtn.addEventListener('click', () => {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
  });
  
  closeCart.addEventListener('click', () => {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
  });
  
  cartOverlay.addEventListener('click', () => {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
  });
  
  checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) return;
    
    let msg = '¡Hola Sinucan! 🐾\nMe gustaría hacer el siguiente pedido:\n\n';
    let total = 0;
    
    cart.forEach(item => {
      const itemTotal = item.price * item.quantity;
      total += itemTotal;
      msg += `▪ ${item.quantity}x ${item.name} ($${itemTotal.toLocaleString('es-CO')})\n`;
    });
    
    msg += `\n*Total a pagar: $${total.toLocaleString('es-CO')}*`;
    
    const waURL = `https://wa.me/573045635985?text=${encodeURIComponent(msg)}`;
    window.open(waURL, '_blank');
  });
  
  // Initial UI update
  updateCartUI();
}

// ===== 3-Carousel Gallery =====
const gCarTimers = {};
const gCarData = [[], [], []];
const gCarIndices = [0, 0, 0];

function initDynamicGallery() {
  if (typeof galleryData === 'undefined') return;

  const imageExts = ['.jpg', '.jpeg', '.png', '.webp'];
  const allSlides = [];

  Object.keys(galleryData).forEach(dogName => {
    let files = galleryData[dogName];
    if (!Array.isArray(files)) files = [files];
    files.filter(f => {
      if (typeof f !== 'string' || !f.trim()) return false;
      const ext = f.toLowerCase().slice(f.lastIndexOf('.'));
      return imageExts.includes(ext);
    }).forEach(file => allSlides.push({ dogName, file }));
  });

  if (allSlides.length === 0) return;

  const total = allSlides.length;
  for (let i = 0; i < total; i++) {
    gCarData[0].push(allSlides[i]);
  }

  for (let c = 0; c < 1; c++) {
    const slidesEl = document.getElementById(`gcar-slides-${c}`);
    if (!slidesEl) continue;

    let html = '';
    gCarData[c].forEach((slide, i) => {
      const loading = i < 2 ? 'eager' : 'lazy';
      const imgSrc = `img/${slide.dogName}/${slide.file}`;
      html += `<div class="gcar-slide${i === 0 ? ' active' : ''}">
        <img src="${imgSrc}" alt="${slide.dogName}" loading="${loading}" decoding="async">
      </div>`;
    });
    slidesEl.innerHTML = html;

    updateGCarUI(c);
    startGCarTimer(c);
    startGCarProgress(c);
  }
}

const walkTips = [
  "El paseo diario reduce el estrés y la ansiedad en tu perro, evitando conductas destructivas en casa.",
  "Socializar con otros perros durante las caminatas mejora el equilibrio emocional de tu mascota.",
  "Caminar mantiene las articulaciones sanas y ayuda a controlar el peso ideal de tu peludo.",
  "La exploración olfativa durante el paseo es vital para la salud mental y cognitiva canina.",
  "Un perro ejercitado es un perro feliz; el movimiento estimula la liberación de endorfinas.",
  "Los paseos regulares ayudan a mantener un corazón fuerte y un sistema inmunológico sano."
];

function updateGCarUI(c) {
  const slide = gCarData[c][gCarIndices[c]];
  if (!slide) return;
  const nameEl = document.getElementById(`gcar-name-${c}`);
  if (nameEl) nameEl.textContent = slide.dogName;
  const textEl = document.getElementById(`gcar-text-${c}`);
  if (textEl) {
    const tipIndex = gCarIndices[c] % walkTips.length;
    textEl.textContent = walkTips[tipIndex];
  }
  const counterEl = document.getElementById(`gcar-counter-${c}`);
  if (counterEl) counterEl.textContent = `${gCarIndices[c] + 1} / ${gCarData[c].length}`;
}

window.moveGCarousel = function(c, step) {
  const slides = document.querySelectorAll(`#gcar-slides-${c} .gcar-slide`);
  if (!slides.length) return;
  slides[gCarIndices[c]].classList.remove('active');
  gCarIndices[c] = (gCarIndices[c] + step + slides.length) % slides.length;
  slides[gCarIndices[c]].classList.add('active');
  updateGCarUI(c);
  startGCarTimer(c);
  resetGCarProgress(c);
};

function startGCarTimer(c) {
  if (gCarTimers[c]) clearInterval(gCarTimers[c]);
  gCarTimers[c] = setInterval(() => window.moveGCarousel(c, 1), 3000);
}

function startGCarProgress(c) {
  const bar = document.getElementById(`gcar-bar-${c}`);
  if (!bar) return;
  bar.style.transition = 'none';
  bar.style.width = '0%';
  requestAnimationFrame(() => requestAnimationFrame(() => {
    bar.style.transition = 'width 3s linear';
    bar.style.width = '100%';
  }));
}

function resetGCarProgress(c) {
  const bar = document.getElementById(`gcar-bar-${c}`);
  if (!bar) return;
  bar.style.transition = 'none';
  bar.style.width = '0%';
  requestAnimationFrame(() => requestAnimationFrame(() => {
    bar.style.transition = 'width 3s linear';
    bar.style.width = '100%';
  }));
}

// ===== Back to Top =====
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

