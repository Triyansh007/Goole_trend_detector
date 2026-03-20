// web/src/api.js

import axios from 'axios';

const API = '/api'; // ✅ IMPORTANT CHANGE

export async function fetchTop() {
    const r = await axios.get(`${API}/trends/top`);
    return r.data.data;
}

export async function fetchKeyword(kw) {
    const r = await axios.get(`${API}/trends/keyword/${encodeURIComponent(kw)}`);
    return r.data.data;
}