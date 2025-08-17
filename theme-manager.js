/**
 * Gestor de Temas (Theme Manager)
 * 
 * Este módulo maneja:
 * - Cambio entre tema claro y oscuro
 * - Persistencia de preferencias del usuario
 * - Detección automática de preferencias del sistema
 * - Inicialización y configuración de temas
 * - Eventos y callbacks para cambios de tema
 */

// Configuración del gestor de temas
const ThemeManager = {
  // Configuración por defecto
  config: {
    storageKey: 'theme',
    attribute: 'data-theme',
    themes: {
      light: 'light',
      dark: 'dark'
    },
    autoDetect: true,
    transitions: true
  },
  
  // Callbacks para eventos
  callbacks: {
    onChange: [],
    onInit: []
  },
  
  /**
   * Inicializa el gestor de temas
   * @param {Object} options - Opciones de configuración
   */
  init(options = {}) {
    // Mergear configuración
    this.config = { ...this.config, ...options };
    
    // Configurar transiciones si están habilitadas
    if (this.config.transitions) {
      this.enableTransitions();
    }
    
    // Cargar tema inicial
    this.loadInitialTheme();
    
    // Configurar listener para cambios de preferencias del sistema
    if (this.config.autoDetect) {
      this.setupSystemThemeListener();
    }
    
    // Ejecutar callbacks de inicialización
    this.callbacks.onInit.forEach(callback => callback(this.getCurrentTheme()));
    
    console.log('Theme Manager initialized with theme:', this.getCurrentTheme());
  },
  
  /**
   * Obtiene el tema actual
   * @returns {string} Tema actual ('light' o 'dark')
   */
  getCurrentTheme() {
    return document.documentElement.getAttribute(this.config.attribute) || this.config.themes.light;
  },
  
  /**
   * Establece un tema específico
   * @param {string} theme - Tema a establecer ('light' o 'dark')
   * @param {boolean} persist - Si guardar en localStorage (por defecto true)
   */
  setTheme(theme, persist = true) {
    const validTheme = this.isValidTheme(theme) ? theme : this.config.themes.light;
    const previousTheme = this.getCurrentTheme();
    
    // Aplicar tema
    document.documentElement.setAttribute(this.config.attribute, validTheme);
    
    // Persistir si está habilitado
    if (persist) {
      localStorage.setItem(this.config.storageKey, validTheme);
    }
    
    // Actualizar botón de cambio de tema
    this.updateThemeButton();
    
    // Ejecutar callbacks si el tema cambió
    if (previousTheme !== validTheme) {
      this.callbacks.onChange.forEach(callback => callback(validTheme, previousTheme));
    }
    
    console.log(`Theme changed from ${previousTheme} to ${validTheme}`);
  },
  
  /**
   * Alterna entre tema claro y oscuro
   */
  toggleTheme() {
    const current = this.getCurrentTheme();
    const newTheme = current === this.config.themes.dark 
      ? this.config.themes.light 
      : this.config.themes.dark;
    
    this.setTheme(newTheme);
  },
  
  /**
   * Detecta la preferencia del sistema
   * @returns {string} Tema preferido del sistema
   */
  getSystemTheme() {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return this.config.themes.dark;
    }
    return this.config.themes.light;
  },
  
  /**
   * Aplica el tema del sistema
   */
  applySystemTheme() {
    const systemTheme = this.getSystemTheme();
    this.setTheme(systemTheme, false); // No persistir cuando viene del sistema
  },
  
  /**
   * Verifica si un tema es válido
   * @param {string} theme - Tema a verificar
   * @returns {boolean} True si es válido
   */
  isValidTheme(theme) {
    return Object.values(this.config.themes).includes(theme);
  },
  
  /**
   * Carga el tema inicial basado en preferencias guardadas o sistema
   */
  loadInitialTheme() {
    const savedTheme = localStorage.getItem(this.config.storageKey);
    
    if (savedTheme && this.isValidTheme(savedTheme)) {
      // Usar tema guardado
      this.setTheme(savedTheme, false);
    } else if (this.config.autoDetect) {
      // Usar tema del sistema
      this.applySystemTheme();
    } else {
      // Usar tema por defecto
      this.setTheme(this.config.themes.light, false);
    }
  },
  
  /**
   * Configura el listener para cambios en las preferencias del sistema
   */
  setupSystemThemeListener() {
    if (window.matchMedia) {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      
      mediaQuery.addEventListener('change', (e) => {
        // Solo aplicar cambio del sistema si no hay preferencia guardada
        const savedTheme = localStorage.getItem(this.config.storageKey);
        if (!savedTheme) {
          const systemTheme = e.matches ? this.config.themes.dark : this.config.themes.light;
          this.setTheme(systemTheme, false);
        }
      });
    }
  },
  
  /**
   * Habilita transiciones suaves para cambios de tema
   */
  enableTransitions() {
    const style = document.createElement('style');
    style.textContent = `
      *, *::before, *::after {
        transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease !important;
      }
      
      /* Evitar transiciones en elementos específicos */
      .no-transition, .no-transition * {
        transition: none !important;
      }
    `;
    document.head.appendChild(style);
  },
  
  /**
   * Actualiza el botón de cambio de tema
   */
  updateThemeButton() {
    const buttons = document.querySelectorAll('[data-theme-toggle], .theme-toggle, .switch');
    const currentTheme = this.getCurrentTheme();
    const isDark = currentTheme === this.config.themes.dark;
    
    buttons.forEach(button => {
      // Actualizar texto/icono
      if (button.textContent.includes('🌙') || button.textContent.includes('☀️')) {
        button.textContent = isDark ? '☀️ Claro' : '🌙 Oscuro';
      }
      
      // Actualizar atributos ARIA
      button.setAttribute('aria-label', 
        isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro');
      
      // Actualizar clases si existen
      button.classList.toggle('dark-mode', isDark);
      button.classList.toggle('light-mode', !isDark);
    });
  },
  
  /**
   * Registra un callback para cambios de tema
   * @param {Function} callback - Función a ejecutar cuando cambie el tema
   */
  onChange(callback) {
    if (typeof callback === 'function') {
      this.callbacks.onChange.push(callback);
    }
  },
  
  /**
   * Registra un callback para la inicialización
   * @param {Function} callback - Función a ejecutar cuando se inicialice
   */
  onInit(callback) {
    if (typeof callback === 'function') {
      this.callbacks.onInit.push(callback);
    }
  },
  
  /**
   * Elimina un callback
   * @param {string} type - Tipo de callback ('onChange' o 'onInit')
   * @param {Function} callback - Función a eliminar
   */
  removeCallback(type, callback) {
    if (this.callbacks[type]) {
      const index = this.callbacks[type].indexOf(callback);
      if (index > -1) {
        this.callbacks[type].splice(index, 1);
      }
    }
  },
  
  /**
   * Obtiene información sobre el estado actual del tema
   * @returns {Object} Información del tema
   */
  getThemeInfo() {
    const current = this.getCurrentTheme();
    const system = this.getSystemTheme();
    const saved = localStorage.getItem(this.config.storageKey);
    
    return {
      current: current,
      system: system,
      saved: saved,
      isSystemDark: system === this.config.themes.dark,
      isCurrentDark: current === this.config.themes.dark,
      hasCustomPreference: !!saved,
      matchesSystem: current === system
    };
  },
  
  /**
   * Resetea las preferencias del usuario
   */
  reset() {
    localStorage.removeItem(this.config.storageKey);
    this.applySystemTheme();
  }
};

