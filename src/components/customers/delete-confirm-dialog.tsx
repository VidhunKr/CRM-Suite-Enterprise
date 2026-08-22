'use client';

import React from 'react';
import { Customer } from '@/types/customer';
import { useDeleteCustomer } from '@/hooks/use-customer-mutations';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTriangleExclamation, faTrashCan } from '@fortawesome/free-solid-svg-icons';

interface DeleteConfirmDialogProps {
  customer: Customer | null;
  isOpen: boolean;
  onClose: () => void;
}

export function DeleteConfirmDialog({ customer, isOpen, onClose }: DeleteConfirmDialogProps) {
  const deleteMutation = useDeleteCustomer();

  if (!isOpen || !customer) return null;

  const handleConfirm = async () => {
    await deleteMutation.mutateAsync(customer.id);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] bg-gray-900/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white border border-gray-200 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-200 flex items-center justify-center">
            <FontAwesomeIcon icon={faTriangleExclamation} className="w-5 h-5 text-red-500" />
          </div>
          <div>
            <h3 className="text-base font-bold text-gray-900">Delete Customer</h3>
            <p className="text-xs text-red-500 font-medium">This action cannot be undone.</p>
          </div>
        </div>

        <p className="text-sm text-gray-600 leading-relaxed bg-gray-50 p-3 rounded-lg border border-gray-100">
          Are you sure you want to permanently delete{' '}
          <span className="font-bold text-gray-900">{customer.name}</span> from{' '}
          <span className="font-semibold">{customer.company}</span>?
        </p>

        <div className="flex items-center justify-end gap-2.5 pt-1">
          <button onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 hover:bg-gray-50 rounded-lg transition-colors">
            Cancel
          </button>
          <button disabled={deleteMutation.isPending} onClick={handleConfirm}
            className="flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-red-600 hover:bg-red-700 disabled:opacity-50 rounded-lg shadow-sm transition-all">
            {deleteMutation.isPending && <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>}
            <FontAwesomeIcon icon={faTrashCan} className="w-3.5 h-3.5" />
            Delete Customer
          </button>
        </div>
      </div>
    </div>
  );
}
