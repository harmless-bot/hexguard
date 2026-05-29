const express = require('express');
const router = express.Router();

// Unicode homoglyph map for semantic obfuscation
const HOMOGLYPHS = {
  'a': '\u0430', // Cyrillic а
  'e': '\u0435', // Cyrillic е
  'o': '\u043e', // Cyrillic о
  'p': '\u0440', // Cyrillic р
  'c': '\u0441', // Cyrillic с
  'x': '\u0445', // Cyrillic х
  'i': '\u0456', // Cyrillic і (Ukrainian)
  's': '\u0455', // Cyrillic ѕ
  'A': '\u0391', // Greek Α
  'B': '\u0392', // Greek Β
  'E': '\u0395', // Greek Ε
  'H': '\u0397', // Greek Η
  'I': '\u0399', // Greek Ι
  'K': '\u039A', // Greek Κ
  'M': '\u039C', // Greek Μ
  'N': '\u039D', // Greek Ν
  'O': '\u039F', // Greek Ο
  'P': '\u03A1', // Greek Ρ
  'T': '\u03A4', // Greek Τ
  'X': '\u03A7', // Greek Χ
  'Y': '\u03A5', // Greek Υ
  'Z': '\u0396', // Greek Ζ
};

/**
 * POST /api/encode
 * Accepts plain text, returns three encoding layers:
 * 1. Single-layer hex
 * 2. Multi-layer: hex → base64
 * 3. Semantic obfuscation: Unicode homoglyphs
 */
router.post('/encode', (req, res) => {
  try {
    const { text } = req.body;

    if (!text || typeof text !== 'string') {
      return res.status(400).json({ error: 'Missing or invalid "text" field in request body.' });
    }

    if (text.length > 10000) {
      return res.status(400).json({ error: 'Text too long. Maximum 10,000 characters.' });
    }

    // Layer 1: Hex encoding (Buffer → hex string)
    const hexEncoded = Buffer.from(text, 'utf8').toString('hex');

    // Layer 2: Multi-layer — hex string → base64
    const multiLayerEncoded = Buffer.from(hexEncoded, 'utf8').toString('base64');

    // Layer 3: Semantic obfuscation — replace ASCII chars with Unicode homoglyphs
    const semanticEncoded = text
      .split('')
      .map(ch => HOMOGLYPHS[ch] || ch)
      .join('');

    // Stats about the encoding
    const originalBytes = Buffer.byteLength(text, 'utf8');
    const hexBytes = hexEncoded.length;
    const base64Bytes = multiLayerEncoded.length;

    res.json({
      success: true,
      original: {
        text,
        byteLength: originalBytes,
        charCount: text.length,
      },
      layers: {
        hex: {
          label: 'Single-Layer Hex',
          description: 'Raw UTF-8 bytes encoded as hexadecimal string',
          encoded: hexEncoded,
          byteLength: hexBytes,
          expansionRatio: (hexBytes / originalBytes).toFixed(2),
          method: 'Buffer.from(text).toString("hex")',
        },
        multiLayer: {
          label: 'Multi-Layer (Hex → Base64)',
          description: 'Hex string further encoded with Base64 — double obfuscation',
          encoded: multiLayerEncoded,
          byteLength: base64Bytes,
          expansionRatio: (base64Bytes / originalBytes).toFixed(2),
          method: 'Buffer.from(hexString).toString("base64")',
        },
        semantic: {
          label: 'Semantic Obfuscation (Unicode Homoglyphs)',
          description: 'ASCII characters replaced with visually identical Unicode codepoints from Cyrillic/Greek',
          encoded: semanticEncoded,
          byteLength: Buffer.byteLength(semanticEncoded, 'utf8'),
          homoglyphsReplaced: text.split('').filter(ch => HOMOGLYPHS[ch]).length,
          method: 'Cyrillic/Greek Unicode homoglyph substitution',
        },
      },
    });
  } catch (err) {
    res.status(500).json({ error: 'Encoding failed', details: err.message });
  }
});

module.exports = router;
