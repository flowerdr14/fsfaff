/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Menu, ClipboardList, Wallet, BookOpen, 
  Users, Layers, Printer, LogOut, LayoutGrid 
} from 'lucide-react';

interface HeaderTabProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
  onQuickAction: (action: string) => void;
}

export default function HeaderTab({ currentTab, onTabChange, onQuickAction }: HeaderTabProps) {
  const tabs = [
    { id: '전체메뉴', label: '전체메뉴' },
    { id: '수납관리', label: '수납관리' },
    { id: '원생관리', label: '원생관리' },
    { id: '상담관리', label: '상담관리' },
    { id: '출결관리', label: '출결관리' },
    { id: '퇴원생관리', label: '퇴원생관리' },
    { id: '학생관리현황', label: '학생관리현황' },
    { id: '시간표관리', label: '시간표관리' },
    { id: '교재관리', label: '교재관리' },
    { id: '차량관리', label: '차량관리' },
    { id: '기타', label: '기타' }
  ];

  const quickButtons = [
    { id: '전체메뉴', label: '전체메뉴', icon: Menu, color: 'text-indigo-600' },
    { id: '전체처리', label: '전체처리', icon: ClipboardList, color: 'text-emerald-600' },
    { id: '수입지출', label: '수입지출', icon: Wallet, color: 'text-amber-500' },
    { id: '학적부', label: '학적부', icon: BookOpen, color: 'text-blue-600' },
    { id: '전체현황', label: '전체현황', icon: Users, color: 'text-teal-600' },
    { id: '단체전반', label: '단체전반', icon: Layers, color: 'text-rose-500' },
    { id: '각종인쇄', label: '각종인쇄', icon: Printer, color: 'text-slate-600' },
    { id: '종료', label: '종료', icon: LogOut, color: 'text-red-500' }
  ];

  return (
    <div className="w-full flex flex-col select-none border-b border-sky-200">
      {/* Top Gradient Menu Tab Bar */}
      <div className="w-full bg-gradient-to-r from-sky-400 via-sky-300 to-sky-100 flex flex-wrap gap-1 px-4 py-1 border-b border-sky-400 items-center shadow-inner">
        {tabs.slice(1).map((tab) => {
          const isActive = currentTab === tab.id || (tab.id === '기타' && ['오답관리', '학생맞춤수업', '미납자관리', '보충수업일정', '일정관리'].includes(currentTab));
          return (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              onClick={() => onTabChange(tab.id)}
              className={`px-3 py-1 text-sm font-semibold tracking-wide transition-all rounded-t-md cursor-pointer ${
                isActive 
                  ? 'bg-sky-500 text-white shadow-md border-t border-x border-sky-600 translate-y-[2px]' 
                  : 'text-slate-800 hover:bg-sky-200 hover:text-slate-900 border-b-2 border-transparent'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Button toolbar */}
      <div className="w-full bg-slate-100 px-4 py-2 flex flex-col sm:flex-row gap-2 sm:items-center justify-between border-b border-slate-300 shadow-sm">
        <div className="flex flex-wrap gap-2 items-center">
          {quickButtons.map((btn) => {
            const Icon = btn.icon;
            return (
              <button
                key={btn.id}
                id={`quick-btn-${btn.id}`}
                onClick={() => {
                  if (btn.id === '전체메뉴') {
                    onTabChange('전체메뉴');
                  } else if (btn.id === '종료') {
                    if (confirm('학원 관리 프로그램을 종료하시겠습니까?')) {
                      alert('프로그램을 안정적으로 종료하였습니다! (데모 모드)');
                    }
                  } else {
                    onQuickAction(btn.id);
                  }
                }}
                className="flex items-center gap-1.5 px-3 py-1 bg-white hover:bg-slate-50 border border-slate-300 rounded shadow-xs text-xs font-semibold text-slate-800 active:scale-95 cursor-pointer transition-all hover:border-slate-400"
              >
                <div className="p-0.5 bg-slate-50 rounded border border-slate-100">
                  <Icon className={`w-3.5 h-3.5 ${btn.color}`} />
                </div>
                <span>{btn.label}</span>
              </button>
            );
          })}
        </div>

        {/* Real-time auto-saving active badge */}
        <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 text-emerald-800 border border-emerald-250 rounded font-semibold text-[11px] select-none shadow-3xs self-start sm:self-auto animate-pulse">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 block animate-ping"></span>
          <span>● 실시간 자동 저장 활성화</span>
        </div>
      </div>
    </div>
  );
}
