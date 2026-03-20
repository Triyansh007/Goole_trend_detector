//server/worker/fetcher.js
const cron = require('node-cron');   // ✅ ADD THIS
// background job: read seeds -> expand -> fetch interest -> score -> save
const db = require('../db/lowdb');
const { relatedQueries, interestOverTime } = require('../services/googleTrends');
const { computeTrendScore } = require('../utils/scorer');
const fs = require('fs');

async function runOnce() {
    await db.init();
    const { data } = db.get();
    const seeds = process.env.SEEDS ? process.env.SEEDS.split(',').map(s => s.trim()) : (data.seeds || []);

    console.log('Fetcher started — seeds:', seeds);

    for (const seed of seeds) {
        try {
            // 1) expand
            const r = await relatedQueries(seed, { hl: 'en-US', geo: '' });
            // structure of r: parse carefully
            const related = [];
            try {
                const rq = r.default.rankedList || [];
                rq.forEach(list => {
                    (list.rankedKeyword || []).forEach(k => related.push(k.query));
                });
            } catch (e) { /* ignore parsing errors */ }

            // dedupe and take top N
            const expanded = Array.from(new Set([seed, ...related])).slice(0, 30);

            for (const kw of expanded) {
                try {
                    const timeWindowStart = new Date(Date.now() - (1000 * 60 * 60 * 24 * 30)); // last 30 days
                    const it = await interestOverTime(kw, { startTime: timeWindowStart, endTime: new Date() });
                    let series = [];
                    try {
                        const timeline = it.default.timelineData || [];
                        series = timeline.map(d => d.value[0]);
                    } catch (e) { }

                    const score = computeTrendScore(series);

                    // save to DB
                    const dbRef = db.get();
                    dbRef.data.keywords[kw] = {
                        keyword: kw,
                        lastChecked: new Date().toISOString(),
                        series,
                        score
                    };
                    await dbRef.write();
                } catch (err) {
                    console.error('error processing keyword', kw, err.message || err);
                }
            }

        } catch (err) {
            console.error('error expanding seed', seed, err.message || err);
        }
    }

    console.log('Fetcher run completed');
}

function start() {
    const cronExpr = process.env.POLL_CRON || '*/10 * * * *';
    // run once now
    runOnce().catch(e => console.error(e));
    // schedule
    cron.schedule(cronExpr, () => {
        console.log('Scheduled fetcher starting at', new Date().toISOString());
        runOnce().catch(e => console.error(e));
    });
}

module.exports = start;