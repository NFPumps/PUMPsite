import './globals.css';
import { SolanaProviders } from '@/components/WalletProvider';
import VideoProvider from '@/components/VideoProvider';

export const metadata = {
  title: 'Web3 Site',
  description: 'Web3, video, charts, trading example',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SolanaProviders>
          <VideoProvider>{children}</VideoProvider>
        </SolanaProviders>
      </body>
    </html>
  );
}