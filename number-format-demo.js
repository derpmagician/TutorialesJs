// ===== DEMO INTERACTIVO PARA INTL.NUMBERFORMAT =====
// Módulo especializado para el formateo de números con Intl.NumberFormat

// Demo interactivo para Intl.NumberFormat
function createNumberFormatDemo() {
  const demoContainer = document.getElementById('number-format-demo');
  if (!demoContainer) return;

  // Crear elementos del demo
  demoContainer.innerHTML = `
    <div class="demo-container">
      <h4>Demo Interactivo: Intl.NumberFormat</h4>
      <div class="demo-controls">
        <div class="control-group">
          <label for="number-input">Número:</label>
          <input type="text" id="number-input" value="1234567,89" placeholder="Ej: 1234567,89 o 1234567.89">
          <small>Acepta tanto coma como punto decimal</small>
        </div>
        
        <div class="control-group">
          <label for="locale-select">Idioma/Región:</label>
          <select id="locale-select">
            <option value="es-ES">Español (España)</option>
            <option value="en-US">English (US)</option>
            <option value="fr-FR">Français (Francia)</option>
            <option value="de-DE">Deutsch (Alemania)</option>
            <option value="ja-JP">日本語 (Japón)</option>
            <option value="ar-SA">العربية (Arabia Saudita)</option>
          </select>
        </div>
        
        <div class="control-group">
          <label for="style-select">Estilo:</label>
          <select id="style-select">
            <option value="decimal">Decimal</option>
            <option value="currency">Moneda</option>
            <option value="percent">Porcentaje</option>
            <option value="unit">Unidad</option>
          </select>
        </div>
        
        <div class="control-group" id="currency-group" style="display: none;">
          <label for="currency-select">Moneda:</label>
          <select id="currency-select">
            <option value="EUR">Euro (EUR)</option>
            <option value="USD">Dólar (USD)</option>
            <option value="JPY">Yen (JPY)</option>
            <option value="GBP">Libra (GBP)</option>
          </select>
        </div>
        
        <div class="control-group" id="unit-group" style="display: none;">
          <label for="unit-select">Unidad:</label>
          <select id="unit-select">
            <option value="kilometer">Kilómetros</option>
            <option value="meter">Metros</option>
            <option value="liter">Litros</option>
            <option value="kilogram">Kilogramos</option>
          </select>
        </div>
        
        <div class="control-group">
          <label for="notation-select">Notación:</label>
          <select id="notation-select">
            <option value="standard">Estándar</option>
            <option value="scientific">Científica</option>
            <option value="engineering">Ingeniería</option>
            <option value="compact">Compacta</option>
          </select>
        </div>
        
        <div class="control-group">
          <label>
            <input type="checkbox" id="use-grouping" checked>
            Usar separadores de miles
          </label>
        </div>
        
        <div class="control-group">
          <label for="min-digits">Mínimo decimales:</label>
          <input type="number" id="min-digits" value="0" min="0" max="20">
        </div>
        
        <div class="control-group">
          <label for="max-digits">Máximo decimales:</label>
          <input type="number" id="max-digits" value="3" min="0" max="20">
        </div>
      </div>
      
      <div class="demo-result">
        <h5>Resultado:</h5>
        <div id="formatted-result" class="result-display">1.234.567,89</div>
        <h5>Código generado:</h5>
        <pre id="generated-code" class="code-display">const formatter = new Intl.NumberFormat('es-ES');
console.log(formatter.format(1234567.89));</pre>
      </div>
    </div>
  `;

  // Referencias a elementos
  const numberInput = document.getElementById('number-input');
  const localeSelect = document.getElementById('locale-select');
  const styleSelect = document.getElementById('style-select');
  const currencySelect = document.getElementById('currency-select');
  const unitSelect = document.getElementById('unit-select');
  const notationSelect = document.getElementById('notation-select');
  const useGroupingCheck = document.getElementById('use-grouping');
  const minDigitsInput = document.getElementById('min-digits');
  const maxDigitsInput = document.getElementById('max-digits');
  const currencyGroup = document.getElementById('currency-group');
  const unitGroup = document.getElementById('unit-group');
  const resultDisplay = document.getElementById('formatted-result');
  const codeDisplay = document.getElementById('generated-code');

  // Función para parsear números en diferentes formatos
  function parseInputNumber(value) {
    // Remover espacios
    let cleanValue = value.replace(/\s/g, '');
    
    // Si está vacío, devolver 0
    if (!cleanValue) return 0;
    
    // Detectar si usa coma como decimal (formato europeo)
    if (cleanValue.includes(',') && cleanValue.includes('.')) {
      // Formato con separadores de miles y decimal
      // Ej: 1.234.567,89 o 1,234,567.89
      const lastComma = cleanValue.lastIndexOf(',');
      const lastDot = cleanValue.lastIndexOf('.');
      
      if (lastComma > lastDot) {
        // Formato europeo: 1.234.567,89
        cleanValue = cleanValue.replace(/\./g, '').replace(',', '.');
      } else {
        // Formato americano: 1,234,567.89
        cleanValue = cleanValue.replace(/,/g, '');
      }
    } else if (cleanValue.includes(',')) {
      // Solo coma, podría ser decimal o separador de miles
      const comaParts = cleanValue.split(',');
      if (comaParts.length === 2 && comaParts[1].length <= 3) {
        // Probablemente decimal: 1234,89
        cleanValue = cleanValue.replace(',', '.');
      } else {
        // Probablemente separador de miles: 1,234,567
        cleanValue = cleanValue.replace(/,/g, '');
      }
    }
    
    const parsed = parseFloat(cleanValue);
    return isNaN(parsed) ? 0 : parsed;
  }

  // Función para actualizar el resultado
  function updateResult() {
    try {
      const number = parseInputNumber(numberInput.value);
      const locale = localeSelect.value;
      const style = styleSelect.value;
      
      const options = {
        style: style,
        notation: notationSelect.value,
        useGrouping: useGroupingCheck.checked,
        minimumFractionDigits: parseInt(minDigitsInput.value),
        maximumFractionDigits: parseInt(maxDigitsInput.value)
      };

      // Agregar opciones específicas según el estilo
      if (style === 'currency') {
        options.currency = currencySelect.value;
      } else if (style === 'unit') {
        options.unit = unitSelect.value;
      }

      const formatter = new Intl.NumberFormat(locale, options);
      const result = formatter.format(number);
      
      // Mostrar resultado
      resultDisplay.textContent = result;
      
      // Generar código
      let code = `const formatter = new Intl.NumberFormat('${locale}', {\n`;
      for (const [key, value] of Object.entries(options)) {
        if (typeof value === 'string') {
          code += `  ${key}: '${value}',\n`;
        } else {
          code += `  ${key}: ${value},\n`;
        }
      }
      code += `});\nconsole.log(formatter.format(${number})); // "${result}"`;
      
      codeDisplay.textContent = code;
      
    } catch (error) {
      resultDisplay.textContent = 'Error: ' + error.message;
      codeDisplay.textContent = '// Error en la configuración';
    }
  }

  // Función para mostrar/ocultar controles según el estilo
  function toggleStyleControls() {
    const style = styleSelect.value;
    
    // Remover clases show primero
    currencyGroup.classList.remove('show');
    unitGroup.classList.remove('show');
    
    // Ocultar ambos grupos
    currencyGroup.style.display = 'none';
    unitGroup.style.display = 'none';
    
    // Mostrar el grupo apropiado
    if (style === 'currency') {
      currencyGroup.style.display = 'flex';
      currencyGroup.classList.add('show');
    } else if (style === 'unit') {
      unitGroup.style.display = 'flex';
      unitGroup.classList.add('show');
    }
  }

  // Event listeners
  numberInput.addEventListener('input', updateResult);
  localeSelect.addEventListener('change', updateResult);
  styleSelect.addEventListener('change', () => {
    toggleStyleControls();
    updateResult();
  });
  currencySelect.addEventListener('change', updateResult);
  unitSelect.addEventListener('change', updateResult);
  notationSelect.addEventListener('change', updateResult);
  useGroupingCheck.addEventListener('change', updateResult);
  minDigitsInput.addEventListener('input', updateResult);
  maxDigitsInput.addEventListener('input', updateResult);

  // Inicializar
  toggleStyleControls();
  updateResult();
}

