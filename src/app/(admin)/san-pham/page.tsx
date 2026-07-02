'use client';

import React, { useState } from 'react';
import { StatCard } from '@/components/ui/stat-card/StatCard';
import { StatusBadge } from '@/components/ui/badge/StatusBadge';
import { Package, Plus, Search, Pencil, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { useApi } from '@/hooks/useApi';
import { useModal } from '@/hooks/useModal';
import { productService, Product } from '@/lib/services/productService';
import { categoryService } from '@/lib/services/categoryService';
import { FormModal } from '@/components/crud/FormModal';
import { Field, TextInput, TextArea, SelectInput } from '@/components/crud/Field';
import { ConfirmDialog } from '@/components/crud/ConfirmDialog';

export default function ProductsPage() {
  const [search, setSearch] = useState('');
  const [categoryId, setCategoryId] = useState<string>('');
  const [status, setStatus] = useState<string>('');
  const [page, setPage] = useState(1);

  const formModal = useModal();
  const deleteModal = useModal();
  const [editing, setEditing] = useState<Product | null>(null);
  const [target, setTarget] = useState<Product | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const { data: cats } = useApi(() => categoryService.list({ limit: 100 }), []);
  const categories = cats?.data ?? [];

  const { data, loading, error, refetch } = useApi(
    () =>
      productService.list({
        search: search || undefined,
        categoryId: categoryId ? Number(categoryId) : undefined,
        status: status !== '' ? Number(status) : undefined,
        page,
        limit: 10,
      }),
    [search, categoryId, status, page]
  );

  const products = data?.data ?? [];
  const total = data?.total ?? 0;
  const activeCount = products.filter((p) => p.status === 1).length;

  const openCreate = () => {
    setEditing(null);
    formModal.openModal();
  };
  const openEdit = (p: Product) => {
    setEditing(p);
    formModal.openModal();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fd = new FormData(e.target as HTMLFormElement);
    const payload: Partial<Product> = {
      code: String(fd.get('code') || ''),
      name: String(fd.get('name') || ''),
      categoryId: Number(fd.get('categoryId') || 0),
      sku: String(fd.get('sku') || '') || undefined,
      brand: String(fd.get('brand') || '') || undefined,
      unit: String(fd.get('unit') || '') || undefined,
      price: fd.get('price') ? Number(fd.get('price')) : undefined,
      description: String(fd.get('description') || '') || undefined,
      status: Number(fd.get('status') || 1),
    };
    if (!payload.code || !payload.name || !payload.categoryId) {
      toast.error('Vui lòng nhập Mã, Tên và Danh mục');
      return;
    }
    setSubmitting(true);
    try {
      if (editing) {
        await productService.update({ id: editing.id, ...payload });
        toast.success('Cập nhật sản phẩm thành công');
      } else {
        await productService.create(payload);
        toast.success('Thêm sản phẩm thành công');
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
      await productService.remove(target.id);
      toast.success('Đã xoá sản phẩm');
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
          <h1 className="mb-2 text-2xl font-bold text-gray-900 dark:text-white">Quản lý Sản phẩm</h1>
          <p className="text-gray-600 dark:text-gray-400">Quản lý danh mục sản phẩm của tổ chức</p>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600"
        >
          <Plus className="h-4 w-4" /> Thêm sản phẩm
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
        <StatCard title="Tổng sản phẩm" value={total} variant="blue" icon={<Package className="h-6 w-6" />} />
        <StatCard title="Đang hoạt động" value={activeCount} variant="green" />
        <StatCard title="Danh mục" value={categories.length} variant="purple" />
      </div>

      <div className="rounded-xl border border-gray-200 bg-white shadow-theme-sm dark:border-gray-700 dark:bg-gray-dark">
        <div className="flex flex-col gap-4 border-b border-gray-200 p-6 dark:border-gray-700 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
            <input
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              placeholder="Tìm theo tên hoặc mã sản phẩm..."
              className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-4 text-gray-900 focus:ring-2 focus:ring-brand-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
            />
          </div>
          <select value={categoryId} onChange={(e) => { setCategoryId(e.target.value); setPage(1); }} className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-600 dark:bg-gray-800 dark:text-white">
            <option value="">Tất cả danh mục</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-600 dark:bg-gray-800 dark:text-white">
            <option value="">Tất cả trạng thái</option>
            <option value="1">Hoạt động</option>
            <option value="0">Không hoạt động</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800">
              <tr>
                {['MÃ', 'TÊN SẢN PHẨM', 'DANH MỤC', 'GIÁ', 'TRẠNG THÁI', ''].map((h, i) => (
                  <th key={i} className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white dark:divide-gray-700 dark:bg-gray-dark">
              {loading ? (
                <tr><td colSpan={6} className="px-6 py-12 text-center text-gray-500">Đang tải...</td></tr>
              ) : error ? (
                <tr><td colSpan={6} className="px-6 py-12 text-center text-error-500">{error}</td></tr>
              ) : products.length === 0 ? (
                <tr><td colSpan={6} className="px-6 py-12 text-center">
                  <Package className="mx-auto mb-4 h-16 w-16 text-gray-300 dark:text-gray-600" />
                  <p className="text-gray-500 dark:text-gray-400">Chưa có sản phẩm nào</p>
                </td></tr>
              ) : (
                products.map((p) => (
                  <tr key={p.id} className="transition-colors hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="px-6 py-4 font-medium text-brand-600 dark:text-brand-400">{p.code}</td>
                    <td className="px-6 py-4">
                      <p className="font-medium text-gray-900 dark:text-white">{p.name}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{p.sku}</p>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">{p.categoryName || '—'}</td>
                    <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">{p.price ? Number(p.price).toLocaleString('vi-VN') + '₫' : '—'}</td>
                    <td className="px-6 py-4">
                      <StatusBadge label={p.status === 1 ? 'Hoạt động' : 'Không hoạt động'} variant={p.status === 1 ? 'green' : 'gray'} withDot />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button onClick={() => openEdit(p)} className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-brand-600 dark:hover:bg-gray-700"><Pencil className="h-4 w-4" /></button>
                        <button onClick={() => { setTarget(p); deleteModal.openModal(); }} className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-error-500 dark:hover:bg-gray-700"><Trash2 className="h-4 w-4" /></button>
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
            <span className="text-gray-500">Tổng {total} sản phẩm</span>
            <div className="flex gap-2">
              <button disabled={page <= 1} onClick={() => setPage((p) => p - 1)} className="rounded-lg border border-gray-300 px-3 py-1.5 disabled:opacity-40 dark:border-gray-600">Trước</button>
              <button disabled={page >= Math.ceil(total / 10)} onClick={() => setPage((p) => p + 1)} className="rounded-lg border border-gray-300 px-3 py-1.5 disabled:opacity-40 dark:border-gray-600">Sau</button>
            </div>
          </div>
        )}
      </div>

      <FormModal
        isOpen={formModal.isOpen}
        onClose={formModal.closeModal}
        title={editing ? 'Sửa sản phẩm' : 'Thêm sản phẩm'}
        onSubmit={handleSubmit}
        submitting={submitting}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Mã sản phẩm" required>
            <TextInput name="code" defaultValue={editing?.code} placeholder="CP-001" />
          </Field>
          <Field label="SKU">
            <TextInput name="sku" defaultValue={editing?.sku} placeholder="CF-ARA-500G" />
          </Field>
        </div>
        <Field label="Tên sản phẩm" required>
          <TextInput name="name" defaultValue={editing?.name} placeholder="Cà phê Arabica" />
        </Field>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Danh mục" required>
            <SelectInput name="categoryId" defaultValue={editing?.categoryId ?? ''}>
              <option value="">-- Chọn danh mục --</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </SelectInput>
          </Field>
          <Field label="Nhãn hiệu">
            <TextInput name="brand" defaultValue={editing?.brand} />
          </Field>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Field label="Giá (₫)">
            <TextInput name="price" type="number" defaultValue={editing?.price} />
          </Field>
          <Field label="Đơn vị">
            <TextInput name="unit" defaultValue={editing?.unit} placeholder="kg" />
          </Field>
          <Field label="Trạng thái">
            <SelectInput name="status" defaultValue={editing?.status ?? 1}>
              <option value={1}>Hoạt động</option>
              <option value={0}>Không hoạt động</option>
            </SelectInput>
          </Field>
        </div>
        <Field label="Mô tả">
          <TextArea name="description" rows={3} defaultValue={editing?.description} />
        </Field>
      </FormModal>

      <ConfirmDialog
        isOpen={deleteModal.isOpen}
        onClose={deleteModal.closeModal}
        onConfirm={handleDelete}
        loading={submitting}
        message={`Xoá sản phẩm "${target?.name}"?`}
      />
    </div>
  );
}
