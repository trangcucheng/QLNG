import { apiFetch } from "@/lib/api";

export interface AnchorResult {
  message: string;
  data: {
    batchId: number;
    status: string;
    dataHash: string;
    txHash: string | null;
    network: string;
    explorerUrl: string | null;
  };
}

export interface VerifyResult {
  data: {
    batchId: number;
    anchored: boolean;
    status?: string;
    tampered: boolean | null;
    onChainMatched?: boolean | null;
    anchoredHash?: string;
    currentHash?: string;
    network?: string;
    txHash?: string;
    explorerUrl?: string | null;
    anchoredAt?: string;
    message: string;
  };
}

export const blockchainService = {
  anchor: (batchId: number, auth = true) =>
    apiFetch<AnchorResult>("/blockchain/anchor", { method: "POST", body: { batchId }, auth }),
  verify: (batchId: number, auth = true) =>
    apiFetch<VerifyResult>("/blockchain/verify", { params: { batchId }, auth }),
};
