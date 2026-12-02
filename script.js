/**
 * Landing Page - Caderno de Prática Caligrafia
 * Configurações e Interatividades
 */

// ============================================================================
// CONFIGURAÇÃO DOS LINKS DE CHECKOUT (Altere aqui para os seus links reais!)
// ============================================================================
const CHECKOUT_CONFIG = {
  // Links de checkout Cakto
  linkDestros: "https://pay.cakto.com.br/3cob6kx_1394481",
  linkCanhotos: "https://pay.cakto.com.br/hphepnr",
  linkCombo: "https://pay.cakto.com.br/ac639rv",
};

document.addEventListener('DOMContentLoaded', () => {
  // 1. Atualizar links de checkout configurados
  setupCheckoutLinks();

  // 2. Inicializar Cronômetro de Contagem Regressiva
  initCountdownTimer(15 * 60); // 15 minutos

  // 3. Inicializar FAQ Accordion
  initFaqAccordion();

  // 4. Configurar Barra / Pop-up Flutuante de Conversão (PC & Mobile)
  initStickyConversionDock();

  // 5. Atualizar Ano no Rodapé
  const yearElement = document.getElementById('currentYear');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // 6. Inicializar Carrossel de Fotos Reais
  initRealPhotosCarousel();

  // 7. Inicializar Carrossel de Amostra do Material (Pausa/Lightbox)
  initSampleMaterialCarousel();

  // 8. Rolagem Suave para links internos
  setupSmoothScroll();
});

/**
 * Conecta os botões aos links de checkout configurados
 */
function setupCheckoutLinks() {
  const btnDestros = document.querySelector('.pricing-card.featured-pricing-card .btn-checkout');
  const btnCanhotos = document.querySelector('.pricing-card.canhoto-pricing-card .btn-checkout');
  const btnCombo = document.querySelector('.btn-combo');

  if (btnDestros && CHECKOUT_CONFIG.linkDestros) {
    btnDestros.setAttribute('href', CHECKOUT_CONFIG.linkDestros);
  }
  if (btnCanhotos && CHECKOUT_CONFIG.linkCanhotos) {
    btnCanhotos.setAttribute('href', CHECKOUT_CONFIG.linkCanhotos);
  }
  if (btnCombo && CHECKOUT_CONFIG.linkCombo) {
    btnCombo.setAttribute('href', CHECKOUT_CONFIG.linkCombo);
  }
}

/**
 * Cronômetro regressivo psicológico para aumentar conversão
 */
function initCountdownTimer(durationSeconds) {
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');
  if (!minutesEl || !secondsEl) return;

  let timer = durationSeconds;

  const interval = setInterval(() => {
    const minutes = Math.floor(timer / 60);
    const seconds = timer % 60;

    minutesEl.textContent = minutes < 10 ? '0' + minutes : minutes;
    secondsEl.textContent = seconds < 10 ? '0' + seconds : seconds;

    if (--timer < 0) {
      // Reinicia sutilmente para manter a urgência
      timer = durationSeconds;
    }
  }, 1000);
}

/**
 * FAQ com expansão suave tipo sanfona (accordion)
 */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    // Abre o inicial por padrão
    if (item.classList.contains('active')) {
      answer.style.maxHeight = answer.scrollHeight + 'px';
    }

    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Fecha todos os outros
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        const otherAnswer = otherItem.querySelector('.faq-answer');
        if (otherAnswer) {
          otherAnswer.style.maxHeight = null;
        }
      });

      // Se não estava ativo, abre
      if (!isActive) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
}

/**
 * Controla exibição do Dock / Pop-up Flutuante de Conversão (PC & Mobile)
 * Regra: Só surge após o usuário ter visto a seção de ofertas (#ofertas).
 * A partir daí, surge na tela caso ele role para cima ou para baixo (fora das ofertas).
 */
function initStickyConversionDock() {
  const stickyBar = document.getElementById('stickyConversionBar');
  const closeBtn = document.getElementById('closeStickyBar');
  const pricingSection = document.getElementById('ofertas');

  if (!stickyBar || !pricingSection) return;

  let isDismissed = false;
  let hasSeenOffers = false;

  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      isDismissed = true;
      stickyBar.classList.remove('visible');
    });
  }

  window.addEventListener('scroll', () => {
    if (isDismissed) return;

    const pricingRect = pricingSection.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    // Detecta se a seção de ofertas entrou no campo de visão do visitante
    if (pricingRect.top < windowHeight * 0.85 && pricingRect.bottom > 100) {
      hasSeenOffers = true;
    }

    // Só é ativado se o usuário já conheceu e viu a oferta
    if (hasSeenOffers) {
      // Verifica se o usuário está focado dentro da seção de ofertas no momento
      const isCurrentlyViewingOffers = (pricingRect.top <= 120 && pricingRect.bottom >= windowHeight * 0.35);

      if (!isCurrentlyViewingOffers) {
        // Surge na tela caso role pra baixo (depoimentos/FAQ) ou pra cima (dores/conteúdo)!
        stickyBar.classList.add('visible');
      } else {
        // Oculta enquanto está com os cards de preço na tela para não tapar os botões
        stickyBar.classList.remove('visible');
      }
    } else {
      stickyBar.classList.remove('visible');
    }
  });
}

