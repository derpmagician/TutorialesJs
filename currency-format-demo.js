// Utilidades para el demo de formateo de monedas
class CurrencyFormatUtils {
  // Obtener lista de monedas comunes con información adicional
  static getCurrencyList() {
    return [
      { code: 'EUR', name: 'Euro', symbol: '€', regions: ['Europa'] },
      { code: 'USD', name: 'Dólar estadounidense', symbol: '$', regions: ['Estados Unidos'] },
      { code: 'JPY', name: 'Yen japonés', symbol: '¥', regions: ['Japón'] },
      { code: 'GBP', name: 'Libra esterlina', symbol: '£', regions: ['Reino Unido'] },
      { code: 'KRW', name: 'Won surcoreano', symbol: '₩', regions: ['Corea del Sur'] },
      { code: 'CNY', name: 'Yuan chino', symbol: '¥', regions: ['China'] },
      { code: 'CAD', name: 'Dólar canadiense', symbol: 'C$', regions: ['Canadá'] },
      { code: 'AUD', name: 'Dólar australiano', symbol: 'A$', regions: ['Australia'] },
      { code: 'CHF', name: 'Franco suizo', symbol: 'CHF', regions: ['Suiza'] },
      { code: 'MXN', name: 'Peso mexicano', symbol: '$', regions: ['México'] },
      { code: 'BRL', name: 'Real brasileño', symbol: 'R$', regions: ['Brasil'] },
      { code: 'INR', name: 'Rupia india', symbol: '₹', regions: ['India'] },
      { code: 'RUB', name: 'Rublo ruso', symbol: '₽', regions: ['Rusia'] },
      { code: 'ZAR', name: 'Rand sudafricano', symbol: 'R', regions: ['Sudáfrica'] },
      { code: 'SGD', name: 'Dólar de Singapur', symbol: 'S$', regions: ['Singapur'] }
    ];
  }

  // Validar código de moneda
  static isValidCurrency(currencyCode) {
    try {
      new Intl.NumberFormat('en-US', { 
        style: 'currency', 
        currency: currencyCode 
      });
      return true;
    } catch (error) {
      return false;
    }
  }

  // Obtener información de una moneda específica
  static getCurrencyInfo(currencyCode) {
    const currencies = this.getCurrencyList();
    return currencies.find(currency => currency.code === currencyCode) || null;
  }

  // Generar ejemplos de formateo para diferentes locales
  static generateCurrencyExamples(amount, currencyCode) {
    const locales = [
      { code: 'es-ES', name: 'Español (España)' },
      { code: 'en-US', name: 'English (US)' },
      { code: 'de-DE', name: 'Deutsch (Alemania)' },
      { code: 'fr-FR', name: 'Français (Francia)' },
      { code: 'ja-JP', name: '日本語 (Japón)' },
      { code: 'ar-SA', name: 'العربية (Arabia Saudita)' }
    ];

    return locales.map(locale => {
      try {
        const formatter = new Intl.NumberFormat(locale.code, {
          style: 'currency',
          currency: currencyCode
        });
        return {
          locale: locale.name,
          formatted: formatter.format(amount)
        };
      } catch (error) {
        return {
          locale: locale.name,
          formatted: `Error: ${error.message}`
        };
      }
    });
  }

  // Analizar diferentes opciones de formateo
  static analyzeFormattingOptions(amount, currencyCode, locale) {
    const options = [
      { name: 'symbol', currencyDisplay: 'symbol' },
      { name: 'code', currencyDisplay: 'code' },
      { name: 'name', currencyDisplay: 'name' },
      { name: 'narrowSymbol', currencyDisplay: 'narrowSymbol' }
    ];

    const signs = [
      { name: 'standard', currencySign: 'standard' },
      { name: 'accounting', currencySign: 'accounting' }
    ];

    return {
      displays: options.map(option => {
        try {
          const formatter = new Intl.NumberFormat(locale, {
            style: 'currency',
            currency: currencyCode,
            currencyDisplay: option.currencyDisplay
          });
          return {
            type: option.name,
            formatted: formatter.format(amount)
          };
        } catch (error) {
          return {
            type: option.name,
            formatted: `Error: ${error.message}`
          };
        }
      }),
      signs: signs.map(sign => {
        try {
          const formatter = new Intl.NumberFormat(locale, {
            style: 'currency',
            currency: currencyCode,
            currencySign: sign.currencySign
          });
          return {
            type: sign.name,
            positive: formatter.format(Math.abs(amount)),
            negative: formatter.format(-Math.abs(amount))
          };
        } catch (error) {
          return {
            type: sign.name,
            positive: `Error: ${error.message}`,
            negative: `Error: ${error.message}`
          };
        }
      })
    };
  }
}

