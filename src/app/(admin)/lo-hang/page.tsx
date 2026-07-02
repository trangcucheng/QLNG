'use client';

import React, { useState } from 'react';
import { StatCard } from '@/components/ui/stat-card/StatCard';
import { StatusBadge } from '@/components/ui/badge/StatusBadge';
import { Package, Search, Plus, Pencil, Trash2, GitBranch, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import { useApi } from '@/hooks/useApi';
import { useModal } from '@/hooks/useModal';
import { batchService, Batch, BATCH_TYPES, BATCH_STATUSES, TraceabilityResult } from '@/lib/services/batchService';
import { productService } from '@/lib/services/productService';
import { locationService } from '@/lib/services/locationService';
import { blockchainService } from '@/lib/services/blockchainService';
import { DEFAULT_ORG_ID } from '@/lib/services/types';
import { FormModal } from '@/components/crud/FormModal';
import { Field, TextInput, SelectInput } from '@/components/crud/Field';
import { ConfirmDialog } from '@/components/crud/ConfirmDialog';
import { Modal } from '@/components/ui/modal';
import { TraceChain } from '@/components/trace/TraceChain';

const typeLabel = (v?: string) => BATCH_TYPES.find((t) => t.value === v)?.label || v || '—';
const statusVariant = (s?: string) =>
  s === 'COMPLETED' ? 'green' : s === 'IN_PROGRESS' ? 'blue' : s === 'RECALLED' ? 'red' : 'gray';

export default function BatchesPage() {
  const [search, setSearch] = useState('');
  const [batchType, setBatchType] = useState('');
  const [page, setPage] = useState(1);

  const formModal = useModal();
  const deleteModal = useModal();
  const traceModal = useModal();
  const [editing, setEditing] = useState<Batch | null>(null);
  const [target, setTarget] = useState<Batch | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [trace, setTrace] = useState<TraceabilityResult | null>(null);
  const [traceLoading, setTraceLoading] = useState(false);

  const { data: prodData } = useApi(() => productService.list({ limit: 100 }), []);
  const products = prodData?.data ?? [];
  const { data: locData } = useApi(() => locationService.list({ limit: 100 }), []);
  const locations = locData?.data ?? [];

  const { data, loading, error, refetch } = useApi(
    () => batchService.list({ search: search || undefined, batchType: batchType || undefined, page, limit: 10 }),
    [search, batchType, page]
  );
  const batches = data?.data ?? [];
  const total = data?.total ?? 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fd = new FormData(e.target as HTMLFormElement);
    const sourceRaw = String(fd.get('sourceBatchIds') || '').trim();
    const payload: Partial<Batch> = {
      organizationId: DEFAULT_ORG_ID,
      batchCode: String(fd.get('batchCode') || ''),
      batchType: String(fd.get('batchType') || ''),
      productId: Number(fd.get('productId') || 0),
      locationId: fd.get('locationId') ? Number(fd.get('locationId')) : undefined,
      quantity: fd.get('quantity') ? Number(fd.get('quantity')) : undefined,
      unit: String(fd.get('unit') || '') || undefined,
      productionDate: String(fd.get('productionDate') || '') || undefined,
      expiryDate: String(fd.get('expiryDate') || '') || undefined,
      batchStatus: String(fd.get('batchStatus') || 'ACTIVE'),
      sourceBatchIds: sourceRaw ? sourceRaw.split(',').map((s) => Number(s.trim())).filter(Boolean) : undefined,
    };
    if (!payload.batchCode || !payload.batchType || !payload.productId) {
      toast.error('Vui lòng nhập Mã lô, Loại lô và Sản phẩm');
      return;
    }
    setSubmitting(true);
    try {
      if (editing) {
        await batchService.update({ id: editing.id, ...payload });
        toast.success('Cập nhật lô hàng thành công');
      } else {
        await batchService.create(payload);
        toast.success('Tạo lô hàng thành công');
      }
      formModal.closeModal();
      refetch();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Lưu thất bại');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!target) return;
    setSubmitting(true);
    try {
      await batchService.remove(target.id);
      toast.success('Đã xoá lô hàng');
      deleteModal.closeModal();
      refetch();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Xoá thất bại');
    } finally {
      setSubmitting(false);
    }
  };

  const openTrace = async (b: Batch) => {
    setTrace(null);
    traceModal.openModal();
    setTraceLoading(true);
    try {
      const res = await batchService.traceability(b.id);
      setTrace(res.data);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Không tải được truy xuất');
    } finally {
      setTraceLoading(false);
    }
  };

  const anchorBlockchain = async (b: Batch) => {
    const t = toast.loading('Đang neo lên blockchain...');
    try {
      const res = await blockchainService.anchor(b.id);
      toast.success(res.message, { id: t });
      refetch();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Neo thất bại', { id: t });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="mb-2 text-2xl font-bold text-gray-900 dark:text-white">Quản lý Lô hàng</h1>
          <p className="text-gray-600 dark:text-gray-400">Theo dõi lô hàng theo toàn bộ chuỗi cung ứng</p>
        </div>
        <button onClick={() => { setEditing(null); formModal.openModal(); }} className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">
          <Plus className="h-4 w-4" /> Tạo lô hàng
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
        <StatCard title="Tổng lô hàng" value={total} variant="blue" icon={<Package className="h-6 w-6" />} />
        <StatCard title="Hoàn thành" value={batches.filter((b) => b.batchStatus === 'COMPLETED').length} variant="green" />
        <StatCard title="Đã neo blockchain" value={batches.filter((b) => b.blockchainStatus && b.blockchainStatus !== 'NOT_ANCHORED').length} variant="purple" />
      </div>

      <div className="rounded-xl border border-gray-200 bg-white shadow-theme-sm dark:border-gray-700 dark:bg-gray-dark">
        <div className="flex flex-col gap-4 border-b border-gray-200 p-6 dark:border-gray-700 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
            <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Tìm theo mã lô..." className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-4 text-gray-900 focus:ring-2 focus:ring-brand-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white" />
          </div>
          <select value={batchType} onChange={(e) => { setBatchType(e.target.value); setPage(1); }} className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-600 dark:bg-gray-800 dark:text-white">
            <option value="">Tất cả loại lô</option>
            {BATCH_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800">
              <tr>
                {['MÃ LÔ', 'LOẠI', 'SẢN PHẨM', 'SỐ LƯỢNG', 'TRẠNG THÁI', 'BLOCKCHAIN', ''].map((h, i) => (
                  <th key={i} className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white dark:divide-gray-700 dark:bg-gray-dark">
              {loading ? (
                <tr><td colSpan={7} className="px-6 py-12 text-center text-gray-500">Đang tải...</td></tr>
              ) : error ? (
                <tr><td colSpan={7} className="px-6 py-12 text-center text-error-500">{error}</td></tr>
              ) : batches.length === 0 ? (
                <tr><td colSpan={7} className="px-6 py-12 text-center">
                  <Package className="mx-auto mb-4 h-16 w-16 text-gray-300 dark:text-gray-600" />
                  <p className="text-gray-500 dark:text-gray-400">Chưa có lô hàng nào</p>
                </td></tr>
              ) : (
                batches.map((b) => (
                  <tr key={b.id} className="transition-colors hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="px-6 py-4 font-medium text-brand-600 dark:text-brand-400">{b.batchCode}</td>
                    <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">{typeLabel(b.batchType)}</td>
                    <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">{b.productName || b.productId}</td>
                    <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">{b.quantity ? `${b.quantity} ${b.unit || ''}` : '—'}</td>
                    <td className="px-6 py-4"><StatusBadge label={BATCH_STATUSES.find((s) => s.value === b.batchStatus)?.label || b.batchStatus || '—'} variant={statusVariant(b.batchStatus)} withDot /></td>
                    <td className="px-6 py-4">
                      {b.blockchainStatus && b.blockchainStatus !== 'NOT_ANCHORED' ? (
                        <StatusBadge label={b.blockchainStatus} variant="purple" />
                      ) : (
                        <span className="text-xs text-gray-400">Chưa neo</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1">
                        <button title="Truy xuất nguồn gốc" onClick={() => openTrace(b)} className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-brand-600 dark:hover:bg-gray-700"><GitBranch className="h-4 w-4" /></button>
                        <button title="Neo blockchain" onClick={() => anchorBlockchain(b)} className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-purple-600 dark:hover:bg-gray-700"><ShieldCheck className="h-4 w-4" /></button>
                        <button title="Sửa" onClick={() => { setEditing(b); formModal.openModal(); }} className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-brand-600 dark:hover:bg-gray-700"><Pencil className="h-4 w-4" /></button>
                        <button title="Xoá" onClick={() => { setTarget(b); deleteModal.openModal(); }} className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-error-500 dark:hover:bg-gray-700"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {total > 10 && (
          <div className="flex items-center justify-between border-t border-gray-200 p-4 text-sm dark:border-gray-700">
            <span className="text-gray-500">Tổng {total} lô hàng</span>
            <div className="flex gap-2">
              <button disabled={page <= 1} onClick={() => setPage((p) => p - 1)} className="rounded-lg border border-gray-300 px-3 py-1.5 disabled:opacity-40 dark:border-gray-600">Trước</button>
              <button disabled={page >= Math.ceil(total / 10)} onClick={() => setPage((p) => p + 1)} className="rounded-lg border border-gray-300 px-3 py-1.5 disabled:opacity-40 dark:border-gray-600">Sau</button>
            </div>
          </div>
        )}
      </div>

      <FormModal isOpen={formModal.isOpen} onClose={formModal.closeModal} title={editing ? 'Sửa lô hàng' : 'Tạo lô hàng'} onSubmit={handleSubmit} submitting={submitting} wide>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Mã lô" required><TextInput name="batchCode" defaultValue={editing?.batchCode} placeholder="PR-2026-001" /></Field>
          <Field label="Loại lô" required>
            <SelectInput name="batchType" defaultValue={editing?.batchType ?? ''}>
              <option value="">-- Chọn loại --</option>
              {BATCH_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
            </SelectInput>
          </Field>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Sản phẩm" required>
            <SelectInput name="productId" defaultValue={editing?.productId ?? ''}>
              <option value="">-- Chọn sản phẩm --</option>
              {products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </SelectInput>
          </Field>
          <Field label="Vị trí">
            <SelectInput name="locationId" defaultValue={editing?.locationId ?? ''}>
              <option value="">-- Chọn vị trí --</option>
              {locations.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
            </SelectInput>
          </Field>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Field label="Số lượng"><TextInput name="quantity" type="number" step="any" defaultValue={editing?.quantity} /></Field>
          <Field label="Đơn vị"><TextInput name="unit" defaultValue={editing?.unit} placeholder="kg" /></Field>
          <Field label="Trạng thái">
            <SelectInput name="batchStatus" defaultValue={editing?.batchStatus ?? 'ACTIVE'}>
              {BATCH_STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
            </SelectInput>
          </Field>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Ngày sản xuất"><TextInput name="productionDate" type="date" defaultValue={editing?.productionDate?.slice(0, 10)} /></Field>
          <Field label="Hạn sử dụng"><TextInput name="expiryDate" type="date" defaultValue={editing?.expiryDate?.slice(0, 10)} /></Field>
        </div>
        <Field label="Lô nguồn (ID, cách nhau bằng dấu phẩy)" hint="Dùng để tạo chuỗi truy xuất, ví dụ: 1,2">
          <TextInput name="sourceBatchIds" defaultValue={editing?.sourceBatchIds?.join(',')} placeholder="1,2" />
        </Field>
      </FormModal>

      <ConfirmDialog isOpen={deleteModal.isOpen} onClose={deleteModal.closeModal} onConfirm={handleDelete} loading={submitting} message={`Xoá lô hàng "${target?.batchCode}"?`} />

      <Modal isOpen={traceModal.isOpen} onClose={traceModal.closeModal} className="max-w-3xl m-4">
        <div className="p-6 sm:p-8">
          <h3 className="mb-5 text-lg font-semibold text-gray-900 dark:text-white">Truy xuất nguồn gốc</h3>
          {traceLoading ? (
            <p className="text-gray-500">Đang tải...</p>
          ) : trace ? (
            <div className="max-h-[65vh] space-y-6 overflow-y-auto">
              <div className="rounded-lg bg-brand-50 p-4 dark:bg-brand-500/10">
                <p className="text-sm text-gray-500 dark:text-gray-400">Lô hiện tại</p>
                <p className="font-semibold text-gray-900 dark:text-white">{trace.batch?.batchCode} — {typeLabel(trace.batch?.batchType)}</p>
              </div>
              <div>
                <h4 className="mb-3 font-medium text-gray-900 dark:text-white">⬆️ Chuỗi nguồn (nguyên liệu đầu vào)</h4>
                <TraceChain nodes={trace.sourceChain} childrenKey="sources" emptyText="Không có lô nguồn" />
              </div>
              <div>
                <h4 className="mb-3 font-medium text-gray-900 dark:text-white">⬇️ Chuỗi sản phẩm tạo ra</h4>
                <TraceChain nodes={trace.derivedChain} childrenKey="derived" emptyText="Chưa có lô kế tiếp" />
              </div>
            </div>
          ) : (
            <p className="text-gray-400">Không có dữ liệu</p>
          )}
        </div>
      </Modal>
    </div>
  );
}
