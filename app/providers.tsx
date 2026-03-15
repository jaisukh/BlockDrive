"use client";

import '@rainbow-me/rainbowkit/styles.css';

import {
  getDefaultConfig,
  RainbowKitProvider
} from '@rainbow-me/rainbowkit';

import { WagmiProvider } from 'wagmi';
import { mainnet } from 'wagmi/chains';

import {
  QueryClient,
  QueryClientProvider
} from '@tanstack/react-query';

const config = getDefaultConfig({
  appName: 'BlockDrive',
  projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID ?? 'demo',
  chains: [mainnet]
});

const queryClient = new QueryClient();

export default function Providers({ children }: any) {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider>
          {children}
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}