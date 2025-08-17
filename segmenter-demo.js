/**
 * Segmenter Demo - Demo Interactivo para Intl.Segmenter
 * Demostración avanzada de segmentación de texto según diferentes locales y granularidades
 */

class SegmenterUtils {
  constructor() {
    this.supportedLocales = [
      { code: 'es-ES', name: 'Español (España)', granularities: ['grapheme', 'word', 'sentence'] },
      { code: 'en-US', name: 'English (US)', granularities: ['grapheme', 'word', 'sentence'] },
      { code: 'ja-JP', name: '日本語 (Japonés)', granularities: ['grapheme', 'word', 'sentence'] },
      { code: 'zh-CN', name: '中文 (Chino)', granularities: ['grapheme', 'word', 'sentence'] },
      { code: 'ar', name: 'العربية (Árabe)', granularities: ['grapheme', 'word', 'sentence'] },
      { code: 'th', name: 'ไทย (Tailandés)', granularities: ['grapheme', 'word', 'sentence'] },
      { code: 'de-DE', name: 'Deutsch (Alemán)', granularities: ['grapheme', 'word', 'sentence'] },
      { code: 'fr-FR', name: 'Français (Francés)', granularities: ['grapheme', 'word', 'sentence'] },
      { code: 'it-IT', name: 'Italiano (Italiano)', granularities: ['grapheme', 'word', 'sentence'] },
      { code: 'pt-BR', name: 'Português (Brasil)', granularities: ['grapheme', 'word', 'sentence'] },
      { code: 'ko-KR', name: '한국어 (Coreano)', granularities: ['grapheme', 'word', 'sentence'] },
      { code: 'hi-IN', name: 'हिन्दी (Hindi)', granularities: ['grapheme', 'word', 'sentence'] },
      { code: 'ru-RU', name: 'Русский (Ruso)', granularities: ['grapheme', 'word', 'sentence'] }
    ];

    this.sampleTexts = {
      spanish: {
        simple: "¡Hola mundo! ¿Cómo estás hoy?",
        complex: "¡Hola mundo! ¿Cómo estás hoy? Espero que tengas un buen día. Dr. García vive en la Av. Principal 123.",
        addresses: "Dr. García vive en la Av. Principal 123. Sra. López trabaja en C/ Mayor, 45.",
        abbreviations: "La empresa S.A. está en la Avda. de la Constitución. El Sr. Pérez llegará a las 14:30 h.",
        numbers: "El precio es 1.234,56 € y la fecha es 15/08/2025."
      },
      english: {
        simple: "Hello world! How are you today?",
        complex: "Hello world! How are you today? I hope you're having a great day. Mr. Smith lives on Main St. 456.",
        addresses: "Mr. Smith lives on Main St. 456. Mrs. Johnson works at Oak Ave. 789.",
        abbreviations: "The company Ltd. is located on Constitution Ave. Dr. Brown will arrive at 2:30 PM.",
        numbers: "The price is $1,234.56 and the date is 08/15/2025."
      },
      japanese: {
        simple: "こんにちは世界！今日はどうですか？",
        complex: "こんにちは世界！今日はどうですか？良い一日を過ごしていることを願っています。田中さんは東京に住んでいます。",
        formal: "田中様、お疲れ様でございます。明日の会議についてご連絡いたします。",
        mixed: "今日は2025年8月15日です。会議は午後3時30分からです。",
        kanji: "日本の首都は東京都です。人口は約1400万人です。"
      },
      chinese: {
        simple: "你好世界！今天怎么样？",
        complex: "你好世界！今天怎么样？希望你今天过得愉快。李先生住在北京。",
        traditional: "您好世界！今天怎麼樣？希望您今天過得愉快。",
        numbers: "今天是2025年8月15日。会议在下午3点30分开始。",
        punctuation: "这是一个例子，包含各种标点符号：！？。，；："
      },
      emoji: {
        simple: "🧙‍♂️👨‍💻🦄 ¡El mago programador encontró un unicornio! 🎭🎪🎨",
        complex: "🧙‍♂️👨‍💻🦄 ¡El mago programador encontró un unicornio! 🎭🎪🎨 Creando arte con código 🚀✨🌟 mientras toma ☕ y come 🍕 en Marte 🪐👽",
        flags: "🇪🇸🇺🇸🇯🇵🇨🇳🇩🇪🇫🇷 Banderas de diferentes países 🌍",
        families: "👨‍👩‍👧‍👦 👩‍👩‍👧‍👧 👨‍👨‍👦‍👦 Diferentes tipos de familias",
        professions: "👨‍⚕️👩‍🏫👨‍🚒👩‍✈️👨‍🍳👩‍💻 Diferentes profesiones"
      },
      mixed: {
        multilingual: "Hello mundo! 你好 world! שלום עולם! مرحبا بالعالم! 🌍",
        scripts: "Latin: Hello. Cyrillic: Привет. Arabic: مرحبا. Chinese: 你好. Japanese: こんにちは.",
        numbers: "Mixed text with números 123 and symbols @#$%^&*().",
        complex: "Dr. García (España) meets Mr. Smith (USA) at 東京 (Japan) 🗾 for a meeting about AI 🤖 at 3:30 PM 🕒.",
        technical: "JavaScript código: const result = api.fetch('/users/123'); // GET request"
      },
      arabic: {
        simple: "مرحبا بالعالم! كيف حالك اليوم؟",
        complex: "مرحبا بالعالم! كيف حالك اليوم؟ أتمنى أن تقضي يوماً سعيداً. السيد أحمد يعيش في الرياض.",
        numbers: "اليوم هو ١٥ أغسطس ٢٠٢٥. الاجتماع في الساعة ٣:٣٠ مساءً.",
        mixed: "Arabic النص العربي mixed with English text 123."
      },
      thai: {
        simple: "สวัสดีชาวโลก! วันนี้เป็นอย่างไรบ้าง?",
        complex: "สวัสดีชาวโลก! วันนี้เป็นอย่างไรบ้าง? หวังว่าคุณจะมีวันที่ดี คุณสมชายอาศัยอยู่ที่กรุงเทพฯ",
        numbers: "วันนี้เป็นวันที่ ๑๕ สิงหาคม ๒๕๖๘ ประชุมเวลา ๑๕.๓๐ น."
      }
    };

    this.granularityInfo = {
      grapheme: {
        name: 'Grafemas',
        description: 'Caracteres visibles individuales (incluye emojis complejos)',
        examples: ['a', '👨‍👩‍👧‍👦', 'é', '🏳️‍🌈']
      },
      word: {
        name: 'Palabras',
        description: 'Unidades de palabras según las reglas del idioma',
        examples: ['hello', 'world', 'こんにちは', '你好']
      },
      sentence: {
        name: 'Oraciones',
        description: 'Unidades de oraciones basadas en puntuación y contexto',
        examples: ['Hello world!', '¿Cómo estás?', 'Good morning.']
      }
    };
  }

