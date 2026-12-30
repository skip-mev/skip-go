import { rawSecp256k1PubkeyToRawAddress } from "@cosmjs/amino";
import { Secp256k1, keccak256 } from "@cosmjs/crypto";
import { fromHex, toBech32 } from "@cosmjs/encoding";
import { makePubkeyAnyFromAccount } from "../proto-signing/pubkey";
import type { AccountData } from "../proto-signing/signer";

async function makeAccounts(prefix: string) {
  const { pubkey: uncompressed } = await Secp256k1.makeKeypair(
    fromHex("b8c462d2bb0c1a92edf44f735021f16c270f28ee2c3d1cb49943a5e70a3c763e"),
  );
  const pubkey = Secp256k1.compressPubkey(uncompressed);
  const cosmosAccount: AccountData = {
    address: toBech32(prefix, rawSecp256k1PubkeyToRawAddress(pubkey)),
    algo: "secp256k1",
    pubkey,
  };
  const ethAccount: AccountData = {
    address: toBech32(prefix, keccak256(uncompressed.slice(1)).slice(-20)),
    algo: "ethsecp256k1",
    pubkey,
  };
  return { cosmosAccount, ethAccount };
}

describe("makePubkeyAnyFromAccount", () => {
  it("uses secp256k1 for a coin type 118 account on zigchain", async () => {
    const { cosmosAccount } = await makeAccounts("zig");
    expect(makePubkeyAnyFromAccount(cosmosAccount, "zigchain-1").typeUrl).toBe(
      "/cosmos.crypto.secp256k1.PubKey",
    );
  });

  it("uses ethsecp256k1 for an eth-key account on zigchain", async () => {
    const { ethAccount } = await makeAccounts("zig");
    expect(makePubkeyAnyFromAccount(ethAccount, "zigchain-1").typeUrl).toBe(
      "/ethermint.crypto.v1.ethsecp256k1.PubKey",
    );
  });

  it("uses injective ethsecp256k1 on injective", async () => {
    const { ethAccount } = await makeAccounts("inj");
    expect(makePubkeyAnyFromAccount(ethAccount, "injective-1").typeUrl).toBe(
      "/injective.crypto.v1beta1.ethsecp256k1.PubKey",
    );
  });

  it("uses initia ethsecp256k1 on initia", async () => {
    const { ethAccount } = await makeAccounts("init");
    expect(makePubkeyAnyFromAccount(ethAccount, "interwoven-1").typeUrl).toBe(
      "/initia.crypto.v1beta1.ethsecp256k1.PubKey",
    );
  });
});
