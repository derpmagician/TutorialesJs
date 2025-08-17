// Demo interactivo para Intl.Locale Analysis
function createLocaleAnalysisDemo() {
  const container = document.getElementById('locale-analysis-demo');
  
  container.innerHTML = `
    <div class="demo-container">
      <h3>Demo Interactivo: Intl.Locale - Análisis de Locales</h3>
      <div class="demo-content">
        <div class="demo-controls">
          <div class="control-group">
            <label for="locale-input">Locale a analizar:</label>
            <input type="text" id="locale-input" value="es-MX" placeholder="ej. es-MX, zh-Hans-CN, ar-SA">
            <small>Introduce un identificador de locale válido</small>
          </div>
          
          <div class="control-group">
            <label>Ejemplos de locales complejos:</label>
            <div class="example-buttons">
              <button type="button" id="example-simple">es</button>
              <button type="button" id="example-region">en-GB</button>
              <button type="button" id="example-script">zh-Hans-CN</button>
              <button type="button" id="example-complex">ar-SA-u-ca-islamic-nu-arab</button>
              <button type="button" id="example-extensions">de-DE-u-co-phonebk-hc-h24</button>
              <button type="button" id="example-custom">ja-JP-u-ca-japanese-nu-fullwide</button>
            </div>
          </div>
        </div>
        
        <div class="output">
          <h4>Análisis del Locale:</h4>
          <div id="locale-analysis" class="result-box"></div>
          
          <h4>Componentes Detallados:</h4>
          <div id="locale-components" class="result-box"></div>
          
          <h4>Transformaciones:</h4>
          <div id="locale-transformations" class="result-box"></div>
          
          <h4>Características Detectadas:</h4>
          <div id="locale-features" class="result-box"></div>
          
          <h4>Ejemplos de Formato:</h4>
          <div id="locale-examples" class="result-box"></div>
          
          <h4>Constructor Dinámico:</h4>
          <div id="locale-builder" class="result-box"></div>
          
          <h4>Verificación de Soporte:</h4>
          <div id="locale-support" class="result-box"></div>
          
          <h4>Código generado:</h4>
          <pre id="locale-code" class="code-output"></pre>
        </div>
      </div>
    </div>
  `;
  
  const localeInput = container.querySelector('#locale-input');
  const analysisDiv = container.querySelector('#locale-analysis');
  const componentsDiv = container.querySelector('#locale-components');
  const transformationsDiv = container.querySelector('#locale-transformations');
  const featuresDiv = container.querySelector('#locale-features');
  const examplesDiv = container.querySelector('#locale-examples');
  const builderDiv = container.querySelector('#locale-builder');
  const supportDiv = container.querySelector('#locale-support');
  const codeDiv = container.querySelector('#locale-code');
  
  function updateDemo() {
    const localeString = localeInput.value.trim();
    
    if (!localeString) {
      analysisDiv.innerHTML = '<em>Introduce un locale para analizar.</em>';
      return;
    }
    
    // Verificar soporte
    if (!supportsIntlLocale()) {
      analysisDiv.innerHTML = '<span style="color: red;">Intl.Locale no está soportado en este navegador.</span>';
      showFallbackAnalysis(localeString);
      return;
    }
    
    try {
      const locale = new Intl.Locale(localeString);
      
      // Análisis principal
      showMainAnalysis(locale, localeString);
      
      // Componentes detallados
      showComponents(locale);
      
      // Transformaciones
      showTransformations(locale);
      
      // Características detectadas
      showFeatures(locale);
      
      // Ejemplos de formato
      showFormatExamples(locale);
      
      // Constructor dinámico
      showBuilder(locale);
      
      // Soporte
      showSupport();
      
      // Código generado
      const code = generateLocaleCode(locale, localeString);
      codeDiv.textContent = code;
      
    } catch (error) {
      analysisDiv.innerHTML = `<span style="color: red;">Error: ${error.message}</span>`;
      showFallbackAnalysis(localeString);
      clearOtherSections();
    }
  }
  
  function showMainAnalysis(locale, originalString) {
    const html = `
      <div class="locale-analysis-main">
        <div class="analysis-item">
          <strong>Locale original:</strong> <code>${originalString}</code>
        </div>
        <div class="analysis-item">
          <strong>Locale normalizado:</strong> <code>${locale.toString()}</code>
        </div>
        <div class="analysis-item">
          <strong>Válido:</strong> <span style="color: green;">✅ Sí</span>
        </div>
        <div class="analysis-item">
          <strong>Idioma base:</strong> <code>${locale.language}</code>
        </div>
        ${locale.script ? `<div class="analysis-item"><strong>Script:</strong> <code>${locale.script}</code></div>` : ''}
        ${locale.region ? `<div class="analysis-item"><strong>Región:</strong> <code>${locale.region}</code></div>` : ''}
      </div>
    `;
    analysisDiv.innerHTML = html;
  }
  
  function showComponents(locale) {
    const components = [
      { name: 'language', value: locale.language, description: 'Idioma principal' },
      { name: 'script', value: locale.script, description: 'Sistema de escritura' },
      { name: 'region', value: locale.region, description: 'País o región' },
      { name: 'calendar', value: locale.calendar, description: 'Tipo de calendario' },
      { name: 'collation', value: locale.collation, description: 'Reglas de ordenación' },
      { name: 'numberingSystem', value: locale.numberingSystem, description: 'Sistema numérico' },
      { name: 'numeric', value: locale.numeric, description: 'Ordenación numérica' },
      { name: 'caseFirst', value: locale.caseFirst, description: 'Precedencia de mayúsculas' },
      { name: 'hourCycle', value: locale.hourCycle, description: 'Ciclo horario' }
    ];
    
    let html = '<table class="components-table">';
    html += '<tr><th>Componente</th><th>Valor</th><th>Descripción</th></tr>';
    
    components.forEach(comp => {
      const value = comp.value !== undefined ? comp.value : '<em>no definido</em>';
      const valueClass = comp.value !== undefined ? 'defined' : 'undefined';
      html += `
        <tr>
          <td><code>${comp.name}</code></td>
          <td class="${valueClass}">${value}</td>
          <td>${comp.description}</td>
        </tr>
      `;
    });
    
    html += '</table>';
    componentsDiv.innerHTML = html;
  }
  
  function showTransformations(locale) {
    try {
      const minimized = locale.minimize();
      const maximized = locale.maximize();
      
      const html = `
        <div class="transformations">
          <div class="transformation-item">
            <strong>Original:</strong> <code>${locale.toString()}</code>
            <div class="transformation-desc">Locale tal como fue introducido</div>
          </div>
          <div class="transformation-item">
            <strong>Minimizado:</strong> <code>${minimized.toString()}</code>
            <div class="transformation-desc">Forma más simple eliminando redundancias</div>
          </div>
          <div class="transformation-item">
            <strong>Maximizado:</strong> <code>${maximized.toString()}</code>
            <div class="transformation-desc">Forma completa con script y región inferidos</div>
          </div>
        </div>
      `;
      transformationsDiv.innerHTML = html;
    } catch (error) {
      transformationsDiv.innerHTML = `<span style="color: red;">Error en transformaciones: ${error.message}</span>`;
    }
  }
  
  function showFeatures(locale) {
    const maximized = locale.maximize();
    
    // Detectar características
    const rtlScripts = ['Arab', 'Hebr', 'Syrc', 'Thaa', 'Mend', 'Nkoo', 'Adlm'];
    const isRTL = rtlScripts.includes(maximized.script);
    
    const complexScriptLanguages = ['ar', 'he', 'th', 'hi', 'bn', 'ta', 'te', 'ml', 'kn'];
    const isComplexScript = complexScriptLanguages.includes(maximized.language);
    
    const noSpaceLanguages = ['zh', 'ja', 'th', 'km', 'lo', 'my'];
    const usesSpaces = !noSpaceLanguages.includes(maximized.language);
    
    const defaultNumberingSystems = {
      'ar': 'arab', 'fa': 'arabext', 'hi': 'deva', 'bn': 'beng',
      'th': 'thai', 'my': 'mymr', 'km': 'khmr'
    };
    const defaultNumSystem = defaultNumberingSystems[maximized.language] || 'latn';
    
    const html = `
      <div class="features-grid">
        <div class="feature-item ${isRTL ? 'feature-true' : 'feature-false'}">
          <strong>Dirección de texto:</strong> ${isRTL ? 'RTL (derecha a izquierda)' : 'LTR (izquierda a derecha)'}
        </div>
        <div class="feature-item ${isComplexScript ? 'feature-true' : 'feature-false'}">
          <strong>Script complejo:</strong> ${isComplexScript ? 'Sí (requiere shaping)' : 'No (script simple)'}
        </div>
        <div class="feature-item ${usesSpaces ? 'feature-true' : 'feature-false'}">
          <strong>Separación de palabras:</strong> ${usesSpaces ? 'Usa espacios' : 'Sin espacios entre palabras'}
        </div>
        <div class="feature-item">
          <strong>Sistema numérico por defecto:</strong> ${defaultNumSystem}
        </div>
        <div class="feature-item">
          <strong>Script principal:</strong> ${maximized.script}
        </div>
        <div class="feature-item">
          <strong>Región inferida:</strong> ${maximized.region || 'No disponible'}
        </div>
      </div>
    `;
    featuresDiv.innerHTML = html;
  }
  
  function showFormatExamples(locale) {
    const localeString = locale.toString();
    
    try {
      // Ejemplos de formato
      const number = new Intl.NumberFormat(localeString).format(1234567.89);
      const percent = new Intl.NumberFormat(localeString, { style: 'percent' }).format(0.75);
      const date = new Intl.DateTimeFormat(localeString).format(new Date());
      const time = new Intl.DateTimeFormat(localeString, { 
        timeStyle: 'medium' 
      }).format(new Date());
      
      // Intentar moneda según la región
      let currency = 'N/A';
      try {
        const currencies = { 
          US: 'USD', GB: 'GBP', DE: 'EUR', FR: 'EUR', ES: 'EUR',
          JP: 'JPY', MX: 'MXN', BR: 'BRL', CN: 'CNY', IN: 'INR',
          SA: 'SAR', AE: 'AED', EG: 'EGP'
        };
        const currencyCode = currencies[locale.maximize().region] || 'USD';
        currency = new Intl.NumberFormat(localeString, { 
          style: 'currency', 
          currency: currencyCode 
        }).format(1234.56);
      } catch (e) {
        currency = 'Error al formatear moneda';
      }
      
      // Lista simple
      let list = 'N/A';
      try {
        list = new Intl.ListFormat(localeString).format(['manzana', 'naranja', 'plátano']);
      } catch (e) {
        list = 'No soportado';
      }
      
      const html = `
        <div class="examples-grid">
          <div class="example-item">
            <strong>Número:</strong> ${number}
          </div>
          <div class="example-item">
            <strong>Porcentaje:</strong> ${percent}
          </div>
          <div class="example-item">
            <strong>Moneda:</strong> ${currency}
          </div>
          <div class="example-item">
            <strong>Fecha:</strong> ${date}
          </div>
          <div class="example-item">
            <strong>Hora:</strong> ${time}
          </div>
          <div class="example-item">
            <strong>Lista:</strong> ${list}
          </div>
        </div>
      `;
      examplesDiv.innerHTML = html;
    } catch (error) {
      examplesDiv.innerHTML = `<span style="color: red;">Error generando ejemplos: ${error.message}</span>`;
    }
  }
  
  function showBuilder(locale) {
    const html = `
      <div class="builder-section">
        <p>Construir variaciones del locale actual:</p>
        <div class="builder-buttons">
          <button type="button" onclick="buildVariation('calendar', 'islamic')">+ Calendario Islámico</button>
          <button type="button" onclick="buildVariation('numberingSystem', 'arab')">+ Números Árabes</button>
          <button type="button" onclick="buildVariation('hourCycle', 'h24')">+ Formato 24h</button>
          <button type="button" onclick="buildVariation('collation', 'phonebk')">+ Ordenación Fonética</button>
        </div>
        <div id="builder-result" class="builder-result"></div>
      </div>
    `;
    builderDiv.innerHTML = html;
    
    // Hacer la función disponible globalmente
    window.buildVariation = (option, value) => {
      try {
        const newLocale = new Intl.Locale(locale.toString(), { [option]: value });
        document.getElementById('builder-result').innerHTML = `
          <div class="variation-result">
            <strong>Nuevo locale:</strong> <code>${newLocale.toString()}</code><br>
            <small>Agregado: ${option} = ${value}</small>
          </div>
        `;
      } catch (error) {
        document.getElementById('builder-result').innerHTML = `
          <span style="color: red;">Error: ${error.message}</span>
        `;
      }
    };
  }
  
  function showSupport() {
    const support = checkIntlLocaleSupport();
    
    let html = '<div class="support-info">';
    if (support.supported) {
      html += '<p><span style="color: green;">✅</span> Intl.Locale está completamente soportado</p>';
      html += '<div class="support-features">';
      html += '<strong>Características disponibles:</strong><br>';
      html += '• Análisis de componentes de locale<br>';
      html += '• Métodos minimize() y maximize()<br>';
      html += '• Extensiones Unicode<br>';
      html += '• Validación de locales';
      html += '</div>';
    } else {
      html += '<p><span style="color: red;">❌</span> Intl.Locale no está soportado</p>';
      html += '<p>Se utilizará análisis básico con fallback</p>';
    }
    html += '</div>';
    
    supportDiv.innerHTML = html;
  }
  
  function showFallbackAnalysis(localeString) {
    const match = localeString.match(/^([a-z]{2,3})(?:-([A-Z][a-z]{3}))?(?:-([A-Z]{2}|[0-9]{3}))?/);
    
    if (match) {
      const html = `
        <div class="fallback-analysis">
          <p><strong>Análisis básico (fallback):</strong></p>
          <div class="analysis-item">Idioma: <code>${match[1]}</code></div>
          ${match[2] ? `<div class="analysis-item">Script: <code>${match[2]}</code></div>` : ''}
          ${match[3] ? `<div class="analysis-item">Región: <code>${match[3]}</code></div>` : ''}
        </div>
      `;
      componentsDiv.innerHTML = html;
    } else {
      componentsDiv.innerHTML = '<span style="color: red;">Formato de locale inválido</span>';
    }
  }
  
  function clearOtherSections() {
    transformationsDiv.innerHTML = '';
    featuresDiv.innerHTML = '';
    examplesDiv.innerHTML = '';
    builderDiv.innerHTML = '';
    codeDiv.textContent = '';
  }
  
  function generateLocaleCode(locale, originalString) {
    return `// Análisis de locale
const locale = new Intl.Locale('${originalString}');

// Componentes básicos
console.log('Idioma:', locale.language);     // "${locale.language}"
console.log('Script:', locale.script);       // ${locale.script ? `"${locale.script}"` : 'undefined'}
console.log('Región:', locale.region);       // ${locale.region ? `"${locale.region}"` : 'undefined'}

// Componentes avanzados
console.log('Calendario:', locale.calendar); // ${locale.calendar ? `"${locale.calendar}"` : 'undefined'}
console.log('Numeración:', locale.numberingSystem); // ${locale.numberingSystem ? `"${locale.numberingSystem}"` : 'undefined'}

// Transformaciones
const minimized = locale.minimize();
const maximized = locale.maximize();

console.log('Original:', locale.toString());    // "${locale.toString()}"
console.log('Minimizado:', minimized.toString()); // "${locale.minimize().toString()}"
console.log('Maximizado:', maximized.toString()); // "${locale.maximize().toString()}"

// Crear variación con opciones
const variation = new Intl.Locale('${locale.language}', {
  region: '${locale.region || 'US'}',
  calendar: 'islamic',
  numberingSystem: 'arab',
  hourCycle: 'h24'
});

console.log('Variación:', variation.toString());

// Función de validación
function validateLocale(localeString) {
  try {
    const locale = new Intl.Locale(localeString);
    return {
      valid: true,
      normalized: locale.toString(),
      components: {
        language: locale.language,
        script: locale.script,
        region: locale.region
      }
    };
  } catch (error) {
    return {
      valid: false,
      error: error.message
    };
  }
}

// Ejemplo de uso
const result = validateLocale('${originalString}');
console.log(result);`;
  }
  
  function supportsIntlLocale() {
    return typeof Intl !== 'undefined' && typeof Intl.Locale !== 'undefined';
  }
  
  function checkIntlLocaleSupport() {
    return {
      supported: supportsIntlLocale(),
      hasMinimize: supportsIntlLocale() && typeof Intl.Locale.prototype.minimize === 'function',
      hasMaximize: supportsIntlLocale() && typeof Intl.Locale.prototype.maximize === 'function'
    };
  }
  
  // Event listeners
  localeInput.addEventListener('input', updateDemo);
  
  // Botones de ejemplo
  container.querySelector('#example-simple').addEventListener('click', () => {
    localeInput.value = 'es';
    updateDemo();
  });
  
  container.querySelector('#example-region').addEventListener('click', () => {
    localeInput.value = 'en-GB';
    updateDemo();
  });
  
  container.querySelector('#example-script').addEventListener('click', () => {
    localeInput.value = 'zh-Hans-CN';
    updateDemo();
  });
  
  container.querySelector('#example-complex').addEventListener('click', () => {
    localeInput.value = 'ar-SA-u-ca-islamic-nu-arab';
    updateDemo();
  });
  
  container.querySelector('#example-extensions').addEventListener('click', () => {
    localeInput.value = 'de-DE-u-co-phonebk-hc-h24';
    updateDemo();
  });
  
  container.querySelector('#example-custom').addEventListener('click', () => {
    localeInput.value = 'ja-JP-u-ca-japanese-nu-fullwide';
    updateDemo();
  });
  
  // Inicializar
  updateDemo();
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('locale-analysis-demo')) {
    createLocaleAnalysisDemo();
  }
});
