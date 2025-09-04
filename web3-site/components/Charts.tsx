"use client";
import { useEffect } from 'react';

export function TradingViewChart() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    // Avoid re-injecting the script on hot reloads
    if (document.getElementById('tv-script')) return;
    const s = document.createElement('script');
    s.id = 'tv-script';
    s.src = 'https://s3.tradingview.com/tv.js';
    s.async = true;
    s.onload = () => {
      // @ts-ignore
      new TradingView.widget({
        symbol: 'CRYPTO:SOLUSD',
        autosize: true,
        interval: '60',
        timezone: 'Etc/UTC',
        theme: 'dark',
        container_id: 'tv-container',
      });
    };
    document.body.appendChild(s);
  }, []);
  return <div id="tv-container" style={{ height: 500 }} />;
}

export function BirdeyeChart({ mint }: { mint: string }) {
  const src = `https://birdeye.so/tv-widget/${mint}?chain=solana&viewMode=pair&chartInterval=15&chartType=Candle&theme=dark`;
  return (
    <iframe
      title="Birdeye Chart"
      src={src}
      width="100%"
      height="600"
      frameBorder={0}
      allowFullScreen
    ></iframe>
  );
}