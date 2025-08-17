// ===== DEMO INTERACTIVO PARA INTL.DATETIMEFORMAT =====
// Módulo especializado para el formateo de fechas y horas con Intl.DateTimeFormat

// Demo interactivo para Intl.DateTimeFormat
function createDateTimeFormatDemo() {
  const demoContainer = document.getElementById('datetime-format-demo');
  if (!demoContainer) return;

  // Crear elementos del demo
  demoContainer.innerHTML = `
    <div class="demo-container">
      <h4>Demo Interactivo: Intl.DateTimeFormat</h4>
      <div class="demo-controls">
        <div class="control-group">
          <label for="date-input">Fecha y hora:</label>
          <input type="datetime-local" id="date-input" value="2024-12-25T15:30:45">
        </div>
        
        <div class="control-group">
          <label for="locale-select-date">Idioma/Región:</label>
          <select id="locale-select-date">
            <option value="es-ES">Español (España)</option>
            <option value="en-US">English (US)</option>
            <option value="fr-FR">Français (Francia)</option>
            <option value="de-DE">Deutsch (Alemania)</option>
            <option value="ja-JP">日本語 (Japón)</option>
            <option value="ar-SA">العربية (Arabia Saudita)</option>
          </select>
        </div>
        
        <div class="control-group">
          <label for="date-style-select">Estilo de fecha:</label>
          <select id="date-style-select">
            <option value="">Personalizado</option>
            <option value="full">Completo</option>
            <option value="long">Largo</option>
            <option value="medium">Medio</option>
            <option value="short">Corto</option>
          </select>
        </div>
        
        <div class="control-group">
          <label for="time-style-select">Estilo de hora:</label>
          <select id="time-style-select">
            <option value="">Personalizado</option>
            <option value="full">Completo</option>
            <option value="long">Largo</option>
            <option value="medium">Medio</option>
            <option value="short">Corto</option>
          </select>
        </div>
        
        <div class="control-group" id="custom-options">
          <label>Opciones personalizadas:</label>
          <div class="checkbox-group">
            <label><input type="checkbox" id="show-weekday"> Día de la semana</label>
            <label><input type="checkbox" id="show-year" checked> Año</label>
            <label><input type="checkbox" id="show-month" checked> Mes</label>
            <label><input type="checkbox" id="show-day" checked> Día</label>
            <label><input type="checkbox" id="show-hour"> Hora</label>
            <label><input type="checkbox" id="show-minute"> Minuto</label>
            <label><input type="checkbox" id="show-second"> Segundo</label>
          </div>
        </div>
        
        <div class="control-group">
          <label for="timezone-select">Zona horaria:</label>
          <select id="timezone-select">
            <option value="">Local</option>
            <option value="America/New_York">Nueva York</option>
            <option value="Europe/London">Londres</option>
            <option value="Europe/Madrid">Madrid</option>
            <option value="Asia/Tokyo">Tokio</option>
            <option value="Australia/Sydney">Sídney</option>
          </select>
        </div>
        
        <div class="control-group">
          <label>
            <input type="checkbox" id="hour12-check">
            Formato 12 horas (AM/PM)
          </label>
        </div>
      </div>
      
      <div class="demo-result">
        <h5>Resultado:</h5>
        <div id="formatted-date-result" class="result-display">25/12/2024</div>
        <h5>Código generado:</h5>
        <pre id="generated-date-code" class="code-display">const formatter = new Intl.DateTimeFormat('es-ES');
console.log(formatter.format(new Date('2024-12-25T15:30:45')));</pre>
      </div>
    </div>
  `;

  // Referencias a elementos
  const dateInput = document.getElementById('date-input');
  const localeSelect = document.getElementById('locale-select-date');
  const dateStyleSelect = document.getElementById('date-style-select');
  const timeStyleSelect = document.getElementById('time-style-select');
  const customOptions = document.getElementById('custom-options');
  const timezoneSelect = document.getElementById('timezone-select');
  const hour12Check = document.getElementById('hour12-check');
  const resultDisplay = document.getElementById('formatted-date-result');
  const codeDisplay = document.getElementById('generated-date-code');

  // Checkboxes para opciones personalizadas
  const showWeekday = document.getElementById('show-weekday');
  const showYear = document.getElementById('show-year');
  const showMonth = document.getElementById('show-month');
  const showDay = document.getElementById('show-day');
  const showHour = document.getElementById('show-hour');
  const showMinute = document.getElementById('show-minute');
  const showSecond = document.getElementById('show-second');

  // Función para comprobar soporte de Temporal
  function hasTemporalSupport() {
    return typeof Temporal !== 'undefined' && 
           Temporal.PlainDate && 
           Temporal.PlainDateTime && 
           Temporal.ZonedDateTime;
  }

  // Función para crear objeto de fecha según disponibilidad
  function createDateObject(dateValue) {
    if (hasTemporalSupport()) {
      // Determinar el tipo de Temporal apropiado
      const hasTime = showHour.checked || showMinute.checked || showSecond.checked || timeStyleSelect.value;
      const hasTimezone = timezoneSelect.value;
      
      try {
        if (hasTimezone) {
          return Temporal.ZonedDateTime.from(`${dateValue}[${timezoneSelect.value}]`);
        } else if (hasTime) {
          return Temporal.PlainDateTime.from(dateValue);
        } else {
          const dateOnly = dateValue.split('T')[0];
          return Temporal.PlainDate.from(dateOnly);
        }
      } catch (error) {
        // Fallback a Date si Temporal falla
        return new Date(dateValue);
      }
    } else {
      // Usar Date tradicional
      return new Date(dateValue);
    }
  }

  // Función para actualizar el resultado
  function updateDateResult() {
    try {
      const dateObject = createDateObject(dateInput.value);
      const locale = localeSelect.value;
      const dateStyle = dateStyleSelect.value;
      const timeStyle = timeStyleSelect.value;
      
      const options = {};

      // Si hay estilos predefinidos, usarlos
      if (dateStyle) options.dateStyle = dateStyle;
      if (timeStyle) options.timeStyle = timeStyle;
      
      // Si no hay estilos predefinidos, usar opciones personalizadas
      if (!dateStyle && !timeStyle) {
        if (showWeekday.checked) options.weekday = 'long';
        if (showYear.checked) options.year = 'numeric';
        if (showMonth.checked) options.month = 'long';
        if (showDay.checked) options.day = 'numeric';
        if (showHour.checked) options.hour = '2-digit';
        if (showMinute.checked) options.minute = '2-digit';
        if (showSecond.checked) options.second = '2-digit';
      }

      // Opciones adicionales
      if (timezoneSelect.value) options.timeZone = timezoneSelect.value;
      if (hour12Check.checked) options.hour12 = true;

      const formatter = new Intl.DateTimeFormat(locale, options);
      const result = formatter.format(dateObject);
      
      // Mostrar resultado con indicador de API usada
      const apiUsed = hasTemporalSupport() ? 'Temporal' : 'Date';
      resultDisplay.textContent = result;
      resultDisplay.title = `Usando API: ${apiUsed}`;
      
      // Generar código
      let code = `// API Temporal ${hasTemporalSupport() ? '✅ Soportada' : '❌ No soportada'}\n`;
      
      if (hasTemporalSupport()) {
        // Código con Temporal (funcional)
        code += `// Usando Temporal (moderno - FUNCIONAL en este navegador)\n`;
        
        const hasTime = showHour.checked || showMinute.checked || showSecond.checked || timeStyleSelect.value;
        const hasTimezone = timezoneSelect.value;
        
        if (hasTimezone) {
          code += `const zonedDateTime = Temporal.ZonedDateTime.from('${dateInput.value}[${timezoneSelect.value}]');\n`;
        } else if (hasTime) {
          code += `const plainDateTime = Temporal.PlainDateTime.from('${dateInput.value}');\n`;
        } else {
          const dateOnly = dateInput.value.split('T')[0];
          code += `const plainDate = Temporal.PlainDate.from('${dateOnly}');\n`;
        }
        
        code += `const formatter = new Intl.DateTimeFormat('${locale}'`;
        
        if (Object.keys(options).length > 0) {
          code += `, {\n`;
          for (const [key, value] of Object.entries(options)) {
            if (typeof value === 'string') {
              code += `  ${key}: '${value}',\n`;
            } else {
              code += `  ${key}: ${value},\n`;
            }
          }
          code += `}`;
        }
        
        code += `);\n`;
        
        if (hasTimezone) {
          code += `console.log(formatter.format(zonedDateTime)); // "${result}"\n\n`;
        } else if (hasTime) {
          code += `console.log(formatter.format(plainDateTime)); // "${result}"\n\n`;
        } else {
          code += `console.log(formatter.format(plainDate)); // "${result}"\n\n`;
        }
        
        code += `// Fallback con Date (para compatibilidad)\n`;
      } else {
        code += `// Temporal no soportado - Usando Date\n`;
      }
      
      // Código con Date (siempre disponible)
      code += `const date = new Date('${dateInput.value}');\n`;
      code += `const formatterDate = new Intl.DateTimeFormat('${locale}'`;
      
      if (Object.keys(options).length > 0) {
        code += `, {\n`;
        for (const [key, value] of Object.entries(options)) {
          if (typeof value === 'string') {
            code += `  ${key}: '${value}',\n`;
          } else {
            code += `  ${key}: ${value},\n`;
          }
        }
        code += `}`;
      }
      
      code += `);\nconsole.log(formatterDate.format(date)); // "${result}"`;
      
      codeDisplay.textContent = code;
      
    } catch (error) {
      resultDisplay.textContent = 'Error: ' + error.message;
      codeDisplay.textContent = '// Error en la configuración';
    }
  }

  // Función para mostrar/ocultar opciones personalizadas
  function toggleCustomOptions() {
    const hasStyles = dateStyleSelect.value || timeStyleSelect.value;
    customOptions.style.display = hasStyles ? 'none' : 'block';
  }

  // Event listeners
  dateInput.addEventListener('change', updateDateResult);
  localeSelect.addEventListener('change', updateDateResult);
  dateStyleSelect.addEventListener('change', () => {
    toggleCustomOptions();
    updateDateResult();
  });
  timeStyleSelect.addEventListener('change', () => {
    toggleCustomOptions();
    updateDateResult();
  });
  timezoneSelect.addEventListener('change', updateDateResult);
  hour12Check.addEventListener('change', updateDateResult);
  
  // Event listeners para checkboxes
  [showWeekday, showYear, showMonth, showDay, showHour, showMinute, showSecond].forEach(checkbox => {
    checkbox.addEventListener('change', updateDateResult);
  });

  // Inicializar
  toggleCustomOptions();
  updateDateResult();
  
  // Actualizar estado visual de Temporal
  updateTemporalStatus();
}

