import { BCH_MAINNET, BCH_CHIPNET } from './constants.js';

/**
 * Normalize a network identifier to CAIP-2 format.
 * Converts legacy 'bch' to the BCH mainnet CAIP-2 ID.
 */
export function normalizeNetwork(network: string | undefined): string {
  if (!network || network === 'bch') {
    return BCH_MAINNET;
  }
  return network;
}

/**
 * Check if two network identifiers refer to the same network.
 * Handles both legacy 'bch' and CAIP-2 formats.
 */
export function networksMatch(a: string | undefined, b: string | undefined): boolean {
  return normalizeNetwork(a) === normalizeNetwork(b);
}

/**
 * Check if a network identifier refers to a BCH network (mainnet or chipnet).
 * Unlike the original x402-bch implementation, this does NOT match all bip122 chains.
 */
export function isBCHNetwork(network: string | undefined): boolean {
  if (!network) return false;
  const normalized = normalizeNetwork(network);
  return normalized === BCH_MAINNET || normalized === BCH_CHIPNET;
}

/**
 * Create a UTXO identifier string from txid and vout.
 */
export function utxoId(txid: string, vout: number): string {
  return `${txid}:${vout}`;
}

/**
 * Parse a UTXO identifier string into txid and vout.
 */
export function parseUtxoId(id: string): { txid: string; vout: number } {
  const lastColon = id.lastIndexOf(':');
  if (lastColon === -1) {
    throw new Error(`Invalid UTXO ID: ${id}`);
  }
  return {
    txid: id.substring(0, lastColon),
    vout: parseInt(id.substring(lastColon + 1), 10),
  };
}

/**
 * Validate a BCH cash address format (basic check).
 * Accepts both bitcoincash: prefixed and unprefixed addresses.
 */
export function isValidBchAddress(address: string): boolean {
  if (!address || typeof address !== 'string') return false;
  // Accept bitcoincash: prefix or simpl cashaddr
  const addr = address.startsWith('bitcoincash:') ? address : `bitcoincash:${address}`;
  // Basic format check: bitcoincash: followed by 42 alphanumeric chars
  return /^bitcoincash:[a-z0-9]{42}$/i.test(addr);
}

/**
 * Safely parse a string to BigInt satoshi value.
 * Returns 0n for invalid inputs.
 */
export function parseSats(value: string | number | undefined | null): bigint {
  if (value === undefined || value === null) return 0n;
  try {
    return BigInt(typeof value === 'number' ? Math.floor(value) : value);
  } catch {
    return 0n;
  }
}