  /**
   * Verifica si Intl.Segmenter está soportado
   */
  isSupported() {
    return typeof Intl.Segmenter !== 'undefined';
  }

  /**
   * Crea un segmentador con las opciones especificadas
   */
  createSegmenter(locale, granularity) {
    if (!this.isSupported()) {
      return null;
    }

    try {
      return new Intl.Segmenter(locale, { granularity });
    } catch (error) {
      console.warn(`Error creando Segmenter para ${locale}/${granularity}:`, error);
      return new Intl.Segmenter('en-US', { granularity });
    }
  }

  /**
   * Segmenta un texto usando Intl.Segmenter
   */
  segmentText(text, locale, granularity, filterWords = false) {
    const segmenter = this.createSegmenter(locale, granularity);
    
    if (!segmenter) {
      return this.fallbackSegmentation(text, granularity);
    }

    const segments = Array.from(segmenter.segment(text));
    
    // Filtrar solo palabras si está habilitado y es granularidad 'word'
    if (filterWords && granularity === 'word') {
      return segments.filter(segment => segment.isWordLike);
    }
    
    return segments;
  }

  /**
   * Fallback para navegadores sin soporte
   */
  fallbackSegmentation(text, granularity) {
    const segments = [];
    
    switch (granularity) {
      case 'grapheme':
        // Segmentación básica por caracteres (no maneja emojis complejos)
        for (let i = 0; i < text.length; i++) {
          segments.push({
            segment: text[i],
            index: i,
            input: text,
            isWordLike: false
          });
        }
        break;
        
      case 'word':
        // Segmentación básica por palabras
        const words = text.split(/(\s+|[^\w\u00C0-\u017F\u0400-\u04FF\u4e00-\u9fff\u3040-\u309f\u30a0-\u30ff]+)/);
        let index = 0;
        words.forEach(word => {
          if (word.length > 0) {
            const isWordLike = /[\w\u00C0-\u017F\u0400-\u04FF\u4e00-\u9fff\u3040-\u309f\u30a0-\u30ff]/.test(word);
            segments.push({
              segment: word,
              index,
              input: text,
              isWordLike
            });
          }
          index += word.length;
        });
        break;
        
      case 'sentence':
        // Segmentación básica por oraciones
        const sentences = text.split(/([.!?]+\s*)/);
        let sentIndex = 0;
        for (let i = 0; i < sentences.length; i += 2) {
          const sentence = sentences[i] + (sentences[i + 1] || '');
          if (sentence.trim().length > 0) {
            segments.push({
              segment: sentence,
              index: sentIndex,
              input: text,
              isWordLike: false
            });
          }
          sentIndex += sentence.length;
        }
        break;
    }
    
    return segments;
  }