/**
 * Rolagem suave ao clicar em links como "#ofertas"
 */
function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

/**
 * Carrossel Interativo de Provas Sociais com Fotos Reais
 */
function initRealPhotosCarousel() {
  const track = document.getElementById('carouselTrack');
  const slides = document.querySelectorAll('.carousel-slide');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');
  const indicatorsContainer = document.getElementById('carouselIndicators');
  const viewport = document.getElementById('carouselViewport');

  if (!track || slides.length === 0) return;

  let currentIndex = 0;
  let autoplayTimer = null;

  function getVisibleSlidesCount() {
    if (window.innerWidth <= 680) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  }

  function getMaxIndex() {
    const visible = getVisibleSlidesCount();
    return Math.max(0, slides.length - visible);
  }

  function renderIndicators() {
    if (!indicatorsContainer) return;
    indicatorsContainer.innerHTML = '';
    const maxIdx = getMaxIndex();
    for (let i = 0; i <= maxIdx; i++) {
      const dot = document.createElement('button');
      dot.className = 'carousel-dot' + (i === currentIndex ? ' active' : '');
      dot.setAttribute('aria-label', `Ir para foto ${i + 1}`);
      dot.addEventListener('click', () => {
        goToSlide(i);
        restartAutoplay();
      });
      indicatorsContainer.appendChild(dot);
    }
  }

  function updateCarousel() {
    const visible = getVisibleSlidesCount();
    const maxIdx = getMaxIndex();
    if (currentIndex > maxIdx) currentIndex = maxIdx;

    const slideWidthPercent = 100 / visible;
    track.style.transform = `translateX(-${currentIndex * slideWidthPercent}%)`;

    // Atualiza indicadores
    if (indicatorsContainer) {
      const dots = indicatorsContainer.querySelectorAll('.carousel-dot');
      dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentIndex);
      });
    }
  }

  function goToSlide(index) {
    const maxIdx = getMaxIndex();
    if (index < 0) {
      currentIndex = maxIdx;
    } else if (index > maxIdx) {
      currentIndex = 0;
    } else {
      currentIndex = index;
    }
    updateCarousel();
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      goToSlide(currentIndex - 1);
      restartAutoplay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      goToSlide(currentIndex + 1);
      restartAutoplay();
    });
  }

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(() => {
      goToSlide(currentIndex + 1);
    }, 4500);
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }

  function restartAutoplay() {
    stopAutoplay();
    startAutoplay();
  }

  // Pausa ao passar o mouse
  if (viewport) {
    viewport.addEventListener('mouseenter', stopAutoplay);
    viewport.addEventListener('mouseleave', startAutoplay);

    // Suporte a Touch Swipe para smartphone
    let startX = 0;
    let endX = 0;

    viewport.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      stopAutoplay();
    }, { passive: true });

    viewport.addEventListener('touchend', (e) => {
      endX = e.changedTouches[0].clientX;
      const diff = startX - endX;
      if (Math.abs(diff) > 40) {
        if (diff > 0) {
          goToSlide(currentIndex + 1);
        } else {
          goToSlide(currentIndex - 1);
        }
      }
      startAutoplay();
    }, { passive: true });
  }

  // Ajuste responsivo ao redimensionar tela
  window.addEventListener('resize', () => {
    renderIndicators();
    updateCarousel();
  });

  renderIndicators();
  updateCarousel();
  startAutoplay();
}

/**
 * Carrossel Contínuo de Amostra do Material + Lightbox de Visualização
 */
function initSampleMaterialCarousel() {
  const track = document.getElementById('sampleCarouselTrack');
  const lightbox = document.getElementById('sampleLightbox');
  const lightboxImg = document.getElementById('sampleLightboxImg');
  const lightboxTitle = document.getElementById('sampleLightboxTitle');
  const lightboxClose = document.getElementById('sampleLightboxClose');

  if (!track) return;

  const cards = track.querySelectorAll('.sample-card');

  function openLightbox(card) {
    if (!lightbox || !lightboxImg || !lightboxTitle) return;
    const img = card.querySelector('img');
    const mod = card.querySelector('.sample-module');
    const title = card.querySelector('strong');
    if (!img) return;

    lightboxImg.src = img.currentSrc || img.getAttribute('src');
    lightboxImg.alt = img.getAttribute('alt') || 'Amostra do material';
    lightboxTitle.textContent = [mod ? mod.textContent : '', title ? title.textContent : '']
      .filter(Boolean)
      .join(' • ');

    track.classList.add('is-paused');
    lightbox.classList.add('open');
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    track.classList.remove('is-paused');
  }

  cards.forEach(card => {
    card.addEventListener('click', () => openLightbox(card));
  });

  track.addEventListener('touchstart', () => {
    track.classList.add('is-paused');
  }, { passive: true });

  track.addEventListener('touchend', () => {
    if (!lightbox || !lightbox.classList.contains('open')) {
      track.classList.remove('is-paused');
    }
  }, { passive: true });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && lightbox.classList.contains('open')) {
      closeLightbox();
    }
  });
}
