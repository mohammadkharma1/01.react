import { useState, useEffect } from 'react';

export function Countdown({ start }: { start: number }) {
  const [zahl, setZahl] = useState(start);

  useEffect(() => {
    if (zahl <= 0) return;

    const timer = setInterval(() => {
      setZahl(zahl - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [zahl]);

  return <h1>{zahl}</h1>;
}