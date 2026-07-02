'use client';

import React, { useState } from 'react';
import { FileCheck, Plus, CheckCircle2, XCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { StatCard } from '@/components/ui/stat-card/StatCard';
import { StatusBadge } from '@/components/ui/badge/StatusBadge';
import { useApi } from '@/hooks/useApi';
import { useModal } from '@/hooks/useModal';
import { qualityService, QualityStandard } from '@/lib/services/qualityService';
import { batchService } from '@/lib/services/batchService';
import { DEFAULT_ORG_ID } from '@/lib/services/types';
import { FormModal } from '@/components/crud/FormModal';
import { Field, TextInput, TextArea, SelectInput } from '@/components/crud/Field';
import { useAuth } from '@/context/AuthContext';

const approvalVariant = (s?: string) => (s === 'APPROVED' ? 'green' : s === 'REJECTED' ? 'red' : 'yellow');

export default function QualityPage() {
  const { user } = useAuth();
  const [tab, setTab] = useState<'standards' | 'checks'>('standards');
  const standardModal = useModal();
  const checkModal = useModal();
  const [submitting, setSubmitting] = useState(false);
  const [editing, setEditing] = useState<QualityStandard | null>(null);

  const { data: stdData, loading: stdLoading, refetch: refetchStd } = useApi(() => qualityService.listStandards({ limit: 50 }), []);
  const standards = stdData?.data ?? [];

  const { data: checkData, loading: checkLoading, refetch: refetchChecks } = useApi(() => qualityService.listChecks({ limit: 50 }), []);
  const checks = checkData?.data ?? [];

  const { data: batchData } = useApi(() => batchService.list({ limit: 100 }), []);
  const batches = batchData?.data ?? [];

  const saveStandard = async (e: React.FormEvent) => {
    e.preventDefault();
    const fd = new FormData(e.target as HTMLFormElement);
    const payload = {
      organizationId: DEFAULT_ORG_ID,
      name: String(fd.get('name') || ''),
      code: String(fd.get('code') || ''),
      description: String(fd.get('description') || '') || undefined,
    };
    if (!payload.name || !payload.code) { toast.error('Nhập Tên và Mã tiêu chuẩn'); return; }
    setSubmitting(true);
    try {
      if (editing) { await qualityService.updateStandard({ id: editing.id, ...payload }); toast.success('Đã cập nhật'); }
      else { await qualityService.createStandard(payload); toast.success('Đã tạo tiêu chuẩn'); }
      standardModal.closeModal();
      refetchStd();
    } catch (err) { toast.error(err instanceof Error ? err.message : 'Lưu thất bại'); }
    finally { setSubmitting(false); }
  };

  const saveCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    const fd = new FormData(e.target as HTMLFormElement);
    const payload = {
      batchId: Number(fd.get('batchId') || 0),
      standardId: Number(fd.get('standardId') || 0),
      checkDate: String(fd.get('checkDate') || new Date().toISOString()),
      inspector: String(fd.get('inspector') || '') || undefined,
      notes: String(fd.get('notes') || '') || undefined,
    };
    if (!payload.batchId || !payload.standardId) { toast.error('Chọn Lô hàng và Tiêu chuẩn'); return; }
    if (payload.checkDate.length === 10) payload.checkDate = new Date(payload.checkDate).toISOString();
    setSubmitting(true);
    try {
      await qualityService.createCheck(payload);
      toast.success('Đã tạo phiếu kiểm định');
      checkModal.closeModal();
      refetchChecks();
    } catch (err) { toast.error(err instanceof Error ? err.message : 'Lưu thất bại'); }
    finally { setSubmitting(false); }
  };

  const approve = async (checkId: number, status: 'APPROVED' | 'REJECTED') => {
    try {
      await qualityService.approveCheck({ checkId, approvalStatus: status, approvedBy: Number(user?.id) || 1 });
      toast.success(status === 'APPROVED' ? 'Đã duyệt' : 'Đã từ chối');
      refetchChecks();
    } catch (err) { toast.error(err instanceof Error ? err.message : 'Thất bại'); }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="mb-2 text-2xl font-bold text-gray-900 dark:text-white">Chất lượng</h1>
          <p className="text-gray-600 dark:text-gray-400">Tiêu chuẩn và phiếu kiểm định chất lượng lô hàng</p>
        </div>
        {tab === 'standards' ? (
          <button onClick={() => { setEditing(null); standardModal.openModal(); }} className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600"><Plus className="h-4 w-4" /> Thêm tiêu chuẩn</button>
        ) : (
          <button onClick={() => checkModal.openModal()} className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600"><Plus className="h-4 w-4" /> Tạo phiếu kiểm</button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
        <StatCard title="Tiêu chuẩn" value={standards.length} variant="blue" icon={<FileCheck className="h-6 w-6" />} />
        <StatCard title="Phiếu kiểm" value={checks.length} variant="purple" />
        <StatCard title="Đã duyệt" value={checks.filter((c) => c.approvalStatus === 'APPROVED').length} variant="green" />
      </div>

      <div className="flex gap-2">
        <button onClick={() => setTab('standards')} className={`rounded-lg px-4 py-2 text-sm font-medium ${tab === 'standards' ? 'bg-brand-500 text-white' : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300'}`}>Tiêu chuẩn</button>
        <button onClick={() => setTab('checks')} className={`rounded-lg px-4 py-2 text-sm font-medium ${tab === 'checks' ? 'bg-brand-500 text-white' : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300'}`}>Phiếu kiểm định</button>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white shadow-theme-sm dark:border-gray-700 dark:bg-gray-dark">
        <div className="overflow-x-auto">
          {tab === 'standards' ? (
            <table className="w-full">
              <thead className="border-b border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800">
                <tr>{['MÃ', 'TÊN TIÊU CHUẨN', 'MÔ TẢ'].map((h, i) => <th key={i} className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white dark:divide-gray-700 dark:bg-gray-dark">
                {stdLoading ? (
                  <tr><td colSpan={3} className="px-6 py-12 text-center text-gray-500">Đang tải...</td></tr>
                ) : standards.length === 0 ? (
                  <tr><td colSpan={3} className="px-6 py-12 text-center text-gray-500">Chưa có tiêu chuẩn nào</td></tr>
                ) : standards.map((s) => (
                  <tr key={s.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="px-6 py-4 font-medium text-brand-600 dark:text-brand-400">{s.code}</td>
                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{s.name}</td>
                    <td className="px-6 py-4 max-w-md truncate text-sm text-gray-600 dark:text-gray-400">{s.description || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="w-full">
              <thead className="border-b border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800">
                <tr>{['LÔ', 'TIÊU CHUẨN', 'NGÀY KIỂM', 'KIỂM ĐỊNH VIÊN', 'DUYỆT', ''].map((h, i) => <th key={i} className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white dark:divide-gray-700 dark:bg-gray-dark">
                {checkLoading ? (
                  <tr><td colSpan={6} className="px-6 py-12 text-center text-gray-500">Đang tải...</td></tr>
                ) : checks.length === 0 ? (
                  <tr><td colSpan={6} className="px-6 py-12 text-center text-gray-500">Chưa có phiếu kiểm nào</td></tr>
                ) : checks.map((c) => (
                  <tr key={c.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">#{c.batchId}</td>
                    <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">#{c.standardId}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{c.checkDate ? new Date(c.checkDate).toLocaleDateString('vi-VN') : '—'}</td>
                    <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">{c.inspector || '—'}</td>
                    <td className="px-6 py-4"><StatusBadge label={c.approvalStatus || 'PENDING'} variant={approvalVariant(c.approvalStatus)} withDot /></td>
                    <td className="px-6 py-4">
                      {c.approvalStatus !== 'APPROVED' && (
                        <div className="flex gap-1">
                          <button onClick={() => approve(c.id, 'APPROVED')} title="Duyệt" className="rounded-lg p-2 text-success-600 hover:bg-success-50 dark:hover:bg-gray-700"><CheckCircle2 className="h-4 w-4" /></button>
                          <button onClick={() => approve(c.id, 'REJECTED')} title="Từ chối" className="rounded-lg p-2 text-error-500 hover:bg-error-50 dark:hover:bg-gray-700"><XCircle className="h-4 w-4" /></button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      <FormModal isOpen={standardModal.isOpen} onClose={standardModal.closeModal} title={editing ? 'Sửa tiêu chuẩn' : 'Thêm tiêu chuẩn'} onSubmit={saveStandard} submitting={submitting}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Tên tiêu chuẩn" required><TextInput name="name" defaultValue={editing?.name} placeholder="Tiêu chuẩn cà phê XK" /></Field>
          <Field label="Mã" required><TextInput name="code" defaultValue={editing?.code} placeholder="QS-COFFEE-001" /></Field>
        </div>
        <Field label="Mô tả"><TextArea name="description" rows={3} defaultValue={editing?.description} /></Field>
      </FormModal>

      <FormModal isOpen={checkModal.isOpen} onClose={checkModal.closeModal} title="Tạo phiếu kiểm định" onSubmit={saveCheck} submitting={submitting}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Lô hàng" required>
            <SelectInput name="batchId" defaultValue="">
              <option value="">-- Chọn lô --</option>
              {batches.map((b) => <option key={b.id} value={b.id}>{b.batchCode}</option>)}
            </SelectInput>
          </Field>
          <Field label="Tiêu chuẩn" required>
            <SelectInput name="standardId" defaultValue="">
              <option value="">-- Chọn tiêu chuẩn --</option>
              {standards.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </SelectInput>
          </Field>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Ngày kiểm"><TextInput name="checkDate" type="date" defaultValue={new Date().toISOString().slice(0, 10)} /></Field>
          <Field label="Kiểm định viên"><TextInput name="inspector" /></Field>
        </div>
        <Field label="Ghi chú"><TextArea name="notes" rows={2} /></Field>
      </FormModal>
    </div>
  );
}
