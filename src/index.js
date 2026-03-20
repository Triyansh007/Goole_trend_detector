
//server/index.js
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const trendsRoute = require('./routes/trends');
const startFetcher = require('./worker/fetcher');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/api/trends', trendsRoute);

const PORT = process.env.PORT || 4000;
app.listen(PORT, async () => {
    console.log(`Trend detector server listening on port ${PORT}`);
    // start background polling
    startFetcher();
});