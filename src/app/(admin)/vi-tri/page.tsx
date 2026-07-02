'use client';

import React, { useState } from 'react';
import { StatCard } from '@/components/ui/stat-card/StatCard';
import { StatusBadge } from '@/components/ui/badge/StatusBadge';
import { MapPin, Search, Plus, Pencil, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { useApi } from '@/hooks/useApi';
import { useModal } from '@/hooks/useModal';
import { locationService, Location, LOCATION_TYPES } from '@/lib/services/locationService';
import { DEFAULT_ORG_ID } from '@/lib/services/types';
import { FormModal } from '@/components/crud/FormModal';
import { Field, TextInput, TextArea, SelectInput } from '@/components/crud/Field';
import { ConfirmDialog } from '@/components/crud/ConfirmDialog';

const typeLabel = (v: string) => LOCATION_TYPES.find((t) => t.value === v)?.label || v;

export default function LocationsPage() {
  const [search, setSearch] = useState('');
  const [type, setType] = useState('');
  const [page, setPage] = useState(1);

  const formModal = useModal();
  const deleteModal = useModal();
  const [editing, setEditing] = useState<Location | null>(null);
  const [target, setTarget] = useState<Location | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const { data, loading, error, refetch } = useApi(
    () => locationService.list({ search: search || undefined, type: type || undefined, page, limit: 10 }),
    [search, type, page]
  );
  const locations = data?.data ?? [];
  const total = data?.total ?? 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fd = new FormData(e.target as HTMLFormElement);
    const payload = {
      organizationId: DEFAULT_ORG_ID,
      name: String(fd.get('name') || ''),
      shortCode: String(fd.get('shortCode') || ''),
      type: String(fd.get('type') || ''),
      address: String(fd.get('address') || '') || undefined,
      region: String(fd.get('region') || '') || undefined,
      gpsLatitude: fd.get('gpsLatitude') ? Number(fd.get('gpsLatitude')) : undefined,
      gpsLongitude: fd.get('gpsLongitude') ? Number(fd.get('gpsLongitude')) : undefined,
      description: String(fd.get('description') || '') || undefined,
      status: Number(fd.get('status') || 1),
    };
    if (!payload.name || !payload.shortCode || !payload.type) {
      toast.error('Vui lòng nhập Tên, Mã và Loại địa điểm');
      return;
    }
    setSubmitting(true);
    try {
      if (editing) {
        await locationService.update({ id: editing.id, ...payload });
        toast.success('Cập nhật vị trí thành công');
      } else {
        await locationService.create(payload);
        toast.success('Thêm vị trí thành công');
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
      await locationService.remove(target.id);
      toast.success('Đã xoá vị trí');
      deleteModal.closeModal();
      refetch();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Xoá thất bại');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="mb-2 text-2xl font-bold text-gray-900 dark:text-white">Quản lý Vị trí</h1>
          <p className="text-gray-600 dark:text-gray-400">Vùng trồng, dây chuyền, kho bãi và các địa điểm khác</p>
        </div>
        <button onClick={() => { setEditing(null); formModal.openModal(); }} className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">
          <Plus className="h-4 w-4" /> Thêm vị trí
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
        <StatCard title="Tổng vị trí" value={total} variant="blue" icon={<MapPin className="h-6 w-6" />} />
        <StatCard title="Khu trồng trọt" value={locations.filter((l) => l.type === 'PLANTING_AREA').length} variant="green" />
        <StatCard title="Kho bãi" value={locations.filter((l) => l.type === 'STORAGE_AREA').length} variant="purple" />
      </div>

      <div className="rounded-xl border border-gray-200 bg-white shadow-theme-sm dark:border-gray-700 dark:bg-gray-dark">
        <div className="flex flex-col gap-4 border-b border-gray-200 p-6 dark:border-gray-700 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
            <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Tìm theo tên, mã..." className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-4 text-gray-900 focus:ring-2 focus:ring-brand-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white" />
          </div>
          <select value={type} onChange={(e) => { setType(e.target.value); setPage(1); }} className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-600 dark:bg-gray-800 dark:text-white">
            <option value="">Tất cả loại</option>
            {LOCATION_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800">
              <tr>
                {['MÃ', 'TÊN VỊ TRÍ', 'LOẠI', 'ĐỊA CHỈ', 'TRẠNG THÁI', ''].map((h, i) => (
                  <th key={i} className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white dark:divide-gray-700 dark:bg-gray-dark">
              {loading ? (
                <tr><td colSpan={6} className="px-6 py-12 text-center text-gray-500">Đang tải...</td></tr>
              ) : error ? (
                <tr><td colSpan={6} className="px-6 py-12 text-center text-error-500">{error}</td></tr>
              ) : locations.length === 0 ? (
                <tr><td colSpan={6} className="px-6 py-12 text-center">
                  <MapPin className="mx-auto mb-4 h-16 w-16 text-gray-300 dark:text-gray-600" />
                  <p className="text-gray-500 dark:text-gray-400">Chưa có vị trí nào</p>
                </td></tr>
              ) : (
                locations.map((l) => (
                  <tr key={l.id} className="transition-colors hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="px-6 py-4 font-medium text-brand-600 dark:text-brand-400">{l.shortCode}</td>
                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{l.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">{typeLabel(l.type)}</td>
                    <td className="px-6 py-4 max-w-xs truncate text-sm text-gray-700 dark:text-gray-300">{l.address || '—'}</td>
                    <td className="px-6 py-4"><StatusBadge label={l.status === 1 ? 'Hoạt động' : 'Không hoạt động'} variant={l.status === 1 ? 'green' : 'gray'} withDot /></td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button onClick={() => { setEditing(l); formModal.openModal(); }} className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-brand-600 dark:hover:bg-gray-700"><Pencil className="h-4 w-4" /></button>
                        <button onClick={() => { setTarget(l); deleteModal.openModal(); }} className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-error-500 dark:hover:bg-gray-700"><Trash2 className="h-4 w-4" /></button>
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
            <span className="text-gray-500">Tổng {total} vị trí</span>
            <div className="flex gap-2">
              <button disabled={page <= 1} onClick={() => setPage((p) => p - 1)} className="rounded-lg border border-gray-300 px-3 py-1.5 disabled:opacity-40 dark:border-gray-600">Trước</button>
              <button disabled={page >= Math.ceil(total / 10)} onClick={() => setPage((p) => p + 1)} className="rounded-lg border border-gray-300 px-3 py-1.5 disabled:opacity-40 dark:border-gray-600">Sau</button>
            </div>
          </div>
        )}
      </div>

      <FormModal isOpen={formModal.isOpen} onClose={formModal.closeModal} title={editing ? 'Sửa vị trí' : 'Thêm vị trí'} onSubmit={handleSubmit} submitting={submitting}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Tên vị trí" required><TextInput name="name" defaultValue={editing?.name} placeholder="Vùng trồng cà phê Đà Lạt" /></Field>
          <Field label="Mã ngắn" required><TextInput name="shortCode" defaultValue={editing?.shortCode} placeholder="DALAT-CF-001" /></Field>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Loại địa điểm" required>
            <SelectInput name="type" defaultValue={editing?.type ?? ''}>
              <option value="">-- Chọn loại --</option>
              {LOCATION_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
            </SelectInput>
          </Field>
          <Field label="Vùng miền"><TextInput name="region" defaultValue={editing?.region} placeholder="Tây Nguyên" /></Field>
        </div>
        <Field label="Địa chỉ"><TextInput name="address" defaultValue={editing?.address} /></Field>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Field label="Vĩ độ (GPS)"><TextInput name="gpsLatitude" type="number" step="any" defaultValue={editing?.gpsLatitude} /></Field>
          <Field label="Kinh độ (GPS)"><TextInput name="gpsLongitude" type="number" step="any" defaultValue={editing?.gpsLongitude} /></Field>
          <Field label="Trạng thái">
            <SelectInput name="status" defaultValue={editing?.status ?? 1}>
              <option value={1}>Hoạt động</option>
              <option value={0}>Không hoạt động</option>
            </SelectInput>
          </Field>
        </div>
        <Field label="Mô tả"><TextArea name="description" rows={2} defaultValue={editing?.description} /></Field>
      </FormModal>

      <ConfirmDialog isOpen={deleteModal.isOpen} onClose={deleteModal.closeModal} onConfirm={handleDelete} loading={submitting} message={`Xoá vị trí "${target?.name}"?`} />
    </div>
  );
}
