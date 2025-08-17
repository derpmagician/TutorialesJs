/**
 * Plural Rules Demo - Demo Interactivo para Intl.PluralRules
 * Demostración avanzada de reglas de pluralización según diferentes locales
 */

class PluralRulesUtils {
  constructor() {
    this.supportedLocales = [
      { code: 'es-ES', name: 'Español (España)', hasOrdinal: true },
      { code: 'en-US', name: 'English (US)', hasOrdinal: true },
      { code: 'pl', name: 'Polski (Polaco)', hasOrdinal: true },
      { code: 'ru', name: 'Русский (Ruso)', hasOrdinal: true },
      { code: 'ar', name: 'العربية (Árabe)', hasOrdinal: false },
      { code: 'zh-CN', name: '中文 (Chino)', hasOrdinal: false },
      { code: 'ja-JP', name: '日本語 (Japonés)', hasOrdinal: false },
      { code: 'fr-FR', name: 'Français (Francés)', hasOrdinal: true },
      { code: 'de-DE', name: 'Deutsch (Alemán)', hasOrdinal: true },
      { code: 'it-IT', name: 'Italiano (Italiano)', hasOrdinal: true },
      { code: 'pt-BR', name: 'Português (Brasil)', hasOrdinal: true },
      { code: 'cs', name: 'Čeština (Checo)', hasOrdinal: true },
      { code: 'ro', name: 'Română (Rumano)', hasOrdinal: true },
      { code: 'sl', name: 'Slovenščina (Esloveno)', hasOrdinal: true },
      { code: 'hr', name: 'Hrvatski (Croata)', hasOrdinal: true }
    ];

    // Definición de mensajes para diferentes idiomas y contextos
    this.messageTemplates = {
      'es-ES': {
        cardinal: {
          notifications: {
            zero: 'No tienes notificaciones',
            one: 'Tienes ${count} notificación',
            other: 'Tienes ${count} notificaciones'
          },
          files: {
            zero: 'No hay archivos',
            one: '${count} archivo',
            other: '${count} archivos'
          },
          comments: {
            zero: 'Sin comentarios',
            one: '${count} comentario',
            other: '${count} comentarios'
          },
          likes: {
            zero: 'Sin me gusta',
            one: '${count} me gusta',
            other: '${count} me gusta'
          }
        },
        ordinal: {
          position: {
            other: '${count}º lugar'
          },
          floor: {
            other: '${count}º piso'
          }
        }
      },
      'en-US': {
        cardinal: {
          notifications: {
            zero: 'You have no notifications',
            one: 'You have ${count} notification',
            other: 'You have ${count} notifications'
          },
          files: {
            zero: 'No files',
            one: '${count} file',
            other: '${count} files'
          },
          comments: {
            zero: 'No comments',
            one: '${count} comment',
            other: '${count} comments'
          },
          likes: {
            zero: 'No likes',
            one: '${count} like',
            other: '${count} likes'
          }
        },
        ordinal: {
          position: {
            one: '${count}st place',
            two: '${count}nd place',
            few: '${count}rd place',
            other: '${count}th place'
          },
          floor: {
            one: '${count}st floor',
            two: '${count}nd floor',
            few: '${count}rd floor',
            other: '${count}th floor'
          }
        }
      },
      'pl': {
        cardinal: {
          files: {
            zero: 'Brak plików',
            one: '${count} plik',
            few: '${count} pliki',
            many: '${count} plików'
          },
          notifications: {
            zero: 'Brak powiadomień',
            one: '${count} powiadomienie',
            few: '${count} powiadomienia',
            many: '${count} powiadomień'
          }
        },
        ordinal: {
          position: {
            other: '${count}. miejsce'
          }
        }
      },
      'ru': {
        cardinal: {
          files: {
            zero: 'Нет файлов',
            one: '${count} файл',
            few: '${count} файла',
            many: '${count} файлов'
          },
          notifications: {
            zero: 'Нет уведомлений',
            one: '${count} уведомление',
            few: '${count} уведомления',
            many: '${count} уведомлений'
          }
        },
        ordinal: {
          position: {
            other: '${count}-е место'
          }
        }
      },
      'ar': {
        cardinal: {
          files: {
            zero: 'لا توجد ملفات',
            one: 'ملف واحد',
            two: 'ملفان',
            few: '${count} ملفات',
            many: '${count} ملف',
            other: '${count} ملف'
          },
          notifications: {
            zero: 'لا توجد إشعارات',
            one: 'إشعار واحد',
            two: 'إشعاران',
            few: '${count} إشعارات',
            many: '${count} إشعار',
            other: '${count} إشعار'
          }
        }
      },
      'fr-FR': {
        cardinal: {
          files: {
            zero: 'Aucun fichier',
            one: '${count} fichier',
            other: '${count} fichiers'
          },
          notifications: {
            zero: 'Aucune notification',
            one: '${count} notification',
            other: '${count} notifications'
          }
        },
        ordinal: {
          position: {
            one: '${count}er place',
            other: '${count}ème place'
          }
        }
      }
    };

    this.testCases = [
      { name: 'Cero', value: 0 },
      { name: 'Uno', value: 1 },
      { name: 'Dos', value: 2 },
      { name: 'Tres', value: 3 },
      { name: 'Cinco', value: 5 },
      { name: 'Diez', value: 10 },
      { name: 'Once', value: 11 },
      { name: 'Doce', value: 12 },
      { name: 'Veintiuno', value: 21 },
      { name: 'Veintidós', value: 22 },
      { name: 'Cien', value: 100 },
      { name: 'Ciento uno', value: 101 }
    ];
  }

