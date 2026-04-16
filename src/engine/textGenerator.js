// Simple word lists
const WORDS = {
  easy: ['the', 'be', 'to', 'of', 'and', 'a', 'in', 'that', 'have', 'I', 'it', 'for', 'not', 'on', 'with', 'he', 'as', 'you', 'do', 'at', 'this', 'but', 'his', 'by', 'from', 'they', 'we', 'say', 'her', 'she', 'or', 'an', 'will', 'my', 'one', 'all', 'would', 'there', 'their', 'what'],
  medium: ['because', 'different', 'picture', 'system', 'water', 'people', 'number', 'way', 'first', 'only', 'new', 'good', 'think', 'through', 'before', 'mother', 'light', 'country', 'father', 'night', 'always', 'those', 'both', 'paper', 'often', 'until', 'children', 'important', 'family', 'example'],
  hard: ['accommodation', 'bureaucracy', 'characteristic', 'development', 'environment', 'familiarize', 'government', 'hierarchical', 'implications', 'juxtaposition', 'knowledgeable', 'logarithmic', 'maintenance', 'necessitate', 'organization', 'particularly', 'questionnaire', 'responsibility', 'simultaneously', 'temperature', 'unconditionally', 'vulnerability', 'whippoorwill', 'xenotransplantation']
};

const QUOTES = [
  "The only way to do great work is to love what you do.",
  "Life is what happens when you're busy making other plans.",
  "The future belongs to those who believe in the beauty of their dreams.",
  "It does not matter how slowly you go as long as you do not stop.",
  "In the end, it's not the years in your life that count. It's the life in your years.",
  "Success is not final, failure is not fatal: it is the courage to continue that counts."
];

const CODE_SNIPPETS = [
  `function calculateTotal(items) {\n  return items.reduce((sum, i) => sum + i.price, 0);\n}`,
  `const isEven = num => num % 2 === 0;\nconsole.log(isEven(10));`,
  `<div class="container">\n  <h1>Hello World</h1>\n  <p>Welcome back</p>\n</div>`,
  `body {\n  margin: 0;\n  padding: 0;\n  box-sizing: border-box;\n}`
];

// Seeded random number generator for reproducible daily challenges
const createSeededRNG = (seed) => {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
};

export const TextGenerator = {
  // Generate random words
  generateWords: (count = 30, difficulty = 'medium', rng = Math.random) => {
    let pool = WORDS.medium;
    if (difficulty === 'easy') pool = WORDS.easy;
    if (difficulty === 'hard') pool = WORDS.hard;
    if (difficulty === 'mixed') pool = [...WORDS.easy, ...WORDS.medium, ...WORDS.hard];

    const words = [];
    for (let i = 0; i < count; i++) {
      const idx = Math.floor(rng() * pool.length);
      words.push(pool[idx]);
    }
    return words.join(' ');
  },

  // Get a random quote
  getQuote: (rng = Math.random) => {
    const idx = Math.floor(rng() * QUOTES.length);
    return QUOTES[idx];
  },

  // Get a code snippet
  getCodeSnippet: (rng = Math.random) => {
    const idx = Math.floor(rng() * CODE_SNIPPETS.length);
    return CODE_SNIPPETS[idx];
  },

  // Adaptive logic (concept)
  generateTargetedPractice: (errorMap) => {
    // If no data, return basic
    if (!errorMap || Object.keys(errorMap).length === 0) {
      return TextGenerator.generateWords(20, 'easy');
    }

    // Find top 3 error keys
    const sortedErrors = Object.entries(errorMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(k => k[0].toLowerCase());

    const mixedPool = [...WORDS.easy, ...WORDS.medium, ...WORDS.hard];
    
    // Find words that contain these error characters
    const targetedWords = mixedPool.filter(word => 
      sortedErrors.some(char => word.includes(char))
    );

    // If we didn't find enough, fallback to mixed
    const poolToUse = targetedWords.length > 5 ? targetedWords : mixedPool;
    
    const words = [];
    for (let i = 0; i < 20; i++) {
      const idx = Math.floor(Math.random() * poolToUse.length);
      words.push(poolToUse[idx]);
    }
    return words.join(' ');
  },

  // Daily seed generator helper
  getDailySeed: () => {
    const date = new Date();
    return parseInt(`${date.getFullYear()}${date.getMonth()}${date.getDate()}`);
  }
};
