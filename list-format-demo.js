/**
 * List Format Demo - Demo Interactivo para Intl.ListFormat
 * Demostración avanzada de formateo de listas según diferentes locales y tipos
 */

class ListFormatUtils {
  constructor() {
    this.supportedLocales = [
      { code: 'es-ES', name: 'Español (España)', hasConjunction: true, hasDisjunction: true },
      { code: 'es-MX', name: 'Español (México)', hasConjunction: true, hasDisjunction: true },
      { code: 'en-US', name: 'English (US)', hasConjunction: true, hasDisjunction: true },
      { code: 'en-GB', name: 'English (UK)', hasConjunction: true, hasDisjunction: true },
      { code: 'fr-FR', name: 'Français (Francia)', hasConjunction: true, hasDisjunction: true },
      { code: 'de-DE', name: 'Deutsch (Alemania)', hasConjunction: true, hasDisjunction: true },
      { code: 'it-IT', name: 'Italiano (Italia)', hasConjunction: true, hasDisjunction: true },
      { code: 'pt-BR', name: 'Português (Brasil)', hasConjunction: true, hasDisjunction: true },
      { code: 'ja-JP', name: '日本語 (Japonés)', hasConjunction: true, hasDisjunction: true },
      { code: 'zh-CN', name: '中文 (Chino)', hasConjunction: true, hasDisjunction: true },
      { code: 'ko-KR', name: '한국어 (Coreano)', hasConjunction: true, hasDisjunction: true },
      { code: 'ru-RU', name: 'Русский (Ruso)', hasConjunction: true, hasDisjunction: true },
      { code: 'ar-SA', name: 'العربية (Árabe)', hasConjunction: true, hasDisjunction: true },
      { code: 'hi-IN', name: 'हिन्दी (Hindi)', hasConjunction: true, hasDisjunction: true },
      { code: 'th-TH', name: 'ไทย (Tailandés)', hasConjunction: true, hasDisjunction: true }
    ];

    this.listExamples = {
      frameworks: {
        name: 'Frameworks JS',
        items: ['React', 'Vue', 'Angular', 'Svelte', 'Next.js', 'Nuxt.js'],
        description: 'Frameworks populares de JavaScript'
      },
      fruits: {
        name: 'Frutas',
        items: ['manzana', 'naranja', 'plátano', 'fresa', 'uva', 'mango'],
        description: 'Lista de frutas comunes'
      },
      colors: {
        name: 'Colores',
        items: ['rojo', 'verde', 'azul', 'amarillo', 'morado', 'naranja'],
        description: 'Colores básicos'
      },
      countries: {
        name: 'Países',
        items: ['España', 'Francia', 'Italia', 'Alemania', 'Portugal', 'Reino Unido'],
        description: 'Países europeos'
      },
      foods: {
        name: 'Comidas',
        items: ['pizza', 'hamburguesa', 'sushi', 'tacos', 'pasta', 'paella'],
        description: 'Comidas internacionales'
      },
      units: {
        name: 'Unidades',
        items: ['5 km', '3 horas', '2 minutos', '10 segundos', '1 año', '6 meses'],
        description: 'Unidades de medida'
      },
      languages: {
        name: 'Idiomas',
        items: ['español', 'inglés', 'francés', 'alemán', 'japonés', 'chino'],
        description: 'Idiomas del mundo'
      },
      cities: {
        name: 'Ciudades',
        items: ['Madrid', 'Barcelona', 'Valencia', 'Sevilla', 'Bilbao', 'Zaragoza'],
        description: 'Ciudades españolas'
      },
      sports: {
        name: 'Deportes',
        items: ['fútbol', 'tenis', 'baloncesto', 'natación', 'atletismo', 'ciclismo'],
        description: 'Deportes populares'
      },
      instruments: {
        name: 'Instrumentos',
        items: ['piano', 'guitarra', 'violín', 'batería', 'flauta', 'saxofón'],
        description: 'Instrumentos musicales'
      },
      professions: {
        name: 'Profesiones',
        items: ['médico', 'profesor', 'ingeniero', 'abogado', 'artista', 'chef'],
        description: 'Profesiones comunes'
      },
      animals: {
        name: 'Animales',
        items: ['perro', 'gato', 'león', 'elefante', 'tigre', 'jirafa'],
        description: 'Animales diversos'
      }
    };

    this.typeInfo = {
      conjunction: {
        name: 'Conjunción',
        description: 'Une elementos con "y" o "and"',
        examples: ['A y B', 'A, B and C', 'A, B et C'],
        usage: 'Para listas inclusivas donde todos los elementos están presentes'
      },
      disjunction: {
        name: 'Disyunción',
        description: 'Une elementos con "o" u "or"',
        examples: ['A o B', 'A, B or C', 'A, B ou C'],
        usage: 'Para listas de opciones donde se elige uno o algunos elementos'
      },
      unit: {
        name: 'Unidad',
        description: 'Une elementos sin conjunción explícita',
        examples: ['A, B', 'A, B, C', 'A B C'],
        usage: 'Para listas de unidades o medidas'
      }
    };

    this.styleInfo = {
      long: {
        name: 'Largo',
        description: 'Forma completa con conjunciones completas',
        characteristics: ['Conjunciones completas', 'Espaciado estándar', 'Más legible']
      },
      short: {
        name: 'Corto',
        description: 'Forma abreviada cuando sea posible',
        characteristics: ['Conjunciones abreviadas', 'Menos espacios', 'Más compacto']
      },
      narrow: {
        name: 'Estrecho',
        description: 'Forma más compacta posible',
        characteristics: ['Mínimo espaciado', 'Conjunciones muy cortas', 'Ultra compacto']
      }
    };
  }

