/**
 * Collator Demo - Demo Interactivo para Intl.Collator
 * Demostración avanzada de comparación y ordenación de cadenas según diferentes locales
 */

class CollatorUtils {
  constructor() {
    this.supportedLocales = [
      { code: 'es-ES', name: 'Español (España)' },
      { code: 'es-MX', name: 'Español (México)' },
      { code: 'en-US', name: 'English (US)' },
      { code: 'en-GB', name: 'English (UK)' },
      { code: 'de-DE', name: 'Deutsch (Alemania)' },
      { code: 'fr-FR', name: 'Français (Francia)' },
      { code: 'it-IT', name: 'Italiano (Italia)' },
      { code: 'pt-BR', name: 'Português (Brasil)' },
      { code: 'ja-JP', name: '日本語 (Japón)' },
      { code: 'zh-CN', name: '中文 (China)' },
      { code: 'ar-SA', name: 'العربية (Arabia Saudita)' },
      { code: 'ru-RU', name: 'Русский (Rusia)' },
      { code: 'sv-SE', name: 'Svenska (Suecia)' },
      { code: 'da-DK', name: 'Dansk (Dinamarca)' },
      { code: 'fi-FI', name: 'Suomi (Finlandia)' }
    ];

    this.sampleTexts = {
      spanish: [
        'café', 'Café', 'CAFÉ', 'cafe',
        'ñoño', 'Ñoño', 'nono', 'ÑOÑO',
        'ángel', 'Angel', 'ÁNGEL', 'angel',
        'José María', 'josé maría', 'JOSÉ MARÍA', 'Jose Maria',
        'zürich', 'Zürich', 'zurich', 'ZÜRICH'
      ],
      english: [
        'apple', 'Apple', 'APPLE',
        'banana', 'Banana', 'BANANA',
        'cherry', 'Cherry', 'CHERRY',
        'date', 'Date', 'DATE',
        'elderberry', 'Elderberry', 'ELDERBERRY'
      ],
      mixed: [
        'α (alpha)', 'β (beta)', 'γ (gamma)',
        'café', 'naïve', 'résumé',
        '北京', '上海', '广州',
        'москва', 'санкт-петербург',
        'α1', 'α10', 'α2', 'α20'
      ],
      numbers: [
        'item1', 'item10', 'item2', 'item20', 'item3',
        'file1.txt', 'file10.txt', 'file2.txt', 'file21.txt',
        'version1.0', 'version1.10', 'version1.2', 'version2.0'
      ],
      punctuation: [
        'hello, world', 'hello world', 'hello! world',
        'test-case', 'testcase', 'test case',
        'user@domain.com', 'user domain com', 'user.domain.com'
      ]
    };
  }

  /**
   * Crea un collator con las opciones especificadas
   */
  createCollator(locale, options = {}) {
    try {
      return new Intl.Collator(locale, options);
    } catch (error) {
      console.warn(`Error creando collator para ${locale}:`, error);
      return new Intl.Collator('en-US', options);
    }
  }

  /**
   * Interpreta el resultado de comparación
   */
  interpretComparison(result) {
    if (result < 0) return 'El primer texto va antes';
    if (result > 0) return 'El primer texto va después';
    return 'Los textos son equivalentes';
  }

