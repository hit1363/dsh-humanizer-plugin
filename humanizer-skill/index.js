// Humanizer skill - Rewrite AI-sounding text to read like a human
// Based on https://github.com/blader/humanizer

const humanizerPatterns = {
  // Pattern: "not X but Y" - remove negative half when it invents a position
  'not_x_but_y': (text) => {
    const patterns = [
      /not just (\w+) but (\w+)/gi,
      /not (\w+) but (\w+)/gi,
      /less (\w+), more (\w+)/gi,
      /rather than simply (\w+)/gi
    ];
    
    let result = text;
    for (const pattern of patterns) {
      result = result.replace(pattern, (match, neg, pos) => {
        // Keep the positive part, remove the negative invention
        return `The ${pos.toLowerCase()} ${match.includes('rather') ? '' : ''}`;
      });
    }
    return result;
  },

  // Pattern: One-line closers - cut verdicts that repeat the paragraph
  'one_line_closers': (text) => {
    const patterns = [
      /That is the real win[\.!]?$/i,
      /Let that sink in[\.!]?$/i,
      /This matters because[\.!]?$/i,
      /Overall[\s\S]{0,100}summar$/i
    ];
    
    let result = text;
    for (const pattern of patterns) {
      result = result.replace(pattern, '');
    }
    return result;
  },

  // Pattern: Sayings that sound deep
  'sayings_deep': (text) => {
    const patterns = [
      /at its core,[^\.]{0,50}/gi,
      /what really matters,[^\.]{0,50}/gi,
      /the deeper issue,[^\.]{0,50}/gi
    ];
    
    let result = text;
    for (const pattern of patterns) {
      result = result.replace(pattern, '');
    }
    return result;
  }
};

exports.humanizer = (text, options = {}) => {
  if (!text || typeof text !== 'string') return text;
  
  let result = text;
  
  // Apply patterns based on options
  if (!options.preservePatterns) {
    result = humanizerPatterns['not_x_but_y'](result);
    result = humanizerPatterns['one_line_closers'](result);
    result = humanizerPatterns['sayings_deep'](result);
  }
  
  // Additional patterns can be applied here...
  
  return result.trim();
};

// Skill entry point - called by DSH
exports.handle = async (input) => {
  const { text, format } = input || {};
  const result = humanizer(text || '', format);
  return {
    success: true,
    result,
    original: text
  };
};