//web/src/App.jsx

import React, { useEffect, useState } from 'react';
import { fetchTop, fetchKeyword } from './api';

export default function App() {
  const [list, setList] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    load();
    const iv = setInterval(load, 60_000);
    return () => clearInterval(iv);
  }, []);

  async function load() {
    try {
      const data = await fetchTop();
      setList(data);
    } catch (e) { console.error(e) }
  }

  async function show(kw) {
    const d = await fetchKeyword(kw);
    setSelected(d);
  }

  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h2>Trend Detector — Top Keywords</h2>
      <div style={{ display: 'flex', gap: 20 }}>
        <div style={{ flex: 1 }}>
          <ul>
            {list.map(item => (
              <li key={item.keyword} style={{ margin: '8px 0' }}>
                <a href="#" onClick={(e) => { e.preventDefault(); show(item.keyword) }}>{item.keyword}</a>
                &nbsp; <b>score:</b> {item.score}
              </li>
            ))}
          </ul>
        </div>
        <div style={{ width: 420 }}>
          {selected ? (
            <div>
              <h3>{selected.keyword}</h3>
              <p>Last checked: {selected.lastChecked}</p>
              <p>Score: {selected.score}</p>
              <pre style={{ maxHeight: 300, overflow: 'auto' }}>{JSON.stringify(selected.series || [], null, 2)}</pre>
            </div>
          ) : <div>Select a keyword</div>}
        </div>
      </div>
    </div>
  );
}
