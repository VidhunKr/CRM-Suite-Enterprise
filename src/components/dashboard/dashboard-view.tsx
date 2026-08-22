'use client';

import React from 'react';
import { useCustomerStats, useCustomers } from '@/hooks/use-customers';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faUsers, faUserCheck, faPhoneVolume,
  faArrowUp, faArrowDown, faArrowRight,
  faCircle
} from '@fortawesome/free-solid-svg-icons';
import { Customer, CustomerStatus } from '@/types/customer';

const STATUS_STYLES: Record<CustomerStatus, string> = {
  Active: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200',
  Inactive: 'bg-red-50 text-red-600 ring-1 ring-red-200',
  Prospect: 'bg-blue-50 text-blue-700 ring-1 ring-blue-200',
  Lead: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200',
  Archive: 'bg-gray-100 text-gray-500 ring-1 ring-gray-200',
};

const AVATAR_COLORS = ['bg-blue-500', 'bg-emerald-500', 'bg-purple-500', 'bg-amber-500', 'bg-cyan-500', 'bg-rose-500'];

function getInitials(name: string) {
  const parts = name.split(' ');
  return parts.length >= 2 ? `${parts[0][0]}${parts[1][0]}`.toUpperCase() : name.substring(0, 2).toUpperCase();
}
function getAvatarColor(name: string) {
  return AVATAR_COLORS[name.charCodeAt(0) % AVATAR_COLORS.length];
}

interface DashboardViewProps {
  onNavigateToCustomers: () => void;
  onSelectCustomer: (customer: Customer) => void;
  onAddCustomer: () => void;
}