  /**
   * Crea un PluralRules con las opciones especificadas
   */
  createPluralRules(locale, type = 'cardinal') {
    try {
      return new Intl.PluralRules(locale, { type });
    } catch (error) {
      console.warn(`Error creando PluralRules para ${locale}:`, error);
      return new Intl.PluralRules('en-US', { type });
    }
  }

  /**
   * Obtiene la regla plural para un número específico
   */
  getRule(locale, type, number) {
    const pluralRules = this.createPluralRules(locale, type);
    return pluralRules.select(number);
  }

  /**
   * Genera una tabla de reglas para un rango de números
   */
  generateRulesTable(locale, type, start = 0, end = 20) {
    const pluralRules = this.createPluralRules(locale, type);
    const rules = {};
    
    for (let i = start; i <= end; i++) {
      const rule = pluralRules.select(i);
      if (!rules[rule]) {
        rules[rule] = [];
      }
      rules[rule].push(i);
    }
    
    return rules;
  }

  /**
   * Formatea un mensaje usando las reglas de pluralización
   */
  formatMessage(locale, type, category, count) {
    const template = this.messageTemplates[locale]?.[type]?.[category];
    if (!template) {
      return `Template not found for ${locale}/${type}/${category}`;
    }

    const rule = this.getRule(locale, type, count);
    const message = template[rule] || template.other || `No template for rule: ${rule}`;
    
    return message.replace('${count}', count);
  }

  /**
   * Analiza las reglas de pluralización para un locale específico
   */
  analyzeLocaleRules(locale) {
    const analysis = {
      locale,
      cardinal: this.generateRulesTable(locale, 'cardinal', 0, 100),
      ordinal: null,
      supportedRules: {
        cardinal: [],
        ordinal: []
      },
      examples: {
        cardinal: {},
        ordinal: {}
      }
    };

    // Analizar reglas cardinales
    analysis.supportedRules.cardinal = Object.keys(analysis.cardinal);
    
    // Generar ejemplos para reglas cardinales
    Object.keys(analysis.cardinal).forEach(rule => {
      const numbers = analysis.cardinal[rule];
      analysis.examples.cardinal[rule] = numbers.slice(0, 3); // Primeros 3 ejemplos
    });

    // Analizar reglas ordinales si están soportadas
    const localeData = this.supportedLocales.find(l => l.code === locale);
    if (localeData?.hasOrdinal) {
      analysis.ordinal = this.generateRulesTable(locale, 'ordinal', 1, 50);
      analysis.supportedRules.ordinal = Object.keys(analysis.ordinal);
      
      Object.keys(analysis.ordinal).forEach(rule => {
        const numbers = analysis.ordinal[rule];
        analysis.examples.ordinal[rule] = numbers.slice(0, 3);
      });
    }

    return analysis;
  }