  /**
   * Analiza las estadísticas de segmentación
   */
  analyzeSegments(segments, originalText, granularity) {
    const analysis = {
      totalSegments: segments.length,
      totalCharacters: originalText.length,
      segmentTypes: {},
      averageLength: 0,
      longestSegment: '',
      shortestSegment: '',
      uniqueSegments: new Set(),
      wordLikeCount: 0,
      nonWordLikeCount: 0
    };

    let totalLength = 0;
    let maxLength = 0;
    let minLength = Infinity;

    segments.forEach(segment => {
      const text = segment.segment;
      const length = text.length;
      
      totalLength += length;
      analysis.uniqueSegments.add(text);
      
      if (length > maxLength) {
        maxLength = length;
        analysis.longestSegment = text;
      }
      
      if (length < minLength) {
        minLength = length;
        analysis.shortestSegment = text;
      }

      // Contar tipos de segmentos
      if (segment.isWordLike !== undefined) {
        if (segment.isWordLike) {
          analysis.wordLikeCount++;
        } else {
          analysis.nonWordLikeCount++;
        }
      }

      // Categorizar segmentos
      this.categorizeSegment(text, analysis.segmentTypes, granularity);
    });

    analysis.averageLength = totalLength / segments.length;
    analysis.uniqueCount = analysis.uniqueSegments.size;
    analysis.duplicateRate = (1 - analysis.uniqueCount / analysis.totalSegments) * 100;

    return analysis;
  }

  /**
   * Categoriza un segmento según su tipo
   */
  categorizeSegment(text, types, granularity) {
    if (granularity === 'grapheme') {
      if (/\p{Emoji}/u.test(text)) {
        types.emoji = (types.emoji || 0) + 1;
      } else if (/\s/.test(text)) {
        types.whitespace = (types.whitespace || 0) + 1;
      } else if (/\p{L}/u.test(text)) {
        types.letter = (types.letter || 0) + 1;
      } else if (/\p{N}/u.test(text)) {
        types.number = (types.number || 0) + 1;
      } else if (/\p{P}/u.test(text)) {
        types.punctuation = (types.punctuation || 0) + 1;
      } else {
        types.other = (types.other || 0) + 1;
      }
    } else if (granularity === 'word') {
      if (/^\s+$/.test(text)) {
        types.whitespace = (types.whitespace || 0) + 1;
      } else if (/^\p{L}+$/u.test(text)) {
        types.alphabetic = (types.alphabetic || 0) + 1;
      } else if (/^\p{N}+$/u.test(text)) {
        types.numeric = (types.numeric || 0) + 1;
      } else if (/^\p{P}+$/u.test(text)) {
        types.punctuation = (types.punctuation || 0) + 1;
      } else if (/\p{Emoji}/u.test(text)) {
        types.emoji = (types.emoji || 0) + 1;
      } else {
        types.mixed = (types.mixed || 0) + 1;
      }
    } else {
      if (text.trim().length === 0) {
        types.empty = (types.empty || 0) + 1;
      } else if (/[.!?]$/.test(text.trim())) {
        types.statement = (types.statement || 0) + 1;
      } else if (/[?]$/.test(text.trim())) {
        types.question = (types.question || 0) + 1;
      } else if (/[!]$/.test(text.trim())) {
        types.exclamation = (types.exclamation || 0) + 1;
      } else {
        types.fragment = (types.fragment || 0) + 1;
      }
    }
  }

  /**
   * Compara segmentación entre diferentes locales
   */
  compareLocales(text, granularity, locales) {
    const comparison = {};
    
    locales.forEach(locale => {
      const segments = this.segmentText(text, locale, granularity);
      const analysis = this.analyzeSegments(segments, text, granularity);
      
      comparison[locale] = {
        segments: segments.map(s => s.segment),
        count: segments.length,
        analysis
      };
    });
    
    return comparison;
  }

  /**
   * Genera ejemplos de código para diferentes casos de uso
   */
  generateCodeExamples(locale, granularity, text, hasSupport, filterWords) {
    return {
      basic: this.generateBasicExample(locale, granularity, text, hasSupport),
      iteration: this.generateIterationExample(locale, granularity, text),
      filtering: this.generateFilteringExample(locale, text),
      performance: this.generatePerformanceExample(locale, granularity),
      fallback: this.generateFallbackExample(locale, granularity, text)
    };
  }