export function DashboardView({ onNavigateToCustomers, onSelectCustomer, onAddCustomer }: DashboardViewProps) {
  const { data: stats, isLoading: statsLoading } = useCustomerStats();
  const { data: recentData } = useCustomers({ sortBy: 'lastContactDate', sortOrder: 'desc', page: 1, pageSize: 5 });
  const { data: activeData } = useCustomers({ statuses: ['Active'], page: 1, pageSize: 5 });
  const recentCustomers = recentData?.customers || [];
  const activeCustomers = activeData?.customers || [];

  const statCards = [
    { label: 'Total Customers', value: statsLoading ? '—' : (stats?.totalCustomers || 0).toLocaleString(), trend: '+3.1%', isPositive: true, icon: faUsers, iconBg: 'bg-blue-100 text-blue-600', description: 'All time' },
    { label: 'Active Customers', value: statsLoading ? '—' : (stats?.activeCustomers || 0).toLocaleString(), trend: '+5.8%', isPositive: true, icon: faUserCheck, iconBg: 'bg-emerald-100 text-emerald-600', description: 'Currently active' },
    { label: 'Contacted This Week', value: statsLoading ? '—' : (stats?.contactedThisWeek || 0).toLocaleString(), trend: '-1.5%', isPositive: false, icon: faPhoneVolume, iconBg: 'bg-amber-100 text-amber-600', description: 'Last 7 days' },
  ];

  const statusGroups: { status: CustomerStatus; label: string; color: string }[] = [
    { status: 'Active', label: 'Active', color: 'bg-emerald-500' },
    { status: 'Prospect', label: 'Prospect', color: 'bg-blue-500' },
    { status: 'Lead', label: 'Lead', color: 'bg-amber-500' },
    { status: 'Inactive', label: 'Inactive', color: 'bg-red-400' },
    { status: 'Archive', label: 'Archive', color: 'bg-gray-400' },
  ];

  return (
    <div className="space-y-5">
      {/* Welcome Banner */}
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Good evening, Sarah 👋</h2>
        <p className="text-sm text-gray-500 mt-0.5">Here's your CRM overview for today.</p>
      </div>

      {/* Stat Cards — 1 col mobile, 3 col md+ */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {statCards.map((card, idx) => (
          <div key={idx} className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${card.iconBg}`}>
                <FontAwesomeIcon icon={card.icon} className="w-5 h-5" />
              </div>
              <span className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${card.isPositive ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600'}`}>
                <FontAwesomeIcon icon={card.isPositive ? faArrowUp : faArrowDown} className="w-2.5 h-2.5" />
                {card.trend}
              </span>
            </div>
            <div className="mt-4">
              <p className="text-2xl font-bold text-gray-900">{card.value}</p>
              <p className="text-sm font-medium text-gray-600 mt-0.5">{card.label}</p>
              <p className="text-xs text-gray-400 mt-0.5">{card.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Two-column: Recent + Status — stack on mobile, side-by-side on lg+ */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        {/* Recent Contacts */}
        <div className="lg:col-span-3 bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <div>
              <h3 className="text-sm font-bold text-gray-900">Recently Contacted</h3>
              <p className="text-xs text-gray-400 mt-0.5">Last 5 customer interactions</p>
            </div>
            <button onClick={onNavigateToCustomers} className="flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-800 whitespace-nowrap">
              View All <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3" />
            </button>
          </div>
          <div className="divide-y divide-gray-50">
            {recentCustomers.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-8">No recent contacts.</p>
            ) : recentCustomers.map((cust) => (
              <div key={cust.id} onClick={() => onSelectCustomer(cust)}
                className="flex items-center justify-between px-5 py-3.5 hover:bg-gray-50 cursor-pointer transition-colors">
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`w-9 h-9 rounded-full ${getAvatarColor(cust.name)} flex items-center justify-center text-white font-semibold text-xs shrink-0`}>
                    {getInitials(cust.name)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">{cust.name}</p>
                    <p className="text-xs text-gray-400 truncate">{cust.company}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 ml-2 shrink-0">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${STATUS_STYLES[cust.status]}`}>{cust.status}</span>
                  <span className="text-xs text-gray-400 hidden sm:inline">{cust.lastContactDate}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Status Breakdown */}
        <div className="lg:col-span-2 bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <h3 className="text-sm font-bold text-gray-900">Status Overview</h3>
            <p className="text-xs text-gray-400 mt-0.5">Customer distribution</p>
          </div>
          <div className="p-5 space-y-3">
            {statusGroups.map(({ status, label, color }) => {
              const total = stats?.totalCustomers || 1;
              const counts: Record<string, number> = {
                Active: stats?.activeCustomers || 0,
                Prospect: Math.round((stats?.totalCustomers || 0) * 0.18),
                Lead: Math.round((stats?.totalCustomers || 0) * 0.12),
                Inactive: Math.round((stats?.totalCustomers || 0) * 0.1),
                Archive: Math.round((stats?.totalCustomers || 0) * 0.05),
              };
              const count = counts[status] || 0;
              const pct = total > 0 ? Math.round((count / total) * 100) : 0;
              return (
                <div key={status} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <FontAwesomeIcon icon={faCircle} className={`w-2 h-2 ${color.replace('bg-', 'text-')}`} />
                      <span className="font-medium text-gray-700">{label}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-500">{count.toLocaleString()}</span>
                      <span className="font-semibold text-gray-700 w-8 text-right">{pct}%</span>
                    </div>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full ${color} rounded-full transition-all duration-500`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Active Customers Quick Panel */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <div>
            <h3 className="text-sm font-bold text-gray-900">Active Customers</h3>
            <p className="text-xs text-gray-400 mt-0.5">Quick access to active accounts</p>
          </div>
          <button onClick={onNavigateToCustomers} className="flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-800 whitespace-nowrap">
            View All <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3" />
          </button>
        </div>
        {/* Mobile: cards / Desktop: table */}
        <div className="block sm:hidden divide-y divide-gray-50">
          {activeCustomers.map((cust) => (
            <div key={cust.id} onClick={() => onSelectCustomer(cust)}
              className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 cursor-pointer">
              <div className={`w-9 h-9 rounded-full ${getAvatarColor(cust.name)} flex items-center justify-center text-white font-semibold text-xs shrink-0`}>
                {getInitials(cust.name)}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-gray-900 truncate">{cust.name}</p>
                <p className="text-xs text-gray-400 truncate">{cust.company} · {cust.lastContactDate}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="hidden sm:block overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="px-5 py-2.5 text-xs font-semibold text-gray-500">Name</th>
                <th className="px-5 py-2.5 text-xs font-semibold text-gray-500 hidden md:table-cell">Email</th>
                <th className="px-5 py-2.5 text-xs font-semibold text-gray-500">Company</th>
                <th className="px-5 py-2.5 text-xs font-semibold text-gray-500">Last Contact</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {activeCustomers.map((cust) => (
                <tr key={cust.id} onClick={() => onSelectCustomer(cust)} className="hover:bg-gray-50 cursor-pointer transition-colors">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-8 h-8 rounded-full ${getAvatarColor(cust.name)} flex items-center justify-center text-white font-semibold text-xs`}>{getInitials(cust.name)}</div>
                      <span className="font-semibold text-gray-900">{cust.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-gray-500 text-xs hidden md:table-cell">{cust.email}</td>
                  <td className="px-5 py-3 text-gray-700">{cust.company}</td>
                  <td className="px-5 py-3 text-gray-500 text-xs">{cust.lastContactDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
