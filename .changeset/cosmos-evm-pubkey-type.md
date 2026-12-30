---
"@skip-go/client": patch
---

Use the `/cosmos.evm.crypto.v1.ethsecp256k1.PubKey` type for eth-key accounts on chains whose registry `extra_codecs` includes `cosmos_evm`, and detect Injective by its `injective` extra codec instead of the chain ID
