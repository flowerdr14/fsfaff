/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ChevronRight, Folder, FolderOpen, HeartHandshake } from 'lucide-react';

interface SidebarProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
}

export default function Sidebar({ currentTab, onTabChange }: SidebarProps) {
  const mainMenus = [
    { id: '수납관리', label: '수납관리' },
    { id: '원생관리', label: '원생관리' },
    { id: '상담관리', label: '상담관리' },
    { id: '출결관리', label: '출결관리' },
    { id: '퇴원생관리', label: '퇴원생관리' },
    { id: '학생관리현황', label: '학생관리현황' },
    { id: '교재관리', label: '교재관리' },
    { id: '차량관리', label: '차량관리' }
  ];

  const subMenus = [
    { id: '오답관리', label: '오답관리' },
    { id: '학생맞춤수업', label: '학생맞춤수업' },
    { id: '미납자관리', label: '미납자관리' },
    { id: '보충수업일정', label: '보충수업일정' },
    { id: '일정관리', label: '일정관리' }
  ];

  const isOtherActive = subMenus.some(sub => sub.id === currentTab) || currentTab === '기타';

  return (
    <div className="w-[200px] h-full flex-shrink-0 bg-gradient-to-b from-sky-100 to-sky-50 border-r border-sky-300 flex flex-col overflow-y-auto select-none">
      {/* Brand Header */}
      <div className="p-3 bg-sky-200 border-b border-sky-300 flex items-center justify-center gap-1.5 shadow-sm">
        <HeartHandshake className="w-5 h-5 text-sky-700" />
        <span className="font-bold text-sky-800 text-sm tracking-widest font-sans">
          중심업무 시스템
        </span>
      </div>

      {/* Overview Button */}
      <div className="px-2 py-2">
        <button
          id="sidebar-all-menu"
          onClick={() => onTabChange('전체메뉴')}
          className={`w-full flex items-center gap-2 px-3 py-2 text-xs font-bold rounded-md cursor-pointer transition-all ${
            currentTab === '전체메뉴'
              ? 'bg-sky-500 text-white shadow'
              : 'text-slate-800 hover:bg-sky-200'
          }`}
        >
          <span className="text-xs">◆</span>
          <span>전체메뉴</span>
        </button>
      </div>

      {/* Main Categories */}
      <div className="flex-1 px-2 flex flex-col gap-1 pb-4">
        {mainMenus.map((menu) => {
          const isActive = currentTab === menu.id;
          return (
            <button
              key={menu.id}
              id={`sidebar-${menu.id}`}
              onClick={() => onTabChange(menu.id)}
              className={`w-full flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded cursor-pointer transition-all border border-transparent ${
                isActive
                  ? 'bg-sky-400 text-white shadow-sm border-sky-500 font-bold'
                  : 'text-slate-700 hover:bg-sky-200 hover:text-slate-900'
              }`}
            >
              <span className="text-[10px] text-sky-600 active:text-white">▼</span>
              <span>{menu.label}</span>
            </button>
          );
        })}

        {/* ETC - Submenus Trigger */}
        <div className="mt-1 border-t border-sky-200 pt-1">
          <button
            id="sidebar-etc-trigger"
            onClick={() => onTabChange('오답관리')} // Default to first submenu
            className={`w-full flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded cursor-pointer transition-all ${
              isOtherActive
                ? 'bg-sky-300 text-sky-900 font-bold border border-sky-400 shadow-xs'
                : 'text-slate-700 hover:bg-sky-200'
            }`}
          >
            <span className="text-[10px] text-sky-700">▼</span>
            <span>기타 (고급업무)</span>
          </button>

          {/* Submenus List */}
          <div className="ml-3 mt-1 pl-1 border-l-2 border-sky-200 flex flex-col gap-0.5">
            {subMenus.map((sub) => {
              const isActive = currentTab === sub.id;
              return (
                <button
                  key={sub.id}
                  id={`sidebar-sub-${sub.id}`}
                  onClick={() => onTabChange(sub.id)}
                  className={`w-full flex items-center gap-1.5 px-2 py-1 text-[11px] font-medium rounded cursor-pointer transition-all ${
                    isActive
                      ? 'bg-sky-500 text-white font-semibold shadow-xs'
                      : 'text-slate-600 hover:bg-sky-100 hover:text-slate-900'
                  }`}
                >
                  <ChevronRight className="w-2.5 h-2.5 opacity-60" />
                  <span>{sub.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer System Version */}
      <div className="p-2 border-t border-sky-200 text-center bg-sky-100 bg-opacity-50">
        <div className="text-[9px] text-slate-500 font-mono">
          System v4.12
        </div>
        <div className="text-[9px] text-slate-400 font-mono mt-0.5">
          Local: 2026-05-28
        </div>
      </div>
    </div>
  );
}