// Funciones globales para compatibilidad con el HTML existente
function toggleTheme() {
  ThemeManager.toggleTheme();
}

function initializeTheme() {
  ThemeManager.init();
}

// Funciones utilitarias adicionales
const ThemeUtils = {
  /**
   * Crea un botón de cambio de tema
   * @param {Object} options - Opciones para el botón
   * @returns {HTMLElement} Elemento del botón
   */
  createThemeButton(options = {}) {
    const defaults = {
      text: '🌙/☀️',
      className: 'theme-toggle',
      ariaLabel: 'Cambiar tema'
    };
    
    const config = { ...defaults, ...options };
    const button = document.createElement('button');
    
    button.textContent = config.text;
    button.className = config.className;
    button.setAttribute('aria-label', config.ariaLabel);
    button.addEventListener('click', () => ThemeManager.toggleTheme());
    
    return button;
  },
  
  /**
   * Aplica un tema temporalmente para vista previa
   * @param {string} theme - Tema a previsualizar
   * @param {number} duration - Duración en ms (por defecto 2000)
   */
  previewTheme(theme, duration = 2000) {
    const original = ThemeManager.getCurrentTheme();
    ThemeManager.setTheme(theme, false);
    
    setTimeout(() => {
      ThemeManager.setTheme(original, false);
    }, duration);
  },
  
  /**
   * Obtiene los colores CSS del tema actual
   * @returns {Object} Objeto con las variables CSS
   */
  getCurrentThemeColors() {
    const computedStyle = getComputedStyle(document.documentElement);
    const themeVars = [
      '--bg', '--text', '--primary', '--primary-hover', 
      '--card', '--border', '--hover-bg', '--code-bg'
    ];
    
    const colors = {};
    themeVars.forEach(varName => {
      colors[varName.substring(2)] = computedStyle.getPropertyValue(varName).trim();
    });
    
    return colors;
  }
};

// Auto-inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
  // Inicializar el gestor de temas
  initializeTheme();
  
  // Configurar callbacks para debugging en desarrollo
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    ThemeManager.onChange((newTheme, oldTheme) => {
      console.log(`Theme changed: ${oldTheme} -> ${newTheme}`);
    });
  }
});

// Exportar para uso en otros módulos si es necesario
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    ThemeManager,
    ThemeUtils,
    toggleTheme,
    initializeTheme
  };
}