  /**
   * Obtiene lista de textos desde textarea
   */
  getTextList(textAreaValue) {
    return textAreaValue
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 0);
  }

  /**
   * Demuestra diferentes casos de sensibilidad
   */
  demonstrateSensitivity(text1, text2, locale) {
    const sensitivities = ['base', 'accent', 'case', 'variant'];
    const results = {};
    
    sensitivities.forEach(sensitivity => {
      const collator = this.createCollator(locale, { sensitivity });
      const comparison = collator.compare(text1, text2);
      results[sensitivity] = {
        result: comparison,
        interpretation: this.interpretComparison(comparison),
        equal: comparison === 0
      };
    });
    
    return results;
  }

  /**
   * Compara ordenación entre diferentes locales
   */
  compareLocalesSorting(textList, options = {}) {
    const comparison = {};
    
    this.supportedLocales.slice(0, 6).forEach(({ code, name }) => {
      try {
        const collator = this.createCollator(code, options);
        const sorted = [...textList].sort(collator.compare);
        comparison[code] = {
          name,
          sorted,
          different: JSON.stringify(sorted) !== JSON.stringify(textList.sort())
        };
      } catch (error) {
        comparison[code] = {
          name,
          error: error.message
        };
      }
    });
    
    return comparison;
  }

  /**
   * Analiza características de ordenación específicas
   */
  analyzeCollatorFeatures(locale, options = {}) {
    const collator = this.createCollator(locale, options);
    const resolvedOptions = collator.resolvedOptions();
    
    // Pruebas específicas
    const tests = {
      caseHandling: {
        'a vs A': collator.compare('a', 'A'),
        'Z vs z': collator.compare('Z', 'z')
      },
      accentHandling: {
        'a vs á': collator.compare('a', 'á'),
        'e vs é': collator.compare('e', 'é')
      },
      numericSorting: {
        'item2 vs item10': collator.compare('item2', 'item10'),
        '2 vs 10': collator.compare('2', '10')
      },
      punctuationHandling: {
        'test vs test!': collator.compare('test', 'test!'),
        'hello vs hello,': collator.compare('hello', 'hello,')
      }
    };
    
    return {
      resolvedOptions,
      tests,
      isNumericAware: tests.numericSorting['item2 vs item10'] < 0
    };
  }

  /**
   * Genera ejemplos de código avanzados
   */
  generateAdvancedExamples(locale, options, textList, comparisonTexts) {
    const collator = this.createCollator(locale, options);
    const sortedList = [...textList].sort(collator.compare);
    
    return {
      basic: this.generateBasicCode(locale, options, comparisonTexts),
      sorting: this.generateSortingCode(locale, options, textList, sortedList),
      advanced: this.generateAdvancedCode(locale, options),
      performance: this.generatePerformanceCode(locale, options)
    };
  }

  generateBasicCode(locale, options, [text1, text2]) {
    const collator = this.createCollator(locale, options);
    const result = collator.compare(text1, text2);
    
    return `// Comparación básica con Intl.Collator
const collator = new Intl.Collator('${locale}', ${JSON.stringify(options, null, 2)});

// Comparar dos textos
const result = collator.compare('${text1}', '${text2}');
console.log('Resultado:', result); // ${result}
console.log('Interpretación:', '${this.interpretComparison(result)}');

// Verificar igualdad
const areEqual = result === 0;
console.log('¿Son iguales?', areEqual); // ${result === 0}`;
  }

  generateSortingCode(locale, options, originalList, sortedList) {
    return `// Ordenación de arrays con Intl.Collator
const collator = new Intl.Collator('${locale}', ${JSON.stringify(options, null, 2)});

const textos = ${JSON.stringify(originalList, null, 2)};

// Ordenar usando el collator
const textosOrdenados = textos.sort(collator.compare);
console.log('Ordenados:', textosOrdenados);
// Resultado: ${JSON.stringify(sortedList)}

// Crear una copia antes de ordenar (recomendado)
const textosOriginales = [...textos];
const textosOrdenadosCopia = textosOriginales.sort(collator.compare);`;
  }

  generateAdvancedCode(locale, options) {
    return `// Funciones avanzadas con Intl.Collator
const collator = new Intl.Collator('${locale}', ${JSON.stringify(options, null, 2)});

// Obtener opciones resueltas
const resolvedOptions = collator.resolvedOptions();
console.log('Opciones resueltas:', resolvedOptions);

// Búsqueda case-insensitive
function buscarTexto(lista, busqueda) {
  const collatorBusqueda = new Intl.Collator('${locale}', { 
    sensitivity: 'base',
    usage: 'search'
  });
  
  return lista.filter(item => 
    collatorBusqueda.compare(item, busqueda) === 0
  );
}

// Agrupación por equivalencia
function agruparEquivalentes(lista) {
  const grupos = [];
  const collatorBase = new Intl.Collator('${locale}', { sensitivity: 'base' });
  
  lista.forEach(item => {
    const grupoExistente = grupos.find(grupo => 
      collatorBase.compare(grupo[0], item) === 0
    );
    
    if (grupoExistente) {
      grupoExistente.push(item);
    } else {
      grupos.push([item]);
    }
  });
  
  return grupos;
}`;
  }

  generatePerformanceCode(locale, options) {
    return `// Optimización de rendimiento con Intl.Collator
// Crear el collator una vez y reutilizarlo
const collator = new Intl.Collator('${locale}', ${JSON.stringify(options, null, 2)});

// ❌ Ineficiente: crear collator en cada comparación
function sortBad(array) {
  return array.sort((a, b) => new Intl.Collator('${locale}').compare(a, b));
}

// ✅ Eficiente: reutilizar collator
function sortGood(array) {
  return array.sort(collator.compare);
}

// Para arrays muy grandes, considerar usar un índice
function createSortIndex(array) {
  return array
    .map((item, index) => ({ item, index, key: item.toLowerCase() }))
    .sort((a, b) => collator.compare(a.key, b.key))
    .map(entry => entry.item);
}

// Comparación con medición de tiempo
console.time('Ordenación con Collator');
const resultado = textos.sort(collator.compare);
console.timeEnd('Ordenación con Collator');`;
  }
}

