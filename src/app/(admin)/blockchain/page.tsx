'use client';

import React, { useState } from 'react';
import { Link2, ShieldCheck, ShieldAlert, ExternalLink } from 'lucide-react';
import toast from 'react-hot-toast';
import { StatCard } from '@/components/ui/stat-card/StatCard';
import { StatusBadge } from '@/components/ui/badge/StatusBadge';
import { useApi } from '@/hooks/useApi';
import { batchService, Batch } from '@/lib/services/batchService';
import { blockchainService, VerifyResult } from '@/lib/services/blockchainService';
import { Modal } from '@/components/ui/modal';
import { useModal } from '@/hooks/useModal';

const bcVariant = (s?: string) =>
  s === 'ANCHORED' ? 'green' : s === 'SIMULATED' ? 'blue' : s === 'FAILED' ? 'red' : 'gray';

export default function BlockchainPage() {
  const [busy, setBusy] = useState<number | null>(null);
  const [verify, setVerify] = useState<VerifyResult['data'] | null>(null);
  const verifyModal = useModal();

  const { data, loading, refetch } = useApi(() => batchService.list({ limit: 50 }), []);
  const batches = data?.data ?? [];
  const anchored = batches.filter((b) => b.blockchainStatus && b.blockchainStatus !== 'NOT_ANCHORED').length;

  const doAnchor = async (b: Batch) => {
    setBusy(b.id);
    const t = toast.loading('Đang neo dữ liệu lên blockchain...');
    try {
      const res = await blockchainService.anchor(b.id);
      toast.success(res.message, { id: t });
      refetch();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Neo thất bại', { id: t });
    } finally {
      setBusy(null);
    }
  };

  const doVerify = async (b: Batch) => {
    setBusy(b.id);
    try {
      const res = await blockchainService.verify(b.id);
      setVerify(res.data);
      verifyModal.openModal();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Xác minh thất bại');
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <div className="rounded-lg bg-gradient-to-br from-purple-500 to-purple-600 p-3">
          <Link2 className="h-6 w-6 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Blockchain</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">Neo bất biến & xác minh toàn vẹn dữ liệu lô hàng</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
        <StatCard title="Tổng lô hàng" value={batches.length} variant="blue" />
        <StatCard title="Đã neo blockchain" value={anchored} variant="purple" icon={<ShieldCheck className="h-6 w-6" />} />
        <StatCard title="Chưa neo" value={batches.length - anchored} variant="gray" />
      </div>

      <div className="rounded-xl border border-gray-200 bg-white shadow-theme-sm dark:border-gray-700 dark:bg-gray-dark">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800">
              <tr>
                {['MÃ LÔ', 'LOẠI', 'TRẠNG THÁI BLOCKCHAIN', 'MẠNG', 'GIAO DỊCH', 'HÀNH ĐỘNG'].map((h, i) => (
                  <th key={i} className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white dark:divide-gray-700 dark:bg-gray-dark">
              {loading ? (
                <tr><td colSpan={6} className="px-6 py-12 text-center text-gray-500">Đang tải...</td></tr>
              ) : batches.length === 0 ? (
                <tr><td colSpan={6} className="px-6 py-12 text-center text-gray-500">Chưa có lô hàng nào</td></tr>
              ) : (
                batches.map((b) => (
                  <tr key={b.id} className="transition-colors hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="px-6 py-4 font-medium text-brand-600 dark:text-brand-400">{b.batchCode}</td>
                    <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">{b.batchType}</td>
                    <td className="px-6 py-4">
                      <StatusBadge label={b.blockchainStatus || 'NOT_ANCHORED'} variant={bcVariant(b.blockchainStatus)} withDot />
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">{b.blockchainNetwork || '—'}</td>
                    <td className="px-6 py-4 text-sm">
                      {b.blockchainTxHash ? (
                        <span className="font-mono text-xs text-gray-500">{b.blockchainTxHash.slice(0, 12)}…</span>
                      ) : '—'}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button disabled={busy === b.id} onClick={() => doAnchor(b)} className="rounded-lg bg-purple-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-purple-600 disabled:opacity-50">Neo</button>
                        <button disabled={busy === b.id || !b.blockchainStatus || b.blockchainStatus === 'NOT_ANCHORED'} onClick={() => doVerify(b)} className="rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-40 dark:border-gray-600 dark:text-gray-300">Xác minh</button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={verifyModal.isOpen} onClose={verifyModal.closeModal} className="max-w-lg m-4">
        <div className="p-6 sm:p-8">
          <h3 className="mb-5 text-lg font-semibold text-gray-900 dark:text-white">Kết quả xác minh blockchain</h3>
          {verify && (
            <div className="space-y-4">
              <div className={`flex items-center gap-3 rounded-lg p-4 ${verify.tampered ? 'bg-error-50 text-error-600 dark:bg-error-500/10' : 'bg-success-50 text-success-600 dark:bg-success-500/10'}`}>
                {verify.tampered ? <ShieldAlert className="h-8 w-8" /> : <ShieldCheck className="h-8 w-8" />}
                <p className="font-medium">{verify.message}</p>
              </div>
              <div className="space-y-2 text-sm">
                <Row label="Trạng thái" value={verify.status} />
                <Row label="Mạng" value={verify.network} />
                <Row label="Hash đã neo" value={verify.anchoredHash} mono />
                <Row label="Hash hiện tại" value={verify.currentHash} mono />
                {verify.anchoredAt && <Row label="Thời điểm neo" value={new Date(verify.anchoredAt).toLocaleString('vi-VN')} />}
              </div>
              {verify.explorerUrl && (
                <a href={verify.explorerUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm text-brand-600 hover:underline dark:text-brand-400">
                  Xem trên explorer <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>
          )}
        </div>
      </Modal>
    </div>
  );
}

function Row({ label, value, mono }: { label: string; value?: string | null; mono?: boolean }) {
  return (
    <div className="flex justify-between gap-4">
      <span className="text-gray-500 dark:text-gray-400">{label}</span>
      <span className={`text-right text-gray-900 dark:text-white ${mono ? 'break-all font-mono text-xs' : ''}`}>{value || '—'}</span>
    </div>
  );
}
