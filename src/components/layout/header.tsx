'use client';

import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faFilter, faRotateRight, faSearch, faBell, faBars, faSun, faMoon } from '@fortawesome/free-solid-svg-icons';
import { CustomerStorage } from '@/lib/storage/customer-storage';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

interface HeaderProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  onOpenAddModal: () => void;
  onOpenFilterDrawer: () => void;
  activeFilterCount: number;
  pageTitle?: string;
  onOpenMobileSidebar: () => void;
}

export function Header({
  searchTerm,
  setSearchTerm,
  onOpenAddModal,
  onOpenFilterDrawer,
  activeFilterCount,
  pageTitle = 'Dashboard',
  onOpenMobileSidebar,
}: HeaderProps) {
  const queryClient = useQueryClient();
  const [isDarkMode, setIsDarkMode] = React.useState(false);

  React.useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDarkMode(false);
      toast.success('Switched to Light mode');
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDarkMode(true);
      toast.success('Switched to Dark mode');
    }
  };

  const handleResetData = () => {
    if (confirm('Reset customer data to original seed records?')) {
      CustomerStorage.resetToSeedData();
      queryClient.invalidateQueries({ queryKey: ['customers'] });
      queryClient.invalidateQueries({ queryKey: ['customer-stats'] });
      queryClient.invalidateQueries({ queryKey: ['unique-companies'] });
      toast.success('Data reset to seed dataset!');
    }
  };

  return (
    <header className="sticky top-0 z-20 bg-white border-b border-gray-200 shadow-sm">
      <div className="flex items-center h-16 px-4 sm:px-6 gap-2 sm:gap-3">

        {/* Mobile hamburger — hidden on lg+ */}
        <button
          onClick={onOpenMobileSidebar}
          className="lg:hidden p-2 rounded-lg text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors shrink-0"
          aria-label="Open menu"
        >
          <FontAwesomeIcon icon={faBars} className="w-5 h-5" />
        </button>

        {/* Page title */}
        <h1 className="hidden lg:block text-lg font-bold text-gray-900 tracking-tight shrink-0 mr-2">
          {pageTitle}
        </h1>

        {/* Search bar — takes remaining space but capped so actions always fit */}
        <div className="relative flex-1 min-w-0">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
            <FontAwesomeIcon icon={faSearch} className="w-3.5 h-3.5" />
          </div>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search customers..."
            className="w-full pl-9 pr-8 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white transition-all"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-xs text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          )}
        </div>

        {/* ── Right-side actions — always pinned to the end ── */}
        <div className="flex items-center gap-1.5 shrink-0 ml-auto">

          {/* Reset — visible on lg+ */}
          <button
            onClick={handleResetData}
            className="hidden lg:flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-gray-500 hover:text-gray-700 bg-white hover:bg-gray-50 border border-gray-200 rounded-lg transition-colors whitespace-nowrap"
          >
            <FontAwesomeIcon icon={faRotateRight} className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>

          {/* Filters */}
          <button
            onClick={onOpenFilterDrawer}
            title="Open Filters (Ctrl+K or Cmd+K)"
            className={`relative flex items-center gap-1.5 px-2.5 lg:px-3 py-2 text-sm font-medium rounded-lg border transition-all whitespace-nowrap ${
              activeFilterCount > 0
                ? 'bg-blue-50 text-blue-700 border-blue-200 shadow-sm'
                : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50 hover:text-gray-800'
            }`}
          >
            <FontAwesomeIcon icon={faFilter} className="w-3.5 h-3.5" />
            <span className="hidden sm:inline text-xs font-medium">Filters</span>
            <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] font-mono text-gray-400 bg-gray-100 border border-gray-200 rounded">
              ⌘K
            </kbd>
            {activeFilterCount > 0 && (
              <span className="flex items-center justify-center w-5 h-5 text-[10px] font-bold text-white bg-blue-600 rounded-full">
                {activeFilterCount}
              </span>
            )}
          </button>

          {/* Add Customer */}
          <button
            onClick={onOpenAddModal}
            className="flex items-center gap-1.5 px-2.5 sm:px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm transition-all whitespace-nowrap"
          >
            <FontAwesomeIcon icon={faPlus} className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Add Customer</span>
          </button>

          {/* Theme Toggle (Dark/Light mode) */}
          <button
            onClick={toggleTheme}
            title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-300 dark:hover:text-white bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-700 transition-colors shrink-0"
            aria-label="Toggle dark mode"
          >
            <FontAwesomeIcon icon={isDarkMode ? faSun : faMoon} className="w-4 h-4 text-amber-500 dark:text-amber-400" />
          </button>

          {/* Notification bell */}
          <button
            className="relative p-2 text-gray-400 hover:text-gray-600 bg-white hover:bg-gray-50 rounded-lg border border-gray-200 transition-colors shrink-0"
            aria-label="Notifications"
          >
            <FontAwesomeIcon icon={faBell} className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 border border-white"></span>
          </button>
        </div>

      </div>
    </header>
  );
}
