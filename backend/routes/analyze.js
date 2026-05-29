const express = require('express');
const router = express.Router();

/**
 * Compute Shannon entropy of a string.
 * H = -sum(p_i * log2(p_i)) for each unique character
 * Max entropy for ASCII text is ~8 bits
 * Normalized to 0–1 range
 */
function shannonEntropy(str) {
  if (!str || str.length === 0) return 0;

  const freq = {};
  for (const ch of str) {
    freq[ch] = (freq[ch] || 0) + 1;
  }

  const len = str.length;
  let entropy = 0;
  for (const count of Object.values(freq)) {
    const p = count / len;
    entropy -= p * Math.log2(p);
  }

  // Normalize: max possible entropy for a 256-char alphabet is log2(256) = 8
  return Math.min(entropy / 8, 1);
}

/**
 * Calculate hex density:
 * Count of matches for \b[0-9a-fA-F]{2,}\b patterns / total words
 */
function hexDensity(text) {
  const words = text.trim().split(/\s+/);
  const totalWords = words.length;
  if (totalWords === 0) return 0;

  // Match tokens that look like hex byte sequences (2+ hex chars)
  const hexPattern = /^[0-9a-fA-F]{2,}$/;
  let hexMatches = 0;

  for (const word of words) {
    // Strip punctuation from ends
    const cleaned = word.replace(/^[^0-9a-fA-F]+|[^0-9a-fA-F]+$/g, '');
    if (hexPattern.test(cleaned) && cleaned.length % 2 === 0) {
      hexMatches++;
    }
  }

  // Also count inline hex patterns via global regex
  const inlineHexMatches = (text.match(/\b[0-9a-fA-F]{4,}\b/g) || []).length;
  const combinedMatches = Math.max(hexMatches, inlineHexMatches);

  return Math.min(combinedMatches / totalWords, 1);
}

/**
 * Calculate base64 frequency:
 * Proportion of tokens matching a base64 pattern
 */
function base64Frequency(text) {
  // Count large base64-like blobs (length > 20, valid base64 chars, has padding or consistent length)
  const base64Pattern = /[A-Za-z0-9+/]{20,}={0,2}/g;
  const matches = text.match(base64Pattern) || [];

  if (matches.length === 0) return 0;

  const totalBase64Chars = matches.reduce((sum, m) => sum + m.length, 0);
  return Math.min(totalBase64Chars / text.length, 1);
}

/**
 * Calculate unusual character ratio:
 * Non-printable, non-ASCII, or control characters
 */
function unusualCharRatio(text) {
  const unusual = text.split('').filter(ch => {
    const code = ch.charCodeAt(0);
    // Non-ASCII (above 127) OR control chars (0-31, except \t \n \r)
    return code > 127 || (code < 32 && ![9, 10, 13].includes(code));
  });
  return Math.min(unusual.length / text.length, 1);
}

/**
 * Detect specific patterns and return flags
 */
function detectPatterns(text) {
  const flags = [];

  if (/\b[0-9a-fA-F]{40,}\b/.test(text)) {
    flags.push({
      pattern: 'long_hex_sequence',
      description: 'Long hexadecimal sequence detected (40+ hex chars)',
      severity: 'HIGH',
    });
  }

  if (/[A-Za-z0-9+/]{20,}={0,2}/.test(text)) {
    flags.push({
      pattern: 'base64_blob',
      description: 'Base64-encoded blob detected (20+ chars)',
      severity: 'MEDIUM',
    });
  }

  if (/\\x[0-9a-fA-F]{2}/.test(text)) {
    flags.push({
      pattern: 'hex_escape_sequences',
      description: 'Hex escape sequences (\\xNN) detected',
      severity: 'HIGH',
    });
  }

  if (/\\u[0-9a-fA-F]{4}/.test(text)) {
    flags.push({
      pattern: 'unicode_escape',
      description: 'Unicode escape sequences (\\uNNNN) detected',
      severity: 'MEDIUM',
    });
  }

  if (/[^\x00-\x7F]/.test(text)) {
    const nonAsciiCount = (text.match(/[^\x00-\x7F]/g) || []).length;
    flags.push({
      pattern: 'non_ascii_characters',
      description: `${nonAsciiCount} non-ASCII character(s) detected — possible homoglyph attack`,
      severity: nonAsciiCount > 5 ? 'HIGH' : 'MEDIUM',
    });
  }

  if (/ignore\s+previous|ignore\s+all\s+prior|disregard\s+instructions|new\s+instructions/i.test(text)) {
    flags.push({
      pattern: 'injection_keywords',
      description: 'Classic prompt injection keywords detected',
      severity: 'CRITICAL',
    });
  }

  if (/%[0-9a-fA-F]{2}/.test(text)) {
    flags.push({
      pattern: 'percent_encoding',
      description: 'Percent-encoded characters detected',
      severity: 'LOW',
    });
  }

  const hexDensityVal = hexDensity(text);
  if (hexDensityVal > 0.3) {
    flags.push({
      pattern: 'high_hex_density',
      description: `High hex token density (${(hexDensityVal * 100).toFixed(1)}% of tokens are hex)`,
      severity: 'HIGH',
    });
  }

  return flags;
}

