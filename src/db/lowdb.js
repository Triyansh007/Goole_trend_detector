//server/db/lowdb.js
// simple file DB using lowdb v5
const { Low } = require('lowdb');
const { JSONFile } = require('lowdb/node');
const path = require('path');

const file = path.join(__dirname, '../.data.json'); // ✅ correct
const adapter = new JSONFile(file);
const db = new Low(adapter);

async function init() {
    await db.read();
    db.data ||= { keywords: {}, seeds: [] };
    await db.write();
}

function get() { return db; }

module.exports = { init, get };