//server/routes/trends.js

const express = require('express');
const router = express.Router();
const db = require('../db/lowdb');

// ensure DB ready
(async () => { await db.init(); })();

router.get('/top', async (req, res) => {
    const { data } = db.get();
    const all = Object.values(data.keywords || {});
    const sorted = all.sort((a, b) => (b.score || 0) - (a.score || 0)).slice(0, 50);
    res.json({ ok: true, data: sorted });
});

router.get('/keyword/:kw', async (req, res) => {
    const kw = req.params.kw;
    const { data } = db.get();
    const item = data.keywords && data.keywords[kw];
    if (!item) return res.status(404).json({ ok: false, error: 'not found' });
    res.json({ ok: true, data: item });
});

router.get('/seeds', async (req, res) => {
    const { data } = db.get();
    res.json({ ok: true, seeds: data.seeds || process.env.SEEDS?.split(',') || [] });
});

module.exports = router;