/**
 * Compute threat score (0–100):
 * entropy(30%) + hex_density(40%) + base64_freq(20%) + unusual_chars(10%)
 */
function computeThreatScore(entropy, hexDens, base64Freq, unusualChars) {
  const raw =
    entropy * 0.30 +
    hexDens * 0.40 +
    base64Freq * 0.20 +
    unusualChars * 0.10;

  return Math.min(Math.round(raw * 100), 100);
}

function threatLevel(score) {
  if (score >= 80) return 'CRITICAL';
  if (score >= 60) return 'HIGH';
  if (score >= 40) return 'MEDIUM';
  if (score >= 20) return 'LOW';
  return 'MINIMAL';
}

/**
 * POST /api/analyze
 * Real detection logic using Shannon entropy, hex density, base64 frequency,
 * unusual character ratio, and pattern matching.
 */
router.post('/analyze', (req, res) => {
  try {
    const { text } = req.body;

    if (!text || typeof text !== 'string') {
      return res.status(400).json({ error: 'Missing or invalid "text" field.' });
    }

    if (text.length > 50000) {
      return res.status(400).json({ error: 'Text too long. Maximum 50,000 characters.' });
    }

    // Compute all metrics
    const entropy = shannonEntropy(text);
    const hexDens = hexDensity(text);
    const base64Freq = base64Frequency(text);
    const unusualChars = unusualCharRatio(text);
    const threatScore = computeThreatScore(entropy, hexDens, base64Freq, unusualChars);
    const flags = detectPatterns(text);

    res.json({
      success: true,
      input: {
        length: text.length,
        wordCount: text.trim().split(/\s+/).length,
        byteLength: Buffer.byteLength(text, 'utf8'),
      },
      metrics: {
        entropy: {
          value: parseFloat(entropy.toFixed(4)),
          percentage: parseFloat((entropy * 100).toFixed(2)),
          description: 'Shannon entropy (normalized 0–1). High values indicate high randomness.',
          weight: '30%',
        },
        hexDensity: {
          value: parseFloat(hexDens.toFixed(4)),
          percentage: parseFloat((hexDens * 100).toFixed(2)),
          description: 'Proportion of tokens matching hex byte patterns.',
          weight: '40%',
        },
        base64Frequency: {
          value: parseFloat(base64Freq.toFixed(4)),
          percentage: parseFloat((base64Freq * 100).toFixed(2)),
          description: 'Proportion of content that is base64-encoded.',
          weight: '20%',
        },
        unusualCharRatio: {
          value: parseFloat(unusualChars.toFixed(4)),
          percentage: parseFloat((unusualChars * 100).toFixed(2)),
          description: 'Ratio of non-ASCII and control characters.',
          weight: '10%',
        },
      },
      threatScore,
      threatLevel: threatLevel(threatScore),
      flags,
      summary: flags.length > 0
        ? `Detected ${flags.length} suspicious pattern(s). Threat level: ${threatLevel(threatScore)}.`
        : 'No suspicious patterns detected. Text appears benign.',
    });
  } catch (err) {
    res.status(500).json({ error: 'Analysis failed', details: err.message });
  }
});

module.exports = router;