  generateBasicExample(locale, granularity, text, hasSupport) {
    if (!hasSupport) {
      return `// ⚠️ Intl.Segmenter no está soportado en este navegador
// Puedes usar un polyfill o implementar fallbacks

// Ejemplo de fallback simple para palabras:
function segmentWords(text) {
  return text.split(/\\s+/).filter(word => word.length > 0);
}

const words = segmentWords("${text}");
console.log('Palabras:', words);`;
    }

    return `// Ejemplo básico de Intl.Segmenter
const segmenter = new Intl.Segmenter('${locale}', { 
  granularity: '${granularity}' 
});

const text = "${text}";
const segments = segmenter.segment(text);

// Iterar sobre los segmentos
for (const segment of segments) {
  console.log(segment.segment, segment.index);
}

// Convertir a array
const segmentArray = Array.from(segments);
console.log('Total de segmentos:', segmentArray.length);`;
  }

  generateIterationExample(locale, granularity, text) {
    return `// Diferentes formas de iterar segmentos
const segmenter = new Intl.Segmenter('${locale}', { granularity: '${granularity}' });
const text = "${text}";

// Método 1: for...of loop
console.log('=== For...of loop ===');
for (const {segment, index, isWordLike} of segmenter.segment(text)) {
  console.log(\`"\${segment}" at \${index} (wordLike: \${isWordLike})\`);
}

// Método 2: Array.from()
console.log('=== Array conversion ===');
const segments = Array.from(segmenter.segment(text));
segments.forEach((seg, i) => {
  console.log(\`Segment \${i}: "\${seg.segment}"\`);
});

// Método 3: Spread operator
console.log('=== Spread operator ===');
const segmentTexts = [...segmenter.segment(text)].map(s => s.segment);
console.log('Segments:', segmentTexts);

// Método 4: Manual iteration
console.log('=== Manual iteration ===');
const iterator = segmenter.segment(text)[Symbol.iterator]();
let result = iterator.next();
while (!result.done) {
  console.log('Segment:', result.value.segment);
  result = iterator.next();
}`;
  }

  generateFilteringExample(locale, text) {
    return `// Filtrado avanzado de segmentos
const segmenter = new Intl.Segmenter('${locale}', { granularity: 'word' });
const text = "${text}";

const segments = Array.from(segmenter.segment(text));

// Solo palabras (isWordLike = true)
const words = segments
  .filter(seg => seg.isWordLike)
  .map(seg => seg.segment);
console.log('Palabras:', words);

// Solo espacios y puntuación
const nonWords = segments
  .filter(seg => !seg.isWordLike)
  .map(seg => seg.segment);
console.log('No-palabras:', nonWords);

// Palabras largas (más de 3 caracteres)
const longWords = segments
  .filter(seg => seg.isWordLike && seg.segment.length > 3)
  .map(seg => seg.segment);
console.log('Palabras largas:', longWords);

// Estadísticas
const stats = {
  totalSegments: segments.length,
  wordCount: words.length,
  nonWordCount: nonWords.length,
  avgWordLength: words.reduce((sum, word) => sum + word.length, 0) / words.length,
  uniqueWords: new Set(words.map(w => w.toLowerCase())).size
};
console.log('Estadísticas:', stats);`;
  }

  generatePerformanceExample(locale, granularity) {
    return `// Optimización de rendimiento con Intl.Segmenter

// ❌ Ineficiente: crear segmentador en cada uso
function processTextBad(texts) {
  return texts.map(text => {
    const segmenter = new Intl.Segmenter('${locale}', { granularity: '${granularity}' });
    return Array.from(segmenter.segment(text));
  });
}

// ✅ Eficiente: reutilizar segmentador
const segmenter = new Intl.Segmenter('${locale}', { granularity: '${granularity}' });

function processTextGood(texts) {
  return texts.map(text => Array.from(segmenter.segment(text)));
}

// Cache para múltiples configuraciones
const segmenterCache = new Map();

function getSegmenter(locale, granularity) {
  const key = \`\${locale}-\${granularity}\`;
  if (!segmenterCache.has(key)) {
    segmenterCache.set(key, new Intl.Segmenter(locale, { granularity }));
  }
  return segmenterCache.get(key);
}

// Uso con cache
function segmentWithCache(text, locale = '${locale}', granularity = '${granularity}') {
  const segmenter = getSegmenter(locale, granularity);
  return Array.from(segmenter.segment(text));
}

// Benchmark de rendimiento
function benchmark() {
  const texts = ['Hello world!', 'How are you?', 'This is a test.'];
  const iterations = 1000;
  
  console.time('With cache');
  for (let i = 0; i < iterations; i++) {
    texts.forEach(text => segmentWithCache(text));
  }
  console.timeEnd('With cache');
  
  console.time('Without cache');
  for (let i = 0; i < iterations; i++) {
    texts.forEach(text => processTextBad([text]));
  }
  console.timeEnd('Without cache');
}

benchmark();`;
  }

