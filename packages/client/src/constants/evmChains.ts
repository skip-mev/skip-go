import { type Chain, defineChain } from "viem";
import {
  arbitrum,
  arbitrumSepolia,
  avalanche,
  avalancheFuji,
  base,
  baseSepolia,
  blast,
  blastSepolia,
  bsc,
  bscTestnet,
  celo,
  fantom,
  fantomTestnet,
  filecoin,
  forma,
  injective,
  injectiveTestnet,
  kava,
  kavaTestnet,
  linea,
  lineaSepolia,
  mainnet,
  manta,
  mantaSepoliaTestnet,
  moonbeam,
  optimism,
  optimismSepolia,
  polygon,
  polygonAmoy,
  polygonMumbai,
  sei,
  sepolia,
} from "viem/chains";

export const formaTestnet: Chain = defineChain({
  id: 984_123,
  name: "Forma Testnet",
  nativeCurrency: {
    name: "TIA",
    symbol: "TIA",
    decimals: 18,
  },

  rpcUrls: {
    default: {
      http: ["https://rpc.sketchpad-1.forma.art"],
    },
  },
  blockExplorers: {
    default: {
      name: "Forma Explorer",
      url: "https://explorer.sketchpad-1.forma.art",
    },
  },
  testnet: true,
});

export const zigchain: Chain = defineChain({
  id: 944,
  name: "ZIGChain",
  nativeCurrency: { name: "ZIG", symbol: "ZIG", decimals: 18 },
  rpcUrls: {
    default: { http: ["https://public-zigchain-evm-rpc.numia.xyz"] },
  },
  blockExplorers: {
    default: { name: "ZIGScan", url: "https://zigscan.org" },
  },
});

export const zigchainTestnet: Chain = defineChain({
  id: 2061,
  name: "ZIGChain Testnet",
  nativeCurrency: { name: "ZIG", symbol: "ZIG", decimals: 18 },
  rpcUrls: {
    default: { http: ["https://public-zigchain-testnet-evm-rpc.numia.xyz"] },
  },
  blockExplorers: {
    default: { name: "ZIGScan", url: "https://testnet.zigscan.org" },
  },
  testnet: true,
});

export const evmChains: Chain[] = [
  arbitrum,
  avalanche,
  base,
  bsc,
  celo,
  fantom,
  filecoin,
  kava,
  linea,
  mainnet,
  manta,
  moonbeam,
  optimism,
  polygon,
  polygonAmoy,
  polygonMumbai,
  sepolia,
  avalancheFuji,
  baseSepolia,
  optimismSepolia,
  arbitrumSepolia,
  blast,
  blastSepolia,
  forma,
  formaTestnet,
  sei,
  bscTestnet,
  fantomTestnet,
  kavaTestnet,
  lineaSepolia,
  mantaSepoliaTestnet,
  injective,
  injectiveTestnet,
  zigchain,
  zigchainTestnet,
];
