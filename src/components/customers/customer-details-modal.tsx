'use client';

import React from 'react';
import { Customer } from '@/types/customer';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark, faPen, faTrashCan, faEnvelope, faPhone, faDollarSign, faNoteSticky, faClock, faCalendarCheck } from '@fortawesome/free-solid-svg-icons';

const STATUS_STYLES: Record<string, string> = {
  Active: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200',
  Inactive: 'bg-red-50 text-red-600 ring-1 ring-red-200',
  Prospect: 'bg-blue-50 text-blue-700 ring-1 ring-blue-200',
  Lead: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200',
  Archive: 'bg-gray-100 text-gray-500 ring-1 ring-gray-200',
};

const AVATAR_COLORS = ['bg-blue-500', 'bg-emerald-500', 'bg-purple-500', 'bg-amber-500', 'bg-cyan-500', 'bg-rose-500'];

interface CustomerDetailsModalProps {
  customer: Customer | null;
  isOpen: boolean;
  onClose: () => void;
  onEdit: (customer: Customer) => void;
  onDelete: (customer: Customer) => void;
}

export function CustomerDetailsModal({ customer, isOpen, onClose, onEdit, onDelete }: CustomerDetailsModalProps) {
  if (!isOpen || !customer) return null;

  const initials = customer.name.split(' ').length >= 2
    ? `${customer.name.split(' ')[0][0]}${customer.name.split(' ')[1][0]}`.toUpperCase()
    : customer.name.substring(0, 2).toUpperCase();
  const avatarColor = AVATAR_COLORS[customer.name.charCodeAt(0) % AVATAR_COLORS.length];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-gray-900/40 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-4">
      <div className="relative w-full sm:max-w-2xl bg-white sm:border sm:border-gray-200 rounded-t-2xl sm:rounded-2xl shadow-xl overflow-hidden sm:my-8 max-h-[95vh] sm:max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50">
          <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Customer Profile</span>
          <button onClick={onClose} className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors">
            <FontAwesomeIcon icon={faXmark} className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          {/* Profile Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 bg-gray-50 rounded-xl border border-gray-100">
            <div className="flex items-center gap-4">
              <div className={`w-16 h-16 rounded-2xl ${avatarColor} flex items-center justify-center text-white font-bold text-xl`}>
                {initials}
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">{customer.name}</h2>
                <p className="text-sm font-medium text-blue-600">{customer.title || 'Client Partner'}</p>
                <p className="text-xs text-gray-500 mt-0.5">{customer.company}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => { onClose(); onDelete(customer); }}
                className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg transition-colors">
                <FontAwesomeIcon icon={faTrashCan} className="w-3.5 h-3.5" /> Delete
              </button>
              <button onClick={() => { onClose(); onEdit(customer); }}
                className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm transition-all">
                <FontAwesomeIcon icon={faPen} className="w-3.5 h-3.5" /> Edit Customer
              </button>
            </div>
          </div>

          {/* Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 border border-gray-100 rounded-xl space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wide text-gray-400">Contact Information</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <FontAwesomeIcon icon={faEnvelope} className="w-4 h-4 text-gray-300" />
                  <span className="font-mono">{customer.email}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <FontAwesomeIcon icon={faPhone} className="w-4 h-4 text-gray-300" />
                  <span>{customer.phone}</span>
                </div>
              </div>
            </div>

            <div className="p-4 border border-gray-100 rounded-xl space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wide text-gray-400">Company & Status</h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-xs text-gray-400">Company</p>
                  <p className="font-semibold text-gray-800">{customer.company}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Status</p>
                  <span className={`inline-block mt-1 px-2 py-0.5 text-xs font-semibold rounded-full ${STATUS_STYLES[customer.status]}`}>
                    {customer.status}
                  </span>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Deal Value</p>
                  <p className="font-bold text-blue-700 text-base">${(customer.dealValue || 45000).toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Account Owner</p>
                  <p className="font-medium text-gray-700">{customer.owner || 'Sarah Chen'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Timelines */}
          <div className="p-4 border border-gray-100 rounded-xl">
            <h3 className="text-xs font-bold uppercase tracking-wide text-gray-400 mb-3">Timelines</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <FontAwesomeIcon icon={faCalendarCheck} className="w-4 h-4 text-gray-300" />
                <div>
                  <p className="text-xs text-gray-400">Last Contact</p>
                  <p className="font-medium text-gray-800">{customer.lastContactDate}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <FontAwesomeIcon icon={faClock} className="w-4 h-4 text-gray-300" />
                <div>
                  <p className="text-xs text-gray-400">Created Date</p>
                  <p className="font-medium text-gray-800">{customer.createdAt}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Notes */}
          <div className="p-4 border border-gray-100 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <FontAwesomeIcon icon={faNoteSticky} className="w-4 h-4 text-blue-400" />
              <h3 className="text-xs font-bold uppercase tracking-wide text-gray-400">Notes & Interactions</h3>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed bg-gray-50 p-3 rounded-lg border border-gray-100">
              {customer.notes || 'No interaction notes logged yet.'}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex justify-end">
          <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
