/**
 * Funcionalidad de la Tabla de Contenidos
 * 
 * Este módulo maneja:
 * - Toggle responsivo de la tabla de contenidos con deslizamiento lateral
 * - Seguimiento del scroll y resaltado de secciones activas
 * - Navegación suave entre secciones
 * - Barra de progreso de lectura
 * - Indicador de sección actual
 */

// Funcionalidad principal de la tabla de contenidos
function initializeTableOfContents() {
  const tocToggle = document.querySelector('.toc-toggle');
  const tocContainer = document.querySelector('.table-of-contents');
  const progressBar = document.querySelector('.progress-fill');
  const tocLinks = document.querySelectorAll('.toc-content a');
  const currentSectionSpan = document.getElementById('current-section');
  
  // Estado de la tabla de contenidos (inicialmente visible)
  let isHidden = false;
  
  // Toggle de la tabla de contenidos
  if (tocToggle && tocContainer) {
    // Configurar texto inicial del botón
    function updateToggleButton() {
      if (isHidden) {
        tocToggle.innerHTML = '📋'; // Icono de contenidos
        tocToggle.setAttribute('aria-label', 'Mostrar tabla de contenidos');
        tocToggle.classList.add('toc-hidden');
        console.log('Button set to show mode'); // Debug
      } else {
        tocToggle.innerHTML = '✕'; // Icono de cerrar
        tocToggle.setAttribute('aria-label', 'Ocultar tabla de contenidos');
        tocToggle.classList.remove('toc-hidden');
        console.log('Button set to hide mode'); // Debug
      }
    }
    
    // Inicializar estado (TOC visible por defecto)
    tocContainer.classList.remove('hidden');
    document.body.classList.remove('toc-hidden');
    updateToggleButton();
    
    // Manejar click del toggle
    tocToggle.addEventListener('click', (e) => {
      e.preventDefault();
      
      isHidden = !isHidden;
      console.log('Toggle clicked, isHidden:', isHidden); // Debug
      
      if (isHidden) {
        // Ocultar tabla de contenidos
        tocContainer.classList.add('hidden');
        document.body.classList.add('toc-hidden');
      } else {
        // Mostrar tabla de contenidos
        tocContainer.classList.remove('hidden');
        document.body.classList.remove('toc-hidden');
      }
      
      updateToggleButton();
    });
  }
  
  // Seguimiento del scroll y resaltado de secciones
  const sections = document.querySelectorAll('section[id]');
  const sectionIds = Array.from(sections).map(section => section.id);
  
  function updateActiveSection() {
    const scrollPosition = window.scrollY + window.innerHeight / 3;
    const documentHeight = document.documentElement.scrollHeight;
    const windowHeight = window.innerHeight;
    
    // Actualizar barra de progreso
    if (progressBar) {
      const progress = (window.scrollY / (documentHeight - windowHeight)) * 100;
      progressBar.style.width = Math.min(Math.max(progress, 0), 100) + '%';
    }
    
    // Encontrar la sección activa
    let activeSection = '';
    let activeSectionTitle = 'Introducción';
    
    for (let i = sections.length - 1; i >= 0; i--) {
      const section = sections[i];
      const sectionTop = section.offsetTop;
      if (scrollPosition >= sectionTop) {
        activeSection = section.id;
        // Obtener el título de la sección
        const heading = section.querySelector('h2');
        if (heading) {
          activeSectionTitle = heading.textContent.replace(/^\d+\.\s*/, ''); // Remover numeración
        }
        break;
      }
    }
    
    // Actualizar indicador de sección actual
    if (currentSectionSpan) {
      currentSectionSpan.textContent = activeSectionTitle;
    }
    
    // Actualizar enlaces de la tabla de contenidos
    tocLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        const targetId = href.substring(1);
        if (targetId === activeSection) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      }
    });
  }
  
  // Scroll suave para los enlaces de la tabla de contenidos
  tocLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        const targetId = href.substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
          
          // Opcional: cerrar la tabla de contenidos en móviles después de navegar
          if (window.innerWidth <= 480) {
            isHidden = true;
            tocContainer.classList.add('hidden');
            updateToggleButton();
          }
        }
      }
    });
  });
  
  // Escuchar eventos de scroll con throttling
  let ticking = false;
  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(() => {
        updateActiveSection();
        ticking = false;
      });
      ticking = true;
    }
  }
  
  window.addEventListener('scroll', onScroll);
  
  // Inicializar estado
  updateActiveSection();
}

// Funciones utilitarias para la tabla de contenidos
const TableOfContentsUtils = {
  
  /**
   * Calcula el progreso de lectura basado en la posición del scroll
   * @returns {number} Porcentaje de progreso (0-100)
   */
  calculateReadingProgress() {
    const documentHeight = document.documentElement.scrollHeight;
    const windowHeight = window.innerHeight;
    const scrollPosition = window.scrollY;
    
    const maxScroll = documentHeight - windowHeight;
    const progress = maxScroll > 0 ? (scrollPosition / maxScroll) * 100 : 0;
    
    return Math.min(Math.max(progress, 0), 100);
  },
  
  /**
   * Encuentra la sección más cercana al viewport actual
   * @returns {Object} Información de la sección activa
   */
  getCurrentSection() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.scrollY + window.innerHeight / 3;
    
    let activeSection = null;
    
    for (let i = sections.length - 1; i >= 0; i--) {
      const section = sections[i];
      const sectionTop = section.offsetTop;
      
      if (scrollPosition >= sectionTop) {
        const heading = section.querySelector('h2');
        activeSection = {
          element: section,
          id: section.id,
          title: heading ? heading.textContent : 'Sin título',
          cleanTitle: heading ? heading.textContent.replace(/^\d+\.\s*/, '') : 'Sin título'
        };
        break;
      }
    }
    
    return activeSection || {
      id: 'introduccion-intl',
      title: 'Introducción',
      cleanTitle: 'Introducción'
    };
  }
};

// Auto-inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
  // Solo inicializar si existe la tabla de contenidos
  if (document.querySelector('.table-of-contents')) {
    initializeTableOfContents();
  }
});
