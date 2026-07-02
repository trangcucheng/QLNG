'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { ShieldCheck, ShieldAlert, ShieldX, Search, Leaf, Award, FlaskConical, Link2 } from 'lucide-react';
import { publicVerifyService, VerifyQrResult } from '@/lib/services/scanService';
import { blockchainService } from '@/lib/services/blockchainService';
import { TraceChain } from '@/components/trace/TraceChain';

function VerifyInner() {
  const params = useSearchParams();
  const initialCode = params.get('code') || '';
  const initialSecret = params.get('secretCode') || '';

  const [code, setCode] = useState(initialCode);
  const [secret, setSecret] = useState(initialSecret);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<VerifyQrResult | null>(null);
  const [bc, setBc] = useState<{ anchored: boolean; tampered: boolean | null; explorerUrl?: string | null } | null>(null);

  const runVerify = async (c: string, s?: string) => {
    if (!c) return;
    setLoading(true);
    setResult(null);
    setBc(null);
    try {
      const res = await publicVerifyService.verifyQr(c, s || undefined);
      setResult(res);
      const batch = res?.data?.batch as { id?: number } | null | undefined;
      if (res.authentic && batch?.id) {
        try {
          const v = await blockchainService.verify(batch.id, false);
          setBc({ anchored: v.data.anchored, tampered: v.data.tampered, explorerUrl: v.data.explorerUrl });
        } catch { /* blockchain optional */ }
      }
    } catch (e) {
      setResult({ authentic: false, status: 'ERROR', message: e instanceof Error ? e.message : 'Lỗi tra cứu', data: null });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialCode) runVerify(initialCode, initialSecret);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const product = result?.data?.product as Record<string, any> | null | undefined;
  const batch = result?.data?.batch as Record<string, any> | null | undefined;
  const certs = (result?.data?.certifications as any[]) || [];
  const checks = (result?.data?.qualityChecks as any[]) || [];
  const sourceChain = (result?.data?.sourceChain as any[]) || [];

  return (
    <div className="mx-auto min-h-screen max-w-2xl px-4 py-10">
      <div className="mb-8 text-center">
        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-500 text-white">
          <Leaf className="h-7 w-7" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Truy xuất nguồn gốc sản phẩm</h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Quét hoặc nhập mã QR để kiểm tra hàng chính hãng</p>
      </div>

      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Nhập mã QR..." className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:ring-2 focus:ring-brand-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white" />
        <input value={secret} onChange={(e) => setSecret(e.target.value)} placeholder="Mã bí mật (nếu có)" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:ring-2 focus:ring-brand-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white sm:w-40" />
        <button onClick={() => runVerify(code, secret)} disabled={loading} className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-500 px-5 py-2.5 font-medium text-white hover:bg-brand-600 disabled:opacity-50">
          <Search className="h-4 w-4" /> {loading ? 'Đang tra...' : 'Tra cứu'}
        </button>
      </div>

      {result && (
        <div className="space-y-6">
          <div className={`flex items-center gap-4 rounded-2xl p-5 ${result.authentic ? (result.status === 'SUSPICIOUS' ? 'bg-warning-50 dark:bg-warning-500/10' : 'bg-success-50 dark:bg-success-500/10') : 'bg-error-50 dark:bg-error-500/10'}`}>
            {result.authentic ? (
              result.status === 'SUSPICIOUS' ? <ShieldAlert className="h-10 w-10 text-warning-500" /> : <ShieldCheck className="h-10 w-10 text-success-500" />
            ) : (
              <ShieldX className="h-10 w-10 text-error-500" />
            )}
            <div>
              <p className={`text-lg font-bold ${result.authentic ? (result.status === 'SUSPICIOUS' ? 'text-warning-600' : 'text-success-600') : 'text-error-600'}`}>
                {result.authentic ? (result.status === 'SUSPICIOUS' ? 'Chính hãng (cảnh báo)' : 'Sản phẩm chính hãng') : 'Cảnh báo!'}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">{result.message}</p>
              {typeof result.scanCount === 'number' && <p className="mt-1 text-xs text-gray-400">Lượt quét: {result.scanCount}</p>}
            </div>
          </div>

          {bc && bc.anchored && (
            <div className={`flex items-center gap-3 rounded-xl border p-4 ${bc.tampered ? 'border-error-200 bg-error-50 dark:bg-error-500/10' : 'border-purple-200 bg-purple-50 dark:bg-purple-500/10'}`}>
              <Link2 className={`h-6 w-6 ${bc.tampered ? 'text-error-500' : 'text-purple-500'}`} />
              <div className="flex-1">
                <p className={`text-sm font-medium ${bc.tampered ? 'text-error-600' : 'text-purple-700 dark:text-purple-300'}`}>
                  {bc.tampered ? 'Dữ liệu đã bị thay đổi so với blockchain!' : 'Đã xác thực trên blockchain'}
                </p>
              </div>
              {bc.explorerUrl && <a href={bc.explorerUrl} target="_blank" rel="noreferrer" className="text-xs text-brand-600 hover:underline">Xem</a>}
            </div>
          )}

          {result.authentic && product && (
            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-dark">
              <h2 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white">{product.name as string}</h2>
              <dl className="grid grid-cols-2 gap-3 text-sm">
                <Info label="Mã SP" value={product.code as string} />
                <Info label="Thương hiệu" value={product.brand as string} />
                {batch && <Info label="Mã lô" value={batch.batchCode as string} />}
                {batch && <Info label="Ngày SX" value={batch.productionDate ? new Date(batch.productionDate as string).toLocaleDateString('vi-VN') : undefined} />}
                {batch && <Info label="HSD" value={batch.expiryDate ? new Date(batch.expiryDate as string).toLocaleDateString('vi-VN') : undefined} />}
              </dl>
            </div>
          )}

          {result.authentic && certs.length > 0 && (
            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-dark">
              <h3 className="mb-3 flex items-center gap-2 font-semibold text-gray-900 dark:text-white"><Award className="h-5 w-5 text-brand-500" /> Chứng nhận</h3>
              <ul className="space-y-2">
                {certs.map((c, i) => (
                  <li key={i} className="flex items-center justify-between rounded-lg bg-gray-50 px-3 py-2 text-sm dark:bg-gray-800">
                    <span className="text-gray-900 dark:text-white">{c.name}</span>
                    <span className="text-xs text-gray-500">{c.issuedBy}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {result.authentic && checks.length > 0 && (
            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-dark">
              <h3 className="mb-3 flex items-center gap-2 font-semibold text-gray-900 dark:text-white"><FlaskConical className="h-5 w-5 text-brand-500" /> Kiểm định chất lượng</h3>
              <p className="text-sm text-success-600">✓ Đã đạt {checks.length} kiểm định chất lượng</p>
            </div>
          )}

          {result.authentic && sourceChain.length > 0 && (
            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-dark">
              <h3 className="mb-4 font-semibold text-gray-900 dark:text-white">Hành trình nguồn gốc</h3>
              <TraceChain nodes={sourceChain} childrenKey="sources" emptyText="Không có dữ liệu chuỗi" />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Info({ label, value }: { label: string; value?: string }) {
  return (
    <div>
      <dt className="text-xs text-gray-400">{label}</dt>
      <dd className="text-gray-900 dark:text-white">{value || '—'}</dd>
    </div>
  );
}

export default function VerifyPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-gray-500">Đang tải...</div>}>
      <VerifyInner />
    </Suspense>
  );
}
