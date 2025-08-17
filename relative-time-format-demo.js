// Demo interactivo para Intl.RelativeTimeFormat
function createRelativeTimeDemo() {
  const container = document.getElementById('relative-time-demo');
  
  container.innerHTML = `
    <div class="demo-container">
      <h3>Demo Interactivo: Intl.RelativeTimeFormat</h3>
      <div class="demo-content">
        <div class="demo-controls">
          <div class="control-group">
            <label for="rtf-locale">Idioma:</label>
            <select id="rtf-locale">
              <option value="es-ES">Español (España)</option>
              <option value="en-US">English (US)</option>
              <option value="en-GB">English (UK)</option>
              <option value="fr-FR">Français (Francia)</option>
              <option value="de-DE">Deutsch (Alemania)</option>
              <option value="it-IT">Italiano (Italia)</option>
              <option value="pt-BR">Português (Brasil)</option>
              <option value="ja-JP">日本語 (Japonés)</option>
              <option value="zh-CN">中文 (Chino)</option>
              <option value="ar-SA">العربية (Árabe)</option>
            </select>
          </div>
          
          <div class="control-group">
            <label for="rtf-numeric">Modo numérico:</label>
            <select id="rtf-numeric">
              <option value="auto">Auto (ayer, mañana)</option>
              <option value="always">Siempre numérico</option>
            </select>
          </div>
          
          <div class="control-group">
            <label for="rtf-style">Estilo:</label>
            <select id="rtf-style">
              <option value="long">Long (completo)</option>
              <option value="short">Short (abreviado)</option>
              <option value="narrow">Narrow (compacto)</option>
            </select>
          </div>
          
          <div class="control-group">
            <label for="rtf-value">Valor:</label>
            <input type="number" id="rtf-value" value="-2" min="-100" max="100" step="1">
            <small>Negativo = pasado, Positivo = futuro</small>
          </div>
          
          <div class="control-group">
            <label for="rtf-unit">Unidad:</label>
            <select id="rtf-unit">
              <option value="second">Segundos</option>
              <option value="minute">Minutos</option>
              <option value="hour">Horas</option>
              <option value="day" selected>Días</option>
              <option value="week">Semanas</option>
              <option value="month">Meses</option>
              <option value="quarter">Trimestres</option>
              <option value="year">Años</option>
            </select>
          </div>
        </div>
        
        <div class="control-group">
          <label>Ejemplos rápidos:</label>
          <div class="example-buttons">
            <button type="button" id="example-yesterday">Ayer</button>
            <button type="button" id="example-tomorrow">Mañana</button>
            <button type="button" id="example-week-ago">Hace 1 semana</button>
            <button type="button" id="example-in-month">En 1 mes</button>
            <button type="button" id="example-minutes-ago">Hace 30 min</button>
            <button type="button" id="example-next-year">Próximo año</button>
          </div>
        </div>
        
        <div class="output">
          <h4>Resultado formateado:</h4>
          <div id="rtf-result" class="result-box"></div>
          
          <h4>Comparación de modos:</h4>
          <div id="rtf-numeric-comparison" class="result-box"></div>
          
          <h4>Comparación de estilos:</h4>
          <div id="rtf-style-comparison" class="result-box"></div>
          
          <h4>Diferentes unidades de tiempo:</h4>
          <div id="rtf-units-comparison" class="result-box"></div>
          
          <h4>Comparación entre idiomas:</h4>
          <div id="rtf-locale-comparison" class="result-box"></div>
          
          <h4>Análisis detallado (formatToParts):</h4>
          <div id="rtf-parts" class="result-box"></div>
          
          <h4>Código generado:</h4>
          <pre id="rtf-code" class="code-output"></pre>
        </div>
      </div>
    </div>
  `;
  
  const localeSelect = container.querySelector('#rtf-locale');
  const numericSelect = container.querySelector('#rtf-numeric');
  const styleSelect = container.querySelector('#rtf-style');
  const valueInput = container.querySelector('#rtf-value');
  const unitSelect = container.querySelector('#rtf-unit');
  const resultDiv = container.querySelector('#rtf-result');
  const numericComparisonDiv = container.querySelector('#rtf-numeric-comparison');
  const styleComparisonDiv = container.querySelector('#rtf-style-comparison');
  const unitsComparisonDiv = container.querySelector('#rtf-units-comparison');
  const localeComparisonDiv = container.querySelector('#rtf-locale-comparison');
  const partsDiv = container.querySelector('#rtf-parts');
  const codeDiv = container.querySelector('#rtf-code');
  
  function updateDemo() {
    const locale = localeSelect.value;
    const numeric = numericSelect.value;
    const style = styleSelect.value;
    const value = parseInt(valueInput.value);
    const unit = unitSelect.value;
    
    if (isNaN(value)) {
      resultDiv.innerHTML = '<em>Ingresa un valor numérico válido.</em>';
      return;
    }
    
    try {
      // Resultado principal
      const rtf = new Intl.RelativeTimeFormat(locale, { numeric, style });
      const formatted = rtf.format(value, unit);
      
      resultDiv.innerHTML = `
        <div class="format-result">
          <strong>Tiempo relativo:</strong><br>
          <span class="formatted-text">"${formatted}"</span>
        </div>
        <div class="format-info">
          <small>Locale: ${locale} | Modo: ${numeric} | Estilo: ${style} | Valor: ${value} ${unit}</small>
        </div>
      `;
      
      // Comparaciones
      showNumericComparison(value, unit, locale, style);
      showStyleComparison(value, unit, locale, numeric);
      showUnitsComparison(value, locale, numeric, style);
      showLocaleComparison(value, unit, numeric, style);
      showPartsAnalysis(value, unit, locale, numeric, style);
      
      // Código generado
      const code = generateRelativeTimeCode(locale, numeric, style, value, unit, formatted);
      codeDiv.textContent = code;
      
    } catch (error) {
      resultDiv.innerHTML = `<span style="color: red;">Error: ${error.message}</span>`;
      numericComparisonDiv.innerHTML = '';
      styleComparisonDiv.innerHTML = '';
      unitsComparisonDiv.innerHTML = '';
      localeComparisonDiv.innerHTML = '';
      partsDiv.innerHTML = '';
      codeDiv.textContent = '';
    }
  }
  
  function showNumericComparison(value, unit, locale, style) {
    const modes = ['auto', 'always'];
    let html = '<div class="comparison-grid">';
    
    modes.forEach(mode => {
      try {
        const rtf = new Intl.RelativeTimeFormat(locale, { numeric: mode, style });
        const result = rtf.format(value, unit);
        html += `
          <div class="comparison-item">
            <strong>${mode}:</strong><br>
            <span class="comparison-result">"${result}"</span>
          </div>
        `;
      } catch (error) {
        html += `
          <div class="comparison-item">
            <strong>${mode}:</strong><br>
            <span style="color: red;">Error</span>
          </div>
        `;
      }
    });
    
    html += '</div>';
    numericComparisonDiv.innerHTML = html;
  }
  
  function showStyleComparison(value, unit, locale, numeric) {
    const styles = ['long', 'short', 'narrow'];
    let html = '<div class="comparison-grid">';
    
    styles.forEach(style => {
      try {
        const rtf = new Intl.RelativeTimeFormat(locale, { numeric, style });
        const result = rtf.format(value, unit);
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
  
  function showUnitsComparison(value, locale, numeric, style) {
    const units = ['second', 'minute', 'hour', 'day', 'week', 'month', 'year'];
    let html = '<div class="comparison-grid units-grid">';
    
    units.forEach(unit => {
      try {
        const rtf = new Intl.RelativeTimeFormat(locale, { numeric, style });
        const result = rtf.format(value, unit);
        html += `
          <div class="comparison-item">
            <strong>${unit}:</strong><br>
            <span class="comparison-result">"${result}"</span>
          </div>
        `;
      } catch (error) {
        html += `
          <div class="comparison-item">
            <strong>${unit}:</strong><br>
            <span style="color: red;">Error</span>
          </div>
        `;
      }
    });
    
    html += '</div>';
    unitsComparisonDiv.innerHTML = html;
  }
  
  function showLocaleComparison(value, unit, numeric, style) {
    const locales = ['es-ES', 'en-US', 'fr-FR', 'de-DE', 'ja-JP'];
    let html = '<div class="comparison-grid">';
    
    locales.forEach(locale => {
      try {
        const rtf = new Intl.RelativeTimeFormat(locale, { numeric, style });
        const result = rtf.format(value, unit);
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
  
  function showPartsAnalysis(value, unit, locale, numeric, style) {
    try {
      const rtf = new Intl.RelativeTimeFormat(locale, { numeric, style });
      const parts = rtf.formatToParts(value, unit);
      
      let html = '<div class="parts-analysis">';
      
      // Mostrar partes visuales
      html += '<div class="parts-visual">';
      parts.forEach((part, index) => {
        const className = part.type === 'integer' ? 'part-element' : 'part-literal';
        html += `<span class="${className}" title="${part.type}: '${part.value}'">${part.value}</span>`;
      });
      html += '</div>';
      
      // Tabla de partes
      html += '<table class="parts-table">';
      html += '<tr><th>Índice</th><th>Tipo</th><th>Valor</th></tr>';
      parts.forEach((part, index) => {
        html += `<tr>
          <td>${index}</td>
          <td><code>${part.type}</code></td>
          <td><code>"${part.value}"</code></td>
        </tr>`;
      });
      html += '</table>';
      
      // Estadísticas
      const integers = parts.filter(part => part.type === 'integer').length;
      const literals = parts.filter(part => part.type === 'literal').length;
      
      html += `
        <div class="parts-stats">
          <strong>Estadísticas:</strong> ${parts.length} partes total 
          (${integers} números, ${literals} literales)
        </div>
      `;
      
      html += '</div>';
      partsDiv.innerHTML = html;
      
    } catch (error) {
      partsDiv.innerHTML = `<span style="color: red;">Error en análisis: ${error.message}</span>`;
    }
  }
  
  function generateRelativeTimeCode(locale, numeric, style, value, unit, formatted) {
    return `// Crear formateador de tiempo relativo
const rtf = new Intl.RelativeTimeFormat('${locale}', {
  numeric: '${numeric}',
  style: '${style}'
});

// Formatear tiempo relativo
const formatted = rtf.format(${value}, '${unit}');
console.log(formatted); // "${formatted}"

// Análisis detallado con formatToParts()
const parts = rtf.formatToParts(${value}, '${unit}');
console.log(parts);
// Array de objetos con { type: 'literal'|'integer', value: 'texto' }

// Ejemplo de uso práctico
function formatTimestamp(timestamp) {
  const rtf = new Intl.RelativeTimeFormat('${locale}', {
    numeric: '${numeric}',
    style: '${style}'
  });
  
  const now = Date.now();
  const diff = timestamp - now;
  const days = Math.round(diff / (1000 * 60 * 60 * 24));
  
  return rtf.format(days, 'day');
}

// Uso con fecha
const yesterday = Date.now() - (24 * 60 * 60 * 1000);
console.log(formatTimestamp(yesterday)); // resultado relativo

// Función inteligente de tiempo relativo
function smartRelativeTime(date) {
  const rtf = new Intl.RelativeTimeFormat('${locale}', { numeric: 'auto' });
  const now = new Date();
  const diffMs = date.getTime() - now.getTime();
  
  const minute = 60 * 1000;
  const hour = 60 * minute;
  const day = 24 * hour;
  const week = 7 * day;
  const month = 30 * day;
  
  if (Math.abs(diffMs) < minute) {
    return rtf.format(Math.round(diffMs / 1000), 'second');
  } else if (Math.abs(diffMs) < hour) {
    return rtf.format(Math.round(diffMs / minute), 'minute');
  } else if (Math.abs(diffMs) < day) {
    return rtf.format(Math.round(diffMs / hour), 'hour');
  } else if (Math.abs(diffMs) < week) {
    return rtf.format(Math.round(diffMs / day), 'day');
  } else if (Math.abs(diffMs) < month) {
    return rtf.format(Math.round(diffMs / week), 'week');
  } else {
    return rtf.format(Math.round(diffMs / month), 'month');
  }
}`;
  }
  
  // Event listeners
  localeSelect.addEventListener('change', updateDemo);
  numericSelect.addEventListener('change', updateDemo);
  styleSelect.addEventListener('change', updateDemo);
  valueInput.addEventListener('input', updateDemo);
  unitSelect.addEventListener('change', updateDemo);
  
  // Botones de ejemplo
  container.querySelector('#example-yesterday').addEventListener('click', () => {
    valueInput.value = '-1';
    unitSelect.value = 'day';
    numericSelect.value = 'auto';
    updateDemo();
  });
  
  container.querySelector('#example-tomorrow').addEventListener('click', () => {
    valueInput.value = '1';
    unitSelect.value = 'day';
    numericSelect.value = 'auto';
    updateDemo();
  });
  
  container.querySelector('#example-week-ago').addEventListener('click', () => {
    valueInput.value = '-1';
    unitSelect.value = 'week';
    numericSelect.value = 'auto';
    updateDemo();
  });
  
  container.querySelector('#example-in-month').addEventListener('click', () => {
    valueInput.value = '1';
    unitSelect.value = 'month';
    numericSelect.value = 'auto';
    updateDemo();
  });
  
  container.querySelector('#example-minutes-ago').addEventListener('click', () => {
    valueInput.value = '-30';
    unitSelect.value = 'minute';
    numericSelect.value = 'auto';
    updateDemo();
  });
  
  container.querySelector('#example-next-year').addEventListener('click', () => {
    valueInput.value = '1';
    unitSelect.value = 'year';
    numericSelect.value = 'auto';
    updateDemo();
  });
  
  // Inicializar
  updateDemo();
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
  createRelativeTimeDemo();
});