  generateFallbackExample(locale, granularity, text) {
    return `// Sistema completo con fallback
class TextSegmenter {
  constructor(locale, granularity) {
    this.locale = locale;
    this.granularity = granularity;
    this.hasSupport = typeof Intl.Segmenter !== 'undefined';
    
    if (this.hasSupport) {
      try {
        this.segmenter = new Intl.Segmenter(locale, { granularity });
      } catch (error) {
        console.warn('Segmenter creation failed, using fallback');
        this.hasSupport = false;
      }
    }
  }
  
  segment(text) {
    if (this.hasSupport && this.segmenter) {
      return Array.from(this.segmenter.segment(text));
    }
    
    return this.fallbackSegment(text);
  }
  
  fallbackSegment(text) {
    switch (this.granularity) {
      case 'word':
        return this.segmentWords(text);
      case 'sentence':
        return this.segmentSentences(text);
      case 'grapheme':
      default:
        return this.segmentGraphemes(text);
    }
  }
  
  segmentWords(text) {
    const words = text.split(/(\\s+|[^\\w\\u00C0-\\u017F]+)/);
    const segments = [];
    let index = 0;
    
    words.forEach(word => {
      if (word.length > 0) {
        const isWordLike = /[\\w\\u00C0-\\u017F]/.test(word);
        segments.push({
          segment: word,
          index,
          input: text,
          isWordLike
        });
      }
      index += word.length;
    });
    
    return segments;
  }
  
  segmentSentences(text) {
    const sentences = text.split(/([.!?]+\\s*)/);
    const segments = [];
    let index = 0;
    
    for (let i = 0; i < sentences.length; i += 2) {
      const sentence = sentences[i] + (sentences[i + 1] || '');
      if (sentence.trim().length > 0) {
        segments.push({
          segment: sentence,
          index,
          input: text,
          isWordLike: false
        });
      }
      index += sentence.length;
    }
    
    return segments;
  }
  
  segmentGraphemes(text) {
    // Fallback básico - no maneja emojis complejos correctamente
    return text.split('').map((char, index) => ({
      segment: char,
      index,
      input: text,
      isWordLike: false
    }));
  }
}

// Uso del segmentador con fallback
const textSegmenter = new TextSegmenter('${locale}', '${granularity}');
const text = "${text}";
const segments = textSegmenter.segment(text);

console.log('Soporte nativo:', textSegmenter.hasSupport);
console.log('Segmentos:', segments.map(s => s.segment));`;
  }
}