// ===== UTILIDADES ADICIONALES PARA NUMBER FORMAT =====

// Clase auxiliar para validación de número y formateo avanzado
class NumberFormatUtils {
  /**
   * Valida si un string representa un número válido
   * @param {string} value - El valor a validar
   * @returns {boolean} - True si es válido
   */
  static isValidNumber(value) {
    const cleaned = value.replace(/[\s,\.]/g, '');
    return !isNaN(cleaned) && cleaned !== '';
  }

  /**
   * Obtiene información detallada sobre las opciones de NumberFormat
   * @param {string} locale - El locale a analizar
   * @param {object} options - Las opciones de formateo
   * @returns {object} - Información detallada
   */
  static getFormatterInfo(locale, options = {}) {
    try {
      const formatter = new Intl.NumberFormat(locale, options);
      const resolvedOptions = formatter.resolvedOptions();
      
      return {
        locale: resolvedOptions.locale,
        style: resolvedOptions.style,
        currency: resolvedOptions.currency,
        unit: resolvedOptions.unit,
        notation: resolvedOptions.notation,
        numberingSystem: resolvedOptions.numberingSystem,
        useGrouping: resolvedOptions.useGrouping,
        minimumIntegerDigits: resolvedOptions.minimumIntegerDigits,
        minimumFractionDigits: resolvedOptions.minimumFractionDigits,
        maximumFractionDigits: resolvedOptions.maximumFractionDigits,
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
   * Genera ejemplos de formateo para diferentes números
   * @param {string} locale - El locale a usar
   * @param {object} options - Las opciones de formateo
   * @returns {array} - Array de ejemplos
   */
  static generateExamples(locale, options = {}) {
    const testNumbers = [0, 1, -1, 1.5, 123, 1234, 12345, 123456, 1234567, 0.1, 0.01, 0.001];
    const formatter = new Intl.NumberFormat(locale, options);
    
    return testNumbers.map(num => ({
      input: num,
      output: formatter.format(num)
    }));
  }
}

// Auto-inicializar cuando se carga el script
if (typeof document !== 'undefined') {
  // Si el DOM ya está listo, inicializar inmediatamente
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createNumberFormatDemo);
  } else {
    // DOM ya está listo
    createNumberFormatDemo();
  }
}

// Exportar para uso en otros módulos si es necesario
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    createNumberFormatDemo,
    NumberFormatUtils
  };
}
