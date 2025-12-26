'use client';

import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { KanjiCard } from '@/components/Card/KanjiCard';

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 16px;
  padding: 24px;
`;

export function KanjiGrid() {
  const [kanjiList, setKanjiList] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

 useEffect(() => {
    fetch('/api/kanji/n3')
      .then((res) => res.json())
      .then((data) => {
        console.log('KANJI FROM API:', data); // 👈 DEBUG
        setKanjiList(Array.isArray(data) ? data : []);
      })
      .catch(() => setKanjiList([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p style={{ padding: 24 }}>loading…</p>;
  if (kanjiList.length === 0)
    return <p style={{ padding: 24 }}>No kanji loaded</p>;

  return (
    <Grid>
      {kanjiList.map((char) => (
        <KanjiCard key={char} char={char} />
      ))}
    </Grid>
  );
}
