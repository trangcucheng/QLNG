"use client";
import React from "react";
import { Modal } from "@/components/ui/modal";

interface FormModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  onSubmit: (e: React.FormEvent) => void;
  submitting?: boolean;
  submitLabel?: string;
  children: React.ReactNode;
  wide?: boolean;
}

export function FormModal({
  isOpen,
  onClose,
  title,
  onSubmit,
  submitting,
  submitLabel = "Lưu",
  children,
  wide,
}: FormModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} className={`${wide ? "max-w-3xl" : "max-w-xl"} m-4`}>
      <form onSubmit={onSubmit} className="p-6 sm:p-8">
        <h3 className="mb-5 text-lg font-semibold text-gray-900 dark:text-white">{title}</h3>
        <div className="max-h-[65vh] overflow-y-auto pr-1 space-y-4">{children}</div>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            Huỷ
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600 disabled:opacity-50"
          >
            {submitting ? "Đang lưu..." : submitLabel}
          </button>
        </div>
      </form>
    </Modal>
  );
}