  /**
   * Verifica si Intl.ListFormat está soportado
   */
  isSupported() {
    return typeof Intl.ListFormat !== 'undefined';
  }

  /**
   * Crea un formateador de listas con las opciones especificadas
   */
  createListFormat(locale, type, style) {
    if (!this.isSupported()) {
      return null;
    }

    try {
      return new Intl.ListFormat(locale, { type, style });
    } catch (error) {
      console.warn(`Error creando ListFormat para ${locale}/${type}/${style}:`, error);
      return new Intl.ListFormat('en-US', { type, style });
    }
  }

  /**
   * Formatea una lista de elementos
   */
  formatList(items, locale, type, style) {
    const formatter = this.createListFormat(locale, type, style);
    
    if (!formatter) {
      return this.fallbackFormat(items, type);
    }

    return formatter.format(items);
  }

  /**
   * Obtiene las partes formateadas de una lista
   */
  formatToParts(items, locale, type, style) {
    const formatter = this.createListFormat(locale, type, style);
    
    if (!formatter || !formatter.formatToParts) {
      return this.fallbackFormatToParts(items, type);
    }

    try {
      return formatter.formatToParts(items);
    } catch (error) {
      console.warn('formatToParts no soportado, usando fallback');
      return this.fallbackFormatToParts(items, type);
    }
  }

  /**
   * Fallback para navegadores sin soporte
   */
  fallbackFormat(items, type) {
    if (items.length === 0) return '';
    if (items.length === 1) return items[0];
    
    const conjunction = type === 'disjunction' ? ' o ' : type === 'unit' ? ', ' : ' y ';
    
    if (items.length === 2) {
      return items.join(conjunction);
    }
    
    const allButLast = items.slice(0, -1);
    const last = items[items.length - 1];
    
    return allButLast.join(', ') + conjunction + last;
  }

  /**
   * Fallback para formatToParts
   */
  fallbackFormatToParts(items, type) {
    if (items.length === 0) return [];
    if (items.length === 1) return [{ type: 'element', value: items[0] }];
    
    const parts = [];
    const conjunction = type === 'disjunction' ? ' o ' : type === 'unit' ? ', ' : ' y ';
    
    for (let i = 0; i < items.length; i++) {
      parts.push({ type: 'element', value: items[i] });
      
      if (i < items.length - 2) {
        parts.push({ type: 'literal', value: ', ' });
      } else if (i === items.length - 2) {
        parts.push({ type: 'literal', value: conjunction });
      }
    }
    
    return parts;
  }

