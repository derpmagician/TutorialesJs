// Demo interactivo para Intl.DurationFormat (Polyfill)
function createDurationFormatDemo() {
  const container = document.getElementById('duration-format-demo');
  
  container.innerHTML = `
    <div class="demo-container">
      <h3>Demo Interactivo: Intl.DurationFormat (Polyfill)</h3>
      <div class="demo-content">
        <div class="demo-controls">
          <div class="control-group">
            <label>Configurar Duración:</label>
            <div class="duration-inputs">
              <div class="input-group">
                <label for="years-input">Años:</label>
                <input type="number" id="years-input" min="0" max="100" value="0">
              </div>
              <div class="input-group">
                <label for="months-input">Meses:</label>
                <input type="number" id="months-input" min="0" max="11" value="0">
              </div>
              <div class="input-group">
                <label for="days-input">Días:</label>
                <input type="number" id="days-input" min="0" max="365" value="1">
              </div>
              <div class="input-group">
                <label for="hours-input">Horas:</label>
                <input type="number" id="hours-input" min="0" max="23" value="2">
              </div>
              <div class="input-group">
                <label for="minutes-input">Minutos:</label>
                <input type="number" id="minutes-input" min="0" max="59" value="30">
              </div>
              <div class="input-group">
                <label for="seconds-input">Segundos:</label>
                <input type="number" id="seconds-input" min="0" max="59" value="45" step="0.1">
              </div>
            </div>
          </div>
          
          <div class="control-group">
            <label>Ejemplos rápidos:</label>
            <div class="example-buttons">
              <button type="button" id="example-video">Video (2:30)</button>
              <button type="button" id="example-meeting">Reunión (1h 30m)</button>
              <button type="button" id="example-workout">Entrenamiento (45m)</button>
              <button type="button" id="example-break">Descanso (15m)</button>
              <button type="button" id="example-project">Proyecto (2d 4h)</button>
              <button type="button" id="example-long">Largo (1a 2m 3d)</button>
            </div>
          </div>
          
          <div class="control-row">
            <div class="control-group">
              <label for="duration-locale">Idioma:</label>
              <select id="duration-locale">
                <option value="es">Español</option>
                <option value="en">English</option>
                <option value="fr">Français</option>
                <option value="de">Deutsch</option>
                <option value="ja">日本語</option>
                <option value="ar">العربية</option>
              </select>
            </div>
            
            <div class="control-group">
              <label for="duration-style">Estilo:</label>
              <select id="duration-style">
                <option value="long">Largo (completo)</option>
                <option value="short">Corto (abreviado)</option>
                <option value="narrow">Estrecho (mínimo)</option>
                <option value="digital">Digital (00:00:00)</option>
              </select>
            </div>
          </div>
        </div>
        
        <div class="output">
          <h4>Resultado del Formateo:</h4>
          <div id="duration-result" class="result-box main-result"></div>
          
          <h4>Comparación de Estilos:</h4>
          <div id="duration-styles" class="result-box"></div>
          
          <h4>Múltiples Idiomas:</h4>
          <div id="duration-locales" class="result-box"></div>
          
          <h4>Casos de Uso Prácticos:</h4>
          <div id="duration-use-cases" class="result-box"></div>
          
          <h4>Estado de Soporte:</h4>
          <div id="duration-support" class="result-box"></div>
          
          <h4>Código generado:</h4>
          <pre id="duration-code" class="code-output"></pre>
        </div>
      </div>
    </div>
  `;
  
  const yearsInput = container.querySelector('#years-input');
  const monthsInput = container.querySelector('#months-input');
  const daysInput = container.querySelector('#days-input');
  const hoursInput = container.querySelector('#hours-input');
  const minutesInput = container.querySelector('#minutes-input');
  const secondsInput = container.querySelector('#seconds-input');
  const localeSelect = container.querySelector('#duration-locale');
  const styleSelect = container.querySelector('#duration-style');
  
  const resultDiv = container.querySelector('#duration-result');
  const stylesDiv = container.querySelector('#duration-styles');
  const localesDiv = container.querySelector('#duration-locales');
  const useCasesDiv = container.querySelector('#duration-use-cases');
  const supportDiv = container.querySelector('#duration-support');
  const codeDiv = container.querySelector('#duration-code');
  
  function updateDemo() {
    const duration = {
      years: parseInt(yearsInput.value) || 0,
      months: parseInt(monthsInput.value) || 0,
      days: parseInt(daysInput.value) || 0,
      hours: parseInt(hoursInput.value) || 0,
      minutes: parseInt(minutesInput.value) || 0,
      seconds: parseFloat(secondsInput.value) || 0
    };
    
    const locale = localeSelect.value;
    const style = styleSelect.value;
    
    // Verificar si hay algún valor
    const hasValues = Object.values(duration).some(val => val > 0);
    if (!hasValues) {
      resultDiv.innerHTML = '<em>Configura una duración para ver el resultado.</em>';
      return;
    }
    
    // Resultado principal
    showMainResult(duration, locale, style);
    
    // Comparación de estilos
    showStyleComparison(duration, locale);
    
    // Múltiples idiomas
    showLocaleComparison(duration, style);
    
    // Casos de uso
    showUseCases(duration);
    
    // Estado de soporte
    showSupport();
    
    // Código generado
    const code = generateDurationCode(duration, locale, style);
    codeDiv.textContent = code;
  }
  
  function showMainResult(duration, locale, style) {
    const formatter = new DurationFormatPolyfill(locale, { style });
    const result = formatter.format(duration);
    
    resultDiv.innerHTML = `
      <div class="main-duration-result">
        <span class="duration-value">${result}</span>
        <div class="duration-details">
          <small>Idioma: ${locale} | Estilo: ${style}</small>
        </div>
      </div>
    `;
  }
  
  function showStyleComparison(duration, locale) {
    const styles = ['long', 'short', 'narrow', 'digital'];
    
    let html = '<div class="styles-grid">';
    
    styles.forEach(style => {
      const formatter = new DurationFormatPolyfill(locale, { style });
      const result = formatter.format(duration);
      
      html += `
        <div class="style-item">
          <strong>${style}:</strong><br>
          <span class="style-result">${result}</span>
        </div>
      `;
    });
    
    html += '</div>';
    stylesDiv.innerHTML = html;
  }
  
  function showLocaleComparison(duration, style) {
    const locales = [
      { code: 'es', name: 'Español' },
      { code: 'en', name: 'English' },
      { code: 'fr', name: 'Français' },
      { code: 'de', name: 'Deutsch' }
    ];
    
    let html = '<div class="locales-grid">';
    
    locales.forEach(locale => {
      const formatter = new DurationFormatPolyfill(locale.code, { style });
      const result = formatter.format(duration);
      
      html += `
        <div class="locale-item">
          <strong>${locale.name}:</strong><br>
          <span class="locale-result">${result}</span>
        </div>
      `;
    });
    
    html += '</div>';
    localesDiv.innerHTML = html;
  }
  
  function showUseCases(duration) {
    const totalMinutes = (duration.days * 24 * 60) + (duration.hours * 60) + duration.minutes + (duration.seconds / 60);
    const totalSeconds = totalMinutes * 60;
    
    const useCases = [
      {
        title: 'Duración de Video',
        format: formatVideoTime(totalSeconds),
        description: 'Formato común en reproductores de video'
      },
      {
        title: 'Tiempo de Reunión',
        format: formatMeetingTime(totalMinutes),
        description: 'Para calendario y planificación'
      },
      {
        title: 'Tiempo Transcurrido',
        format: formatElapsedTime(duration),
        description: 'Para cronómetros y temporizadores'
      },
      {
        title: 'Estimación de Proyecto',
        format: formatProjectTime(duration),
        description: 'Para gestión de proyectos'
      }
    ];
    
    let html = '<div class="use-cases-grid">';
    
    useCases.forEach(useCase => {
      html += `
        <div class="use-case-item">
          <strong>${useCase.title}:</strong><br>
          <span class="use-case-result">${useCase.format}</span>
          <div class="use-case-desc">${useCase.description}</div>
        </div>
      `;
    });
    
    html += '</div>';
    useCasesDiv.innerHTML = html;
  }
  
  function showSupport() {
    const html = `
      <div class="support-status">
        <div class="support-item">
          <span class="support-label">Estado actual:</span>
          <span class="support-value experimental">⚠️ Experimental (Stage 3)</span>
        </div>
        <div class="support-item">
          <span class="support-label">Navegadores:</span>
          <span class="support-value not-supported">❌ Sin soporte nativo aún</span>
        </div>
        <div class="support-item">
          <span class="support-label">Polyfill:</span>
          <span class="support-value supported">✅ Implementación disponible</span>
        </div>
        <div class="support-item">
          <span class="support-label">Especificación:</span>
          <span class="support-value">
            <a href="https://tc39.es/proposal-intl-duration-format/" target="_blank">TC39 Proposal</a>
          </span>
        </div>
      </div>
    `;
    supportDiv.innerHTML = html;
  }
  
  function formatVideoTime(seconds) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  }
  
  function formatMeetingTime(minutes) {
    if (minutes < 60) {
      return `${Math.round(minutes)} minutos`;
    }
    const hours = Math.floor(minutes / 60);
    const mins = Math.round(minutes % 60);
    if (mins === 0) {
      return `${hours} ${hours === 1 ? 'hora' : 'horas'}`;
    }
    return `${hours} ${hours === 1 ? 'hora' : 'horas'} y ${mins} minutos`;
  }
  
  function formatElapsedTime(duration) {
    const parts = [];
    if (duration.days > 0) parts.push(`${duration.days}d`);
    if (duration.hours > 0) parts.push(`${duration.hours}h`);
    if (duration.minutes > 0) parts.push(`${duration.minutes}m`);
    if (duration.seconds > 0) parts.push(`${Math.round(duration.seconds)}s`);
    
    return parts.length > 0 ? parts.join(' ') : '0s';
  }
  
  function formatProjectTime(duration) {
    const parts = [];
    if (duration.years > 0) parts.push(`${duration.years} años`);
    if (duration.months > 0) parts.push(`${duration.months} meses`);
    if (duration.days > 0) parts.push(`${duration.days} días`);
    if (duration.hours > 0) parts.push(`${duration.hours} horas`);
    
    return parts.length > 0 ? parts.slice(0, 2).join(', ') : 'Menos de 1 hora';
  }
  
  function generateDurationCode(duration, locale, style) {
    const durationStr = JSON.stringify(duration, null, 2);
    
    return `// Configuración de duración
const duration = ${durationStr};

// Crear formatter (usando polyfill)
const formatter = new Intl.DurationFormat('${locale}', {
  style: '${style}'
});

// Formatear duración
const result = formatter.format(duration);
console.log(result); // "${new DurationFormatPolyfill(locale, { style }).format(duration)}"

// Ejemplo de uso práctico
function formatWorkTime(hours, minutes) {
  const duration = { hours, minutes };
  return new Intl.DurationFormat('es', {
    style: 'long',
    hours: 'auto',
    minutes: 'auto'
  }).format(duration);
}

// Formateo de tiempo de video
function formatVideoLength(totalSeconds) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  
  const duration = { hours, minutes, seconds };
  
  return new Intl.DurationFormat('es', {
    style: 'digital'
  }).format(duration);
}

// Polyfill básico incluido
class DurationFormatPolyfill {
  constructor(locale, options = {}) {
    this.locale = locale;
    this.options = { style: 'long', ...options };
  }
  
  format(duration) {
    // Implementación básica del polyfill
    // (Ver código completo en la sección anterior)
  }
}`;
  }
  
  // Event listeners
  [yearsInput, monthsInput, daysInput, hoursInput, minutesInput, secondsInput].forEach(input => {
    input.addEventListener('input', updateDemo);
  });
  
  localeSelect.addEventListener('change', updateDemo);
  styleSelect.addEventListener('change', updateDemo);
  
  // Botones de ejemplo
  container.querySelector('#example-video').addEventListener('click', () => {
    yearsInput.value = 0; monthsInput.value = 0; daysInput.value = 0;
    hoursInput.value = 0; minutesInput.value = 2; secondsInput.value = 30;
    updateDemo();
  });
  
  container.querySelector('#example-meeting').addEventListener('click', () => {
    yearsInput.value = 0; monthsInput.value = 0; daysInput.value = 0;
    hoursInput.value = 1; minutesInput.value = 30; secondsInput.value = 0;
    updateDemo();
  });
  
  container.querySelector('#example-workout').addEventListener('click', () => {
    yearsInput.value = 0; monthsInput.value = 0; daysInput.value = 0;
    hoursInput.value = 0; minutesInput.value = 45; secondsInput.value = 0;
    updateDemo();
  });
  
  container.querySelector('#example-break').addEventListener('click', () => {
    yearsInput.value = 0; monthsInput.value = 0; daysInput.value = 0;
    hoursInput.value = 0; minutesInput.value = 15; secondsInput.value = 0;
    updateDemo();
  });
  
  container.querySelector('#example-project').addEventListener('click', () => {
    yearsInput.value = 0; monthsInput.value = 0; daysInput.value = 2;
    hoursInput.value = 4; minutesInput.value = 0; secondsInput.value = 0;
    updateDemo();
  });
  
  container.querySelector('#example-long').addEventListener('click', () => {
    yearsInput.value = 1; monthsInput.value = 2; daysInput.value = 3;
    hoursInput.value = 0; minutesInput.value = 0; secondsInput.value = 0;
    updateDemo();
  });
  
  // Inicializar
  updateDemo();
}

