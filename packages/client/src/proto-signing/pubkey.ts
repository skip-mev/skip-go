import { encodeSecp256k1Pubkey, rawSecp256k1PubkeyToRawAddress } from "@cosmjs/amino";
import { fromBech32, toHex } from "@cosmjs/encoding";
import { encodePubkey as cosmEncodePubkey } from "@cosmjs/proto-signing";
import { PubKey } from "cosmjs-types/cosmos/crypto/secp256k1/keys";
import { Any } from "cosmjs-types/google/protobuf/any";
import type { AccountData } from "./signer";
import { chains } from "src/chains";

function isCosmosSecp256k1Account(account: AccountData): boolean {
  try {
    // BIP-173. Passed explicitly because fromBech32's default (Infinity) is rejected by @scure/base
    const BECH32_MAX_LENGTH = 90;
    const { data } = fromBech32(account.address, BECH32_MAX_LENGTH);
    return toHex(data) === toHex(rawSecp256k1PubkeyToRawAddress(account.pubkey));
  } catch {
    return false;
  }
}

function ethPubkeyAny(key: Uint8Array, typeUrl: string): Any {
  if (key.length !== 33 || (key[0] !== 0x02 && key[0] !== 0x03)) {
    throw new Error("ethsecp256k1 pubkey must be compressed: 33 bytes starting with 0x02 or 0x03");
  }
  return Any.fromPartial({ typeUrl, value: PubKey.encode({ key }).finish() });
}

export function makePubkeyAnyFromAccount(account: AccountData, chainId: string): Any {
  if (isCosmosSecp256k1Account(account)) {
    return cosmEncodePubkey(encodeSecp256k1Pubkey(account.pubkey));
  }
  const chain = chains().find((c) => c.chainId === chainId);
  const extraCodecs: string[] = chain?.extraCodecs ?? [];
  const keyAlgos: string[] = chain?.keyAlgos ?? [];

  if (extraCodecs.includes("injective")) {
    return ethPubkeyAny(account.pubkey, "/injective.crypto.v1beta1.ethsecp256k1.PubKey");
  }
  if (keyAlgos.includes("initia_ethsecp256k1")) {
    return ethPubkeyAny(account.pubkey, "/initia.crypto.v1beta1.ethsecp256k1.PubKey");
  }

  if (extraCodecs.includes("ethermint")) {
    return ethPubkeyAny(account.pubkey, "/ethermint.crypto.v1.ethsecp256k1.PubKey");
  }
  if (extraCodecs.includes("cosmos_evm")) {
    return ethPubkeyAny(account.pubkey, "/cosmos.evm.crypto.v1.ethsecp256k1.PubKey");
  }
  if (keyAlgos.includes("ethsecp256k1")) {
    return ethPubkeyAny(account.pubkey, "/ethermint.crypto.v1.ethsecp256k1.PubKey");
  }
  return cosmEncodePubkey(encodeSecp256k1Pubkey(account.pubkey));
}