  /**
   * Compara formateo entre diferentes tipos
   */
  compareTypes(items, locale, style) {
    const comparison = {};
    
    ['conjunction', 'disjunction', 'unit'].forEach(type => {
      comparison[type] = this.formatList(items, locale, type, style);
    });
    
    return comparison;
  }

  /**
   * Compara formateo entre diferentes estilos
   */
  compareStyles(items, locale, type) {
    const comparison = {};
    
    ['long', 'short', 'narrow'].forEach(style => {
      comparison[style] = this.formatList(items, locale, type, style);
    });
    
    return comparison;
  }

  /**
   * Compara formateo entre diferentes locales
   */
  compareLocales(items, type, style, locales) {
    const comparison = {};
    
    locales.forEach(locale => {
      comparison[locale] = this.formatList(items, locale, type, style);
    });
    
    return comparison;
  }

  /**
   * Analiza las diferencias en formateo
   */
  analyzeFormatting(items, locale, type, style) {
    const analysis = {
      formatted: this.formatList(items, locale, type, style),
      parts: this.formatToParts(items, locale, type, style),
      itemCount: items.length,
      separators: [],
      conjunctions: [],
      totalLength: 0,
      separatorCount: 0,
      hasConjunction: false
    };

    // Analizar partes
    analysis.parts.forEach(part => {
      if (part.type === 'literal') {
        analysis.separators.push(part.value);
        if (part.value.includes('y') || part.value.includes('and') || 
            part.value.includes('et') || part.value.includes('und') ||
            part.value.includes('o') || part.value.includes('or') ||
            part.value.includes('ou') || part.value.includes('oder')) {
          analysis.conjunctions.push(part.value);
          analysis.hasConjunction = true;
        }
      }
    });

    analysis.totalLength = analysis.formatted.length;
    analysis.separatorCount = analysis.separators.length;
    
    return analysis;
  }

  /**
   * Genera estadísticas de uso
   */
  generateUsageStats(items, locale, type, style) {
    const analysis = this.analyzeFormatting(items, locale, type, style);
    const typeComparison = this.compareTypes(items, locale, style);
    const styleComparison = this.compareStyles(items, locale, type);
    
    return {
      primary: analysis,
      typeComparison,
      styleComparison,
      efficiency: {
        charactersPerItem: analysis.totalLength / items.length,
        separatorRatio: analysis.separatorCount / Math.max(1, items.length - 1),
        compactness: analysis.totalLength / items.join('').length
      }
    };
  }

  /**
   * Genera ejemplos de código para diferentes casos de uso
   */
  generateCodeExamples(locale, type, style, items, formatted) {
    return {
      basic: this.generateBasicExample(locale, type, style, items, formatted),
      formatToParts: this.generatePartsExample(locale, type, style, items),
      comparison: this.generateComparisonExample(locale, items),
      dynamic: this.generateDynamicExample(locale, type, style),
      performance: this.generatePerformanceExample()
    };
  }

  generateBasicExample(locale, type, style, items, formatted) {
    return `// Ejemplo básico de Intl.ListFormat
const listFormat = new Intl.ListFormat('${locale}', {
  style: '${style}',
  type: '${type}'
});

const items = ${JSON.stringify(items)};
const formatted = listFormat.format(items);
console.log(formatted); // "${formatted}"

// Verificar opciones resueltas
const options = listFormat.resolvedOptions();
console.log('Opciones:', options);
// {
//   locale: "${locale}",
//   style: "${style}",
//   type: "${type}"
// }`;
  }

