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
}

export default function MainDashboard({ onNavigate, onOpenConfig, onOpenMemo }: MainDashboardProps) {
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
      id: '각종인쇄', 
      label: '각종인쇄', 
      icon: Printer, 
      bgColor: 'bg-amber-500', 
      textColor: 'text-white',
      shadowColor: 'shadow-amber-100',
      action: 'print'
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
      {/* Dynamic Title Card */}
      <div className="max-w-4xl mx-auto w-full mb-8 mt-4 bg-white bg-opacity-70 backdrop-blur-md rounded-xl p-6 border border-sky-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-2">
            <span className="w-2.5 h-6 bg-sky-500 rounded-xs inline-block"></span>
            중심업무 통합 학원 관리 솔루션
          </h1>
          <p className="text-slate-500 text-xs mt-1 font-medium">
            전체 수납, 출결, 원생 상담, 퇴원 정보, 교재 및 셔틀버스 운행 데이터를 중앙에서 안전하게 실시간 관리합니다.
          </p>
        </div>
        <div className="flex gap-2">
          <div className="px-3 py-1.5 bg-sky-100 rounded-md text-sky-800 border border-sky-200 text-xs font-bold font-mono">
            STATUS: ACTIVE
          </div>
          <div className="px-3 py-1.5 bg-slate-100 rounded-md text-slate-700 border border-slate-200 text-xs font-bold font-mono">
            SYS: 2026-05-28
          </div>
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
                } else if (card.action === 'print') {
                  alert('현 리스트 인쇄 미리보기가 생성되었습니다. 프린터를 검색 중입니다...');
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
              <span className="text-[10px] text-slate-400 mt-1 uppercase font-mono">
                Click to open
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
