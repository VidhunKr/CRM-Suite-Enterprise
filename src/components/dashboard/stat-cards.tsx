'use client';

import React from 'react';
import { useCustomerStats } from '@/hooks/use-customers';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUsers, faUserCheck, faPhoneVolume, faArrowUp, faArrowDown } from '@fortawesome/free-solid-svg-icons';

export function StatCards() {
  const { data: stats, isLoading } = useCustomerStats();

  const cards = [
    {
      title: 'Total Customers',
      value: isLoading ? '—' : (stats?.totalCustomers || 0).toLocaleString(),
      trend: '+3.1%',
      isPositive: true,
      icon: faUsers,
      iconBg: 'bg-blue-100 text-blue-600',
      borderColor: 'border-blue-100',
    },
    {
      title: 'Active Customers',
      value: isLoading ? '—' : (stats?.activeCustomers || 0).toLocaleString(),
      trend: '+5.8%',
      isPositive: true,
      icon: faUserCheck,
      iconBg: 'bg-emerald-100 text-emerald-600',
      borderColor: 'border-emerald-100',
    },
    {
      title: 'Contacted This Week',
      value: isLoading ? '—' : (stats?.contactedThisWeek || 0).toLocaleString(),
      trend: '-1.5%',
      isPositive: false,
      icon: faPhoneVolume,
      iconBg: 'bg-amber-100 text-amber-600',
      borderColor: 'border-amber-100',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      {cards.map((card, idx) => (
        <div
          key={idx}
          className={`bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow`}
        >
          <div className="flex items-center justify-between">
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${card.iconBg}`}>
              <FontAwesomeIcon icon={card.icon} className="w-5 h-5" />
            </div>
            <span
              className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${
                card.isPositive
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-red-50 text-red-600'
              }`}
            >
              <FontAwesomeIcon icon={card.isPositive ? faArrowUp : faArrowDown} className="w-2.5 h-2.5" />
              {card.trend}
            </span>
          </div>
          <div className="mt-4">
            <p className="text-2xl font-bold text-gray-900">{card.value}</p>
            <p className="text-sm text-gray-500 mt-0.5">{card.title}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