// Función para actualizar el estado visual de Temporal
function updateTemporalStatus() {
  const statusElement = document.getElementById('temporal-status');
  if (!statusElement) return;
  
  function hasTemporalSupport() {
    return typeof Temporal !== 'undefined' && 
           Temporal.PlainDate && 
           Temporal.PlainDateTime && 
           Temporal.ZonedDateTime;
  }
  
  if (hasTemporalSupport()) {
    statusElement.innerHTML = '✅ <strong>Soportada</strong> - El demo funciona con Temporal API';
    statusElement.style.color = '#2e7d32';
  } else {
    statusElement.innerHTML = '❌ <strong>No soportada</strong> - El demo usa Date como fallback';
    statusElement.style.color = '#d32f2f';
  }
}

// ===== UTILIDADES ADICIONALES PARA DATETIME FORMAT =====

// Clase auxiliar para manejo avanzado de fechas y zonas horarias
class DateTimeFormatUtils {
  /**
   * Obtiene todas las zonas horarias disponibles
   * @returns {Array<string>} - Array de zonas horarias
   */
  static getAvailableTimeZones() {
    // Lista común de zonas horarias importantes
    return [
      'UTC',
      'America/New_York',
      'America/Chicago',
      'America/Denver',
      'America/Los_Angeles',
      'America/Mexico_City',
      'America/Toronto',
      'America/Sao_Paulo',
      'America/Buenos_Aires',
      'Europe/London',
      'Europe/Paris',
      'Europe/Berlin',
      'Europe/Madrid',
      'Europe/Rome',
      'Europe/Moscow',
      'Asia/Tokyo',
      'Asia/Shanghai',
      'Asia/Seoul',
      'Asia/Kolkata',
      'Asia/Dubai',
      'Australia/Sydney',
      'Australia/Melbourne',
      'Pacific/Auckland'
    ];
  }