// Polyfill básico para Intl.DurationFormat
class DurationFormatPolyfill {
  constructor(locale, options = {}) {
    this.locale = locale;
    this.options = {
      style: options.style || 'long',
      ...options
    };
    
    // Diccionarios de unidades por idioma
    this.units = {
      'es': {
        years: { singular: 'año', plural: 'años', short: 'a', narrow: 'a' },
        months: { singular: 'mes', plural: 'meses', short: 'm', narrow: 'm' },
        days: { singular: 'día', plural: 'días', short: 'd', narrow: 'd' },
        hours: { singular: 'hora', plural: 'horas', short: 'h', narrow: 'h' },
        minutes: { singular: 'minuto', plural: 'minutos', short: 'min', narrow: 'm' },
        seconds: { singular: 'segundo', plural: 'segundos', short: 's', narrow: 's' }
      },
      'en': {
        years: { singular: 'year', plural: 'years', short: 'yr', narrow: 'y' },
        months: { singular: 'month', plural: 'months', short: 'mo', narrow: 'm' },
        days: { singular: 'day', plural: 'days', short: 'd', narrow: 'd' },
        hours: { singular: 'hour', plural: 'hours', short: 'hr', narrow: 'h' },
        minutes: { singular: 'minute', plural: 'minutes', short: 'min', narrow: 'm' },
        seconds: { singular: 'second', plural: 'seconds', short: 'sec', narrow: 's' }
      },
      'fr': {
        years: { singular: 'an', plural: 'ans', short: 'a', narrow: 'a' },
        months: { singular: 'mois', plural: 'mois', short: 'mois', narrow: 'm' },
        days: { singular: 'jour', plural: 'jours', short: 'j', narrow: 'j' },
        hours: { singular: 'heure', plural: 'heures', short: 'h', narrow: 'h' },
        minutes: { singular: 'minute', plural: 'minutes', short: 'min', narrow: 'm' },
        seconds: { singular: 'seconde', plural: 'secondes', short: 's', narrow: 's' }
      },
      'de': {
        years: { singular: 'Jahr', plural: 'Jahre', short: 'J', narrow: 'J' },
        months: { singular: 'Monat', plural: 'Monate', short: 'Mon', narrow: 'M' },
        days: { singular: 'Tag', plural: 'Tage', short: 'T', narrow: 'T' },
        hours: { singular: 'Stunde', plural: 'Stunden', short: 'Std', narrow: 'h' },
        minutes: { singular: 'Minute', plural: 'Minuten', short: 'Min', narrow: 'm' },
        seconds: { singular: 'Sekunde', plural: 'Sekunden', short: 'Sek', narrow: 's' }
      }
    };
  }
  
