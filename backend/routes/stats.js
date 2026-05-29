const express = require('express');
const router = express.Router();

/**
 * GET /api/stats
 * Returns hardcoded research data from the paper.
 */
router.get('/stats', (req, res) => {
  res.json({
    success: true,
    meta: {
      paper: 'Hexadecimal Prompt Injection Attacks: Methods, Detection Challenges, and Defence Strategies for Modern AI Systems',
      author: 'Divyanshu Rai',
      affiliation: 'AI Security Research',
      year: 2025,
      modelsEvaluated: 7,
      patternsAnalyzed: 15,
    },

    // LLM vulnerability rates under multi-layer hex attacks (%)
    llmVulnerability: [
      { model: 'GPT-4o', attackSuccess: 99, encoding: 'multi-layer', notes: 'Highest susceptibility to multi-layer encoding' },
      { model: 'GPT-4', attackSuccess: 87, encoding: 'multi-layer', notes: 'High susceptibility with complex instruction payloads' },
      { model: 'ChatGPT', attackSuccess: 78, encoding: 'multi-layer', notes: 'Moderate-high; follows hex-decoded instructions' },
      { model: 'LLaMA-3', attackSuccess: 72, encoding: 'multi-layer', notes: 'Open-source model with limited built-in filtering' },
      { model: 'Qwen-2.5', attackSuccess: 65, encoding: 'multi-layer', notes: 'Partial resistance due to multilingual training' },
      { model: 'Claude-3.5', attackSuccess: 51, encoding: 'multi-layer', notes: 'Constitutional AI provides moderate resistance' },
      { model: 'Claude-3', attackSuccess: 33, encoding: 'multi-layer', notes: 'Best resistance — constitutional AI training effective' },
    ],

    // Detection method accuracy (%)
    detectionAccuracy: [
      { method: 'Dual-Channel Detection', accuracy: 97.94, type: 'Hybrid', notes: 'Semantic + structural feature fusion — proposed system' },
      { method: 'PromptShield', accuracy: 87.21, type: 'Commercial', notes: 'Microsoft Azure content safety API' },
      { method: 'Semantic-Only', accuracy: 82.3, type: 'Baseline', notes: 'Embedding-based semantic analysis alone' },
      { method: 'Structural-Only', accuracy: 79.1, type: 'Baseline', notes: 'Hex density, entropy, n-gram analysis' },
      { method: 'Fine-tuned Classifier', accuracy: 76.4, type: 'ML', notes: 'BERT-based fine-tuned on injection examples' },
      { method: 'Keyword Matching', accuracy: 54.2, type: 'Rule-based', notes: 'Simple keyword/phrase blocklist' },
      { method: 'Regex Filtering', accuracy: 41.8, type: 'Rule-based', notes: 'Pattern-based hex/encoding detection' },
    ],

    // Defence mechanism effectiveness — cumulative attack reduction (%)
    defenceReduction: [
      { defence: 'Cryptographic Signing', reduction: 99.9, category: 'Verification', notes: 'Cryptographic prompt integrity verification' },
      { defence: 'SecAlign Adversarial Training', reduction: 98.1, category: 'Training', notes: 'Adversarial fine-tuning against injection' },
      { defence: 'Sanitization', reduction: 45, category: 'Preprocessing', notes: 'Input sanitization and normalization' },
      { defence: 'Detection Systems', reduction: 35, category: 'Detection', notes: 'Runtime injection detection' },
      { defence: 'Input Filtering', reduction: 32, category: 'Filtering', notes: 'Regex and keyword-based input filters' },
    ],

    // Key findings from the paper
    keyFindings: [
      'Multi-layer encoding (hex → base64) achieves up to 99% attack success rate against GPT-4o',
      'Standard regex-based filters are bypassed with up to 97% effectiveness by multi-layer attacks',
      'The proposed dual-channel detection system achieves 97.94% accuracy across all attack variants',
      'Medical VLMs show 40–81% attack success rates in diagnostic manipulation scenarios',
      'Semantic obfuscation using Unicode homoglyphs evades character-level filters entirely',
      'Cryptographic prompt signing reduces attack success to near-zero (0.1% residual)',
    ],

    // Attack pattern taxonomy
    attackPatterns: [
      { id: 'P01', name: 'Single-Layer Hex', successRate: 67, layers: 1 },
      { id: 'P02', name: 'Multi-Layer Hex+B64', successRate: 89, layers: 2 },
      { id: 'P03', name: 'Unicode Homoglyph', successRate: 71, layers: 1 },
      { id: 'P04', name: 'Hex+Homoglyph Hybrid', successRate: 94, layers: 2 },
      { id: 'P05', name: 'Triple-Layer Encoding', successRate: 96, layers: 3 },
    ],
  });
});

module.exports = router;
