'use client';

import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUsers, faChartLine, faGear, faChevronLeft, faChevronRight, faXmark } from '@fortawesome/free-solid-svg-icons';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}

export function Sidebar({ activeTab, setActiveTab, isCollapsed, setIsCollapsed, mobileOpen, setMobileOpen }: SidebarProps) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: faChartLine },
    { id: 'customers', label: 'Customers', icon: faUsers },
    { id: 'settings', label: 'Settings', icon: faGear },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileOpen(false); // close mobile drawer on navigation
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Brand Header */}
      <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-sm shrink-0">
            <FontAwesomeIcon icon={faUsers} className="w-4 h-4" />
          </div>
          {(!isCollapsed || mobileOpen) && (
            <div>
              <span className="font-bold text-gray-900 text-base tracking-tight">CRM Suite</span>
              <p className="text-xs text-blue-600 font-medium">Enterprise</p>
            </div>
          )}
        </div>
        {/* Desktop collapse button (optional toggle) */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="hidden lg:flex p-1.5 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          <FontAwesomeIcon icon={isCollapsed ? faChevronRight : faChevronLeft} className="w-3 h-3" />
        </button>
        {/* Mobile close button */}
        <button
          onClick={() => setMobileOpen(false)}
          className="lg:hidden p-1.5 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
        >
          <FontAwesomeIcon icon={faXmark} className="w-4 h-4" />
        </button>
      </div>

      {/* Navigation */}
      <div className="flex-1 py-4 px-2 space-y-0.5 overflow-y-auto">
        {(!isCollapsed || mobileOpen) && (
          <p className="px-3 mb-3 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Main Menu</p>
        )}
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-all duration-150 group text-sm ${
                isActive
                  ? 'bg-blue-50 text-blue-700 border border-blue-100'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <FontAwesomeIcon
                icon={item.icon}
                className={`w-4 h-4 shrink-0 ${isActive ? 'text-blue-600' : 'text-gray-400 group-hover:text-gray-600'}`}
              />
              {(!isCollapsed || mobileOpen) && <span>{item.label}</span>}
            </button>
          );
        })}
      </div>

      {/* User Profile */}
      <div className="p-3 border-t border-gray-200 shrink-0">
        <div className="flex items-center gap-3">
          <div className="relative shrink-0">
            <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold text-sm">
              SC
            </div>
            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white"></div>
          </div>
          {(!isCollapsed || mobileOpen) && (
            <div className="min-w-0">
              <p className="text-sm font-semibold text-gray-900 truncate">Sarah Chen</p>
              <p className="text-xs text-gray-400 truncate">Admin</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-gray-900/50 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile Drawer */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-64 bg-white border-r border-gray-200 shadow-xl transition-transform duration-300 ease-in-out lg:hidden ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <SidebarContent />
      </aside>

      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:flex flex-col h-screen bg-white border-r border-gray-200 shadow-sm transition-all duration-300 shrink-0 ${
          isCollapsed ? 'w-16' : 'w-60'
        }`}
      >
        <SidebarContent />
      </aside>
    </>
  );
}
