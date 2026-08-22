'use client';

import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Customer, CustomerStatus } from '@/types/customer';
import { useAddCustomer, useUpdateCustomer } from '@/hooks/use-customer-mutations';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons';

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().min(1, 'Email is required').email('Invalid email format'),
  phone: z.string().min(1, 'Phone is required').regex(/^[+\d\s()-]{7,20}$/, 'Invalid phone format'),
  company: z.string().min(1, 'Company is required'),
  status: z.enum(['Active', 'Inactive', 'Prospect', 'Lead', 'Archive']),
  lastContactDate: z.string().min(1, 'Date is required'),
  notes: z.string().optional(),
});
type FormValues = z.infer<typeof schema>;

interface CustomerFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  customerToEdit?: Customer | null;
}

export function CustomerFormModal({ isOpen, onClose, customerToEdit }: CustomerFormModalProps) {
  const isEditing = !!customerToEdit;
  const addMutation = useAddCustomer();
  const updateMutation = useUpdateCustomer();

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '', email: '', phone: '', company: '',
      status: 'Active', lastContactDate: new Date().toISOString().split('T')[0], notes: ''
    },
  });

  useEffect(() => {
    if (customerToEdit) {
      reset({
        name: customerToEdit.name, email: customerToEdit.email, phone: customerToEdit.phone,
        company: customerToEdit.company, status: customerToEdit.status,
        lastContactDate: customerToEdit.lastContactDate || new Date().toISOString().split('T')[0],
        notes: customerToEdit.notes || '',
      });
    } else {
      reset({ name: '', email: '', phone: '', company: '', status: 'Active', lastContactDate: new Date().toISOString().split('T')[0], notes: '' });
    }
  }, [customerToEdit, isOpen, reset]);

  if (!isOpen) return null;

  const onSubmit = async (values: FormValues) => {
    if (isEditing && customerToEdit) {
      await updateMutation.mutateAsync({ id: customerToEdit.id, data: values });
    } else {
      await addMutation.mutateAsync({
        name: values.name, title: 'Client Partner', email: values.email, phone: values.phone,
        company: values.company, status: values.status as CustomerStatus,
        dealValue: 45000, owner: 'Sarah Chen',
        lastContactDate: values.lastContactDate, notes: values.notes || '',
      });
    }
    onClose();
  };

  const isPending = addMutation.isPending || updateMutation.isPending || isSubmitting;

  const field = (label: string, required = false, error?: string, children?: React.ReactNode) => (
    <div>
      <label className="block text-xs font-semibold text-gray-700 mb-1.5">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );

  const inputClass = (hasError: boolean) =>
    `w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg placeholder-gray-400 focus:outline-none focus:ring-2 transition-all ${
      hasError ? 'border-red-300 focus:ring-red-200 focus:border-red-400' : 'border-gray-200 focus:ring-blue-200 focus:border-blue-400'
    }`;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-gray-900/40 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-4">
      <div className="relative w-full sm:max-w-lg bg-white sm:border sm:border-gray-200 rounded-t-2xl sm:rounded-2xl shadow-xl overflow-hidden sm:my-8 max-h-[95vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50">
          <h2 className="text-base font-bold text-gray-900">{isEditing ? 'Edit Customer' : 'Add Customer'}</h2>
          <button onClick={onClose} className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors">
            <FontAwesomeIcon icon={faXmark} className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4 overflow-y-auto flex-1">
          {field('Name', true, errors.name?.message,
            <input type="text" {...register('name')} placeholder="John Doe" className={inputClass(!!errors.name)} />
          )}
          {field('Email', true, errors.email?.message,
            <input type="email" {...register('email')} placeholder="john.doe@example.com" className={inputClass(!!errors.email)} />
          )}
          {field('Phone', true, errors.phone?.message,
            <input type="text" {...register('phone')} placeholder="+1 (555) 123-4567" className={inputClass(!!errors.phone)} />
          )}
          {field('Company', true, errors.company?.message,
            <input type="text" {...register('company')} placeholder="Acme Corp" className={inputClass(!!errors.company)} />
          )}

          <div className="grid grid-cols-2 gap-4">
            {field('Status', false, undefined,
              <select {...register('status')} className={inputClass(false)}>
                <option value="Active">Active Customer</option>
                <option value="Prospect">Prospect</option>
                <option value="Lead">Lead</option>
                <option value="Inactive">Inactive</option>
                <option value="Archive">Archive</option>
              </select>
            )}
            {field('Last Contact Date', false, undefined,
              <input type="date" {...register('lastContactDate')} className={inputClass(false)} />
            )}
          </div>

          {field('Notes', false, undefined,
            <textarea rows={3} {...register('notes')} placeholder="Meeting notes and follow-up items..."
              className={`${inputClass(false)} resize-none`} />
          )}

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
            <button type="button" onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              Cancel
            </button>
            <button type="submit" disabled={isPending}
              className="flex items-center gap-2 px-5 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg shadow-sm transition-all">
              {isPending && <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>}
              {isEditing ? 'Save Changes' : 'Add Customer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
