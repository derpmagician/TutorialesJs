// ===== DEMO INTERACTIVO PARA LOCALIZACIÓN =====
// Módulo especializado para el análisis de locales y configuración regional

// Utilidades para el demo de localización
class LocaleUtils {
  // Obtener lista de locales comunes con información detallada
  static getCommonLocales() {
    return [
      { code: 'es-ES', name: 'Español (España)', region: 'España', language: 'Español' },
      { code: 'es-MX', name: 'Español (México)', region: 'México', language: 'Español' },
      { code: 'es-AR', name: 'Español (Argentina)', region: 'Argentina', language: 'Español' },
      { code: 'en-US', name: 'English (US)', region: 'Estados Unidos', language: 'Inglés' },
      { code: 'en-GB', name: 'English (UK)', region: 'Reino Unido', language: 'Inglés' },
      { code: 'en-AU', name: 'English (Australia)', region: 'Australia', language: 'Inglés' },
      { code: 'fr-FR', name: 'Français (Francia)', region: 'Francia', language: 'Francés' },
      { code: 'fr-CA', name: 'Français (Canadá)', region: 'Canadá', language: 'Francés' },
      { code: 'de-DE', name: 'Deutsch (Alemania)', region: 'Alemania', language: 'Alemán' },
      { code: 'de-AT', name: 'Deutsch (Austria)', region: 'Austria', language: 'Alemán' },
      { code: 'it-IT', name: 'Italiano (Italia)', region: 'Italia', language: 'Italiano' },
      { code: 'pt-BR', name: 'Português (Brasil)', region: 'Brasil', language: 'Portugués' },
      { code: 'pt-PT', name: 'Português (Portugal)', region: 'Portugal', language: 'Portugués' },
      { code: 'ja-JP', name: '日本語 (Japón)', region: 'Japón', language: 'Japonés' },
      { code: 'ko-KR', name: '한국어 (Corea)', region: 'Corea del Sur', language: 'Coreano' },
      { code: 'zh-CN', name: '中文 (China)', region: 'China', language: 'Chino Simplificado' },
      { code: 'zh-TW', name: '中文 (Taiwán)', region: 'Taiwán', language: 'Chino Tradicional' },
      { code: 'ar-SA', name: 'العربية (Arabia Saudita)', region: 'Arabia Saudita', language: 'Árabe' },
      { code: 'ru-RU', name: 'Русский (Rusia)', region: 'Rusia', language: 'Ruso' },
      { code: 'hi-IN', name: 'हिन्दी (India)', region: 'India', language: 'Hindi' }
    ];
  }

  // Verificar soporte de Intl.Locale
  static hasIntlLocaleSupport() {
    return typeof Intl !== 'undefined' && typeof Intl.Locale === 'function';
  }

  // Obtener información detallada del locale
  static getLocaleInfo(localeCode) {
    const info = {
      code: localeCode,
      isValid: false,
      language: null,
      region: null,
      script: null,
      baseName: null,
      calendar: null,
      numberingSystem: null,
      caseFirst: null,
      hourCycle: null,
      numeric: null,
      error: null
    };

    try {
      if (this.hasIntlLocaleSupport()) {
        const locale = new Intl.Locale(localeCode);
        info.isValid = true;
        info.language = locale.language;
        info.region = locale.region;
        info.script = locale.script;
        info.baseName = locale.baseName;
        info.calendar = locale.calendar;
        info.numberingSystem = locale.numberingSystem;
        info.caseFirst = locale.caseFirst;
        info.hourCycle = locale.hourCycle;
        info.numeric = locale.numeric;
      } else {
        // Fallback básico sin Intl.Locale
        const parts = localeCode.split('-');
        info.language = parts[0];
        info.region = parts[1];
        info.isValid = true;
        info.baseName = localeCode;
      }
    } catch (error) {
      info.error = error.message;
    }

    return info;
  }

