/**
 * x402-bch Protocol Types
 * Based on x402-bch specification v2.2
 */

// ─── Network & Scheme ────────────────────────────────────────────

/** CAIP-2 network identifier or legacy 'bch' shorthand */
export type NetworkId = string;

/** Payment scheme - 'utxo' for BCH */
export type PaymentScheme = 'utxo';

// ─── Resource Info ───────────────────────────────────────────────

export interface ResourceInfo {
  url: string;
  description?: string;
  mimeType?: string;
}

// ─── Payment Requirements (Server → Client in 402 response) ─────

export interface PaymentRequirements {
  scheme: PaymentScheme;
  network: NetworkId;
  /** Minimum satoshis required per call (string for BigInt safety) */
  amount: string;
  /** BCH cash address to receive payment */
  payTo: string;
  /** Asset identifier (native BCH or CashToken category) */
  asset?: string;
  /** Max seconds before payment authorization expires */
  maxTimeoutSeconds?: number;
  /** Extension data */
  extra?: Record<string, unknown>;
}

/** Full 402 response body sent to clients */
export interface PaymentRequiredResponse {
  x402Version: number;
  error: string;
  resource: ResourceInfo;
  accepts: PaymentRequirements[];
  extensions: Record<string, unknown>;
}

// ─── Authorization (Client signs this) ──────────────────────────

export interface Authorization {
  /** Client's BCH cash address */
  from: string;
  /** Server's BCH cash address (must match payTo) */
  to: string;
  /** Amount required per call (from server's requirements) */
  value: string;
  /** Funding transaction ID, or '*' for check-my-tab */
  txid: string;
  /** Output index in funding transaction, null for check-my-tab */
  vout: number | null;
  /** Total amount sent in the funding UTXO (null for check-my-tab) */
  amount: string | null;
}

// ─── Payment Payload (Client → Server in PAYMENT-SIGNATURE) ─────

export interface PaymentPayload {
  signature: string;
  authorization: Authorization;
}

/** Full payment header sent by client */
export interface PaymentHeader {
  x402Version: number;
  resource?: ResourceInfo;
  accepted: PaymentRequirements;
  payload: PaymentPayload;
  extensions?: Record<string, unknown>;
}

// ─── Facilitator Verify Request (Server → Facilitator) ──────────

export interface VerifyRequest {
  x402Version: number;
  paymentPayload: PaymentHeader;
  paymentRequirements: PaymentRequirements & {
    resource?: string;
    description?: string;
    mimeType?: string;
  };
}

// ─── UTXO Ledger Entry ──────────────────────────────────────────

export interface LedgerEntry {
  utxoId: string;
  txid: string;
  vout: number;
  payerAddress: string;
  receiverAddress: string;
  transactionValueSat: string;
  remainingBalanceSat: string;
  totalDebitedSat: string;
  lastUpdated: string;
  firstSeen: string;
}

// ─── Facilitator Verify Response ────────────────────────────────

export interface VerifyResponse {
  isValid: boolean;
  payer?: string;
  invalidReason?: string;
  remainingBalanceSat?: string;
  ledgerEntry?: Partial<LedgerEntry>;
}

// ─── Facilitator Supported Response ─────────────────────────────

export interface SupportedKind {
  x402Version: number;
  scheme: PaymentScheme;
  network: NetworkId;
}

export interface SupportedResponse {
  kinds: SupportedKind[];
  extensions: unknown[];
}

// ─── Error Codes ────────────────────────────────────────────────

export enum ErrorCode {
  MISSING_AUTHORIZATION = 'missing_authorization',
  INVALID_PAYLOAD = 'invalid_payload',
  INVALID_SCHEME = 'invalid_scheme',
  INVALID_NETWORK = 'invalid_network',
  INVALID_RECEIVER_ADDRESS = 'invalid_receiver_address',
  INVALID_SIGNATURE = 'invalid_exact_bch_payload_signature',
  INSUFFICIENT_BALANCE = 'insufficient_utxo_balance',
  UTXO_NOT_FOUND = 'utxo_not_found',
  NO_UTXO_FOR_ADDRESS = 'no_utxo_found_for_address',
  UNEXPECTED_UTXO_ERROR = 'unexpected_utxo_validation_error',
  UNEXPECTED_VERIFY_ERROR = 'unexpected_verify_error',
  UNEXPECTED_SETTLE_ERROR = 'unexpected_settle_error',
  INVALID_VERSION = 'invalid_x402_version',
}

// ─── Route Configuration (for middleware) ────────────────────────

export interface RouteConfig {
  /** Price in satoshis */
  price: number;
  /** Override network for this route */
  network?: NetworkId;
  config?: {
    description?: string;
    mimeType?: string;
    resource?: string;
    asset?: string;
    maxTimeoutSeconds?: number;
    extra?: Record<string, unknown>;
  };
}

/** Route map: 'METHOD /path' → config or shorthand price */
export type RouteMap = Record<string, RouteConfig | number> & {
  network?: NetworkId;
};

// ─── Facilitator Config ─────────────────────────────────────────

export interface FacilitatorConfig {
  /** Facilitator base URL (e.g., 'http://localhost:4345/facilitator') */
  url: string;
  /** Custom fetch implementation */
  fetch?: typeof fetch;
  /** Static headers for verify requests */
  verifyHeaders?: Record<string, string>;
  /** Dynamic auth header generator */
  createAuthHeaders?: () => Promise<{ verify?: Record<string, string> }>;
}

// ─── Signer (Client-side) ───────────────────────────────────────

export interface Signer {
  /** BCH cash address */
  address: string;
  /** WIF private key */
  wif: string;
  /** Payment amount in satoshis per funding transaction */
  paymentAmountSats: number;
  /** Sign a message string, returns signature */
  signMessage: (message: string) => string;
}

// ─── BCH Server Config (for client sending payments) ────────────

export interface BchServerConfig {
  /** 'consumer-api' | 'rest-api' */
  apiType?: string;
  /** BCH infrastructure URL */
  bchServerURL?: string;
  /** Optional bearer token */
  bearerToken?: string;
}