// Demo interactivo para formateo de monedas
function createCurrencyFormatDemo() {
  const demoContainer = document.getElementById('currency-format-demo');
  if (!demoContainer) return;

  // Crear elementos del demo
  demoContainer.innerHTML = `
    <div class="demo-container">
      <h4>Demo Interactivo: Formateo de Monedas</h4>
      <div class="demo-controls">
        <div class="control-group">
          <label for="amount-input">Cantidad:</label>
          <input type="text" id="amount-input" value="1234567,89" placeholder="Ej: 1234567,89">
          <small>Acepta tanto coma como punto decimal</small>
        </div>
        
        <div class="control-group">
          <label for="currency-locale-select">Idioma/Región:</label>
          <select id="currency-locale-select">
            <option value="es-ES">Español (España)</option>
            <option value="en-US">English (US)</option>
            <option value="de-DE">Deutsch (Alemania)</option>
            <option value="fr-FR">Français (Francia)</option>
            <option value="ja-JP">日本語 (Japón)</option>
            <option value="ko-KR">한국어 (Corea del Sur)</option>
            <option value="ar-SA">العربية (Arabia Saudita)</option>
          </select>
        </div>
        
        <div class="control-group">
          <label for="currency-code-select">Moneda:</label>
          <select id="currency-code-select">
            <option value="EUR">Euro (EUR)</option>
            <option value="USD">Dólar estadounidense (USD)</option>
            <option value="JPY">Yen japonés (JPY)</option>
            <option value="GBP">Libra esterlina (GBP)</option>
            <option value="KRW">Won surcoreano (KRW)</option>
            <option value="CNY">Yuan chino (CNY)</option>
            <option value="CAD">Dólar canadiense (CAD)</option>
            <option value="AUD">Dólar australiano (AUD)</option>
            <option value="CHF">Franco suizo (CHF)</option>
            <option value="MXN">Peso mexicano (MXN)</option>
            <option value="BRL">Real brasileño (BRL)</option>
            <option value="INR">Rupia india (INR)</option>
          </select>
        </div>
        
        <div class="control-group">
          <label for="currency-display-select">Visualización:</label>
          <select id="currency-display-select">
            <option value="symbol">Símbolo (€, $, ¥)</option>
            <option value="code">Código (EUR, USD, JPY)</option>
            <option value="name">Nombre (euros, dólares)</option>
            <option value="narrowSymbol">Símbolo estrecho</option>
          </select>
        </div>
        
        <div class="control-group">
          <label for="currency-sign-select">Formato de signo:</label>
          <select id="currency-sign-select">
            <option value="standard">Estándar (-$100)</option>
            <option value="accounting">Contable (($100))</option>
          </select>
        </div>
        
        <div class="control-group">
          <label for="currency-min-digits">Mínimo decimales:</label>
          <input type="number" id="currency-min-digits" value="2" min="0" max="20">
        </div>
        
        <div class="control-group">
          <label for="currency-max-digits">Máximo decimales:</label>
          <input type="number" id="currency-max-digits" value="2" min="0" max="20">
        </div>
        
        <div class="control-group">
          <label>
            <input type="checkbox" id="currency-use-grouping" checked>
            Usar separadores de miles
          </label>
        </div>
        
        <div class="control-group">
          <label>
            <input type="checkbox" id="show-negative">
            Mostrar número negativo
          </label>
        </div>
      </div>
      
      <div class="demo-result">
        <h5>Resultado:</h5>
        <div id="formatted-currency-result" class="result-display">1.234.567,89 €</div>
        
        <h5>Ejemplos en diferentes locales:</h5>
        <div id="currency-locale-examples" class="result-display">Cargando ejemplos...</div>
        
        <h5>Análisis de opciones de formato:</h5>
        <div id="currency-format-analysis" class="result-display">Cargando análisis...</div>
        
        <h5>Información de la moneda:</h5>
        <div id="currency-info" class="result-display">Cargando información...</div>
        
        <h5>Código generado:</h5>
        <pre id="generated-currency-code" class="code-display">const formatter = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR'
});
console.log(formatter.format(1234567.89));</pre>
      </div>
    </div>
  `;

  // Referencias a elementos
  const amountInput = document.getElementById('amount-input');
  const localeSelect = document.getElementById('currency-locale-select');
  const currencySelect = document.getElementById('currency-code-select');
  const displaySelect = document.getElementById('currency-display-select');
  const signSelect = document.getElementById('currency-sign-select');
  const minDigitsInput = document.getElementById('currency-min-digits');
  const maxDigitsInput = document.getElementById('currency-max-digits');
  const useGroupingCheck = document.getElementById('currency-use-grouping');
  const showNegativeCheck = document.getElementById('show-negative');
  const resultDisplay = document.getElementById('formatted-currency-result');
  const localeExamplesDisplay = document.getElementById('currency-locale-examples');
  const formatAnalysisDisplay = document.getElementById('currency-format-analysis');
  const currencyInfoDisplay = document.getElementById('currency-info');
  const codeDisplay = document.getElementById('generated-currency-code');

  // Función para parsear números (acepta tanto coma como punto decimal)
  function parseInputNumber(value) {
    if (!value || value.trim() === '') return 0;
    
    // Reemplazar comas por puntos para parsing
    let normalizedValue = value.replace(/,/g, '.');
    
    // Verificar si hay múltiples puntos (formato de miles con puntos)
    const dotCount = (normalizedValue.match(/\./g) || []).length;
    if (dotCount > 1) {
      // Asumimos que el último punto es decimal y los anteriores son separadores de miles
      const lastDotIndex = normalizedValue.lastIndexOf('.');
      const integerPart = normalizedValue.substring(0, lastDotIndex).replace(/\./g, '');
      const decimalPart = normalizedValue.substring(lastDotIndex + 1);
      normalizedValue = integerPart + '.' + decimalPart;
    }
    
    const parsed = parseFloat(normalizedValue);
    return isNaN(parsed) ? 0 : parsed;
  }

  // Función para actualizar el resultado
  function updateCurrencyResult() {
    const amount = parseInputNumber(amountInput.value);
    const locale = localeSelect.value;
    const currency = currencySelect.value;
    const display = displaySelect.value;
    const sign = signSelect.value;
    const minDigits = parseInt(minDigitsInput.value) || 0;
    const maxDigits = parseInt(maxDigitsInput.value) || 0;
    const useGrouping = useGroupingCheck.checked;
    const showNegative = showNegativeCheck.checked;

    const finalAmount = showNegative ? -Math.abs(amount) : amount;

    try {
      // Crear formateador con opciones
      const options = {
        style: 'currency',
        currency: currency,
        currencyDisplay: display,
        currencySign: sign,
        minimumFractionDigits: minDigits,
        maximumFractionDigits: maxDigits,
        useGrouping: useGrouping
      };

      const formatter = new Intl.NumberFormat(locale, options);
      const formatted = formatter.format(finalAmount);
      
      // Mostrar resultado principal
      resultDisplay.textContent = formatted;
      resultDisplay.style.color = '#2d5a27';
      
      // Mostrar ejemplos en diferentes locales
      const examples = CurrencyFormatUtils.generateCurrencyExamples(finalAmount, currency);
      localeExamplesDisplay.innerHTML = examples.map(example => 
        `<div><strong>${example.locale}:</strong> ${example.formatted}</div>`
      ).join('');
      
      // Mostrar análisis de opciones de formato
      const analysis = CurrencyFormatUtils.analyzeFormattingOptions(finalAmount, currency, locale);
      formatAnalysisDisplay.innerHTML = `
        <div class="format-analysis">
          <h6>Opciones de visualización:</h6>
          ${analysis.displays.map(display => 
            `<div><strong>${display.type}:</strong> ${display.formatted}</div>`
          ).join('')}
          
          <h6>Formatos de signo (con números negativos):</h6>
          ${analysis.signs.map(sign => 
            `<div><strong>${sign.type}:</strong> Positivo: ${sign.positive}, Negativo: ${sign.negative}</div>`
          ).join('')}
        </div>
      `;
      
      // Mostrar información de la moneda
      const currencyInfo = CurrencyFormatUtils.getCurrencyInfo(currency);
      if (currencyInfo) {
        currencyInfoDisplay.innerHTML = `
          <div class="currency-info">
            <div><strong>Nombre:</strong> ${currencyInfo.name}</div>
            <div><strong>Símbolo:</strong> ${currencyInfo.symbol}</div>
            <div><strong>Código:</strong> ${currencyInfo.code}</div>
            <div><strong>Regiones:</strong> ${currencyInfo.regions.join(', ')}</div>
            <div><strong>Válida:</strong> ${CurrencyFormatUtils.isValidCurrency(currency) ? '✅ Sí' : '❌ No'}</div>
          </div>
        `;
      } else {
        currencyInfoDisplay.innerHTML = `<div>Información no disponible para ${currency}</div>`;
      }

      // Generar código
      const optionsCode = JSON.stringify(options, null, 2);
      codeDisplay.textContent = `// Formateo de moneda con Intl.NumberFormat
const amount = ${finalAmount};
const locale = '${locale}';

const options = ${optionsCode};

const formatter = new Intl.NumberFormat(locale, options);
const result = formatter.format(amount);

console.log(result); // "${formatted}"

// Ejemplo de uso práctico:
function formatCurrency(amount, locale = '${locale}', currency = '${currency}') {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
    currencyDisplay: '${display}',
    ${sign !== 'standard' ? `currencySign: '${sign}',` : ''}
    ${minDigits !== 2 ? `minimumFractionDigits: ${minDigits},` : ''}
    ${maxDigits !== 2 ? `maximumFractionDigits: ${maxDigits},` : ''}
    ${!useGrouping ? `useGrouping: false,` : ''}
  }).format(amount);
}

// Ejemplos de uso:
console.log(formatCurrency(${amount})); // ${formatted}
${examples.slice(0, 3).map(ex => 
  `console.log(formatCurrency(${amount}, '${ex.locale.match(/\(([^)]+)\)/)?.[1]?.toLowerCase().replace(' ', '-') || 'en-US'}', '${currency}')); // ${ex.formatted}`
).join('\n')}`;

    } catch (error) {
      resultDisplay.textContent = `Error: ${error.message}`;
      resultDisplay.style.color = '#dc3545';
      
      localeExamplesDisplay.innerHTML = `<div style="color: #dc3545;">Error al generar ejemplos: ${error.message}</div>`;
      formatAnalysisDisplay.innerHTML = `<div style="color: #dc3545;">Error en análisis: ${error.message}</div>`;
      currencyInfoDisplay.innerHTML = `<div style="color: #dc3545;">Error al obtener información: ${error.message}</div>`;
      
      codeDisplay.textContent = `// Error en la configuración:
// ${error.message}

// Verifica que:
// 1. El código de moneda '${currency}' sea válido
// 2. El locale '${locale}' sea compatible
// 3. Los valores numéricos sean correctos`;
    }
  }

  // Event listeners
  amountInput.addEventListener('input', updateCurrencyResult);
  localeSelect.addEventListener('change', updateCurrencyResult);
  currencySelect.addEventListener('change', updateCurrencyResult);
  displaySelect.addEventListener('change', updateCurrencyResult);
  signSelect.addEventListener('change', updateCurrencyResult);
  minDigitsInput.addEventListener('input', updateCurrencyResult);
  maxDigitsInput.addEventListener('input', updateCurrencyResult);
  useGroupingCheck.addEventListener('change', updateCurrencyResult);
  showNegativeCheck.addEventListener('change', updateCurrencyResult);

  // Inicializar
  updateCurrencyResult();
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
  createCurrencyFormatDemo();
});