  // Obtener información del navegador del usuario
  static getBrowserInfo() {
    const info = {
      userLocales: [],
      preferredLocale: null,
      timeZone: null,
      supportedAPIs: {
        locale: this.hasIntlLocaleSupport(),
        numberFormat: typeof Intl.NumberFormat === 'function',
        dateTimeFormat: typeof Intl.DateTimeFormat === 'function',
        collator: typeof Intl.Collator === 'function',
        pluralRules: typeof Intl.PluralRules === 'function',
        relativeTimeFormat: typeof Intl.RelativeTimeFormat === 'function',
        listFormat: typeof Intl.ListFormat === 'function',
        displayNames: typeof Intl.DisplayNames === 'function',
        segmenter: typeof Intl.Segmenter === 'function'
      }
    };

    try {
      // Obtener locales del navegador
      if (navigator.languages) {
        info.userLocales = Array.from(navigator.languages);
      } else if (navigator.language) {
        info.userLocales = [navigator.language];
      }

      info.preferredLocale = navigator.language || 'en-US';

      // Obtener zona horaria
      if (typeof Intl.DateTimeFormat === 'function') {
        info.timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      }
    } catch (error) {
      console.warn('Error obteniendo información del navegador:', error);
    }

    return info;
  }

  // Generar ejemplos de formateo para un locale específico
  static generateFormatExamples(locale, number, currency, localeMatcher = 'best fit') {
    const examples = {
      number: null,
      currency: null,
      percent: null,
      date: null,
      time: null,
      relative: null,
      list: null,
      error: null
    };

    try {
      // Formateo de número
      const numberFormatter = new Intl.NumberFormat(locale, { localeMatcher });
      examples.number = numberFormatter.format(number);

      // Formateo de moneda
      const currencyFormatter = new Intl.NumberFormat(locale, { 
        style: 'currency', 
        currency: currency,
        localeMatcher 
      });
      examples.currency = currencyFormatter.format(number);

      // Formateo de porcentaje
      const percentFormatter = new Intl.NumberFormat(locale, { 
        style: 'percent',
        localeMatcher 
      });
      examples.percent = percentFormatter.format(number / 100);

      // Formateo de fecha
      const dateFormatter = new Intl.DateTimeFormat(locale, { 
        localeMatcher,
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
      examples.date = dateFormatter.format(new Date());

      // Formateo de hora
      const timeFormatter = new Intl.DateTimeFormat(locale, { 
        localeMatcher,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
      examples.time = timeFormatter.format(new Date());

      // Tiempo relativo (si está disponible)
      if (typeof Intl.RelativeTimeFormat === 'function') {
        const relativeFormatter = new Intl.RelativeTimeFormat(locale, { 
          localeMatcher,
          style: 'long'
        });
        examples.relative = relativeFormatter.format(-2, 'day');
      }

      // Lista (si está disponible)
      if (typeof Intl.ListFormat === 'function') {
        const listFormatter = new Intl.ListFormat(locale, { 
          localeMatcher,
          style: 'long',
          type: 'conjunction'
        });
        examples.list = listFormatter.format(['JavaScript', 'TypeScript', 'React']);
      }

    } catch (error) {
      examples.error = error.message;
    }

    return examples;
  }

  // Analizar diferencias entre locales
  static compareLocales(locales, number, currency) {
    return locales.map(locale => {
      const info = this.getLocaleInfo(locale);
      const examples = this.generateFormatExamples(locale, number, currency);
      
      return {
        locale,
        info,
        examples
      };
    });
  }

  // Validar código de locale
  static isValidLocale(localeCode) {
    try {
      if (this.hasIntlLocaleSupport()) {
        new Intl.Locale(localeCode);
        return true;
      } else {
        // Validación básica
        return /^[a-z]{2}(-[A-Z]{2})?$/.test(localeCode);
      }
    } catch (error) {
      return false;
    }
  }
}

// Demo interactivo para localización
function createLocaleDemo() {
  const demoContainer = document.getElementById('locale-demo');
  if (!demoContainer) return;

  // Crear elementos del demo
  demoContainer.innerHTML = `
    <div class="demo-container">
      <h4>Demo Interactivo: Localización y Configuración Regional</h4>
      <div class="demo-controls">
        <div class="control-group">
          <label for="locale-input">Locale personalizado:</label>
          <input type="text" id="locale-input" value="es-ES" placeholder="ej: es-ES, en-US, fr-FR">
          <small>Formato: idioma-región (ej: es-ES, zh-Hans-CN)</small>
        </div>
        
        <div class="control-group">
          <label for="preset-locale-select">O seleccionar preset:</label>
          <select id="preset-locale-select">
            <option value="">-- Usar locale personalizado --</option>
            <option value="es-ES">Español (España)</option>
            <option value="es-MX">Español (México)</option>
            <option value="es-AR">Español (Argentina)</option>
            <option value="en-US">English (US)</option>
            <option value="en-GB">English (UK)</option>
            <option value="en-AU">English (Australia)</option>
            <option value="fr-FR">Français (Francia)</option>
            <option value="fr-CA">Français (Canadá)</option>
            <option value="de-DE">Deutsch (Alemania)</option>
            <option value="de-AT">Deutsch (Austria)</option>
            <option value="it-IT">Italiano (Italia)</option>
            <option value="pt-BR">Português (Brasil)</option>
            <option value="pt-PT">Português (Portugal)</option>
            <option value="ja-JP">日本語 (Japón)</option>
            <option value="ko-KR">한국어 (Corea)</option>
            <option value="zh-CN">中文 (China)</option>
            <option value="zh-TW">中文 (Taiwán)</option>
            <option value="ar-SA">العربية (Arabia Saudita)</option>
            <option value="ru-RU">Русский (Rusia)</option>
            <option value="hi-IN">हिन्दी (India)</option>
          </select>
        </div>
        
        <div class="control-group">
          <label for="test-number">Número de prueba:</label>
          <input type="text" id="test-number" value="1234567.89" placeholder="Número para formatear">
        </div>
        
        <div class="control-group">
          <label for="test-currency">Moneda de prueba:</label>
          <select id="test-currency">
            <option value="EUR">Euro (EUR)</option>
            <option value="USD">Dólar (USD)</option>
            <option value="JPY">Yen (JPY)</option>
            <option value="GBP">Libra (GBP)</option>
            <option value="CNY">Yuan (CNY)</option>
            <option value="INR">Rupia (INR)</option>
          </select>
        </div>
        
        <div class="control-group">
          <label for="locale-matcher-select">Locale Matcher:</label>
          <select id="locale-matcher-select">
            <option value="best fit">Best Fit (recomendado)</option>
            <option value="lookup">Lookup (estricto)</option>
          </select>
        </div>
      </div>
      
      <div class="demo-result">
        <h5>Información del Locale:</h5>
        <div id="locale-info" class="result-display">Cargando...</div>
        
        <h5>Ejemplos de Formateo:</h5>
        <div id="format-examples" class="result-display">Cargando...</div>
        
        <h5>Navegador del Usuario:</h5>
        <div id="browser-info" class="result-display">Cargando...</div>
        
        <h5>Comparación con otros locales:</h5>
        <div id="locale-comparison" class="result-display">Cargando...</div>
        
        <h5>Soporte de APIs Intl:</h5>
        <div id="api-support" class="result-display">Cargando...</div>
        
        <h5>Código generado:</h5>
        <pre id="generated-locale-code" class="code-display">// Código generado...</pre>
      </div>
    </div>
  `;

  // Referencias a elementos
  const localeInput = document.getElementById('locale-input');
  const presetSelect = document.getElementById('preset-locale-select');
  const testNumberInput = document.getElementById('test-number');
  const testCurrencySelect = document.getElementById('test-currency');
  const localeMatcherSelect = document.getElementById('locale-matcher-select');
  const localeInfoDisplay = document.getElementById('locale-info');
  const formatExamplesDisplay = document.getElementById('format-examples');
  const browserInfoDisplay = document.getElementById('browser-info');
  const localeComparisonDisplay = document.getElementById('locale-comparison');
  const apiSupportDisplay = document.getElementById('api-support');
  const codeDisplay = document.getElementById('generated-locale-code');

  // Función para obtener información del navegador
  function getBrowserInfo() {
    const info = LocaleUtils.getBrowserInfo();
    
    let html = `
      <div class="browser-info">
        <div><strong>Locale preferido:</strong> ${info.preferredLocale}</div>
        <div><strong>Locales disponibles:</strong> ${info.userLocales.join(', ')}</div>
        <div><strong>Zona horaria:</strong> ${info.timeZone || 'No disponible'}</div>
      </div>
    `;
    
    return html;
  }

  // Función para verificar soporte de Intl.Locale
  function hasIntlLocaleSupport() {
    return LocaleUtils.hasIntlLocaleSupport();
  }

  // Función para obtener información del locale
  function getLocaleInfo(locale) {
    const info = LocaleUtils.getLocaleInfo(locale);
    
    if (!info.isValid) {
      return `<div style="color: #dc3545;">❌ Locale inválido: ${info.error || 'Formato no reconocido'}</div>`;
    }

    let html = `
      <div class="locale-info">
        <div><strong>Código:</strong> ${info.code}</div>
        <div><strong>Idioma:</strong> ${info.language}</div>
        <div><strong>Región:</strong> ${info.region || 'No especificada'}</div>
        <div><strong>Script:</strong> ${info.script || 'No especificado'}</div>
        <div><strong>Nombre base:</strong> ${info.baseName}</div>
    `;

    if (hasIntlLocaleSupport()) {
      html += `
        <div><strong>Calendario:</strong> ${info.calendar || 'Por defecto'}</div>
        <div><strong>Sistema numérico:</strong> ${info.numberingSystem || 'Por defecto'}</div>
        <div><strong>Ciclo horario:</strong> ${info.hourCycle || 'Por defecto'}</div>
        <div><strong>Ordenación:</strong> ${info.caseFirst || 'Por defecto'}</div>
        <div><strong>Numérico:</strong> ${info.numeric || 'Por defecto'}</div>
      `;
    } else {
      html += `<div style="color: #856404;">⚠️ Intl.Locale no disponible, información limitada</div>`;
    }

    html += `</div>`;
    return html;
  }

  // Función para formatear ejemplos
  function getFormatExamples(locale, number, currency, localeMatcher) {
    const examples = LocaleUtils.generateFormatExamples(locale, number, currency, localeMatcher);
    
    if (examples.error) {
      return `<div style="color: #dc3545;">❌ Error: ${examples.error}</div>`;
    }

    let html = `
      <div class="format-examples">
        <div><strong>Número:</strong> ${examples.number}</div>
        <div><strong>Moneda:</strong> ${examples.currency}</div>
        <div><strong>Porcentaje:</strong> ${examples.percent}</div>
        <div><strong>Fecha:</strong> ${examples.date}</div>
        <div><strong>Hora:</strong> ${examples.time}</div>
    `;

    if (examples.relative) {
      html += `<div><strong>Tiempo relativo:</strong> ${examples.relative}</div>`;
    }

    if (examples.list) {
      html += `<div><strong>Lista:</strong> ${examples.list}</div>`;
    }

    html += `</div>`;
    return html;
  }

  // Función para mostrar comparación con otros locales
  function showLocaleComparison(currentLocale, number, currency) {
    const compareLocales = ['en-US', 'de-DE', 'ja-JP', 'ar-SA'];
    const comparison = LocaleUtils.compareLocales(
      [currentLocale, ...compareLocales.filter(l => l !== currentLocale)].slice(0, 4), 
      number, 
      currency
    );

    let html = '<div class="locale-comparison">';
    comparison.forEach(item => {
      html += `
        <div class="comparison-item">
          <h6>${item.locale}</h6>
          <div>Número: ${item.examples.number}</div>
          <div>Moneda: ${item.examples.currency}</div>
          <div>Fecha: ${item.examples.date}</div>
        </div>
      `;
    });
    html += '</div>';

    return html;
  }

  // Función para mostrar soporte de APIs
  function showAPISupport() {
    const info = LocaleUtils.getBrowserInfo();
    
    let html = '<div class="api-support">';
    Object.entries(info.supportedAPIs).forEach(([api, supported]) => {
      const status = supported ? '✅' : '❌';
      const apiName = api.charAt(0).toUpperCase() + api.slice(1);
      html += `<div><strong>${apiName}:</strong> ${status} ${supported ? 'Soportado' : 'No disponible'}</div>`;
    });
    html += '</div>';

    return html;
  }

  // Función para actualizar el resultado
  function updateLocaleResult() {
    const locale = presetSelect.value || localeInput.value;
    const number = parseFloat(testNumberInput.value) || 1234567.89;
    const currency = testCurrencySelect.value;
    const localeMatcher = localeMatcherSelect.value;

    if (!locale) {
      localeInfoDisplay.innerHTML = '<div style="color: #dc3545;">❌ Por favor, especifica un locale</div>';
      return;
    }

    // Actualizar información del locale
    localeInfoDisplay.innerHTML = getLocaleInfo(locale);

    // Actualizar ejemplos de formateo
    formatExamplesDisplay.innerHTML = getFormatExamples(locale, number, currency, localeMatcher);

    // Actualizar información del navegador
    browserInfoDisplay.innerHTML = getBrowserInfo();

    // Actualizar comparación
    localeComparisonDisplay.innerHTML = showLocaleComparison(locale, number, currency);

    // Actualizar soporte de APIs
    apiSupportDisplay.innerHTML = showAPISupport();

    // Generar código
    const codeContent = `// Análisis de locale: ${locale}
${hasIntlLocaleSupport() ? `
// Crear objeto Locale
const locale = new Intl.Locale('${locale}');
console.log('Información del locale:', {
  language: locale.language,
  region: locale.region,
  script: locale.script,
  baseName: locale.baseName,
  calendar: locale.calendar,
  numberingSystem: locale.numberingSystem
});
` : `
// Intl.Locale no disponible, usando métodos alternativos
const localeCode = '${locale}';
const [language, region] = localeCode.split('-');
console.log('Información básica:', { language, region });
`}
// Formateo de números
const numberFormatter = new Intl.NumberFormat('${locale}', {
  localeMatcher: '${localeMatcher}'
});
console.log('Número:', numberFormatter.format(${number}));

// Formateo de moneda
const currencyFormatter = new Intl.NumberFormat('${locale}', {
  style: 'currency',
  currency: '${currency}',
  localeMatcher: '${localeMatcher}'
});
console.log('Moneda:', currencyFormatter.format(${number}));

// Formateo de fecha
const dateFormatter = new Intl.DateTimeFormat('${locale}', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  localeMatcher: '${localeMatcher}'
});
console.log('Fecha:', dateFormatter.format(new Date()));

// Información del navegador
console.log('Locales del usuario:', navigator.languages);
console.log('Locale preferido:', navigator.language);

// Verificar soporte de APIs
const apiSupport = {
  Locale: typeof Intl.Locale === 'function',
  NumberFormat: typeof Intl.NumberFormat === 'function',
  DateTimeFormat: typeof Intl.DateTimeFormat === 'function',
  RelativeTimeFormat: typeof Intl.RelativeTimeFormat === 'function',
  ListFormat: typeof Intl.ListFormat === 'function',
  DisplayNames: typeof Intl.DisplayNames === 'function',
  Segmenter: typeof Intl.Segmenter === 'function'
};
console.log('Soporte de APIs:', apiSupport);`;

    codeDisplay.textContent = codeContent;
  }

  // Event listeners
  localeInput.addEventListener('input', updateLocaleResult);
  presetSelect.addEventListener('change', () => {
    if (presetSelect.value) {
      localeInput.value = presetSelect.value;
    }
    updateLocaleResult();
  });
  testNumberInput.addEventListener('input', updateLocaleResult);
  testCurrencySelect.addEventListener('change', updateLocaleResult);
  localeMatcherSelect.addEventListener('change', updateLocaleResult);

  // Inicializar
  updateLocaleResult();
}

// Auto-inicializar cuando se carga el script
if (typeof document !== 'undefined') {
  // Si el DOM ya está listo, inicializar inmediatamente
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createLocaleDemo);
  } else {
    // DOM ya está listo
    createLocaleDemo();
  }
}

// Exportar para uso en otros módulos si es necesario
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    createLocaleDemo,
    LocaleUtils
  };
}
