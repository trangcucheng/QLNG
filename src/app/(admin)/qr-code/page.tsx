'use client';

import React, { useState } from 'react';
import { StatCard } from '@/components/ui/stat-card/StatCard';
import { StatusBadge } from '@/components/ui/badge/StatusBadge';
import { QrCode, Plus, ShieldAlert, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { useApi } from '@/hooks/useApi';
import { useModal } from '@/hooks/useModal';
import { qrService, QrBatch } from '@/lib/services/qrService';
import { DEFAULT_ORG_ID } from '@/lib/services/types';
import { FormModal } from '@/components/crud/FormModal';
import { Field, TextInput, TextArea } from '@/components/crud/Field';

const batchStatusVariant = (s: string) =>
  s === 'COMPLETED' ? 'green' : s === 'PROCESSING' ? 'blue' : s === 'FAILED' ? 'red' : 'gray';

export default function QRCodePage() {
  const [tab, setTab] = useState<'batches' | 'alerts'>('batches');
  const createModal = useModal();
  const [submitting, setSubmitting] = useState(false);
  const [hasSecret, setHasSecret] = useState(false);
  const [enableAlert, setEnableAlert] = useState(false);

  const { data: batchData, loading, refetch } = useApi(() => qrService.listBatches({ limit: 50 }), []);
  const batches = batchData?.data ?? [];

  const { data: alertData, loading: alertLoading, refetch: refetchAlerts } = useApi(
    () => qrService.listAlerts({ limit: 50 }),
    []
  );
  const alerts = alertData?.data ?? [];
  const openAlerts = alerts.filter((a) => !a.isResolved).length;

  const totalCodes = batches.reduce((s, b) => s + (b.totalQuantity || 0), 0);
  const generated = batches.reduce((s, b) => s + (b.generatedQuantity || 0), 0);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const fd = new FormData(e.target as HTMLFormElement);
    const payload: Partial<QrBatch> = {
      organizationId: DEFAULT_ORG_ID,
      name: String(fd.get('name') || '') || undefined,
      description: String(fd.get('description') || '') || undefined,
      totalQuantity: Number(fd.get('totalQuantity') || 0),
      serialStart: fd.get('serialStart') ? Number(fd.get('serialStart')) : 1,
      hasSecretCode: hasSecret,
      enableScanAlert: enableAlert,
      scanAlertThreshold: enableAlert && fd.get('scanAlertThreshold') ? Number(fd.get('scanAlertThreshold')) : undefined,
    };
    if (!payload.totalQuantity || payload.totalQuantity < 1) {
      toast.error('Vui lòng nhập số lượng QR cần tạo');
      return;
    }
    setSubmitting(true);
    try {
      await qrService.createBatch(payload);
      toast.success('Đã tạo đợt QR — hệ thống đang sinh mã ở nền');
      createModal.closeModal();
      refetch();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Tạo thất bại');
    } finally {
      setSubmitting(false);
    }
  };

  const resolveAlert = async (id: number) => {
    try {
      await qrService.resolveAlert({ id, note: 'Đã xác minh' });
      toast.success('Đã xử lý cảnh báo');
      refetchAlerts();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Thất bại');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="mb-2 text-2xl font-bold text-gray-900 dark:text-white">Quản lý QR Code</h1>
          <p className="text-gray-600 dark:text-gray-400">Sinh QR theo đợt, gán cho lô hàng, giám sát chống giả</p>
        </div>
        <button onClick={() => { setHasSecret(false); setEnableAlert(false); createModal.openModal(); }} className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">
          <Plus className="h-4 w-4" /> Tạo đợt QR
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-4 md:gap-6">
        <StatCard title="Tổng đợt QR" value={batches.length} variant="blue" icon={<QrCode className="h-6 w-6" />} />
        <StatCard title="Tổng mã QR" value={totalCodes.toLocaleString('vi-VN')} variant="blue" />
        <StatCard title="Đã sinh" value={generated.toLocaleString('vi-VN')} variant="green" />
        <StatCard title="Cảnh báo chống giả" value={openAlerts} variant={openAlerts > 0 ? 'red' : 'gray'} icon={<ShieldAlert className="h-6 w-6" />} />
      </div>

      <div className="flex gap-2">
        <button onClick={() => setTab('batches')} className={`rounded-lg px-4 py-2 text-sm font-medium ${tab === 'batches' ? 'bg-brand-500 text-white' : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300'}`}>Đợt QR</button>
        <button onClick={() => setTab('alerts')} className={`rounded-lg px-4 py-2 text-sm font-medium ${tab === 'alerts' ? 'bg-brand-500 text-white' : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300'}`}>
          Cảnh báo chống giả {openAlerts > 0 && <span className="ml-1 rounded-full bg-error-500 px-1.5 text-xs text-white">{openAlerts}</span>}
        </button>
      </div>

      {tab === 'batches' ? (
        <div className="rounded-xl border border-gray-200 bg-white shadow-theme-sm dark:border-gray-700 dark:bg-gray-dark">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800">
                <tr>
                  {['TÊN ĐỢT', 'TỔNG MÃ', 'TIẾN ĐỘ', 'MÃ BÍ MẬT', 'CẢNH BÁO', 'TRẠNG THÁI'].map((h, i) => (
                    <th key={i} className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white dark:divide-gray-700 dark:bg-gray-dark">
                {loading ? (
                  <tr><td colSpan={6} className="px-6 py-12 text-center text-gray-500">Đang tải...</td></tr>
                ) : batches.length === 0 ? (
                  <tr><td colSpan={6} className="px-6 py-12 text-center">
                    <QrCode className="mx-auto mb-4 h-16 w-16 text-gray-300 dark:text-gray-600" />
                    <p className="text-gray-500 dark:text-gray-400">Chưa có đợt QR nào</p>
                  </td></tr>
                ) : (
                  batches.map((b) => (
                    <tr key={b.id} className="transition-colors hover:bg-gray-50 dark:hover:bg-gray-800">
                      <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{b.name || `Đợt #${b.id}`}</td>
                      <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">{b.totalQuantity?.toLocaleString('vi-VN')}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-28 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                            <div className="h-full bg-brand-500" style={{ width: `${Math.min(100, Number(b.processProgress) || 0)}%` }} />
                          </div>
                          <span className="text-xs text-gray-500">{Math.round(Number(b.processProgress) || 0)}%</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">{b.hasSecretCode ? <StatusBadge label="Có" variant="green" /> : <span className="text-xs text-gray-400">Không</span>}</td>
                      <td className="px-6 py-4">{b.enableScanAlert ? <StatusBadge label={`Ngưỡng ${b.scanAlertThreshold}`} variant="orange" /> : <span className="text-xs text-gray-400">Tắt</span>}</td>
                      <td className="px-6 py-4"><StatusBadge label={b.status} variant={batchStatusVariant(b.status)} withDot /></td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-gray-200 bg-white shadow-theme-sm dark:border-gray-700 dark:bg-gray-dark">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800">
                <tr>
                  {['MÃ QR (ID)', 'SỐ LẦN QUÉT', 'NGƯỠNG', 'THỜI ĐIỂM', 'TRẠNG THÁI', ''].map((h, i) => (
                    <th key={i} className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white dark:divide-gray-700 dark:bg-gray-dark">
                {alertLoading ? (
                  <tr><td colSpan={6} className="px-6 py-12 text-center text-gray-500">Đang tải...</td></tr>
                ) : alerts.length === 0 ? (
                  <tr><td colSpan={6} className="px-6 py-12 text-center">
                    <CheckCircle className="mx-auto mb-4 h-16 w-16 text-success-300" />
                    <p className="text-gray-500 dark:text-gray-400">Không có cảnh báo nào</p>
                  </td></tr>
                ) : (
                  alerts.map((a) => (
                    <tr key={a.id} className="transition-colors hover:bg-gray-50 dark:hover:bg-gray-800">
                      <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">#{a.qrCodeId}</td>
                      <td className="px-6 py-4 text-sm font-semibold text-error-500">{a.scanCount}</td>
                      <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">{a.threshold}</td>
                      <td className="px-6 py-4 text-sm text-gray-500">{a.alertedAt ? new Date(a.alertedAt).toLocaleString('vi-VN') : '—'}</td>
                      <td className="px-6 py-4">{a.isResolved ? <StatusBadge label="Đã xử lý" variant="green" withDot /> : <StatusBadge label="Chưa xử lý" variant="red" withDot />}</td>
                      <td className="px-6 py-4">
                        {!a.isResolved && (
                          <button onClick={() => resolveAlert(a.id)} className="rounded-lg bg-success-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-success-600">Đánh dấu đã xử lý</button>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <FormModal isOpen={createModal.isOpen} onClose={createModal.closeModal} title="Tạo đợt QR Code" onSubmit={handleCreate} submitting={submitting} submitLabel="Tạo đợt">
        <Field label="Tên đợt"><TextInput name="name" placeholder="QR cà phê tháng 3" /></Field>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Số lượng QR" required><TextInput name="totalQuantity" type="number" placeholder="1000" /></Field>
          <Field label="Serial bắt đầu"><TextInput name="serialStart" type="number" defaultValue={1} /></Field>
        </div>
        <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
          <input type="checkbox" checked={hasSecret} onChange={(e) => setHasSecret(e.target.checked)} className="h-4 w-4 rounded border-gray-300" />
          Có mã bí mật (chống copy QR)
        </label>
        <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
          <input type="checkbox" checked={enableAlert} onChange={(e) => setEnableAlert(e.target.checked)} className="h-4 w-4 rounded border-gray-300" />
          Bật cảnh báo quét bất thường (chống giả)
        </label>
        {enableAlert && (
          <Field label="Ngưỡng cảnh báo (số lần quét)"><TextInput name="scanAlertThreshold" type="number" placeholder="10" /></Field>
        )}
        <Field label="Mô tả"><TextArea name="description" rows={2} /></Field>
      </FormModal>
    </div>
  );
}
