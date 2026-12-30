import { config, setWalletConnectProjectId } from "@/constants/wagmi";
import { walletConnectProjectIdAtom } from "@/state/wallets";
import { useAtomValue } from "jotai";
import React, { useEffect, useState } from "react";
import { Config, WagmiProvider } from "wagmi";

type EVMProviderProps = {
  children: React.ReactNode;
  wagmiConfig?: Config;
};

export const EVMProvider: React.FC<EVMProviderProps> = ({ children, wagmiConfig }) => {
  const walletConnectProjectId = useAtomValue(walletConnectProjectIdAtom);

  // Add the connector during the first render: WagmiProvider reconnects in an effect
  // of its own, which runs before any effect here.
  useState(() => setWalletConnectProjectId(walletConnectProjectId));
  useEffect(() => {
    setWalletConnectProjectId(walletConnectProjectId);
  }, [walletConnectProjectId]);

  return (
    <WagmiProvider
      key={"skip-widget-wagmi-provider"}
      config={wagmiConfig ? wagmiConfig : config}
      reconnectOnMount={true}
    >
      {children}
    </WagmiProvider>
  );
};
