// Demo interactivo para Intl.DisplayNames
function createDisplayNamesDemo() {
  const container = document.getElementById('display-names-demo');
  
  container.innerHTML = `
    <div class="demo-container">
      <h3>Demo Interactivo: Intl.DisplayNames</h3>
      <div class="demo-content">
        <div class="demo-controls">
          <div class="control-group">
            <label for="dn-locale">Idioma de visualización:</label>
            <select id="dn-locale">
              <option value="es-ES">Español (España)</option>
              <option value="en-US">English (US)</option>
              <option value="fr-FR">Français (Francia)</option>
              <option value="de-DE">Deutsch (Alemania)</option>
              <option value="it-IT">Italiano (Italia)</option>
              <option value="pt-BR">Português (Brasil)</option>
              <option value="ja-JP">日本語 (Japonés)</option>
              <option value="zh-CN">中文 (Chino)</option>
            </select>
          </div>
          
          <div class="control-group">
            <label for="dn-type">Tipo de nombre:</label>
            <select id="dn-type">
              <option value="language">Language (idiomas)</option>
              <option value="region">Region (países/regiones)</option>
              <option value="currency">Currency (monedas)</option>
              <option value="script">Script (sistemas escritura)</option>
              <option value="calendar">Calendar (calendarios)</option>
              <option value="dateTimeField">DateTime Field (campos fecha)</option>
            </select>
          </div>
          
          <div class="control-group">
            <label for="dn-style">Estilo:</label>
            <select id="dn-style">
              <option value="long">Long (completo)</option>
              <option value="short">Short (abreviado)</option>
              <option value="narrow">Narrow (compacto)</option>
            </select>
          </div>
          
          <div class="control-group">
            <label for="dn-code">Código a traducir:</label>
            <input type="text" id="dn-code" value="en" placeholder="ej. en, US, USD, Latn">
            <small id="dn-code-hint">Código de idioma (ej. en, es, fr)</small>
          </div>
        </div>
        
        <div class="control-group">
          <label>Ejemplos rápidos por tipo:</label>
          <div id="dn-examples" class="example-buttons">
            <!-- Se genera dinámicamente según el tipo seleccionado -->
          </div>
        </div>
        
        <div class="output">
          <h4>Resultado:</h4>
          <div id="dn-result" class="result-box"></div>
          
          <h4>Comparación entre idiomas:</h4>
          <div id="dn-locale-comparison" class="result-box"></div>
          
          <h4>Comparación de estilos:</h4>
          <div id="dn-style-comparison" class="result-box"></div>
          
          <h4>Explorador de códigos comunes:</h4>
          <div id="dn-common-codes" class="result-box"></div>
          
          <h4>Verificación de soporte:</h4>
          <div id="dn-browser-support" class="result-box"></div>
          
          <h4>Código generado:</h4>
          <pre id="dn-code-output" class="code-output"></pre>
        </div>
      </div>
    </div>
  `;
  
  const localeSelect = container.querySelector('#dn-locale');
  const typeSelect = container.querySelector('#dn-type');
  const styleSelect = container.querySelector('#dn-style');
  const codeInput = container.querySelector('#dn-code');
  const codeHint = container.querySelector('#dn-code-hint');
  const examplesDiv = container.querySelector('#dn-examples');
  const resultDiv = container.querySelector('#dn-result');
  const localeComparisonDiv = container.querySelector('#dn-locale-comparison');
  const styleComparisonDiv = container.querySelector('#dn-style-comparison');
  const commonCodesDiv = container.querySelector('#dn-common-codes');
  const browserSupportDiv = container.querySelector('#dn-browser-support');
  const codeOutputDiv = container.querySelector('#dn-code-output');
  
  // Ejemplos por tipo
  const examples = {
    language: {
      codes: ['en', 'es', 'fr', 'de', 'it', 'pt', 'ja', 'zh', 'ar', 'ru'],
      hint: 'Código de idioma (ej. en, es, fr, zh-Hans)',
      defaultCode: 'en'
    },
    region: {
      codes: ['US', 'ES', 'FR', 'DE', 'IT', 'GB', 'MX', 'AR', 'BR', 'JP', 'CN'],
      hint: 'Código de país/región (ej. US, ES, MX, GB)',
      defaultCode: 'US'
    },
    currency: {
      codes: ['USD', 'EUR', 'GBP', 'JPY', 'MXN', 'ARS', 'BRL', 'CAD', 'CNY', 'KRW'],
      hint: 'Código de moneda ISO 4217 (ej. USD, EUR, MXN)',
      defaultCode: 'USD'
    },
    script: {
      codes: ['Latn', 'Cyrl', 'Arab', 'Hans', 'Hant', 'Hira', 'Kana', 'Deva', 'Thai'],
      hint: 'Código de script (ej. Latn, Cyrl, Arab, Hans)',
      defaultCode: 'Latn'
    },
    calendar: {
      codes: ['gregory', 'buddhist', 'chinese', 'islamic', 'hebrew', 'japanese', 'indian'],
      hint: 'Tipo de calendario (ej. gregory, buddhist, islamic)',
      defaultCode: 'gregory'
    },
    dateTimeField: {
      codes: ['year', 'month', 'day', 'hour', 'minute', 'second', 'weekday', 'era'],
      hint: 'Campo de fecha/hora (ej. year, month, day, hour)',
      defaultCode: 'year'
    }
  };
  
  function updateTypeHintAndExamples() {
    const type = typeSelect.value;
    const example = examples[type];
    
    codeHint.textContent = example.hint;
    codeInput.value = example.defaultCode;
    
    // Generar botones de ejemplo
    examplesDiv.innerHTML = '';
    example.codes.forEach(code => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = code;
      button.addEventListener('click', () => {
        codeInput.value = code;
        updateDemo();
      });
      examplesDiv.appendChild(button);
    });
    
    updateDemo();
  }
  
  function updateDemo() {
    const locale = localeSelect.value;
    const type = typeSelect.value;
    const style = styleSelect.value;
    const code = codeInput.value.trim();
    
    if (!code) {
      resultDiv.innerHTML = '<em>Ingresa un código para ver el nombre.</em>';
      return;
    }
    
    // Verificar soporte
    if (!supportsDisplayNames()) {
      resultDiv.innerHTML = '<span style="color: red;">Intl.DisplayNames no está soportado en este navegador.</span>';
      return;
    }
    
    try {
      // Resultado principal
      const displayNames = new Intl.DisplayNames(locale, { type, style });
      const name = displayNames.of(code);
      
      if (name === code) {
        resultDiv.innerHTML = `
          <div class="format-result">
            <strong>Código no reconocido:</strong><br>
            <span class="formatted-text">"${code}" (sin traducción disponible)</span>
          </div>
        `;
      } else {
        resultDiv.innerHTML = `
          <div class="format-result">
            <strong>${code} →</strong><br>
            <span class="formatted-text">"${name}"</span>
          </div>
          <div class="format-info">
            <small>Tipo: ${type} | Estilo: ${style} | Idioma: ${locale}</small>
          </div>
        `;
      }
      
      // Comparaciones
      showLocaleComparison(code, type, style);
      showStyleComparison(code, type, locale);
      showCommonCodes(type, locale, style);
      showBrowserSupport();
      
      // Código generado
      const generatedCode = generateDisplayNamesCode(locale, type, style, code, name);
      codeOutputDiv.textContent = generatedCode;
      
    } catch (error) {
      resultDiv.innerHTML = `<span style="color: red;">Error: ${error.message}</span>`;
      localeComparisonDiv.innerHTML = '';
      styleComparisonDiv.innerHTML = '';
      commonCodesDiv.innerHTML = '';
      codeOutputDiv.textContent = '';
    }
  }
  
  function showLocaleComparison(code, type, style) {
    const locales = ['es-ES', 'en-US', 'fr-FR', 'de-DE', 'ja-JP'];
    let html = '<div class="comparison-grid">';
    
    locales.forEach(locale => {
      try {
        const displayNames = new Intl.DisplayNames(locale, { type, style });
        const result = displayNames.of(code);
        html += `
          <div class="comparison-item">
            <strong>${locale}:</strong><br>
            <span class="comparison-result">"${result}"</span>
          </div>
        `;
      } catch (error) {
        html += `
          <div class="comparison-item">
            <strong>${locale}:</strong><br>
            <span style="color: red;">Error</span>
          </div>
        `;
      }
    });
    
    html += '</div>';
    localeComparisonDiv.innerHTML = html;
  }
  
  function showStyleComparison(code, type, locale) {
    const styles = ['long', 'short', 'narrow'];
    let html = '<div class="comparison-grid">';
    
    styles.forEach(style => {
      try {
        const displayNames = new Intl.DisplayNames(locale, { type, style });
        const result = displayNames.of(code);
        html += `
          <div class="comparison-item">
            <strong>${style}:</strong><br>
            <span class="comparison-result">"${result}"</span>
          </div>
        `;
      } catch (error) {
        html += `
          <div class="comparison-item">
            <strong>${style}:</strong><br>
            <span style="color: red;">Error</span>
          </div>
        `;
      }
    });
    
    html += '</div>';
    styleComparisonDiv.innerHTML = html;
  }
  
  function showCommonCodes(type, locale, style) {
    const example = examples[type];
    let html = '<div class="common-codes-grid">';
    
    example.codes.slice(0, 8).forEach(code => {
      try {
        const displayNames = new Intl.DisplayNames(locale, { type, style });
        const result = displayNames.of(code);
        html += `
          <div class="code-item" onclick="document.getElementById('dn-code').value='${code}'; updateDemo();">
            <strong>${code}</strong><br>
            <span class="code-result">${result}</span>
          </div>
        `;
      } catch (error) {
        html += `
          <div class="code-item">
            <strong>${code}</strong><br>
            <span style="color: red;">Error</span>
          </div>
        `;
      }
    });
    
    html += '</div>';
    commonCodesDiv.innerHTML = html;
  }
  
  function showBrowserSupport() {
    const support = checkDisplayNamesSupport();
    
    let html = '<div class="browser-support">';
    
    if (support.supported) {
      html += '<p><span style="color: green;">✅</span> Intl.DisplayNames está soportado</p>';
      html += '<div class="support-details">';
      html += '<strong>Tipos soportados:</strong> ' + support.supportedTypes.join(', ') + '<br>';
      if (support.unsupportedTypes.length > 0) {
        html += '<strong>Tipos no soportados:</strong> ' + support.unsupportedTypes.join(', ');
      }
      html += '</div>';
    } else {
      html += '<p><span style="color: red;">❌</span> Intl.DisplayNames no está soportado</p>';
    }
    
    html += '</div>';
    browserSupportDiv.innerHTML = html;
  }
  
  function generateDisplayNamesCode(locale, type, style, code, result) {
    return `// Crear DisplayNames para ${type}
const displayNames = new Intl.DisplayNames('${locale}', {
  type: '${type}',
  style: '${style}'
});

// Obtener nombre localizado
const name = displayNames.of('${code}');
console.log(name); // "${result}"

// Ejemplo de uso práctico: Selector de ${type === 'language' ? 'idiomas' : type === 'region' ? 'países' : type === 'currency' ? 'monedas' : 'elementos'}
function create${type.charAt(0).toUpperCase() + type.slice(1)}Selector(codes, locale = '${locale}') {
  const displayNames = new Intl.DisplayNames(locale, { 
    type: '${type}', 
    style: '${style}' 
  });
  
  return codes.map(code => ({
    code: code,
    name: displayNames.of(code)
  })).sort((a, b) => a.name.localeCompare(b.name, locale));
}

// Uso del selector
const codes = ['${examples[type].codes.slice(0, 5).join("', '")}'];
const options = create${type.charAt(0).toUpperCase() + type.slice(1)}Selector(codes);
console.log(options);

// Verificar soporte
function supportsDisplayNames() {
  return typeof Intl !== 'undefined' && 
         typeof Intl.DisplayNames !== 'undefined';
}

// Función con fallback
function getDisplayNameSafely(code, type, locale) {
  if (supportsDisplayNames()) {
    try {
      const dn = new Intl.DisplayNames(locale, { type });
      return dn.of(code);
    } catch (error) {
      return code; // Fallback al código original
    }
  }
  return code; // Fallback si no hay soporte
}`;
  }
  
  // Función auxiliar para verificar soporte
  function supportsDisplayNames() {
    return typeof Intl !== 'undefined' && typeof Intl.DisplayNames !== 'undefined';
  }
  
  function checkDisplayNamesSupport() {
    if (!supportsDisplayNames()) {
      return { supported: false };
    }
    
    const supportedTypes = [];
    const types = ['language', 'region', 'currency', 'script', 'calendar', 'dateTimeField'];
    
    types.forEach(type => {
      try {
        const dn = new Intl.DisplayNames('en-US', { type });
        const testCode = type === 'language' ? 'en' : 
                        type === 'region' ? 'US' : 
                        type === 'currency' ? 'USD' : 
                        type === 'script' ? 'Latn' :
                        type === 'calendar' ? 'gregory' : 'year';
        
        const result = dn.of(testCode);
        if (result && result !== testCode) {
          supportedTypes.push(type);
        }
      } catch (error) {
        // Tipo no soportado
      }
    });
    
    return {
      supported: true,
      supportedTypes,
      unsupportedTypes: types.filter(type => !supportedTypes.includes(type))
    };
  }
  
  // Event listeners
  localeSelect.addEventListener('change', updateDemo);
  typeSelect.addEventListener('change', updateTypeHintAndExamples);
  styleSelect.addEventListener('change', updateDemo);
  codeInput.addEventListener('input', updateDemo);
  
  // Hacer updateDemo disponible globalmente para los clics
  window.updateDemo = updateDemo;
  
  // Inicializar
  updateTypeHintAndExamples();
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
  createDisplayNamesDemo();
});
