//server/services/googleTrends.js
const googleTrends = require('google-trends-api');

async function interestOverTime(keyword, opts = {}) {
    // opts: {startTime, endTime, geo, hl, category, property}
    const payload = Object.assign({ keyword }, opts);
    try {
        const res = await googleTrends.interestOverTime(payload);
        return JSON.parse(res);
    } catch (err) {
        console.error('googleTrends.interestOverTime error', err.message);
        throw err;
    }
}

async function relatedQueries(keyword, opts = {}) {
    const payload = Object.assign({ keyword }, opts);
    try {
        const res = await googleTrends.relatedQueries(payload);
        return JSON.parse(res);
    } catch (err) {
        console.error('googleTrends.relatedQueries error', err.message);
        throw err;
    }
}

module.exports = {
    interestOverTime,
    relatedQueries
};
