"use client";
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import Script from 'next/script';
import { useCallback } from 'react';

export default function Header() {
  const openJupiter = useCallback(() => {
    // @ts-ignore: Jupiter attaches itself to window
    window.Jupiter?.init({
      displayMode: 'modal',
      integratedTargetId: 'jupiter-root',
      enableWalletPassthrough: true,
    });
  }, []);
  return (
    <header className="w-full flex items-center justify-between p-4 border-b border-neutral-800">
      <div className="font-semibold">Web3 Site</div>
      <div className="flex items-center gap-3">
          <button
            onClick={openJupiter}
            className="px-3 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500"
          >
            Trade
          </button>
          <WalletMultiButton />
      </div>
      <Script src="https://terminal.jup.ag/main-v3.js" strategy="afterInteractive" />
      <div id="jupiter-root"></div>
    </header>
  );
}