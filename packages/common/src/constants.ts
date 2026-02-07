// x402-bch Protocol Constants

/** BCH Mainnet CAIP-2 identifier (BIP-122 genesis block hash) */
export const BCH_MAINNET = 'bip122:000000000000000000651ef99cb9fcbe' as const;

/** BCH Chipnet (testnet) CAIP-2 identifier */
export const BCH_CHIPNET = 'bip122:000000001dd410c49a788668ce26751c' as const;

/** Native BCH asset identifier (no token) */
export const NATIVE_BCH_ASSET = '0x0000000000000000000000000000000000000001' as const;

/** Payment scheme for UTXO-based chains */
export const UTXO_SCHEME = 'utxo' as const;

/** Current protocol version */
export const X402_VERSION = 2 as const;

/** Default minimum payment amount in satoshis */
export const DEFAULT_MIN_AMOUNT_SATS = 1000;

/** Default max timeout for payment verification (seconds) */
export const DEFAULT_MAX_TIMEOUT_SECONDS = 60;

/** "Check my tab" wildcard TXID */
export const CHECK_MY_TAB_TXID = '*' as const;

/** PAYMENT-SIGNATURE header name */
export const PAYMENT_HEADER = 'PAYMENT-SIGNATURE' as const;

/** PAYMENT-RESPONSE header name */
export const PAYMENT_RESPONSE_HEADER = 'PAYMENT-RESPONSE' as const;
