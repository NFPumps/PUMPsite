"use client";
import { LivepeerConfig, createReactClient, studioProvider } from '@livepeer/react';

export default function VideoProvider({ children }: { children: React.ReactNode }) {
  const client = createReactClient({
    provider: studioProvider({
      apiKey: process.env.NEXT_PUBLIC_LIVEPEER_API_KEY || '',
    }),
  });
  return <LivepeerConfig client={client}>{children}</LivepeerConfig>;
}