  /**
   * Compara reglas entre diferentes locales
   */
  compareLocales(locales, type = 'cardinal', numbers = [0, 1, 2, 3, 5, 10]) {
    const comparison = {};
    
    locales.forEach(locale => {
      comparison[locale] = {};
      const pluralRules = this.createPluralRules(locale, type);
      
      numbers.forEach(num => {
        comparison[locale][num] = pluralRules.select(num);
      });
    });
    
    return comparison;
  }

  /**
   * Genera ejemplos de código para diferentes casos de uso
   */
  generateCodeExamples(locale, type, number, rule) {
    return {
      basic: this.generateBasicExample(locale, type, number, rule),
      messageSystem: this.generateMessageSystemExample(locale, type),
      advanced: this.generateAdvancedExample(locale, type),
      performance: this.generatePerformanceExample(locale, type)
    };
  }

  generateBasicExample(locale, type, number, rule) {
    return `// Ejemplo básico de Intl.PluralRules
const pluralRules = new Intl.PluralRules('${locale}', { type: '${type}' });

// Obtener regla para un número específico
const rule = pluralRules.select(${number});
console.log('Regla para ${number}:', rule); // "${rule}"

// Verificar opciones resueltas
const options = pluralRules.resolvedOptions();
console.log('Opciones:', options);`;
  }

  generateMessageSystemExample(locale, type) {
    const templates = this.messageTemplates[locale]?.[type];
    if (!templates) {
      return '// No hay templates disponibles para este locale';
    }

    const category = Object.keys(templates)[0];
    const template = templates[category];

    return `// Sistema de mensajes con PluralRules
const pluralRules = new Intl.PluralRules('${locale}', { type: '${type}' });

const messages = ${JSON.stringify(template, null, 2)};

function formatMessage(count) {
  const rule = pluralRules.select(count);
  const template = messages[rule] || messages.other;
  return template.replace('\${count}', count);
}

// Ejemplos de uso
console.log(formatMessage(0)); // "${this.formatMessage(locale, type, category, 0)}"
console.log(formatMessage(1)); // "${this.formatMessage(locale, type, category, 1)}"
console.log(formatMessage(5)); // "${this.formatMessage(locale, type, category, 5)}"`;
  }

  generateAdvancedExample(locale, type) {
    return `// Ejemplo avanzado con múltiples categorías
const pluralRules = new Intl.PluralRules('${locale}', { type: '${type}' });

class MessageFormatter {
  constructor(locale, messages) {
    this.pluralRules = new Intl.PluralRules(locale, { type: '${type}' });
    this.messages = messages;
  }
  
  format(category, count, ...args) {
    const rule = this.pluralRules.select(count);
    const template = this.messages[category]?.[rule] || 
                    this.messages[category]?.other || 
                    'Message not found';
    
    return template
      .replace(/\\\${count}/g, count)
      .replace(/\\\${(\\d+)}/g, (match, index) => args[index] || match);
  }
  
  getSupportedRules() {
    const rules = new Set();
    for (let i = 0; i <= 100; i++) {
      rules.add(this.pluralRules.select(i));
    }
    return Array.from(rules);
  }
}

// Uso del formatter
const formatter = new MessageFormatter('${locale}', {
  files: ${JSON.stringify(this.messageTemplates[locale]?.[type]?.files || {}, null, 4)},
  notifications: ${JSON.stringify(this.messageTemplates[locale]?.[type]?.notifications || {}, null, 4)}
});

console.log('Reglas soportadas:', formatter.getSupportedRules());
console.log(formatter.format('files', 3));
console.log(formatter.format('notifications', 1));`;
  }