  generatePartsExample(locale, type, style, items) {
    const parts = this.formatToParts(items, locale, type, style);
    
    return `// Análisis detallado con formatToParts
const listFormat = new Intl.ListFormat('${locale}', {
  style: '${style}',
  type: '${type}'
});

const items = ${JSON.stringify(items)};
const parts = listFormat.formatToParts(items);

console.log('Partes detalladas:');
parts.forEach((part, index) => {
  console.log(\`Parte \${index}: \${part.type} = "\${part.value}"\`);
});

// Resultado:
${parts.map((part, i) => `// Parte ${i}: ${part.type} = "${part.value}"`).join('\n')}

// Separar elementos y literales
const elements = parts
  .filter(part => part.type === 'element')
  .map(part => part.value);
  
const literals = parts
  .filter(part => part.type === 'literal')
  .map(part => part.value);

console.log('Elementos:', elements);
console.log('Separadores:', literals);`;
  }

  generateComparisonExample(locale, items) {
    const types = ['conjunction', 'disjunction', 'unit'];
    const styles = ['long', 'short', 'narrow'];
    
    return `// Comparación completa de tipos y estilos
const items = ${JSON.stringify(items)};

// Comparar todos los tipos
const types = ['conjunction', 'disjunction', 'unit'];
const typeResults = {};

types.forEach(type => {
  const formatter = new Intl.ListFormat('${locale}', { type, style: 'long' });
  typeResults[type] = formatter.format(items);
});

console.log('Comparación de tipos:');
${types.map(type => {
  const result = this.formatList(items, locale, type, 'long');
  return `console.log('${type}:', typeResults['${type}']); // "${result}"`;
}).join('\n')}

// Comparar todos los estilos
const styles = ['long', 'short', 'narrow'];
const styleResults = {};

styles.forEach(style => {
  const formatter = new Intl.ListFormat('${locale}', { type: 'conjunction', style });
  styleResults[style] = formatter.format(items);
});

console.log('\\nComparación de estilos:');
${styles.map(style => {
  const result = this.formatList(items, locale, 'conjunction', style);
  return `console.log('${style}:', styleResults['${style}']); // "${result}"`;
}).join('\n')}`;
  }

  generateDynamicExample(locale, type, style) {
    return `// Sistema dinámico de formateo de listas
class DynamicListFormatter {
  constructor(defaultLocale = '${locale}') {
    this.defaultLocale = defaultLocale;
    this.formatters = new Map();
  }
  
  getFormatter(locale, type, style) {
    const key = \`\${locale}-\${type}-\${style}\`;
    
    if (!this.formatters.has(key)) {
      this.formatters.set(key, new Intl.ListFormat(locale, { type, style }));
    }
    
    return this.formatters.get(key);
  }
  
  format(items, options = {}) {
    const {
      locale = this.defaultLocale,
      type = '${type}',
      style = '${style}'
    } = options;
    
    if (!Array.isArray(items) || items.length === 0) {
      return '';
    }
    
    const formatter = this.getFormatter(locale, type, style);
    return formatter.format(items);
  }
  
  formatWithAnalysis(items, options = {}) {
    const formatted = this.format(items, options);
    const formatter = this.getFormatter(
      options.locale || this.defaultLocale,
      options.type || '${type}',
      options.style || '${style}'
    );
    
    const parts = formatter.formatToParts ? 
      formatter.formatToParts(items) : 
      [{ type: 'element', value: formatted }];
    
    return {
      formatted,
      parts,
      itemCount: items.length,
      length: formatted.length,
      separators: parts
        .filter(part => part.type === 'literal')
        .map(part => part.value)
    };
  }
  
  compareLocales(items, locales, type = '${type}', style = '${style}') {
    const results = {};
    
    locales.forEach(locale => {
      results[locale] = this.format(items, { locale, type, style });
    });
    
    return results;
  }
}

// Uso del formateador dinámico
const formatter = new DynamicListFormatter('${locale}');

// Ejemplos de uso
const fruits = ['manzana', 'naranja', 'plátano'];

console.log('Básico:', formatter.format(fruits));
console.log('Disyuntivo:', formatter.format(fruits, { type: 'disjunction' }));
console.log('Compacto:', formatter.format(fruits, { style: 'narrow' }));

// Análisis detallado
const analysis = formatter.formatWithAnalysis(fruits);
console.log('Análisis:', analysis);

// Comparación entre idiomas
const comparison = formatter.compareLocales(
  fruits, 
  ['es-ES', 'en-US', 'fr-FR'], 
  'conjunction', 
  'long'
);
console.log('Comparación:', comparison);`;
  }

  generatePerformanceExample() {
    return `// Optimización de rendimiento con Intl.ListFormat

// ❌ Ineficiente: crear formateador en cada uso
function formatListBad(items, locale, type, style) {
  const formatter = new Intl.ListFormat(locale, { type, style });
  return formatter.format(items);
}

// ✅ Eficiente: cache de formateadores
class ListFormatCache {
  constructor() {
    this.cache = new Map();
    this.maxSize = 50; // Límite de cache
  }
  
  getKey(locale, type, style) {
    return \`\${locale}|\${type}|\${style}\`;
  }
  
  getFormatter(locale, type, style) {
    const key = this.getKey(locale, type, style);
    
    if (this.cache.has(key)) {
      return this.cache.get(key);
    }
    
    // Limpiar cache si está lleno
    if (this.cache.size >= this.maxSize) {
      const firstKey = this.cache.keys().next().value;
      this.cache.delete(firstKey);
    }
    
    const formatter = new Intl.ListFormat(locale, { type, style });
    this.cache.set(key, formatter);
    
    return formatter;
  }
  
  format(items, locale, type = 'conjunction', style = 'long') {
    const formatter = this.getFormatter(locale, type, style);
    return formatter.format(items);
  }
  
  clear() {
    this.cache.clear();
  }
  
  getStats() {
    return {
      size: this.cache.size,
      maxSize: this.maxSize,
      efficiency: (this.cache.size / this.maxSize * 100).toFixed(1) + '%'
    };
  }
}

// Instancia global del cache
const listFormatCache = new ListFormatCache();

// Función optimizada
function formatListGood(items, locale, type, style) {
  return listFormatCache.format(items, locale, type, style);
}

// Benchmark de rendimiento
function benchmark() {
  const items = ['React', 'Vue', 'Angular', 'Svelte'];
  const locales = ['es-ES', 'en-US', 'fr-FR', 'de-DE'];
  const types = ['conjunction', 'disjunction', 'unit'];
  const styles = ['long', 'short', 'narrow'];
  const iterations = 1000;
  
  // Test sin cache
  console.time('Sin cache');
  for (let i = 0; i < iterations; i++) {
    locales.forEach(locale => {
      types.forEach(type => {
        styles.forEach(style => {
          formatListBad(items, locale, type, style);
        });
      });
    });
  }
  console.timeEnd('Sin cache');
  
  // Test con cache
  console.time('Con cache');
  for (let i = 0; i < iterations; i++) {
    locales.forEach(locale => {
      types.forEach(type => {
        styles.forEach(style => {
          formatListGood(items, locale, type, style);
        });
      });
    });
  }
  console.timeEnd('Con cache');
  
  console.log('Estadísticas del cache:', listFormatCache.getStats());
}

// Ejecutar benchmark
benchmark();

// Usar el cache optimizado
const result = formatListGood(['apple', 'banana', 'orange'], 'en-US', 'conjunction', 'long');
console.log('Resultado:', result);`;
  }
}

// Función principal para crear el demo
function createListFormatDemo() {
  const container = document.getElementById('list-format-demo');
  if (!container) return;

  const utils = new ListFormatUtils();
  
  container.innerHTML = `
    <div class="demo-container">
      <h3>Demo Interactivo: Intl.ListFormat</h3>
      <div class="demo-content">
        <div class="demo-controls">
          <div class="control-group">
            <label for="list-locale">Idioma:</label>
            <select id="list-locale">
              ${utils.supportedLocales.map(locale => 
                `<option value="${locale.code}">${locale.name}</option>`
              ).join('')}
            </select>
          </div>
          
          <div class="control-group">
            <label for="list-type">Tipo de lista:</label>
            <select id="list-type">
              <option value="conjunction">Conjunction (y/and)</option>
              <option value="disjunction">Disjunction (o/or)</option>
              <option value="unit">Unit (sin conjunción)</option>
            </select>
            <small id="type-info">${utils.typeInfo.conjunction.description}</small>
          </div>
          
          <div class="control-group">
            <label for="list-style">Estilo:</label>
            <select id="list-style">
              <option value="long">Long (completo)</option>
              <option value="short">Short (abreviado)</option>
              <option value="narrow">Narrow (compacto)</option>
            </select>
            <small id="style-info">${utils.styleInfo.long.description}</small>
          </div>
          
          <div class="control-group">
            <label for="list-items">Elementos de la lista:</label>
            <textarea id="list-items" rows="4" placeholder="Un elemento por línea">React
Vue
Angular
Svelte</textarea>
            <small>Un elemento por línea</small>
          </div>
          
          <div class="control-group">
            <label>Ejemplos predefinidos por categoría:</label>
            <div class="example-categories">
              ${Object.entries(utils.listExamples).map(([key, example]) => 
                `<button type="button" class="example-btn" data-example="${key}" title="${example.description}">${example.name}</button>`
              ).join('')}
            </div>
          </div>
          
          <div class="control-group">
            <label>Control de elementos:</label>
            <div class="list-controls">
              <button type="button" id="add-item">➕ Agregar elemento</button>
              <button type="button" id="remove-item">➖ Quitar último</button>
              <button type="button" id="shuffle-items">🔀 Mezclar</button>
              <button type="button" id="clear-items">🗑️ Limpiar</button>
            </div>
          </div>
        </div>
        
        <div class="output">
          <div id="list-format-support" class="status-indicator"></div>
          
          <h4>Resultado formateado:</h4>
          <div id="list-result" class="result-box main-result"></div>
          
          <h4>Comparación de tipos:</h4>
          <div id="list-comparison" class="result-box"></div>
          
          <h4>Comparación de estilos:</h4>
          <div id="list-styles" class="result-box"></div>
          
          <h4>Análisis detallado (formatToParts):</h4>
          <div id="list-parts" class="result-box"></div>
          
          <h4>Comparación entre idiomas:</h4>
          <div id="locale-comparison" class="result-box"></div>
          
          <h4>Estadísticas de formateo:</h4>
          <div id="formatting-stats" class="result-box"></div>
          
          <h4>Código generado:</h4>
          <div class="code-tabs">
            <button class="tab-button active" data-tab="basic">Básico</button>
            <button class="tab-button" data-tab="formatToParts">Partes</button>
            <button class="tab-button" data-tab="comparison">Comparación</button>
            <button class="tab-button" data-tab="dynamic">Dinámico</button>
            <button class="tab-button" data-tab="performance">Rendimiento</button>
          </div>
          <pre id="list-code" class="code-output"></pre>
        </div>
      </div>
    </div>
  `;
  
  const localeSelect = container.querySelector('#list-locale');
  const typeSelect = container.querySelector('#list-type');
  const styleSelect = container.querySelector('#list-style');
  const typeInfo = container.querySelector('#type-info');
  const styleInfo = container.querySelector('#style-info');
  const itemsTextarea = container.querySelector('#list-items');
  const addItemBtn = container.querySelector('#add-item');
  const removeItemBtn = container.querySelector('#remove-item');
  const shuffleBtn = container.querySelector('#shuffle-items');
  const clearBtn = container.querySelector('#clear-items');
  const supportDiv = container.querySelector('#list-format-support');
  const resultDiv = container.querySelector('#list-result');
  const comparisonDiv = container.querySelector('#list-comparison');
  const stylesDiv = container.querySelector('#list-styles');
  const partsDiv = container.querySelector('#list-parts');
  const localeComparisonDiv = container.querySelector('#locale-comparison');
  const statsDiv = container.querySelector('#formatting-stats');
  const codeDiv = container.querySelector('#list-code');

  let currentCodeType = 'basic';
  let currentExamples = {};

  function updateTypeInfo() {
    const type = typeSelect.value;
    const info = utils.typeInfo[type];
    typeInfo.textContent = info.description;
  }

  function updateStyleInfo() {
    const style = styleSelect.value;
    const info = utils.styleInfo[style];
    styleInfo.textContent = info.description;
  }

  function getItems() {
    return itemsTextarea.value
      .split('\n')
      .map(item => item.trim())
      .filter(item => item.length > 0);
  }

  function setItems(items) {
    itemsTextarea.value = items.join('\n');
    updateDemo();
  }

  function updateDemo() {
    const locale = localeSelect.value;
    const type = typeSelect.value;
    const style = styleSelect.value;
    const items = getItems();
    const hasSupport = utils.isSupported();

    // Verificar soporte
    if (hasSupport) {
      supportDiv.innerHTML = '<div class="support-yes">✅ Intl.ListFormat soportado</div>';
    } else {
      supportDiv.innerHTML = '<div class="support-no">⚠️ Intl.ListFormat no soportado - usando fallback</div>';
    }

    if (items.length === 0) {
      resultDiv.innerHTML = '<div class="empty-list">Lista vacía - agrega algunos elementos</div>';
      comparisonDiv.innerHTML = '';
      stylesDiv.innerHTML = '';
      partsDiv.innerHTML = '';
      localeComparisonDiv.innerHTML = '';
      statsDiv.innerHTML = '';
      return;
    }

    // Resultado principal
    const formatted = utils.formatList(items, locale, type, style);
    resultDiv.innerHTML = `
      <div class="main-result">
        <div class="result-text">"${formatted}"</div>
        <div class="result-meta">
          ${items.length} elemento${items.length !== 1 ? 's' : ''} • 
          ${formatted.length} caracteres • 
          ${locale} • ${type} • ${style}
        </div>
      </div>
    `;

    // Comparación de tipos
    const typeComparison = utils.compareTypes(items, locale, style);
    let typeHtml = '<div class="comparison-grid">';
    Object.entries(typeComparison).forEach(([compType, result]) => {
      const info = utils.typeInfo[compType];
      const isCurrent = compType === type;
      typeHtml += `
        <div class="comparison-item ${isCurrent ? 'current' : ''}">
          <div class="comparison-label">${info.name}</div>
          <div class="comparison-result">"${result}"</div>
          <div class="comparison-desc">${info.description}</div>
        </div>
      `;
    });
    typeHtml += '</div>';
    comparisonDiv.innerHTML = typeHtml;

    // Comparación de estilos
    const styleComparison = utils.compareStyles(items, locale, type);
    let styleHtml = '<div class="comparison-grid">';
    Object.entries(styleComparison).forEach(([compStyle, result]) => {
      const info = utils.styleInfo[compStyle];
      const isCurrent = compStyle === style;
      styleHtml += `
        <div class="comparison-item ${isCurrent ? 'current' : ''}">
          <div class="comparison-label">${info.name}</div>
          <div class="comparison-result">"${result}"</div>
          <div class="comparison-desc">${info.description}</div>
        </div>
      `;
    });
    styleHtml += '</div>';
    stylesDiv.innerHTML = styleHtml;

    // Análisis de partes
    const parts = utils.formatToParts(items, locale, type, style);
    let partsHtml = '<div class="parts-analysis">';
    parts.forEach((part, index) => {
      const isElement = part.type === 'element';
      partsHtml += `
        <div class="part-item ${part.type}">
          <span class="part-index">${index}</span>
          <span class="part-type">${part.type}</span>
          <span class="part-value">"${part.value}"</span>
          ${isElement ? '<span class="part-note">elemento</span>' : '<span class="part-note">separador</span>'}
        </div>
      `;
    });
    partsHtml += '</div>';
    
    // Resumen de partes
    const elements = parts.filter(p => p.type === 'element');
    const literals = parts.filter(p => p.type === 'literal');
    partsHtml += `
      <div class="parts-summary">
        <div class="summary-item">
          <span class="summary-label">Elementos:</span>
          <span class="summary-value">${elements.length}</span>
        </div>
        <div class="summary-item">
          <span class="summary-label">Separadores:</span>
          <span class="summary-value">${literals.length}</span>
        </div>
        <div class="summary-item">
          <span class="summary-label">Total partes:</span>
          <span class="summary-value">${parts.length}</span>
        </div>
      </div>
    `;
    partsDiv.innerHTML = partsHtml;

    // Comparación entre idiomas
    const compareLocales = ['es-ES', 'en-US', 'fr-FR', 'de-DE'].filter(l => l !== locale);
    compareLocales.unshift(locale);
    const localeComparison = utils.compareLocales(items, type, style, compareLocales.slice(0, 4));
    
    let localeHtml = '<div class="locale-comparison-grid">';
    Object.entries(localeComparison).forEach(([loc, result]) => {
      const localeData = utils.supportedLocales.find(l => l.code === loc);
      const isCurrent = loc === locale;
      localeHtml += `
        <div class="locale-item ${isCurrent ? 'current' : ''}">
          <div class="locale-name">${localeData?.name || loc}</div>
          <div class="locale-result">"${result}"</div>
        </div>
      `;
    });
    localeHtml += '</div>';
    localeComparisonDiv.innerHTML = localeHtml;

    // Estadísticas de formateo
    const stats = utils.generateUsageStats(items, locale, type, style);
    let statsHtml = '<div class="stats-grid">';
    
    statsHtml += `
      <div class="stat-group">
        <h5>Métricas principales</h5>
        <div class="stat-item">
          <span class="stat-label">Caracteres totales:</span>
          <span class="stat-value">${stats.primary.totalLength}</span>
        </div>
        <div class="stat-item">
          <span class="stat-label">Caracteres por elemento:</span>
          <span class="stat-value">${stats.efficiency.charactersPerItem.toFixed(1)}</span>
        </div>
        <div class="stat-item">
          <span class="stat-label">Separadores:</span>
          <span class="stat-value">${stats.primary.separatorCount}</span>
        </div>
        <div class="stat-item">
          <span class="stat-label">Tiene conjunción:</span>
          <span class="stat-value">${stats.primary.hasConjunction ? 'Sí' : 'No'}</span>
        </div>
      </div>
    `;

    statsHtml += `
      <div class="stat-group">
        <h5>Eficiencia</h5>
        <div class="stat-item">
          <span class="stat-label">Compactación:</span>
          <span class="stat-value">${(stats.efficiency.compactness * 100).toFixed(1)}%</span>
        </div>
        <div class="stat-item">
          <span class="stat-label">Ratio separadores:</span>
          <span class="stat-value">${stats.efficiency.separatorRatio.toFixed(2)}</span>
        </div>
      </div>
    `;

    if (stats.primary.separators.length > 0) {
      statsHtml += `
        <div class="stat-group">
          <h5>Separadores utilizados</h5>
          <div class="separators-list">
            ${stats.primary.separators.map(sep => `<span class="separator-item">"${sep}"</span>`).join('')}
          </div>
        </div>
      `;
    }

    statsHtml += '</div>';
    statsDiv.innerHTML = statsHtml;

    // Generar ejemplos de código
    currentExamples = utils.generateCodeExamples(locale, type, style, items, formatted);
    updateCodeDisplay();
  }

  function updateCodeDisplay() {
    const code = currentExamples[currentCodeType] || '// Código no disponible';
    codeDiv.textContent = code;
  }

  function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  // Event listeners
  localeSelect.addEventListener('change', updateDemo);
  typeSelect.addEventListener('change', () => {
    updateTypeInfo();
    updateDemo();
  });
  styleSelect.addEventListener('change', () => {
    updateStyleInfo();
    updateDemo();
  });
  itemsTextarea.addEventListener('input', updateDemo);
  
  // Botones de ejemplo
  container.querySelectorAll('.example-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const exampleKey = e.target.dataset.example;
      const example = utils.listExamples[exampleKey];
      if (example) {
        setItems(example.items);
      }
    });
  });

  // Controles de lista
  addItemBtn.addEventListener('click', () => {
    const items = getItems();
    const newItem = prompt('Nuevo elemento:');
    if (newItem && newItem.trim()) {
      items.push(newItem.trim());
      setItems(items);
    }
  });

  removeItemBtn.addEventListener('click', () => {
    const items = getItems();
    if (items.length > 0) {
      items.pop();
      setItems(items);
    }
  });

  shuffleBtn.addEventListener('click', () => {
    const items = getItems();
    if (items.length > 1) {
      setItems(shuffleArray(items));
    }
  });

  clearBtn.addEventListener('click', () => {
    setItems([]);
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
  updateTypeInfo();
  updateStyleInfo();
  updateDemo();
}

// Auto-inicialización cuando se detecta el elemento
document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('list-format-demo')) {
    createListFormatDemo();
  }
});

// Exportar para uso en otros módulos si es necesario
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { createListFormatDemo, ListFormatUtils };
}