  /**
   * Obtiene información detallada sobre las opciones de DateTimeFormat
   * @param {string} locale - El locale a analizar
   * @param {object} options - Las opciones de formateo
   * @returns {object} - Información detallada
   */
  static getFormatterInfo(locale, options = {}) {
    try {
      const formatter = new Intl.DateTimeFormat(locale, options);
      const resolvedOptions = formatter.resolvedOptions();
      
      return {
        locale: resolvedOptions.locale,
        calendar: resolvedOptions.calendar,
        numberingSystem: resolvedOptions.numberingSystem,
        timeZone: resolvedOptions.timeZone,
        hour12: resolvedOptions.hour12,
        weekday: resolvedOptions.weekday,
        year: resolvedOptions.year,
        month: resolvedOptions.month,
        day: resolvedOptions.day,
        hour: resolvedOptions.hour,
        minute: resolvedOptions.minute,
        second: resolvedOptions.second,
        timeZoneName: resolvedOptions.timeZoneName,
        dateStyle: resolvedOptions.dateStyle,
        timeStyle: resolvedOptions.timeStyle,
        isValid: true
      };
    } catch (error) {
      return {
        isValid: false,
        error: error.message
      };
    }
  }

  /**
   * Genera ejemplos de formateo para diferentes fechas
   * @param {string} locale - El locale a usar
   * @param {object} options - Las opciones de formateo
   * @returns {array} - Array de ejemplos
   */
  static generateExamples(locale, options = {}) {
    const testDates = [
      new Date('2024-01-01T00:00:00Z'),
      new Date('2024-06-15T12:30:45Z'),
      new Date('2024-12-31T23:59:59Z'),
      new Date('2024-02-29T15:00:00Z'), // Año bisiesto
      new Date('2024-07-04T09:15:30Z'),
      new Date('2024-11-11T11:11:11Z')
    ];
    
    const formatter = new Intl.DateTimeFormat(locale, options);
    
    return testDates.map(date => ({
      input: date.toISOString(),
      output: formatter.format(date),
      description: this.getDateDescription(date)
    }));
  }

