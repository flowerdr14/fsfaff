/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Users, AlertCircle, UserCheck, Edit3, 
  Settings, BarChart3, Printer, Bus 
} from 'lucide-react';

interface MainDashboardProps {
  onNavigate: (tab: string) => void;
  onOpenConfig: () => void;
  onOpenMemo: () => void;
  appMemo: string;
}

export default function MainDashboard({ onNavigate, onOpenConfig, onOpenMemo, appMemo }: MainDashboardProps) {
  const cards = [
    { 
      id: '출결관리', 
      label: '전체처리', 
      icon: Users, 
      bgColor: 'bg-teal-500', 
      textColor: 'text-white',
      shadowColor: 'shadow-teal-100'
    },
    { 
      id: '미납자관리', 
      label: '미납자관리', 
      icon: AlertCircle, 
      bgColor: 'bg-rose-500', 
      textColor: 'text-white',
      shadowColor: 'shadow-rose-100'
    },
    { 
      id: '직원관리', 
      label: '직원관리', 
      icon: UserCheck, 
      bgColor: 'bg-sky-500', 
      textColor: 'text-white',
      shadowColor: 'shadow-sky-100',
      action: 'staff'
    },
    { 
      id: '메모작성', 
      label: '메모작성', 
      icon: Edit3, 
      bgColor: 'bg-emerald-500', 
      textColor: 'text-white',
      shadowColor: 'shadow-emerald-100',
      action: 'memo'
    },
    { 
      id: '설정변경', 
      label: '설정변경', 
      icon: Settings, 
      bgColor: 'bg-indigo-500', 
      textColor: 'text-white',
      shadowColor: 'shadow-indigo-100',
      action: 'setting'
    },
    { 
      id: '학생관리현황', 
      label: '전체통계', 
      icon: BarChart3, 
      bgColor: 'bg-purple-500', 
      textColor: 'text-white',
      shadowColor: 'shadow-purple-100'
    },
    { 
      id: '차량관리', 
      label: '차량관리', 
      icon: Bus, 
      bgColor: 'bg-orange-500', 
      textColor: 'text-white',
      shadowColor: 'shadow-orange-100'
    }
  ];

  return (
    <div className="w-full h-full flex flex-col bg-gradient-to-br from-sky-50 via-sky-100 to-white p-8 overflow-y-auto select-none">
      {/* Yellow Sticky-Note Memo Card Widget replacing Image 1 Banner */}
      <div className="max-w-4xl mx-auto w-full mb-8 mt-4 bg-amber-50 border border-amber-300 rounded-xl p-5 shadow-md flex flex-col gap-3 relative font-sans animate-fade-in">
        <div className="flex items-center justify-between border-b border-amber-200 pb-2">
          <div className="flex items-center gap-2 text-amber-800 font-bold">
            <span className="text-base">📌</span>
            <span className="text-sm tracking-tight font-extrabold text-amber-900">학원 종합 공지 / 실시간 인계 메모판</span>
          </div>
          <button
            onClick={onOpenMemo}
            className="flex items-center gap-1 px-3 py-1 bg-white hover:bg-amber-100 border border-amber-300 rounded text-[11px] font-bold text-amber-850 active:scale-95 cursor-pointer transition-all shadow-3xs"
          >
            <span>✏️ 메모장 편집하기</span>
          </button>
        </div>
        
        <div className="text-slate-850 text-xs leading-relaxed font-semibold font-mono whitespace-pre-wrap bg-white bg-opacity-70 p-4 rounded border border-amber-200 shadow-inner min-h-[5rem]">
          {appMemo || "★ 등록된 전사 인계 메모가 없습니다. '메모장 편집하기'를 눌러 메모를 보완해 보세요."}
        </div>
      </div>

      {/* Main Grid View */}
      <div className="max-w-4xl mx-auto w-full grid grid-cols-2 sm:grid-cols-4 gap-6 px-2 pb-12">
        {cards.map((card) => {
          return (
            <button
              key={card.id}
              id={`dashboard-card-${card.id}`}
              onClick={() => {
                if (card.action === 'setting') {
                  onOpenConfig();
                } else if (card.action === 'memo') {
                  onOpenMemo();
                } else if (card.action === 'staff') {
                  alert('직원(강사) 관리 패널: 데모 데이터가 로드되었습니다. 강사 총 4명 재직 중.');
                } else {
                  onNavigate(card.id);
                }
              }}
              className="flex flex-col items-center justify-center p-6 bg-white hover:bg-sky-50 rounded-xl border border-slate-200 hover:border-sky-300 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all cursor-pointer group"
            >
              <div className={`w-16 h-16 rounded-2xl ${card.bgColor} ${card.textColor} flex items-center justify-center shadow-lg ${card.shadowColor} group-hover:scale-105 transition-transform mb-4`}>
                <card.icon className="w-8 h-8" />
              </div>
              <span className="text-sm font-bold text-slate-800 tracking-wide font-sans group-hover:text-sky-600 transition-colors">
                {card.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