// Función principal para crear el demo
function createCollatorDemo() {
  const demoContainer = document.getElementById('collator-demo');
  if (!demoContainer) return;

  const utils = new CollatorUtils();

  // Crear elementos del demo
  demoContainer.innerHTML = `
    <div class="demo-container">
      <h4>Demo Interactivo: Comparación de Cadenas con Intl.Collator</h4>
      <div class="demo-controls">
        <div class="control-group">
          <label for="collator-locale-select">Locale:</label>
          <select id="collator-locale-select">
            ${utils.supportedLocales.map(locale => 
              `<option value="${locale.code}">${locale.name}</option>`
            ).join('')}
          </select>
        </div>
        
        <div class="control-group">
          <label for="sensitivity-select">Sensibilidad:</label>
          <select id="sensitivity-select">
            <option value="variant">Variant (todas las diferencias)</option>
            <option value="case">Case (base + mayúsculas)</option>
            <option value="accent">Accent (base + acentos)</option>
            <option value="base">Base (solo letras base)</option>
          </select>
        </div>
        
        <div class="control-group">
          <label for="usage-select">Uso:</label>
          <select id="usage-select">
            <option value="sort">Sort (ordenación)</option>
            <option value="search">Search (búsqueda)</option>
          </select>
        </div>
        
        <div class="control-group">
          <label for="case-first-select">Prioridad mayúsculas:</label>
          <select id="case-first-select">
            <option value="false">Sin prioridad</option>
            <option value="upper">Mayúsculas primero</option>
            <option value="lower">Minúsculas primero</option>
          </select>
        </div>
        
        <div class="control-group">
          <label>
            <input type="checkbox" id="ignore-punctuation">
            Ignorar puntuación
          </label>
        </div>
        
        <div class="control-group">
          <label>
            <input type="checkbox" id="numeric-sorting">
            Ordenación numérica
          </label>
        </div>
        
        <div class="control-group">
          <label for="text-list">Lista de textos para ordenar:</label>
          <textarea id="text-list" rows="6" placeholder="Ingresa una palabra por línea">${utils.sampleTexts.spanish.join('\n')}</textarea>
          <small>Una palabra o frase por línea</small>
        </div>
        
        <div class="control-group">
          <label>Ejemplos predefinidos:</label>
          <div class="example-buttons">
            <button type="button" id="example-spanish">Español</button>
            <button type="button" id="example-english">English</button>
            <button type="button" id="example-mixed">Internacional</button>
            <button type="button" id="example-numbers">Números</button>
            <button type="button" id="example-punctuation">Puntuación</button>
          </div>
        </div>
        
        <div class="control-group">
          <label for="compare-text1">Comparar texto 1:</label>
          <input type="text" id="compare-text1" value="café" placeholder="Primer texto">
        </div>
        
        <div class="control-group">
          <label for="compare-text2">Comparar texto 2:</label>
          <input type="text" id="compare-text2" value="Café" placeholder="Segundo texto">
        </div>
      </div>
      
      <div class="demo-result">
        <h5>Resultado de comparación:</h5>
        <div id="comparison-result" class="result-display">0 (iguales)</div>
        
        <h5>Análisis de sensibilidad:</h5>
        <div id="sensitivity-analysis" class="result-display">Análisis aparecerá aquí</div>
        
        <h5>Lista ordenada:</h5>
        <div id="sorted-list" class="result-display">Lista ordenada aparecerá aquí</div>
        
        <h5>Comparación entre locales:</h5>
        <div id="locale-comparison" class="result-display">Comparación aparecerá aquí</div>
        
        <h5>Características del Collator:</h5>
        <div id="collator-features" class="result-display">Características aparecerán aquí</div>
        
        <h5>Código generado:</h5>
        <div class="code-tabs">
          <button class="tab-button active" data-tab="basic">Básico</button>
          <button class="tab-button" data-tab="sorting">Ordenación</button>
          <button class="tab-button" data-tab="advanced">Avanzado</button>
          <button class="tab-button" data-tab="performance">Rendimiento</button>
        </div>
        <pre id="generated-collator-code" class="code-display">// Código generado...</pre>
      </div>
    </div>
  `;

  // Referencias a elementos
  const localeSelect = document.getElementById('collator-locale-select');
  const sensitivitySelect = document.getElementById('sensitivity-select');
  const usageSelect = document.getElementById('usage-select');
  const caseFirstSelect = document.getElementById('case-first-select');
  const ignorePunctuationCheck = document.getElementById('ignore-punctuation');
  const numericSortingCheck = document.getElementById('numeric-sorting');
  const textListArea = document.getElementById('text-list');
  const compareText1 = document.getElementById('compare-text1');
  const compareText2 = document.getElementById('compare-text2');
  const comparisonResult = document.getElementById('comparison-result');
  const sensitivityAnalysis = document.getElementById('sensitivity-analysis');
  const sortedListDisplay = document.getElementById('sorted-list');
  const localeComparison = document.getElementById('locale-comparison');
  const collatorFeatures = document.getElementById('collator-features');
  const codeDisplay = document.getElementById('generated-collator-code');

  let currentCodeType = 'basic';
  let currentExamples = {};

  // Función para crear collator con opciones actuales
  function createCollator() {
    const options = {
      sensitivity: sensitivitySelect.value,
      usage: usageSelect.value,
      ignorePunctuation: ignorePunctuationCheck.checked,
      numeric: numericSortingCheck.checked
    };

    if (caseFirstSelect.value !== 'false') {
      options.caseFirst = caseFirstSelect.value;
    }

    return utils.createCollator(localeSelect.value, options);
  }

  // Función para obtener opciones actuales
  function getCurrentOptions() {
    const options = {
      sensitivity: sensitivitySelect.value,
      usage: usageSelect.value,
      ignorePunctuation: ignorePunctuationCheck.checked,
      numeric: numericSortingCheck.checked
    };

    if (caseFirstSelect.value !== 'false') {
      options.caseFirst = caseFirstSelect.value;
    }

    return options;
  }

  // Función para actualizar los resultados
  function updateCollatorResults() {
    const locale = localeSelect.value;
    const options = getCurrentOptions();
    const text1 = compareText1.value;
    const text2 = compareText2.value;
    const textList = utils.getTextList(textListArea.value);

    // Crear collator
    const collator = createCollator();
    
    // Resultado de comparación
    const comparisonValue = collator.compare(text1, text2);
    const interpretation = utils.interpretComparison(comparisonValue);
    comparisonResult.innerHTML = `
      <strong>Resultado:</strong> ${comparisonValue}<br>
      <strong>Interpretación:</strong> ${interpretation}<br>
      <strong>Son iguales:</strong> ${comparisonValue === 0 ? '✅ Sí' : '❌ No'}
    `;

    // Análisis de sensibilidad
    const sensitivityResults = utils.demonstrateSensitivity(text1, text2, locale);
    let sensitivityHtml = '<table style="width:100%; border-collapse: collapse;">';
    sensitivityHtml += '<tr><th>Sensibilidad</th><th>Resultado</th><th>Interpretación</th></tr>';
    
    Object.entries(sensitivityResults).forEach(([sensitivity, result]) => {
      const isCurrentSensitivity = sensitivity === options.sensitivity;
      const rowClass = isCurrentSensitivity ? 'style="background-color: #e3f2fd;"' : '';
      sensitivityHtml += `
        <tr ${rowClass}>
          <td>${sensitivity}${isCurrentSensitivity ? ' (actual)' : ''}</td>
          <td>${result.result}</td>
          <td>${result.interpretation}</td>
        </tr>
      `;
    });
    sensitivityHtml += '</table>';
    sensitivityAnalysis.innerHTML = sensitivityHtml;

    // Lista ordenada
    if (textList.length > 0) {
      const sortedList = [...textList].sort(collator.compare);
      const isChanged = JSON.stringify(sortedList) !== JSON.stringify(textList);
      
      sortedListDisplay.innerHTML = `
        <div style="margin-bottom: 10px;">
          <strong>Original:</strong> [${textList.join(', ')}]<br>
          <strong>Ordenada:</strong> [${sortedList.join(', ')}]<br>
          <strong>¿Cambió el orden?</strong> ${isChanged ? '✅ Sí' : '❌ No'}
        </div>
      `;
    }

    // Comparación entre locales
    if (textList.length > 0) {
      const localeComparison = utils.compareLocalesSorting(textList, options);
      let comparisonHtml = '<div style="font-size: 0.9em;">';
      
      Object.entries(localeComparison).forEach(([code, result]) => {
        if (result.error) {
          comparisonHtml += `<div><strong>${result.name}:</strong> Error - ${result.error}</div>`;
        } else {
          const isDifferent = result.different ? '🔄' : '➡️';
          comparisonHtml += `
            <div style="margin-bottom: 5px;">
              <strong>${result.name} ${isDifferent}:</strong> 
              [${result.sorted.slice(0, 5).join(', ')}${result.sorted.length > 5 ? '...' : ''}]
            </div>
          `;
        }
      });
      comparisonHtml += '</div>';
      document.getElementById('locale-comparison').innerHTML = comparisonHtml;
    }

    // Características del collator
    const features = utils.analyzeCollatorFeatures(locale, options);
    let featuresHtml = '<div style="font-size: 0.9em;">';
    featuresHtml += '<strong>Opciones resueltas:</strong><br>';
    featuresHtml += `<code>${JSON.stringify(features.resolvedOptions, null, 2)}</code><br><br>`;
    featuresHtml += '<strong>Pruebas específicas:</strong><br>';
    
    Object.entries(features.tests).forEach(([category, tests]) => {
      featuresHtml += `<strong>${category}:</strong><br>`;
      Object.entries(tests).forEach(([test, result]) => {
        featuresHtml += `  • ${test}: ${result}<br>`;
      });
    });
    
    featuresHtml += `<br><strong>Ordenación numérica activa:</strong> ${features.isNumericAware ? '✅ Sí' : '❌ No'}`;
    featuresHtml += '</div>';
    collatorFeatures.innerHTML = featuresHtml;

    // Generar ejemplos de código
    currentExamples = utils.generateAdvancedExamples(
      locale, 
      options, 
      textList, 
      [text1, text2]
    );

    // Mostrar código según el tab activo
    updateCodeDisplay();
  }

  // Función para actualizar la visualización del código
  function updateCodeDisplay() {
    const code = currentExamples[currentCodeType] || '// Código no disponible';
    codeDisplay.textContent = code;
  }

  // Event listeners
  localeSelect.addEventListener('change', updateCollatorResults);
  sensitivitySelect.addEventListener('change', updateCollatorResults);
  usageSelect.addEventListener('change', updateCollatorResults);
  caseFirstSelect.addEventListener('change', updateCollatorResults);
  ignorePunctuationCheck.addEventListener('change', updateCollatorResults);
  numericSortingCheck.addEventListener('change', updateCollatorResults);
  textListArea.addEventListener('input', updateCollatorResults);
  compareText1.addEventListener('input', updateCollatorResults);
  compareText2.addEventListener('input', updateCollatorResults);

  // Event listeners para ejemplos predefinidos
  document.getElementById('example-spanish').addEventListener('click', () => {
    textListArea.value = utils.sampleTexts.spanish.join('\n');
    updateCollatorResults();
  });

  document.getElementById('example-english').addEventListener('click', () => {
    textListArea.value = utils.sampleTexts.english.join('\n');
    updateCollatorResults();
  });

  document.getElementById('example-mixed').addEventListener('click', () => {
    textListArea.value = utils.sampleTexts.mixed.join('\n');
    updateCollatorResults();
  });

  document.getElementById('example-numbers').addEventListener('click', () => {
    textListArea.value = utils.sampleTexts.numbers.join('\n');
    numericSortingCheck.checked = true;
    updateCollatorResults();
  });

  document.getElementById('example-punctuation').addEventListener('click', () => {
    textListArea.value = utils.sampleTexts.punctuation.join('\n');
    ignorePunctuationCheck.checked = true;
    updateCollatorResults();
  });

  // Event listeners para tabs de código
  document.querySelectorAll('.tab-button').forEach(button => {
    button.addEventListener('click', (e) => {
      document.querySelectorAll('.tab-button').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      currentCodeType = e.target.dataset.tab;
      updateCodeDisplay();
    });
  });

  // Inicializar
  updateCollatorResults();
}

// Auto-inicialización cuando se detecta el elemento
document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('collator-demo')) {
    createCollatorDemo();
  }
});

// Exportar para uso en otros módulos si es necesario
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { createCollatorDemo, CollatorUtils };
}