  generatePerformanceExample(locale, type) {
    return `// Optimización de rendimiento
// ❌ Ineficiente: crear PluralRules en cada uso
function formatMessageBad(count, category) {
  const pluralRules = new Intl.PluralRules('${locale}', { type: '${type}' });
  const rule = pluralRules.select(count);
  return messages[category][rule];
}

// ✅ Eficiente: reutilizar PluralRules
const pluralRules = new Intl.PluralRules('${locale}', { type: '${type}' });
const messages = {
  files: { zero: 'No files', one: '1 file', other: '\${count} files' }
};

function formatMessageGood(count, category) {
  const rule = pluralRules.select(count);
  const template = messages[category][rule] || messages[category].other;
  return template.replace('\${count}', count);
}

// Cache para múltiples locales
const pluralRulesCache = new Map();

function getCachedPluralRules(locale, type = 'cardinal') {
  const key = \`\${locale}-\${type}\`;
  if (!pluralRulesCache.has(key)) {
    pluralRulesCache.set(key, new Intl.PluralRules(locale, { type }));
  }
  return pluralRulesCache.get(key);
}

// Uso con cache
const cachedRules = getCachedPluralRules('${locale}', '${type}');
console.log('Regla cached:', cachedRules.select(42));`;
  }
}

// Función principal para crear el demo
function createPluralRulesDemo() {
  const container = document.getElementById('plural-rules-demo');
  if (!container) return;

  const utils = new PluralRulesUtils();
  
  container.innerHTML = `
    <div class="demo-container">
      <h3>Demo Interactivo: Intl.PluralRules</h3>
      <div class="demo-content">
        <div class="controls">
          <div class="control-group">
            <label for="plural-locale">Idioma:</label>
            <select id="plural-locale">
              ${utils.supportedLocales.map(locale => 
                `<option value="${locale.code}">${locale.name}${locale.hasOrdinal ? ' (ordinal ✓)' : ''}</option>`
              ).join('')}
            </select>
          </div>
          
          <div class="control-group">
            <label for="plural-type">Tipo de regla:</label>
            <select id="plural-type">
              <option value="cardinal">Cardinal (contar)</option>
              <option value="ordinal">Ordinal (posición)</option>
            </select>
          </div>
          
          <div class="control-group">
            <label for="plural-number">Número a probar:</label>
            <input type="number" id="plural-number" value="1" min="0" step="1">
          </div>
          
          <div class="control-group">
            <label for="test-range">Probar rango:</label>
            <input type="range" id="test-range" min="0" max="100" value="1">
            <span id="range-value">1</span>
          </div>
          
          <div class="control-group">
            <label>Casos de prueba rápidos:</label>
            <div class="test-cases">
              ${utils.testCases.map(test => 
                `<button type="button" class="test-case-btn" data-value="${test.value}">${test.name} (${test.value})</button>`
              ).join('')}
            </div>
          </div>
        </div>
        
        <div class="output">
          <h4>Resultado:</h4>
          <div id="plural-result" class="result-box"></div>
          
          <h4>Análisis del Locale:</h4>
          <div id="locale-analysis" class="result-box"></div>
          
          <h4>Tabla de reglas (0-20):</h4>
          <div id="plural-table" class="result-box"></div>
          
          <h4>Sistema de mensajes:</h4>
          <div id="plural-messages" class="result-box"></div>
          
          <h4>Comparación entre locales:</h4>
          <div id="locale-comparison" class="result-box"></div>
          
          <h4>Código generado:</h4>
          <div class="code-tabs">
            <button class="tab-button active" data-tab="basic">Básico</button>
            <button class="tab-button" data-tab="messageSystem">Mensajes</button>
            <button class="tab-button" data-tab="advanced">Avanzado</button>
            <button class="tab-button" data-tab="performance">Rendimiento</button>
          </div>
          <pre id="plural-code" class="code-output"></pre>
        </div>
      </div>
    </div>
  `;
  
  const localeSelect = container.querySelector('#plural-locale');
  const typeSelect = container.querySelector('#plural-type');
  const numberInput = container.querySelector('#plural-number');
  const rangeSlider = container.querySelector('#test-range');
  const rangeValue = container.querySelector('#range-value');
  const resultDiv = container.querySelector('#plural-result');
  const localeAnalysisDiv = container.querySelector('#locale-analysis');
  const tableDiv = container.querySelector('#plural-table');
  const messagesDiv = container.querySelector('#plural-messages');
  const localeComparisonDiv = container.querySelector('#locale-comparison');
  const codeDiv = container.querySelector('#plural-code');

  let currentCodeType = 'basic';
  let currentExamples = {};

  function updateDemo() {
    const locale = localeSelect.value;
    const type = typeSelect.value;
    const number = parseInt(numberInput.value) || 0;

    // Verificar si el locale soporta ordinales
    const localeData = utils.supportedLocales.find(l => l.code === locale);
    if (type === 'ordinal' && !localeData?.hasOrdinal) {
      resultDiv.innerHTML = `
        <div class="warning">
          ⚠️ Este locale no soporta reglas ordinales o tiene soporte limitado.
          <br>Se mostrará comportamiento por defecto.
        </div>
      `;
    }

    // Resultado principal
    const rule = utils.getRule(locale, type, number);
    resultDiv.innerHTML = `
      <div class="main-result">
        <strong>Número:</strong> ${number}<br>
        <strong>Regla:</strong> <span class="rule-badge rule-${rule}">${rule}</span><br>
        <strong>Tipo:</strong> ${type === 'cardinal' ? 'Cardinal (conteo)' : 'Ordinal (posición)'}
      </div>
    `;

    // Análisis del locale
    const analysis = utils.analyzeLocaleRules(locale);
    let analysisHtml = `<div class="locale-info">`;
    analysisHtml += `<strong>Locale:</strong> ${locale}<br>`;
    analysisHtml += `<strong>Reglas cardinales:</strong> ${analysis.supportedRules.cardinal.map(r => `<span class="rule-badge rule-${r}">${r}</span>`).join(' ')}<br>`;
    
    if (analysis.supportedRules.ordinal.length > 0) {
      analysisHtml += `<strong>Reglas ordinales:</strong> ${analysis.supportedRules.ordinal.map(r => `<span class="rule-badge rule-${r}">${r}</span>`).join(' ')}<br>`;
    } else {
      analysisHtml += `<strong>Reglas ordinales:</strong> <span class="not-supported">No soportadas</span><br>`;
    }
    analysisHtml += `</div>`;
    localeAnalysisDiv.innerHTML = analysisHtml;

    // Tabla de reglas
    const rules = utils.generateRulesTable(locale, type, 0, 20);
    let tableHtml = '<div class="rules-table">';
    Object.entries(rules).forEach(([rule, numbers]) => {
      tableHtml += `
        <div class="rule-group">
          <span class="rule-badge rule-${rule}">${rule}</span>: 
          ${numbers.join(', ')}
        </div>
      `;
    });
    tableHtml += '</div>';
    tableDiv.innerHTML = tableHtml;

    // Sistema de mensajes
    const templates = utils.messageTemplates[locale]?.[type];
    if (templates) {
      let messagesHtml = '<div class="messages-demo">';
      Object.entries(templates).forEach(([category, template]) => {
        messagesHtml += `<div class="message-category">`;
        messagesHtml += `<h5>${category}:</h5>`;
        [0, 1, 2, 5, 10].forEach(count => {
          const message = utils.formatMessage(locale, type, category, count);
          const rule = utils.getRule(locale, type, count);
          messagesHtml += `
            <div class="message-example">
              <span class="count">${count}</span> → 
              <span class="rule-badge rule-${rule}">${rule}</span> → 
              "${message}"
            </div>
          `;
        });
        messagesHtml += `</div>`;
      });
      messagesHtml += '</div>';
      messagesDiv.innerHTML = messagesHtml;
    } else {
      messagesDiv.innerHTML = '<div class="no-templates">No hay templates de mensajes disponibles para este locale.</div>';
    }

    // Comparación entre locales
    const compareLocales = ['es-ES', 'en-US', 'pl', 'ar'].filter(l => l !== locale).slice(0, 3);
    compareLocales.push(locale);
    const comparison = utils.compareLocales(compareLocales, type, [0, 1, 2, 3, 5, 10, 21]);
    
    let comparisonHtml = '<div class="locale-comparison-table"><table>';
    comparisonHtml += '<thead><tr><th>Número</th>';
    compareLocales.forEach(loc => {
      const localeData = utils.supportedLocales.find(l => l.code === loc);
      comparisonHtml += `<th>${localeData?.name || loc}</th>`;
    });
    comparisonHtml += '</tr></thead><tbody>';
    
    [0, 1, 2, 3, 5, 10, 21].forEach(num => {
      comparisonHtml += `<tr><td><strong>${num}</strong></td>`;
      compareLocales.forEach(loc => {
        const rule = comparison[loc][num];
        comparisonHtml += `<td><span class="rule-badge rule-${rule}">${rule}</span></td>`;
      });
      comparisonHtml += '</tr>';
    });
    comparisonHtml += '</tbody></table></div>';
    localeComparisonDiv.innerHTML = comparisonHtml;

    // Generar ejemplos de código
    currentExamples = utils.generateCodeExamples(locale, type, number, rule);
    updateCodeDisplay();
  }

  function updateCodeDisplay() {
    const code = currentExamples[currentCodeType] || '// Código no disponible';
    codeDiv.textContent = code;
  }

  function generatePluralRulesCode(locale, type, number, rule) {
    return `// Intl.PluralRules para ${locale} (${type})
const pluralRules = new Intl.PluralRules('${locale}', { type: '${type}' });

// Obtener regla para ${number}
const rule = pluralRules.select(${number});
console.log('Regla:', rule); // "${rule}"

// Ejemplo de uso en sistema de mensajes
const messages = {
  zero: 'No items',
  one: 'One item', 
  other: '\${count} items'
};

function formatMessage(count) {
  const rule = pluralRules.select(count);
  const template = messages[rule] || messages.other;
  return template.replace('\${count}', count);
}

console.log(formatMessage(${number})); // Resultado según la regla`;
  }
  
  // Event listeners
  localeSelect.addEventListener('change', updateDemo);
  typeSelect.addEventListener('change', updateDemo);
  numberInput.addEventListener('input', updateDemo);
  
  rangeSlider.addEventListener('input', (e) => {
    const value = e.target.value;
    rangeValue.textContent = value;
    numberInput.value = value;
    updateDemo();
  });
  
  // Sincronizar slider con input
  numberInput.addEventListener('input', (e) => {
    const value = Math.max(0, Math.min(100, parseInt(e.target.value) || 0));
    rangeSlider.value = value;
    rangeValue.textContent = value;
  });

  // Event listeners para casos de prueba
  container.querySelectorAll('.test-case-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const value = parseInt(e.target.dataset.value);
      numberInput.value = value;
      rangeSlider.value = value;
      rangeValue.textContent = value;
      updateDemo();
    });
  });

  // Event listeners para tabs de código
  container.querySelectorAll('.tab-button').forEach(button => {
    button.addEventListener('click', (e) => {
      container.querySelectorAll('.tab-button').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      currentCodeType = e.target.dataset.tab;
      updateCodeDisplay();
    });
  });
  
  // Inicializar
  updateDemo();
}

// Auto-inicialización cuando se detecta el elemento
document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('plural-rules-demo')) {
    createPluralRulesDemo();
  }
});

// Exportar para uso en otros módulos si es necesario
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { createPluralRulesDemo, PluralRulesUtils };
}