  /**
   * Obtiene descripción de una fecha para ejemplos
   * @param {Date} date - La fecha a describir
   * @returns {string} - Descripción
   */
  static getDateDescription(date) {
    const month = date.getUTCMonth() + 1;
    const day = date.getUTCDate();
    
    if (month === 1 && day === 1) return 'Año Nuevo';
    if (month === 2 && day === 29) return 'Día bisiesto';
    if (month === 7 && day === 4) return 'Día de la Independencia (US)';
    if (month === 12 && day === 31) return 'Nochevieja';
    if (month === 11 && day === 11) return 'Día especial (11/11)';
    
    return 'Fecha de ejemplo';
  }

  /**
   * Valida si una zona horaria es válida
   * @param {string} timeZone - La zona horaria a validar
   * @returns {boolean} - True si es válida
   */
  static isValidTimeZone(timeZone) {
    try {
      Intl.DateTimeFormat(undefined, { timeZone });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Detecta el soporte de Temporal API
   * @returns {object} - Información sobre el soporte
   */
  static getTemporalSupport() {
    const hasBasicTemporal = typeof Temporal !== 'undefined';
    const hasPlainDate = hasBasicTemporal && typeof Temporal.PlainDate !== 'undefined';
    const hasPlainDateTime = hasBasicTemporal && typeof Temporal.PlainDateTime !== 'undefined';
    const hasZonedDateTime = hasBasicTemporal && typeof Temporal.ZonedDateTime !== 'undefined';
    
    return {
      supported: hasBasicTemporal && hasPlainDate && hasPlainDateTime && hasZonedDateTime,
      hasBasicTemporal,
      hasPlainDate,
      hasPlainDateTime,
      hasZonedDateTime,
      version: hasBasicTemporal ? 'experimental' : 'not-available'
    };
  }
}

// Auto-inicializar cuando se carga el script
if (typeof document !== 'undefined') {
  // Si el DOM ya está listo, inicializar inmediatamente
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      createDateTimeFormatDemo();
      updateTemporalStatus();
    });
  } else {
    // DOM ya está listo
    createDateTimeFormatDemo();
    updateTemporalStatus();
  }
}

// Exportar para uso en otros módulos si es necesario
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    createDateTimeFormatDemo,
    updateTemporalStatus,
    DateTimeFormatUtils
  };
}
