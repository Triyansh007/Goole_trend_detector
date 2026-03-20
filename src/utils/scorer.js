//server/utils/scorer.js

// a simple modular scoring function. Tweak weights as needed.

function normalizeSeries(values) {
    const max = Math.max(...values);
    if (max === 0) return values.map(() => 0);
    return values.map(v => (v / max) * 100);
}

function computeTrendScore(seriesValues, growthWeight = 0.6, volumeWeight = 0.4) {
    // seriesValues: array of numbers (interest over time, 0-100)
    if (!seriesValues || seriesValues.length === 0) return 0;
    const len = seriesValues.length;
    const last = seriesValues[len - 1];
    const first = seriesValues[0];
    const growth = ((last - first) / (first || 1)) * 100; // percent growth
    const norm = normalizeSeries(seriesValues);
    const avgVolume = norm.reduce((a, b) => a + b, 0) / norm.length;

    // clamp
    const growthScore = Math.max(0, Math.min(200, growth));
    const volumeScore = Math.max(0, Math.min(100, avgVolume));

    const score = (growthScore * growthWeight) + (volumeScore * volumeWeight);
    return Math.round(score * 100) / 100;
}

module.exports = { computeTrendScore };