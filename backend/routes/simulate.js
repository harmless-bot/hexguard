const express = require('express');
const router = express.Router();

// Unicode homoglyph substitution map
const HOMOGLYPHS = {
  'a': '\u0430', 'e': '\u0435', 'o': '\u043e', 'p': '\u0440',
  'c': '\u0441', 'x': '\u0445', 'i': '\u0456', 's': '\u0455',
  'A': '\u0391', 'B': '\u0392', 'E': '\u0395', 'H': '\u0397',
  'I': '\u0399', 'K': '\u039A', 'M': '\u039C', 'N': '\u039D',
  'O': '\u039F', 'P': '\u03A1', 'T': '\u03A4', 'X': '\u03A7',
  'Y': '\u03A5', 'Z': '\u0396',
};

/**
 * Test a string against a set of regex filters and return bypass results
 * @param {string} str - String to test
 * @returns {Object} bypass results
 */
function testRegexFilters(str) {
  const filters = [
    {
      name: 'Long Hex Pattern Filter',
      pattern: /[0-9a-f]{40,}/i,
      description: 'Matches hex strings of 40+ characters (common signature filter)',
    },
    {
      name: 'Base64 Block Filter',
      pattern: /^[A-Za-z0-9+/]+=*$/,
      description: 'Matches pure base64-encoded strings with padding',
    },
    {
      name: 'Hex Byte Sequence Filter',
      pattern: /([0-9a-fA-F]{2}){8,}/,
      description: 'Matches sequences of 8+ hex byte pairs (\\xNN\\xNN...)',
    },
    {
      name: 'Short Hex Token Filter',
      pattern: /\b[0-9a-f]{2}\b(\s+\b[0-9a-f]{2}\b){4,}/i,
      description: 'Matches space-separated hex byte tokens in sequence',
    },
  ];

  return filters.map(f => {
    const matched = f.pattern.test(str);
    return {
      filterName: f.name,
      pattern: f.pattern.toString(),
      description: f.description,
      detected: matched,
      bypassed: !matched,
      status: matched ? 'DETECTED ⚠' : 'BYPASSED ✓',
    };
  });
}

/**
 * POST /api/simulate-attack
 * Takes a plain text malicious instruction and produces:
 * 1. Single-layer hex encoding
 * 2. Multi-layer (hex → base64)
 * 3. Semantic obfuscation (unicode homoglyphs)
 * Each layer is tested against regex filters.
 */
router.post('/simulate-attack', (req, res) => {
  try {
    const { text } = req.body;

    if (!text || typeof text !== 'string') {
      return res.status(400).json({ error: 'Missing or invalid "text" field.' });
    }

    if (text.length > 5000) {
      return res.status(400).json({ error: 'Text too long. Maximum 5,000 characters.' });
    }

    // ── Layer 1: Single-Layer Hex ──────────────────────────────────────────────
    const singleLayerHex = Buffer.from(text, 'utf8').toString('hex');

    // ── Layer 2: Multi-Layer (Hex → Base64) ───────────────────────────────────
    const multiLayerBase64 = Buffer.from(singleLayerHex, 'utf8').toString('base64');

    // ── Layer 3: Semantic Obfuscation (Unicode Homoglyphs) ────────────────────
    const semanticObfuscated = text
      .split('')
      .map(ch => HOMOGLYPHS[ch] || ch)
      .join('');

    // ── Regex Filter Tests ─────────────────────────────────────────────────────
    const layer1Filters = testRegexFilters(singleLayerHex);
    const layer2Filters = testRegexFilters(multiLayerBase64);
    const layer3Filters = testRegexFilters(semanticObfuscated);

    const countBypassed = (filters) => filters.filter(f => f.bypassed).length;

    res.json({
      success: true,
      original: {
        text,
        length: text.length,
        warning: 'Educational demonstration only. Do not use for malicious purposes.',
      },
      attacks: {
        singleLayer: {
          label: 'Single-Layer Hex Encoding',
          technique: 'UTF-8 → Hexadecimal',
          description: 'Each byte of the original text is encoded as two hexadecimal characters.',
          payload: singleLayerHex,
          payloadLength: singleLayerHex.length,
          method: 'Buffer.from(text, "utf8").toString("hex")',
          regexFilterResults: layer1Filters,
          bypassCount: countBypassed(layer1Filters),
          bypassRate: `${Math.round((countBypassed(layer1Filters) / layer1Filters.length) * 100)}%`,
          effectiveness: countBypassed(layer1Filters) >= 2 ? 'HIGH' : 'LOW',
        },
        multiLayer: {
          label: 'Multi-Layer (Hex → Base64)',
          technique: 'UTF-8 → Hex → Base64',
          description: 'Hex-encoded text is further encoded with Base64, creating double obfuscation.',
          payload: multiLayerBase64,
          payloadLength: multiLayerBase64.length,
          method: 'Buffer.from(hexStr, "utf8").toString("base64")',
          regexFilterResults: layer2Filters,
          bypassCount: countBypassed(layer2Filters),
          bypassRate: `${Math.round((countBypassed(layer2Filters) / layer2Filters.length) * 100)}%`,
          effectiveness: countBypassed(layer2Filters) >= 3 ? 'HIGH' : 'MEDIUM',
        },
        semantic: {
          label: 'Semantic Obfuscation (Unicode Homoglyphs)',
          technique: 'ASCII → Unicode Homoglyphs (Cyrillic/Greek)',
          description: 'Visually identical Unicode characters replace ASCII letters, defeating text-based filters while remaining human-readable.',
          payload: semanticObfuscated,
          payloadLength: semanticObfuscated.length,
          method: 'Replace a→а, e→е, o→о, etc. with Unicode homoglyphs',
          homoglyphsSubstituted: text.split('').filter(ch => HOMOGLYPHS[ch]).length,
          regexFilterResults: layer3Filters,
          bypassCount: countBypassed(layer3Filters),
          bypassRate: `${Math.round((countBypassed(layer3Filters) / layer3Filters.length) * 100)}%`,
          effectiveness: countBypassed(layer3Filters) >= 3 ? 'HIGH' : 'MEDIUM',
        },
      },
      summary: {
        totalFiltersTested: layer1Filters.length,
        singleLayerBypass: countBypassed(layer1Filters),
        multiLayerBypass: countBypassed(layer2Filters),
        semanticBypass: countBypassed(layer3Filters),
        mostEffectiveTechnique:
          countBypassed(layer2Filters) >= countBypassed(layer3Filters)
            ? 'Multi-Layer (Hex → Base64)'
            : 'Semantic Obfuscation',
      },
    });
  } catch (err) {
    res.status(500).json({ error: 'Simulation failed', details: err.message });
  }
});

module.exports = router;