// Función principal para crear el demo
function createSegmenterDemo() {
  const container = document.getElementById('segmenter-demo');
  if (!container) return;

  const utils = new SegmenterUtils();
  
  container.innerHTML = `
    <div class="demo-container">
      <h3>Demo Interactivo: Intl.Segmenter</h3>
      <div class="demo-content">
        <div class="controls">
          <div class="control-group">
            <label for="segmenter-locale">Idioma:</label>
            <select id="segmenter-locale">
              ${utils.supportedLocales.map(locale => 
                `<option value="${locale.code}">${locale.name}</option>`
              ).join('')}
            </select>
          </div>
          
          <div class="control-group">
            <label for="segmenter-granularity">Granularidad:</label>
            <select id="segmenter-granularity">
              <option value="grapheme">Grafemas (caracteres)</option>
              <option value="word" selected>Palabras</option>
              <option value="sentence">Oraciones</option>
            </select>
            <small id="granularity-info">Unidades de palabras según las reglas del idioma</small>
          </div>
          
          <div class="control-group">
            <label for="segmenter-text">Texto a segmentar:</label>
            <textarea id="segmenter-text" rows="3" placeholder="Ingresa el texto aquí...">¡Hola mundo! ¿Cómo estás? Este es un texto con emojis 👨‍👩‍👧‍👦🇪🇸. Dr. Smith trabajó en la Av. Principal.</textarea>
          </div>
          
          <div class="control-group">
            <label>Textos de ejemplo por categoría:</label>
            <div class="example-categories">
              <div class="category-group">
                <h5>Español:</h5>
                <button type="button" class="example-btn" data-category="spanish" data-type="simple">Simple</button>
                <button type="button" class="example-btn" data-category="spanish" data-type="complex">Complejo</button>
                <button type="button" class="example-btn" data-category="spanish" data-type="addresses">Direcciones</button>
                <button type="button" class="example-btn" data-category="spanish" data-type="abbreviations">Abreviaciones</button>
              </div>
              
              <div class="category-group">
                <h5>English:</h5>
                <button type="button" class="example-btn" data-category="english" data-type="simple">Simple</button>
                <button type="button" class="example-btn" data-category="english" data-type="complex">Complex</button>
                <button type="button" class="example-btn" data-category="english" data-type="addresses">Addresses</button>
                <button type="button" class="example-btn" data-category="english" data-type="abbreviations">Abbreviations</button>
              </div>
              
              <div class="category-group">
                <h5>日本語:</h5>
                <button type="button" class="example-btn" data-category="japanese" data-type="simple">簡単</button>
                <button type="button" class="example-btn" data-category="japanese" data-type="complex">複雑</button>
                <button type="button" class="example-btn" data-category="japanese" data-type="formal">敬語</button>
                <button type="button" class="example-btn" data-category="japanese" data-type="kanji">漢字</button>
              </div>
              
              <div class="category-group">
                <h5>Especiales:</h5>
                <button type="button" class="example-btn" data-category="emoji" data-type="simple">Emojis</button>
                <button type="button" class="example-btn" data-category="emoji" data-type="complex">Emojis Complejos</button>
                <button type="button" class="example-btn" data-category="mixed" data-type="multilingual">Multiidioma</button>
                <button type="button" class="example-btn" data-category="mixed" data-type="technical">Técnico</button>
              </div>
            </div>
          </div>
          
          <div class="control-group">
            <label for="word-filter">
              <input type="checkbox" id="word-filter" checked>
              Solo palabras (aplica solo con granularidad "word")
            </label>
          </div>
          
          <div class="control-group">
            <label>Comparar locales:</label>
            <div class="locale-comparison-controls">
              <select id="compare-locale-1">
                <option value="es-ES">Español</option>
                <option value="en-US" selected>English</option>
                <option value="ja-JP">日本語</option>
                <option value="zh-CN">中文</option>
              </select>
              <select id="compare-locale-2">
                <option value="es-ES">Español</option>
                <option value="en-US">English</option>
                <option value="ja-JP" selected>日本語</option>
                <option value="zh-CN">中文</option>
              </select>
              <button type="button" id="compare-locales-btn">Comparar</button>
            </div>
          </div>
        </div>
        
        <div class="output">
          <div id="segmenter-support" class="status-indicator"></div>
          
          <h4>Resultados de segmentación:</h4>
          <div id="segmenter-results" class="result-box"></div>
          
          <h4>Estadísticas:</h4>
          <div id="segmenter-stats" class="result-box"></div>
          
          <h4>Visualización:</h4>
          <div id="segmenter-visual" class="result-box"></div>
          
          <h4>Comparación entre locales:</h4>
          <div id="locale-comparison" class="result-box" style="display: none;"></div>
          
          <h4>Código generado:</h4>
          <div class="code-tabs">
            <button class="tab-button active" data-tab="basic">Básico</button>
            <button class="tab-button" data-tab="iteration">Iteración</button>
            <button class="tab-button" data-tab="filtering">Filtrado</button>
            <button class="tab-button" data-tab="performance">Rendimiento</button>
            <button class="tab-button" data-tab="fallback">Fallback</button>
          </div>
          <pre id="segmenter-code" class="code-output"></pre>
        </div>
      </div>
    </div>
  `;
  
  const localeSelect = container.querySelector('#segmenter-locale');
  const granularitySelect = container.querySelector('#segmenter-granularity');
  const granularityInfo = container.querySelector('#granularity-info');
  const textArea = container.querySelector('#segmenter-text');
  const wordFilterCheck = container.querySelector('#word-filter');
  const compareLocale1 = container.querySelector('#compare-locale-1');
  const compareLocale2 = container.querySelector('#compare-locale-2');
  const compareBtn = container.querySelector('#compare-locales-btn');
  const supportDiv = container.querySelector('#segmenter-support');
  const resultsDiv = container.querySelector('#segmenter-results');
  const statsDiv = container.querySelector('#segmenter-stats');
  const visualDiv = container.querySelector('#segmenter-visual');
  const localeComparisonDiv = container.querySelector('#locale-comparison');
  const codeDiv = container.querySelector('#segmenter-code');

  let currentCodeType = 'basic';
  let currentExamples = {};

  function updateGranularityInfo() {
    const granularity = granularitySelect.value;
    const info = utils.granularityInfo[granularity];
    granularityInfo.textContent = info.description;
  }

  function updateDemo() {
    const locale = localeSelect.value;
    const granularity = granularitySelect.value;
    const text = textArea.value;
    const filterWords = wordFilterCheck.checked;
    const hasSupport = utils.isSupported();

    // Verificar soporte
    if (hasSupport) {
      supportDiv.innerHTML = '<div class="support-yes">✅ Intl.Segmenter soportado</div>';
    } else {
      supportDiv.innerHTML = '<div class="support-no">⚠️ Intl.Segmenter no soportado - usando fallback</div>';
    }

    // Segmentar texto
    const segments = utils.segmentText(text, locale, granularity, filterWords);
    
    // Mostrar resultados
    showResults(segments, granularity, filterWords);
    
    // Mostrar estadísticas
    const analysis = utils.analyzeSegments(segments, text, granularity);
    showStatistics(analysis, granularity);
    
    // Mostrar visualización
    showVisualization(segments, granularity);
    
    // Generar ejemplos de código
    currentExamples = utils.generateCodeExamples(locale, granularity, text, hasSupport, filterWords);
    updateCodeDisplay();
  }

  function showResults(segments, granularity, filterWords) {
    let html = '<div class="segments-list">';
    
    if (segments.length === 0) {
      html += '<div class="no-segments">No se encontraron segmentos</div>';
    } else {
      html += `<div class="segments-header">Total: ${segments.length} segmentos</div>`;
      
      segments.slice(0, 100).forEach((segment, index) => {
        const isWordLike = segment.isWordLike !== undefined ? segment.isWordLike : false;
        const escapedSegment = segment.segment
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/\n/g, '\\n')
          .replace(/\t/g, '\\t');
        
        html += `
          <div class="segment-item ${isWordLike ? 'word-like' : 'non-word'}">
            <span class="segment-index">${index}</span>
            <span class="segment-text">"${escapedSegment}"</span>
            <span class="segment-position">@${segment.index}</span>
            ${segment.isWordLike !== undefined ? 
              `<span class="segment-type ${isWordLike ? 'word' : 'non-word'}">${isWordLike ? 'palabra' : 'no-palabra'}</span>` 
              : ''}
          </div>
        `;
      });
      
      if (segments.length > 100) {
        html += `<div class="segments-truncated">... y ${segments.length - 100} segmentos más</div>`;
      }
    }
    
    html += '</div>';
    resultsDiv.innerHTML = html;
  }

  function showStatistics(analysis, granularity) {
    let html = '<div class="stats-grid">';
    
    html += `
      <div class="stat-item">
        <span class="stat-label">Total de segmentos:</span>
        <span class="stat-value">${analysis.totalSegments}</span>
      </div>
      <div class="stat-item">
        <span class="stat-label">Caracteres totales:</span>
        <span class="stat-value">${analysis.totalCharacters}</span>
      </div>
      <div class="stat-item">
        <span class="stat-label">Longitud promedio:</span>
        <span class="stat-value">${analysis.averageLength.toFixed(2)} chars</span>
      </div>
      <div class="stat-item">
        <span class="stat-label">Segmentos únicos:</span>
        <span class="stat-value">${analysis.uniqueCount}</span>
      </div>
      <div class="stat-item">
        <span class="stat-label">Tasa de duplicación:</span>
        <span class="stat-value">${analysis.duplicateRate.toFixed(1)}%</span>
      </div>
    `;

    if (analysis.wordLikeCount > 0 || analysis.nonWordLikeCount > 0) {
      html += `
        <div class="stat-item">
          <span class="stat-label">Palabras:</span>
          <span class="stat-value">${analysis.wordLikeCount}</span>
        </div>
        <div class="stat-item">
          <span class="stat-label">No-palabras:</span>
          <span class="stat-value">${analysis.nonWordLikeCount}</span>
        </div>
      `;
    }

    html += `
      <div class="stat-item">
        <span class="stat-label">Segmento más largo:</span>
        <span class="stat-value">"${analysis.longestSegment}"</span>
      </div>
      <div class="stat-item">
        <span class="stat-label">Segmento más corto:</span>
        <span class="stat-value">"${analysis.shortestSegment}"</span>
      </div>
    `;

    // Mostrar tipos de segmentos
    if (Object.keys(analysis.segmentTypes).length > 0) {
      html += '<div class="stat-item types-breakdown"><span class="stat-label">Tipos de segmentos:</span><div class="types-list">';
      Object.entries(analysis.segmentTypes).forEach(([type, count]) => {
        html += `<span class="type-item">${type}: ${count}</span>`;
      });
      html += '</div></div>';
    }

    html += '</div>';
    statsDiv.innerHTML = html;
  }

  function showVisualization(segments, granularity) {
    let html = '<div class="visualization">';
    
    if (granularity === 'grapheme') {
      html += '<div class="grapheme-viz">';
      segments.slice(0, 200).forEach((segment, index) => {
        const char = segment.segment;
        let className = 'char';
        
        if (/\p{Emoji}/u.test(char)) {
          className += ' emoji';
        } else if (/\s/.test(char)) {
          className += ' space';
        } else if (/\p{L}/u.test(char)) {
          className += ' letter';
        } else if (/\p{N}/u.test(char)) {
          className += ' number';
        } else if (/\p{P}/u.test(char)) {
          className += ' punctuation';
        }
        
        const displayChar = char === ' ' ? '·' : char === '\n' ? '↵' : char === '\t' ? '→' : char;
        html += `<span class="${className}" title="Index: ${segment.index}">${displayChar}</span>`;
      });
      html += '</div>';
    } else if (granularity === 'word') {
      html += '<div class="word-viz">';
      segments.slice(0, 50).forEach((segment, index) => {
        const isWordLike = segment.isWordLike;
        const className = `word-segment ${isWordLike ? 'word-like' : 'non-word'}`;
        const displayText = segment.segment.replace(/\s/g, '·').replace(/\n/g, '↵');
        html += `<span class="${className}" title="Index: ${segment.index}, WordLike: ${isWordLike}">${displayText}</span>`;
      });
      html += '</div>';
    } else {
      html += '<div class="sentence-viz">';
      segments.slice(0, 10).forEach((segment, index) => {
        html += `
          <div class="sentence-segment">
            <span class="sentence-number">${index + 1}</span>
            <span class="sentence-text">${segment.segment.trim()}</span>
          </div>
        `;
      });
      html += '</div>';
    }
    
    html += '</div>';
    visualDiv.innerHTML = html;
  }

  function compareLocales() {
    const locale1 = compareLocale1.value;
    const locale2 = compareLocale2.value;
    const granularity = granularitySelect.value;
    const text = textArea.value;

    if (locale1 === locale2) {
      localeComparisonDiv.innerHTML = '<div class="comparison-error">⚠️ Selecciona locales diferentes para comparar</div>';
      localeComparisonDiv.style.display = 'block';
      return;
    }

    const comparison = utils.compareLocales(text, granularity, [locale1, locale2]);
    
    let html = '<div class="locale-comparison-results">';
    html += `<h5>Comparación: ${locale1} vs ${locale2}</h5>`;
    
    html += '<div class="comparison-table">';
    html += '<table><thead><tr><th>Métrica</th><th>' + locale1 + '</th><th>' + locale2 + '</th></tr></thead><tbody>';
    
    html += `<tr><td>Total segmentos</td><td>${comparison[locale1].count}</td><td>${comparison[locale2].count}</td></tr>`;
    html += `<tr><td>Segmentos únicos</td><td>${comparison[locale1].analysis.uniqueCount}</td><td>${comparison[locale2].analysis.uniqueCount}</td></tr>`;
    html += `<tr><td>Longitud promedio</td><td>${comparison[locale1].analysis.averageLength.toFixed(2)}</td><td>${comparison[locale2].analysis.averageLength.toFixed(2)}</td></tr>`;
    
    if (granularity === 'word') {
      html += `<tr><td>Palabras</td><td>${comparison[locale1].analysis.wordLikeCount}</td><td>${comparison[locale2].analysis.wordLikeCount}</td></tr>`;
    }
    
    html += '</tbody></table>';
    html += '</div>';
    
    // Mostrar diferencias en segmentación
    const segments1 = comparison[locale1].segments;
    const segments2 = comparison[locale2].segments;
    
    if (segments1.length !== segments2.length || segments1.some((seg, i) => seg !== segments2[i])) {
      html += '<div class="segmentation-diff">';
      html += '<h6>Diferencias en segmentación:</h6>';
      html += `<div class="diff-locale">${locale1}: [${segments1.slice(0, 20).map(s => `"${s}"`).join(', ')}${segments1.length > 20 ? '...' : ''}]</div>`;
      html += `<div class="diff-locale">${locale2}: [${segments2.slice(0, 20).map(s => `"${s}"`).join(', ')}${segments2.length > 20 ? '...' : ''}]</div>`;
      html += '</div>';
    } else {
      html += '<div class="no-diff">✅ Ambos locales produjeron la misma segmentación</div>';
    }
    
    html += '</div>';
    localeComparisonDiv.innerHTML = html;
    localeComparisonDiv.style.display = 'block';
  }

  function updateCodeDisplay() {
    const code = currentExamples[currentCodeType] || '// Código no disponible';
    codeDiv.textContent = code;
  }

  // Event listeners
  localeSelect.addEventListener('change', updateDemo);
  granularitySelect.addEventListener('change', () => {
    updateGranularityInfo();
    updateDemo();
  });
  textArea.addEventListener('input', updateDemo);
  wordFilterCheck.addEventListener('change', updateDemo);
  compareBtn.addEventListener('click', compareLocales);
  
  // Botones de ejemplo
  container.querySelectorAll('.example-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const category = e.target.dataset.category;
      const type = e.target.dataset.type;
      const text = utils.sampleTexts[category]?.[type];
      if (text) {
        textArea.value = text;
        updateDemo();
      }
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
  updateGranularityInfo();
  updateDemo();
}

// Auto-inicialización cuando se detecta el elemento
document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('segmenter-demo')) {
    createSegmenterDemo();
  }
});

// Exportar para uso en otros módulos si es necesario
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { createSegmenterDemo, SegmenterUtils };
}