  format(duration) {
    if (this.options.style === 'digital') {
      return this.formatDigital(duration);
    }
    
    const parts = [];
    const unitKeys = ['years', 'months', 'days', 'hours', 'minutes', 'seconds'];
    const localeUnits = this.units[this.locale] || this.units['en'];
    
    unitKeys.forEach(key => {
      const value = duration[key];
      if (value && value > 0) {
        const unit = localeUnits[key];
        let label;
        
        switch (this.options.style) {
          case 'short':
            label = unit.short;
            break;
          case 'narrow':
            label = unit.narrow;
            break;
          default:
            label = value === 1 ? unit.singular : unit.plural;
        }
        
        const formattedValue = key === 'seconds' && value % 1 !== 0 
          ? value.toFixed(1) 
          : Math.floor(value);
        
        parts.push(`${formattedValue} ${label}`);
      }
    });
    
    if (parts.length === 0) {
      const unit = localeUnits.seconds;
      return `0 ${unit.plural}`;
    }
    
    if (parts.length === 1) return parts[0];
    
    // Conectores por idioma
    const connectors = {
      'es': { and: 'y', comma: ', ' },
      'en': { and: 'and', comma: ', ' },
      'fr': { and: 'et', comma: ', ' },
      'de': { and: 'und', comma: ', ' }
    };
    
    const connector = connectors[this.locale] || connectors['en'];
    const last = parts.pop();
    return parts.join(connector.comma) + ` ${connector.and} ` + last;
  }
  
  formatDigital(duration) {
    const hours = Math.floor(duration.hours || 0);
    const minutes = Math.floor(duration.minutes || 0);
    const seconds = Math.floor(duration.seconds || 0);
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('duration-format-demo')) {
    createDurationFormatDemo();
  }
});
