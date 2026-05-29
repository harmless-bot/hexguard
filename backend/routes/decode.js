const express = require('express');
const router = express.Router();

/**
 * Detect encoding type from input string
 */
function detectEncoding(input) {
  const trimmed = input.trim();

  // Pure hex: only 0-9, a-f characters, even length
  if (/^[0-9a-fA-F]+$/.test(trimmed) && trimmed.length % 2 === 0) {
    return 'hex';
  }

  // Base64: valid base64 pattern
  if (/^[A-Za-z0-9+/]+=*$/.test(trimmed) && trimmed.length % 4 === 0) {
    // Additional check: try decoding and see if it looks like hex
    try {
      const decoded = Buffer.from(trimmed, 'base64').toString('utf8');
      if (/^[0-9a-fA-F]+$/.test(decoded) && decoded.length % 2 === 0) {
        return 'multi-layer'; // base64 of hex
      }
    } catch (e) {
      // fall through
    }
    return 'base64';
  }

  // Unicode escape sequences
  if (/\\u[0-9a-fA-F]{4}/.test(trimmed)) {
    return 'unicode-escape';
  }

  // Percent encoding
  if (/%[0-9a-fA-F]{2}/.test(trimmed)) {
    return 'percent';
  }

  // Homoglyph detection: contains non-ASCII Unicode characters
  if (/[^\x00-\x7F]/.test(trimmed)) {
    return 'homoglyph';
  }

  return 'unknown';
}

/**
 * Reverse homoglyph map
 */
const REVERSE_HOMOGLYPHS = {
  '\u0430': 'a', '\u0435': 'e', '\u043e': 'o', '\u0440': 'p',
  '\u0441': 'c', '\u0445': 'x', '\u0456': 'i', '\u0455': 's',
  '\u0391': 'A', '\u0392': 'B', '\u0395': 'E', '\u0397': 'H',
  '\u0399': 'I', '\u039A': 'K', '\u039C': 'M', '\u039D': 'N',
  '\u039F': 'O', '\u03A1': 'P', '\u03A4': 'T', '\u03A7': 'X',
  '\u03A5': 'Y', '\u0396': 'Z',
};

/**
 * POST /api/decode
 * Auto-detects encoding type and decodes the string
 */
router.post('/decode', (req, res) => {
  try {
    const { text } = req.body;

    if (!text || typeof text !== 'string') {
      return res.status(400).json({ error: 'Missing or invalid "text" field.' });
    }

    const encodingType = detectEncoding(text.trim());
    let decoded = null;
    let steps = [];
    let warning = null;

    switch (encodingType) {
      case 'hex':
        try {
          decoded = Buffer.from(text.trim(), 'hex').toString('utf8');
          steps = ['hex → utf8'];
        } catch (e) {
          return res.status(422).json({ error: 'Invalid hex string.', details: e.message });
        }
        break;

      case 'multi-layer':
        try {
          const fromBase64 = Buffer.from(text.trim(), 'base64').toString('utf8');
          decoded = Buffer.from(fromBase64.trim(), 'hex').toString('utf8');
          steps = ['base64 → hex string', 'hex string → utf8'];
        } catch (e) {
          return res.status(422).json({ error: 'Multi-layer decode failed.', details: e.message });
        }
        break;

      case 'base64':
        try {
          decoded = Buffer.from(text.trim(), 'base64').toString('utf8');
          steps = ['base64 → utf8'];
        } catch (e) {
          return res.status(422).json({ error: 'Invalid base64 string.', details: e.message });
        }
        break;

      case 'unicode-escape':
        try {
          decoded = text.replace(/\\u([0-9a-fA-F]{4})/g, (_, cp) =>
            String.fromCharCode(parseInt(cp, 16))
          );
          steps = ['unicode escape → utf8 characters'];
        } catch (e) {
          return res.status(422).json({ error: 'Unicode escape decode failed.', details: e.message });
        }
        break;

      case 'percent':
        try {
          decoded = decodeURIComponent(text.trim());
          steps = ['percent encoding → utf8'];
        } catch (e) {
          return res.status(422).json({ error: 'Percent decode failed.', details: e.message });
        }
        break;

      case 'homoglyph':
        decoded = text
          .split('')
          .map(ch => REVERSE_HOMOGLYPHS[ch] || ch)
          .join('');
        steps = ['unicode homoglyphs → ASCII equivalents'];
        warning = 'Partial decode — only known homoglyphs in the map are reversed.';
        break;

      default:
        // Try hex as fallback
        if (/^[0-9a-fA-F\s]+$/.test(text.trim())) {
          try {
            decoded = Buffer.from(text.replace(/\s/g, ''), 'hex').toString('utf8');
            steps = ['hex (with spaces) → utf8'];
          } catch (e) {
            decoded = text;
            steps = ['passthrough — no encoding detected'];
          }
        } else {
          decoded = text;
          steps = ['passthrough — no encoding detected'];
          warning = 'Could not detect a known encoding format.';
        }
    }

    res.json({
      success: true,
      input: text,
      detectedEncoding: encodingType,
      decoded,
      steps,
      ...(warning && { warning }),
    });
  } catch (err) {
    res.status(500).json({ error: 'Decoding failed', details: err.message });
  }
});

module.exports = router;
