"use client";
import Header from '@/components/Header';
import { TradingViewChart, BirdeyeChart } from '@/components/Charts';

export default function Home() {
  return (
    <>
      <Header />
      <main className="p-6 grid gap-8">
        <section className="grid gap-2">
          <h2 className="text-xl font-semibold">Markets</h2>
          <TradingViewChart />
        </section>
        <section className="grid gap-2">
          <h2 className="text-xl font-semibold">Your Token</h2>
          {/* Replace the mint below with your own SPL token address */}
          <BirdeyeChart mint="DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263" />
        </section>
      </main>
    </>
  );
}