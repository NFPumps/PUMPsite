# Web3 Site Starter

This project provides a Next.js starter configured with Solana wallet support, a Jupiter trading widget, live charts, and Livepeer video streaming.  It uses Tailwind CSS for styling and TypeScript for type safety.

## Features

- **Solana Wallet Connect** via the `@solana/wallet-adapter` packages, including Phantom, Solflare, and Ledger wallets.
- **Jupiter Terminal** integration for on‑site token swaps with wallet passthrough.
- **TradingView Advanced Chart** for market data and **Birdeye** token charts via iframe.
- **Livepeer React** components for creating and playing live streams.
- **Tailwind CSS** configured with PostCSS and Autoprefixer.

## Getting Started

1. **Install dependencies**: After cloning this repository, run `npm install` to install the required packages.  You will need Node.js version 18 or newer.

2. **Configure environment variables**:  Copy the `.env.example` file to `.env.local` and provide values for your Solana RPC endpoint and Livepeer API key:

   ```
   NEXT_PUBLIC_SOLANA_RPC=https://your-rpc-endpoint.example
   NEXT_PUBLIC_LIVEPEER_API_KEY=your_livepeer_studio_key
   ```

3. **Run the development server**:  Start the app with `npm run dev`.  It will be available at [http://localhost:3000](http://localhost:3000).

4. **Testing the Features**:

   - Visit the home page to see the TradingView and Birdeye charts.  Click **Trade** to open the Jupiter Terminal modal and swap tokens (this requires connecting your wallet).
   - Navigate to `/live` to create a live stream using Livepeer Studio.  Enter a stream name, click **Create stream**, and then broadcast and play back your stream.

## Customization

To replace the default token displayed in the Birdeye chart, update the `mint` prop in `app/page.tsx` with your own SPL token address.  You can also customize the header text and default stream name by editing the respective components under `components/`.

Tailwind styles are configured globally in `app/globals.css` and can be extended via `tailwind.config.js`.

## Deployment

The project is ready for deployment to platforms such as Vercel.  Be sure to set the `NEXT_PUBLIC_SOLANA_RPC` and `NEXT_PUBLIC_LIVEPEER_API_KEY` environment variables in your deployment environment.