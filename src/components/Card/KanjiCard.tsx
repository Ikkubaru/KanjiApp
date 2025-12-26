'use client';

import { useState, useEffect } from 'react';
import { Card, Inner, Face, Back } from './KanjiCard.styled';

export function KanjiCard({ char }: { char: string }) {
  const [flipped, setFlipped] = useState(false);
  const [detail, setDetail] = useState<{
    onyomi: string[];
    kunyomi: string[];
  } | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!flipped || detail) return;

    setLoading(true);

    fetch(`https://kanjiapi.dev/v1/kanji/${char}`)
      .then((res) => res.json())
      .then((data) => {
        setDetail({
          onyomi: data.on_readings ?? [],
          kunyomi: data.kun_readings ?? [],
        });
      })
      .catch(() => setDetail(null))
      .finally(() => setLoading(false));
  }, [flipped, char, detail]);

  return (
    <Card onClick={() => setFlipped(!flipped)}>
      <Inner $flipped={flipped}>
        <Face>{char}</Face>

        <Back>
          {loading && 'loading…'}

          {!loading && detail && (
            <>
              <div>
                音:{' '}
                {detail.onyomi.length
                  ? detail.onyomi.join(', ')
                  : '-'}
              </div>

              <div style={{ marginTop: 6 }}>
                訓: {' '}
                {detail.kunyomi.length
                  ? detail.kunyomi.join(', ')
                  : '-'}
              </div>
            </>
          )}
        </Back>
      </Inner>
    </Card>
  );
}
