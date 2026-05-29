/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Search, Plus, Printer, Edit, Trash2, Calendar, 
  ChevronLeft, ChevronRight, CheckCircle2, XCircle, Clock, Check, Save 
} from 'lucide-react';
import { 
  initialStudents, initialConsultations, initialDischargeRecords, 
  initialTimeTable, initialShuttleVehicles, initialErrorNoteWeek, 
  initialCustomClassPlans 
} from './data';
import { Student, Consultation, DischargeRecord, TimeTableSlot, ShuttleVehicle, ErrorNoteWeek, CustomClassPlan } from './types';
import HeaderTab from './components/HeaderTab';
import Sidebar from './components/Sidebar';
import MainDashboard from './components/MainDashboard';
import StudentRegisterModal from './components/StudentRegisterModal';
import DischargeRegisterModal from './components/DischargeRegisterModal';

export default function App() {
  // Navigation State
  const [currentTab, setCurrentTab] = useState<string>('전체메뉴');

  // Core Academics Data Stores
  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('ac_students');
    return saved ? JSON.parse(saved) : initialStudents;
  });

  const [consults, setConsults] = useState<Consultation[]>(() => {
    const saved = localStorage.getItem('ac_consults');
    return saved ? JSON.parse(saved) : initialConsultations;
  });

  const [discharges, setDischarges] = useState<DischargeRecord[]>(() => {
    const saved = localStorage.getItem('ac_discharges');
    return saved ? JSON.parse(saved) : initialDischargeRecords;
  });

  const [timetables, setTimetables] = useState<TimeTableSlot[]>(() => {
    const saved = localStorage.getItem('ac_timetable');
    return saved ? JSON.parse(saved) : initialTimeTable;
  });

  const [shuttles, setShuttles] = useState<ShuttleVehicle[]>(() => {
    const saved = localStorage.getItem('ac_shuttles');
    return saved ? JSON.parse(saved) : initialShuttleVehicles;
  });

  const [errorNotes, setErrorNotes] = useState<ErrorNoteWeek[]>(() => {
    const saved = localStorage.getItem('ac_errornotes');
    return saved ? JSON.parse(saved) : initialErrorNoteWeek;
  });

  const [customPlans, setCustomPlans] = useState<CustomClassPlan[]>(() => {
    const saved = localStorage.getItem('ac_customplans');
    return saved ? JSON.parse(saved) : initialCustomClassPlans;
  });

  // Local Storage Sync
  useEffect(() => {
    localStorage.setItem('ac_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('ac_consults', JSON.stringify(consults));
  }, [consults]);

  useEffect(() => {
    localStorage.setItem('ac_discharges', JSON.stringify(discharges));
  }, [discharges]);

  useEffect(() => {
    localStorage.setItem('ac_timetable', JSON.stringify(timetables));
  }, [timetables]);

  useEffect(() => {
    localStorage.setItem('ac_shuttles', JSON.stringify(shuttles));
  }, [shuttles]);

  useEffect(() => {
    localStorage.setItem('ac_errornotes', JSON.stringify(errorNotes));
  }, [errorNotes]);

  useEffect(() => {
    localStorage.setItem('ac_customplans', JSON.stringify(customPlans));
  }, [customPlans]);

  // Main Memo Pad state
  const [appMemo, setAppMemo] = useState<string>(() => {
    return localStorage.getItem('ac_appmemo') || '★ 금학기 전체 교재 수령 확인 완료 요망\n★ 신입 원생 1호차 임시 증차 수동 배차 체크하기';
  });

  const [tempMemo, setTempMemo] = useState<string>('');

  const handleOpenMemo = () => {
    setTempMemo(appMemo);
    setIsMemoOpen(true);
  };

  const handleSaveAppMemo = () => {
    setAppMemo(tempMemo);
    localStorage.setItem('ac_appmemo', tempMemo);
    alert('시스템 메모가 저장되었습니다.');
    setIsMemoOpen(false);
  };

  // Modal Control States
  const [isStudentModalOpen, setIsStudentModalOpen] = useState(false);
  const [isStudentReadOnly, setIsStudentReadOnly] = useState(false);
  const [isTerminated, setIsTerminated] = useState(false);
  const [isDischargeModalOpen, setIsDischargeModalOpen] = useState(false);
  const [isMemoOpen, setIsMemoOpen] = useState(false);
  const [isConfigOpen, setIsConfigOpen] = useState(false);

  // Editing Entity Trackers
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [editingDischarge, setEditingDischarge] = useState<DischargeRecord | null>(null);

  // Searching / Filtering states
  const [searchQuery, setSearchQuery] = useState('');
  const [orderFilter, setOrderFilter] = useState<'all' | 'newest' | 'date' | 'class'>('all');
  const [activeSubTab, setActiveSubTab] = useState<'info' | 'attendance' | 'pay' | 'grade' | 'consult' | 'memo'>('info');

  // Selected vehicle for Shuttle View
  const [selectedShuttleId, setSelectedShuttleId] = useState<'1호차' | '2호차'>('1호차');

  // Customized State for specific drop-downs
  const [selectedStudentForCustom, setSelectedStudentForCustom] = useState<string>('');
  const [selectedTimeRangeForError, setSelectedTimeRangeForError] = useState<string>('3:55-4:45');
  const [activeStudentInDashboard, setActiveStudentInDashboard] = useState<string>(students[0]?.id || '');

  // Quick toolbar action
  const handleQuickAction = (actionId: string) => {
    if (actionId === '전체처리') {
      alert('일괄 수납 완납 처리 혹은 출결 완결 일회성 퀵액션이 비동기 활성화되었습니다.');
    } else if (actionId === '수입지출') {
      alert('수입지출 회계 장부: 완납 총액 ' + students.reduce((acc, current) => acc + current.paidAmount, 0).toLocaleString() + '원, 미납 총액 ' + students.reduce((acc, current) => acc + current.unpaidAmount, 0).toLocaleString() + '원이 집계되었습니다.');
    } else if (actionId === '학적부') {
      setCurrentTab('원생관리');
    } else if (actionId === '전체현황') {
      setCurrentTab('학생관리현황');
    } else if (actionId === '단체전반') {
      alert('모든 단체 수강반 학적 자동 전환 배치가 성공적으로 처리되었습니다.');
    } else if (actionId === '각종인쇄') {
      window.print();
    } else if (actionId === '종료') {
      setIsTerminated(true);
    }
  };

  // Save/Edit Student Handler
  const handleSaveStudent = (studentData: Omit<Student, 'id' | 'attendanceRate'>) => {
    if (studentData.status === '퇴원') {
      const newDis: DischargeRecord = {
        id: `dis-${Date.now()}`,
        studentName: studentData.name,
        age: studentData.age,
        gradeClass: studentData.gradeClass,
        fatherName: studentData.fatherName,
        motherName: studentData.motherName,
        phoneStudent: studentData.phoneStudent,
        phoneParent: studentData.phoneParent,
        reasonSummary: studentData.notes ? (studentData.notes.length > 30 ? studentData.notes.substring(0, 30) + '...' : studentData.notes) : '원생인적수정 시 퇴원처리 완료',
        registrationDate: studentData.registrationDate,
        dischargeDate: new Date().toISOString().split('T')[0],
        reasonDetail: studentData.notes || '인적 인계 상태 수정 과정에서 퇴원 처리되었습니다.',
        status: '퇴원'
      };

      if (editingStudent) {
        setStudents(prev => prev.filter(s => s.id !== editingStudent.id));
      }
      setDischarges(prev => [newDis, ...prev]);
      setCurrentTab('퇴원생관리');
      alert(`${studentData.name} 학생의 상태가 '퇴원'으로 정상 변경되어 [퇴원생관리]로 이동 보존조치되었습니다.`);
    } else {
      if (editingStudent) {
        setStudents(prev => prev.map(s => s.id === editingStudent.id ? { ...s, ...studentData } : s));
        alert(`${studentData.name} 학생의 정보가 정상적으로 수정되었습니다.`);
      } else {
        const newSt: Student = {
          ...studentData,
          id: `st-${Date.now()}`,
          attendanceRate: 100
        };
        setStudents(prev => [...prev, newSt]);
        alert(`${studentData.name} 학생이 새로 등록되었습니다.`);
      }
    }
    setIsStudentModalOpen(false);
    setEditingStudent(null);
  };

  const handleDeleteStudent = (id: string, name: string) => {
    if (confirm(`진짜로 ${name} 학생을 학적에서 완전히 삭제하시겠습니까?`)) {
      setStudents(prev => prev.filter(s => s.id !== id));
      alert('학적이 영구 삭제되었습니다.');
    }
  };

  // Save/Edit Discharge Handler
  const handleSaveDischarge = (dischargeData: Omit<DischargeRecord, 'id'>) => {
    if (editingDischarge) {
      setDischarges(prev => prev.map(d => d.id === editingDischarge.id ? { ...d, ...dischargeData } : d));
      alert(`${dischargeData.studentName} 퇴원생 기록이 정상적으로 수정되었습니다.`);
    } else {
      const newDis: DischargeRecord = {
        ...dischargeData,
        id: `dis-${Date.now()}`
      };
      setDischarges(prev => [...prev, newDis]);
      alert(`${dischargeData.studentName} 퇴원생이 신규 등록 처리되었습니다.`);
    }
    setIsDischargeModalOpen(false);
    setEditingDischarge(null);
  };

  const handleDeleteDischarge = (id: string) => {
    if (confirm('퇴원 현황 기록을 삭제하시겠습니까?')) {
      setDischarges(prev => prev.filter(d => d.id !== id));
    }
  };

  // Quick Attendance Checker in Attendance Tab
  const handleModifyAttendance = (studentName: string, status: '출석' | '결석' | '지각' | '조퇴') => {
    alert(`${studentName} 학생이 [${status}] 상태로 변경 업데이트 되었습니다.`);
    setStudents(prev => prev.map(st => {
      if (st.name === studentName) {
        let currentRate = st.attendanceRate;
        if (status === '출석') currentRate = Math.min(100, currentRate + 2);
        if (status === '결석') currentRate = Math.max(0, currentRate - 5);
        return { ...st, attendanceRate: currentRate };
      }
      return st;
    }));
  };

  const filteredStudents = students.filter(s => 
    s.name.includes(searchQuery) || 
    s.gradeClass.includes(searchQuery) ||
    s.schoolName.includes(searchQuery)
  );

  const selectedDashboardStudent = students.find(s => s.id === activeStudentInDashboard) || students[0];

  if (isTerminated) {
    return (
      <div className="w-full h-screen bg-slate-900 flex items-center justify-center p-6 text-white font-mono select-none">
        <div className="max-w-md w-full bg-slate-950 border border-slate-800 rounded-lg p-8 shadow-2xl flex flex-col items-center text-center gap-6 animate-fade-in animate-duration-300">
          <div className="w-16 h-16 rounded-full bg-rose-950/50 border border-rose-500/30 flex items-center justify-center text-rose-500 text-3xl font-bold animate-pulse">
            ✕
          </div>
          <div className="flex flex-col gap-2">
            <h1 className="text-xl font-bold tracking-tight text-slate-100">프로그램이 완전히 종료되었습니다</h1>
            <p className="text-xs text-slate-400">데이터와 로컬 장적 백업이 안전하게 동기화되었습니다.</p>
          </div>
          <div className="w-full h-[1px] bg-slate-800"></div>
          <div className="flex flex-col gap-1.5 text-left text-slate-500 text-[11px] w-full bg-slate-900 border border-slate-950 rounded p-3 font-mono">
            <div>&gt; backup_status: SUCCESS (local_storage synced)</div>
            <div>&gt; session_status: CLOSED</div>
            <div>&gt; applet_engine: STANDBY</div>
          </div>
          <button 
            onClick={() => window.location.reload()}
            className="w-full py-2 border border-sky-500 hover:bg-sky-500/10 text-sky-400 hover:text-sky-300 font-bold text-xs rounded transition-all cursor-pointer active:scale-[0.98]"
          >
            프로그램 다시 시작 (새로고침)
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-screen flex flex-col bg-slate-50 font-sans overflow-hidden select-none text-slate-800">
      {/* Top Main Navigation & Tabs */}
      <HeaderTab 
        currentTab={currentTab} 
        onTabChange={setCurrentTab} 
        onQuickAction={handleQuickAction} 
      />

      {/* Main Container: Sidebar + Working Pane */}
      <div className="flex-1 flex overflow-hidden">
        <Sidebar 
          currentTab={currentTab} 
          onTabChange={setCurrentTab} 
        />

        {/* Working Space */}
        <div className="flex-1 flex flex-col overflow-y-auto bg-white relative">
          
          {/* Main Dashboard / 전체메뉴 */}
          {currentTab === '전체메뉴' && (
            <MainDashboard 
              onNavigate={setCurrentTab}
              onOpenConfig={() => setIsConfigOpen(true)}
              onOpenMemo={handleOpenMemo}
              appMemo={appMemo}
            />
          )}

          {/* 수납관리 */}
          {currentTab === '수납관리' && (
            <div className="p-6 flex flex-col gap-4 animate-fade-in">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b pb-4 gap-4">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-850 flex items-center gap-2">
                    <span className="w-1.5 h-5 bg-sky-500 rounded-xs"></span>
                    수납관리 통장부
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">매월 학생별 수강완납 및 미납잔액 세무 회계 상태를 상세 관리합니다.</p>
                </div>
                <div className="relative w-full md:w-64">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <Search className="w-4 h-4 text-slate-400" />
                  </span>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-slate-100 hover:bg-slate-200 focus:bg-white border border-slate-300 rounded px-3 py-1.5 pl-9 text-xs outline-sky-400 font-medium transition-colors"
                    placeholder="성명, 반으로 검색..."
                  />
                </div>
              </div>

              {/* Summary Stats cards */}
              <div className="grid grid-cols-4 gap-4 mb-2">
                <div className="bg-slate-50 border border-slate-200 rounded p-3 text-center">
                  <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wide">총 학생 수</div>
                  <div className="text-lg font-black text-slate-800 font-mono mt-0.5">{students.length}명</div>
                </div>
                <div className="bg-emerald-50 border border-emerald-100 rounded p-3 text-center">
                  <div className="text-[10px] text-emerald-600 font-bold uppercase tracking-wide">완납 회원</div>
                  <div className="text-lg font-black text-emerald-700 font-mono mt-0.5">
                    {students.filter(s => s.paymentStatus === '완납').length}명
                  </div>
                </div>
                <div className="bg-rose-50 border border-rose-100 rounded p-3 text-center">
                  <div className="text-[10px] text-rose-600 font-bold uppercase tracking-wide">미납 원생</div>
                  <div className="text-lg font-black text-rose-700 font-mono mt-0.5">
                    {students.filter(s => s.paymentStatus === '미납').length}명
                  </div>
                </div>
                <div className="bg-sky-50 border border-sky-200 rounded p-3 text-center animate-pulse">
                  <div className="text-[10px] text-sky-700 font-bold uppercase tracking-wide">미납 총잔액</div>
                  <div className="text-lg font-black text-sky-800 font-mono mt-0.5">
                    {students.reduce((acc, cur) => acc + cur.unpaidAmount, 0).toLocaleString()}원
                  </div>
                </div>
              </div>

              {/* Table matches layout of Image 2 */}
              <div className="border border-slate-300 rounded overflow-hidden shadow-xs">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-sky-200 border-b border-sky-300 text-slate-800 font-bold select-none">
                      <th className="px-4 py-2 border-r border-sky-300 text-center w-12">No.</th>
                      <th className="px-4 py-2 border-r border-sky-300">성 명</th>
                      <th className="px-4 py-2 border-r border-sky-300">반</th>
                      <th className="px-4 py-2 border-r border-sky-300 text-center w-16">나 이</th>
                      <th className="px-4 py-2 border-r border-sky-300 text-right w-28">수납금액</th>
                      <th className="px-4 py-2 border-r border-sky-300 text-right w-28 text-rose-700">미납금액</th>
                      <th className="px-4 py-2">비고</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredStudents.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="text-center py-8 text-slate-400 font-medium bg-slate-50">
                          검색 조건에 맞는 수납 데이터가 없습니다.
                        </td>
                      </tr>
                    ) : (
                      filteredStudents.map((st, index) => (
                        <tr 
                          key={st.id} 
                          className="hover:bg-sky-50 border-b border-slate-200 divide-x divide-slate-200 odd:bg-slate-50 bg-white"
                        >
                          <td className="px-4 py-2.5 text-center font-mono font-semibold text-slate-500">{index + 1}</td>
                          <td className="px-4 py-2.5 font-bold text-slate-800">{st.name}</td>
                          <td className="px-4 py-2.5 font-medium text-slate-600">{st.gradeClass}</td>
                          <td className="px-4 py-2.5 text-center font-semibold text-slate-650">{st.age}세</td>
                          <td className="px-4 py-2.5 text-right font-black text-slate-800 font-mono">
                            {st.paidAmount.toLocaleString()}원
                          </td>
                          <td className={`px-4 py-2.5 text-right font-black font-mono ${st.unpaidAmount > 0 ? 'text-rose-600 bg-rose-50/50' : 'text-slate-400'}`}>
                            {st.unpaidAmount > 0 ? `${st.unpaidAmount.toLocaleString()}원` : '0원'}
                          </td>
                          <td className="px-2 py-1 bg-white focus-within:bg-sky-50 transition-colors">
                            <input
                              type="text"
                              value={st.unpaidReason || ''}
                              onChange={(e) => {
                                const val = e.target.value;
                                setStudents(prev => prev.map(s => s.id === st.id ? { ...s, unpaidReason: val } : s));
                              }}
                              className="w-full bg-transparent hover:bg-slate-55 focus:bg-white border border-transparent focus:border-sky-300 rounded px-2.5 py-1 text-slate-850 font-bold text-xs outline-none transition-all"
                              placeholder="수납 비고 메모..."
                            />
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 원생관리 */}
          {currentTab === '원생관리' && (
            <div className="p-6 flex flex-col gap-4 animate-fade-in">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b pb-4 gap-4">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-850 flex items-center gap-2">
                    <span className="w-1.5 h-5 bg-sky-500 rounded-xs"></span>
                    원생 인적 장적 관리
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">신규 학생을 배정 등록하고 전반적인 등급 심사, 성비 및 원우 목록을 제어합니다.</p>
                </div>
                <div className="flex gap-2 w-full md:w-auto">
                  <div className="relative w-full md:w-64">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                      <Search className="w-4 h-4 text-slate-400" />
                    </span>
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded px-3 py-1.5 pl-9 text-xs outline-sky-400 font-medium"
                      placeholder="성명, 수강반명으로 원생 검색..."
                    />
                  </div>
                  <button
                    id="add-student-btn"
                    onClick={() => {
                      setEditingStudent(null);
                      setIsStudentReadOnly(false);
                      setIsStudentModalOpen(true);
                    }}
                    className="flex items-center gap-1.5 px-4 py-1.5 bg-sky-500 hover:bg-sky-600 font-bold border border-sky-600 text-white text-xs rounded transition-all cursor-pointer whitespace-nowrap shadow-xs active:scale-95"
                  >
                    <Plus className="w-4 h-4" />
                    <span>등 록</span>
                  </button>
                </div>
              </div>

              {/* Table matches design of Image 3 */}
              <div className="border border-slate-300 rounded overflow-hidden shadow-xs">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-sky-200 border-b border-sky-300 text-slate-800 font-bold select-none">
                      <th className="px-4 py-2 border-r border-sky-300 text-center w-12">No.</th>
                      <th className="px-4 py-2 border-r border-sky-300">성 명</th>
                      <th className="px-4 py-2 border-r border-sky-300">반</th>
                      <th className="px-4 py-2 border-r border-sky-300 text-center w-16">나 이</th>
                      <th className="px-4 py-2 border-r border-sky-300 text-center w-40">등급 (A, B, C 순)</th>
                      <th className="px-4 py-2">비고 (수정 / 삭제)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredStudents.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="text-center py-8 text-slate-400 font-medium bg-slate-50">
                          현재 학적에 등록된 원생이 존재하지 않습니다.
                        </td>
                      </tr>
                    ) : (
                      filteredStudents.map((st, index) => (
                        <tr 
                          key={st.id} 
                          onDoubleClick={() => {
                            setEditingStudent(st);
                            setIsStudentReadOnly(true);
                            setIsStudentModalOpen(true);
                          }}
                          className="hover:bg-sky-50 border-b border-slate-200 divide-x divide-slate-200 odd:bg-slate-50 bg-white cursor-pointer select-none transition-colors"
                          title="학생 더블클릭 -> 상세 정보 열람"
                        >
                          <td className="px-4 py-2.5 text-center font-mono font-semibold text-slate-500">{index + 1}</td>
                          <td className="px-4 py-2.5 font-bold text-slate-800">{st.name}</td>
                          <td className="px-4 py-2.5 font-medium text-slate-600">{st.gradeClass}</td>
                          <td className="px-4 py-2.5 text-center font-semibold text-slate-650">{st.age}세</td>
                          <td className="px-4 py-2.5 text-center">
                            <span className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] ${
                              st.level === 'A' 
                                ? 'bg-indigo-100 text-indigo-700 border border-indigo-200' 
                                : st.level === 'B'
                                ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                                : 'bg-amber-100 text-amber-700 border border-amber-200'
                            }`}>
                              {st.level ? `${st.level} 등급` : '등급 미정'}
                            </span>
                          </td>
                          <td className="px-4 py-2.5">
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => {
                                  setEditingStudent(st);
                                  setIsStudentReadOnly(false);
                                  setIsStudentModalOpen(true);
                                }}
                                className="flex items-center gap-1 px-2 py-0.5 border border-slate-300 rounded bg-white hover:bg-slate-50 text-slate-700 cursor-pointer text-[11px]"
                              >
                                <Edit className="w-3 h-3 text-sky-500" />
                                <span>인적수정</span>
                              </button>
                              <button
                                onClick={() => handleDeleteStudent(st.id, st.name)}
                                className="flex items-center gap-1 px-2 py-0.5 border border-slate-300 rounded bg-white hover:bg-rose-50 text-rose-600 cursor-pointer text-[11px]"
                              >
                                <Trash2 className="w-3 h-3" />
                                <span>삭제</span>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 상담관리 */}
          {currentTab === '상담관리' && (
            <div className="p-6 flex flex-col gap-4 animate-fade-in">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b pb-4 gap-4">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-850 flex items-center gap-2">
                    <span className="w-1.5 h-5 bg-sky-500 rounded-xs"></span>
                    상담일지 및 학부모 피드백 관리
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">원생 및 상담희망 비등록생의 면담 이력을 일자순으로 안전하게 관리 보전합니다.</p>
                </div>
                <div className="relative w-full md:w-64">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <Search className="w-4 h-4 text-slate-400" />
                  </span>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded px-3 py-1.5 pl-9 text-xs outline-sky-400 font-medium"
                    placeholder="상담자 성명으로 검색..."
                  />
                </div>
              </div>

              {/* Order Filtering options (matches layout of Image 5) */}
              <div className="flex justify-between items-center bg-sky-50 p-3 rounded border border-sky-100 mb-1">
                <div className="flex items-center gap-4 text-xs font-semibold">
                  <span className="bg-white border px-3 py-1 text-slate-700 rounded shadow-xs">순서:</span>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-1.5 cursor-pointer text-slate-800">
                      <input
                        type="radio"
                        name="sort-option"
                        checked={orderFilter === 'all' || orderFilter === 'newest'}
                        onChange={() => setOrderFilter('newest')}
                        className="scale-110 accent-sky-500"
                      />
                      <span>최신순</span>
                    </label>
                    <label className="flex items-center gap-1.5 cursor-pointer text-slate-800">
                      <input
                        type="radio"
                        name="sort-option"
                        checked={orderFilter === 'date'}
                        onChange={() => setOrderFilter('date')}
                        className="scale-110 accent-sky-500"
                      />
                      <span>날짜순</span>
                    </label>
                    <label className="flex items-center gap-1.5 cursor-pointer text-slate-800">
                      <input
                        type="radio"
                        name="sort-option"
                        checked={orderFilter === 'class'}
                        onChange={() => setOrderFilter('class')}
                        className="scale-110 accent-sky-500"
                      />
                      <span>우리반</span>
                    </label>
                  </div>
                </div>

                <button
                  onClick={() => {
                    const name = prompt('상담을 진행한 신규 고객/원생의 이름을 기입해 주세요.');
                    if (name) {
                      const newCon: Consultation = {
                        id: `con-${Date.now()}`,
                        studentId: '',
                        consultDate: new Date().toISOString().split('T')[0],
                        studentName: name,
                        phone: '010-0000-0000',
                        age: 12,
                        zipCode: '13542',
                        status: '미등록',
                        notes: '신규 방문 상담 접수됨.'
                      };
                      setConsults(prev => [newCon, ...prev]);
                    }
                  }}
                  className="bg-sky-500 hover:bg-sky-600 border border-sky-600 text-white text-xs font-bold px-3 py-1 rounded cursor-pointer transition-all shadow-xs"
                >
                  새 상담 기록 추가
                </button>
              </div>

              {/* Table matches layout of Image 5 */}
              <div className="border border-slate-300 rounded overflow-hidden shadow-xs">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-sky-200 border-b border-sky-300 text-slate-800 font-bold select-none">
                      <th className="px-4 py-2 border-r border-sky-300 text-center w-12">No.</th>
                      <th className="px-4 py-2 border-r border-sky-300 w-28">상담일</th>
                      <th className="px-4 py-2 border-r border-sky-300">성명</th>
                      <th className="px-4 py-2 border-r border-sky-300">연락처</th>
                      <th className="px-4 py-2 border-r border-sky-300 text-center w-16">나이</th>
                      <th className="px-4 py-2 border-r border-sky-300 text-center w-24">우편번호</th>
                      <th className="px-4 py-2 border-r border-sky-300 text-center w-24">상태</th>
                      <th className="px-4 py-2">상담 핵심 내용 (클릭하여 수정)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {consults
                      .filter(c => c.studentName.includes(searchQuery))
                      .map((con, index) => (
                        <tr 
                          key={con.id} 
                          className="hover:bg-sky-50 border-b border-slate-200 divide-x divide-slate-200 odd:bg-slate-50 bg-white"
                        >
                          <td className="px-4 py-2.5 text-center font-mono font-semibold text-slate-500">{index + 1}</td>
                          <td className="px-4 py-2.5 font-bold font-mono text-slate-700">{con.consultDate}</td>
                          <td className="px-4 py-2.5 font-bold text-slate-800">{con.studentName}</td>
                          <td className="px-4 py-2.5 font-mono font-medium text-slate-600">{con.phone}</td>
                          <td className="px-4 py-2.5 text-center font-semibold text-slate-650">{con.age}세</td>
                          <td className="px-4 py-2.5 text-center font-mono text-slate-500">{con.zipCode}</td>
                          <td className="px-4 py-2.5 text-center">
                            <span 
                              onClick={() => {
                                setConsults(prev => prev.map(c => c.id === con.id ? { ...c, status: c.status === '등록' ? '미등록' : '등록' } : c));
                              }}
                              className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer transition-colors border ${
                                con.status === '등록' 
                                  ? 'bg-emerald-100 text-emerald-800 border-emerald-250 hover:bg-emerald-200' 
                                  : 'bg-rose-100 text-rose-800 border-rose-250 hover:bg-rose-200'
                              }`}
                            >
                              {con.status} ⇄
                            </span>
                          </td>
                          <td className="px-4 py-2.5 text-slate-600">
                            <input
                              type="text"
                              value={con.notes}
                              onChange={(e) => {
                                const val = e.target.value;
                                setConsults(prev => prev.map(c => c.id === con.id ? { ...c, notes: val } : c));
                              }}
                              className="w-full bg-transparent hover:bg-slate-100 focus:bg-white border-b border-transparent focus:border-sky-400 px-1 py-0.5 outline-none font-medium text-xs rounded transition-all"
                            />
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>

              {/* print button matches design of Image 5 */}
              <div className="flex justify-end mt-2">
                <button
                  onClick={() => {
                    alert('등록된 모든 학부모 심화 상담기록지(총 ' + consults.length + '건) 인쇄 출력이 대기열 및 영수 PDF로 생성 완료되었습니다.');
                  }}
                  className="flex items-center gap-1 bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 font-bold px-4 py-2 rounded text-xs cursor-pointer shadow-xs transition-colors"
                >
                  <Printer className="w-4 h-4 text-slate-500" />
                  <span>등록상담기록지 출력</span>
                </button>
              </div>
            </div>
          )}

          {/* 출결관리 */}
          {currentTab === '출결관리' && (
            <div className="p-6 flex flex-col gap-4 animate-fade-in">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b pb-4 gap-4">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-850 flex items-center gap-2">
                    <span className="w-1.5 h-5 bg-sky-500 rounded-xs"></span>
                    출결 종합 기록 관리
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">출결 상태를 일별/월별로 파악하고 대리 등하원 체크 및 오결석을 정정 보관합니다.</p>
                </div>
              </div>

              {/* Filter selections matches Image 6, 7, 8 */}
              <div className="flex flex-col gap-4 bg-sky-50 p-4 rounded border border-sky-100">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4 text-xs font-semibold">
                    <span className="bg-white border px-3 py-1 text-slate-700 rounded shadow-xs">출결 보기:</span>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="radio"
                          name="att-view"
                          checked={activeSubTab === 'info'}
                          onChange={() => setActiveSubTab('info')}
                          className="scale-110 accent-sky-500"
                        />
                        <span>학생 (일별 출석체크)</span>
                      </label>
                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="radio"
                          name="att-view"
                          checked={activeSubTab === 'attendance'}
                          onChange={() => setActiveSubTab('attendance')}
                          className="scale-110 accent-sky-500"
                        />
                        <span>학생 (월별 종합달력)</span>
                      </label>
                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="radio"
                          name="att-view"
                          checked={activeSubTab === 'pay'}
                          onChange={() => setActiveSubTab('pay')}
                          className="scale-110 accent-sky-500"
                        />
                        <span>학생 (주별 간이출석)</span>
                      </label>
                    </div>
                  </div>
                  
                  {activeSubTab === 'info' && (
                    <div className="text-xs text-indigo-700 bg-indigo-50 border border-indigo-150 px-3 py-1 font-semibold rounded-md flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>원우 이름을 클릭해서 출결을 변경해 보세요!</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Daily View: List matches Image 6 */}
              {activeSubTab === 'info' && (
                <div className="border border-slate-300 rounded overflow-hidden shadow-xs bg-white p-5 flex flex-col gap-6">
                  <div className="flex justify-between items-center bg-slate-100 p-3 rounded border border-slate-300">
                    <div className="font-bold text-slate-800 text-sm">
                      {new Date().toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' })} 출석부
                    </div>
                    <div className="text-xs text-slate-500 font-bold font-mono">
                      TIME OVERVIEW SYSTEM
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {students.map((st) => (
                      <div 
                        key={st.id} 
                        className="bg-slate-50 hover:bg-sky-50/50 p-4 rounded border border-slate-200 flex items-center justify-between transition-colors shadow-2xs"
                      >
                        <div>
                          <div className="font-bold text-slate-800 text-sm flex items-center gap-2">
                            <span>{st.name}</span>
                            <span className="text-[10px] text-slate-500 bg-slate-200 px-1.5 py-0.5 rounded font-normal">{st.gradeClass}</span>
                          </div>
                          <div className="text-[11px] text-slate-400 mt-1 font-medium font-mono">
                            출석률: {st.attendanceRate}% | 연락처: {st.phoneParent}
                          </div>
                        </div>
                        <div className="flex gap-1.5">
                          {(['출석', '지각', '결석', '조퇴'] as const).map((status) => {
                            const isAttended = (status === '출석' && st.attendanceRate >= 90) || 
                                               (status === '결석' && st.attendanceRate < 80) ||
                                               (status === '지각' && st.attendanceRate >= 80 && st.attendanceRate < 90);
                            return (
                              <button
                                key={status}
                                onClick={() => handleModifyAttendance(st.name, status)}
                                className={`px-2 py-1 rounded text-xs font-black cursor-pointer transition-all ${
                                  isAttended
                                    ? status === '출석' 
                                      ? 'bg-emerald-500 border border-emerald-600 text-white shadow-xs'
                                      : status === '결석'
                                      ? 'bg-rose-500 border border-rose-600 text-white shadow-xs'
                                      : 'bg-amber-500 border border-amber-600 text-white shadow-xs'
                                    : 'bg-white hover:bg-slate-100 border border-slate-300 text-slate-700'
                                }`}
                              >
                                {status}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Monthly Cumulative Calendar matches Image 7, 8 */}
              {(activeSubTab === 'attendance' || activeSubTab === 'pay') && (
                <div className="border border-slate-350 bg-white p-5 rounded-lg flex flex-col gap-4">
                  <div className="flex items-center justify-between border-b pb-3">
                    <h3 className="font-bold text-base text-slate-800">
                      2026년 5월 종합 학사 일정
                    </h3>
                    <div className="flex gap-2">
                      <button className="p-1 border hover:bg-slate-50 rounded" onClick={() => alert('이전 달 데이터가 없습니다.')}><ChevronLeft className="w-4 h-4" /></button>
                      <button className="px-3 py-1 border hover:bg-slate-50 rounded text-xs font-bold">오늘</button>
                      <button className="p-1 border hover:bg-slate-50 rounded" onClick={() => alert('다음 달 데이터가 없습니다.')}><ChevronRight className="w-4 h-4" /></button>
                    </div>
                  </div>

                  {/* Calendar Grid (matches Image 8 typography: Blue Saturday, Red Sunday) */}
                  <div className="w-full border border-slate-300 rounded overflow-hidden">
                    <div className="grid grid-cols-7 bg-slate-100 font-bold border-b border-slate-300 p-2.5 text-center text-xs select-none">
                      <span className="text-slate-800">월</span>
                      <span className="text-slate-800">화</span>
                      <span className="text-slate-800">수</span>
                      <span className="text-slate-800">목</span>
                      <span className="text-slate-800">금</span>
                      <span className="text-sky-600">토</span>
                      <span className="text-rose-600">일</span>
                    </div>

                    <div className="grid grid-cols-7 border-collapse divide-x divide-y divide-slate-200">
                      {/* Blank days before start of May 2026 (May 1st is Friday) */}
                      <div className="bg-slate-50 p-4 min-h-[70px]"></div>
                      <div className="bg-slate-50 p-4 min-h-[70px]"></div>
                      <div className="bg-slate-50 p-4 min-h-[70px]"></div>
                      <div className="bg-slate-50 p-4 min-h-[70px]"></div>
                      
                      {/* Days of May (1 to 31) */}
                      {Array.from({ length: 31 }).map((_, i) => {
                        const dayNum = i + 1;
                        // Friday start index was 4, so day 1 was Friday.
                        // Day is Saturday if (dayNum + 4) % 7 === 6 => dayNum % 7 === 2
                        // Day is Sunday if (dayNum + 4) % 7 === 0 => dayNum % 7 === 3
                        const isSaturday = (dayNum % 7 === 2);
                        const isSunday = (dayNum % 7 === 3);

                        // Sample events inside calendar cells
                        let event = '';
                        if (dayNum === 5) event = '어린이날';
                        if (dayNum === 15) event = '스승의날 수강조정';
                        if (dayNum === 25) event = '대비모의평가';

                        return (
                          <div 
                            key={dayNum} 
                            onClick={() => {
                              const notes = prompt(`5월 ${dayNum}일 학사 메모를 작성하세요:`, event);
                              if (notes !== null) {
                                alert(`'5월 ${dayNum}일': ${notes || '지정 없음'} 일정이 적용됨.`);
                              }
                            }}
                            className="p-2 min-h-[75px] hover:bg-sky-50 transition-colors flex flex-col gap-1 cursor-pointer bg-white"
                          >
                            <span className={`text-xs font-bold ${
                              isSaturday ? 'text-sky-600' : isSunday ? 'text-rose-600' : 'text-slate-700'
                            }`}>
                              {dayNum}
                            </span>
                            {event && (
                              <span className="text-[9px] font-semibold bg-sky-100 text-sky-850 px-1 py-0.5 rounded leading-tight block w-fit">
                                {event}
                              </span>
                            )}
                          </div>
                        );
                      })}
                      {/* Empty values to complete calendar row (7 columns for 5 rows) */}
                      {Array.from({ length: 2 }).map((_, idx) => (
                        <div key={idx} className="bg-slate-50 p-4 min-h-[70px]"></div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 퇴원생관리 */}
          {currentTab === '퇴원생관리' && (
            <div className="p-6 flex flex-col gap-4 animate-fade-in">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b pb-4 gap-4">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-850 flex items-center gap-2">
                    <span className="w-1.5 h-5 bg-red-500 rounded-xs"></span>
                    휴원 및 퇴원 대기생 현황지
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">휴정 혹은 유보된 회원들의 정보(사유, 종결 일정 등)를 밀착 모니터링하여 복귀 상담을 돕습니다.</p>
                </div>
                <div className="flex gap-2 w-full md:w-auto">
                  <div className="relative w-full md:w-64">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                      <Search className="w-4 h-4 text-slate-400" />
                    </span>
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded px-3 py-1.5 pl-9 text-xs outline-sky-400 font-medium"
                      placeholder="퇴원생 성명 기입..."
                    />
                  </div>
                  <button
                    onClick={() => {
                      setEditingDischarge(null);
                      setIsDischargeModalOpen(true);
                    }}
                    className="flex items-center gap-1.5 px-4 py-1.5 bg-red-500 hover:bg-red-650 font-bold border border-red-600 text-white text-xs rounded transition-all cursor-pointer whitespace-nowrap shadow-xs active:scale-95"
                  >
                    <Plus className="w-4 h-4" />
                    <span>등 록</span>
                  </button>
                </div>
              </div>

              {/* Table matches layout of Image 9 */}
              <div className="border border-slate-300 rounded overflow-hidden shadow-xs">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-red-100 border-b border-red-200 text-slate-800 font-bold select-none">
                      <th className="px-4 py-2 border-r border-red-200 text-center w-12">No.</th>
                      <th className="px-4 py-2 border-r border-red-200">성 명</th>
                      <th className="px-4 py-2 border-r border-red-200">반</th>
                      <th className="px-4 py-2 border-r border-red-200 text-center w-48">상태 (휴원 / 퇴원 / 예정)</th>
                      <th className="px-4 py-2">사유 및 기간 파악 (상세 수정 / 삭제)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {discharges
                      .filter(d => d.studentName.includes(searchQuery))
                      .map((dc, index) => (
                        <tr 
                          key={dc.id} 
                          className="hover:bg-red-50/50 border-b border-slate-200 divide-x divide-slate-200 odd:bg-slate-50 bg-white"
                        >
                          <td className="px-4 py-2.5 text-center font-mono font-semibold text-slate-500">{index + 1}</td>
                          <td className="px-4 py-2.5 font-bold text-slate-800">{dc.studentName}</td>
                          <td className="px-4 py-2.5 font-medium text-slate-600">{dc.gradeClass || '전체 복사'}</td>
                          <td className="px-4 py-2.5 text-center">
                            <span className={`px-2 py-0.5 rounded font-black text-[10px] border ${
                              dc.status === '휴원' 
                                ? 'bg-amber-100 text-amber-800 border-amber-250' 
                                : dc.status === '장기결석'
                                ? 'bg-rose-100 text-rose-800 border-rose-250'
                                : 'bg-red-100 text-red-800 border-red-250'
                            }`}>
                              {dc.status}
                            </span>
                          </td>
                          <td className="px-4 py-2.5">
                            <div className="flex items-center justify-between gap-4">
                              <span className="text-slate-500 leading-relaxed font-medium">
                                {dc.reasonSummary} (기간: {dc.registrationDate} ~ {dc.dischargeDate})
                              </span>
                              <div className="flex gap-1.5 flex-shrink-0">
                                <button
                                  onClick={() => {
                                    setEditingDischarge(dc);
                                    setIsDischargeModalOpen(true);
                                  }}
                                  className="px-2 py-0.5 border border-slate-300 rounded bg-white hover:bg-slate-50 text-[11px] font-bold text-slate-700 cursor-pointer"
                                >
                                  수정
                                </button>
                                <button
                                  onClick={() => handleDeleteDischarge(dc.id)}
                                  className="px-2 py-0.5 border border-slate-300 rounded bg-white hover:bg-rose-50 text-[11px] font-bold text-rose-600 cursor-pointer"
                                >
                                  삭제
                                </button>
                              </div>
                            </div>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 학생관리현황 */}
          {currentTab === '학생관리현황' && (
            <div className="p-6 flex flex-col gap-5 animate-fade-in">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b pb-4 gap-4">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-855 flex items-center gap-2">
                    <span className="w-1.5 h-5 bg-sky-500 rounded-xs"></span>
                    종합 학생 명적 대사 통계
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">상단 카드에서 메트릭을 파악하고 개별 학생의 출제, 수납, 성적, 상담기록 내역을 다각도로 조회합니다.</p>
                </div>
              </div>

              {/* KPI metrics matched to Image 11 */}
              <div className="grid grid-cols-2 md:grid-cols-7 gap-3">
                <div className="bg-slate-50 border border-slate-200 rounded p-3 text-center">
                  <div className="text-[10px] text-slate-500 font-bold tracking-wide">전체 학생 수</div>
                  <div className="text-base font-black text-slate-800 mt-1 font-mono">{students.length} 명</div>
                </div>
                <div className="bg-emerald-50 border border-emerald-100 rounded p-3 text-center">
                  <div className="text-[10px] text-emerald-600 font-bold tracking-wide">재원생</div>
                  <div className="text-base font-black text-emerald-700 mt-1 font-mono">
                    {students.filter(s => s.status === '재학중').length} 명
                  </div>
                </div>
                <div className="bg-amber-50 border border-amber-100 rounded p-3 text-center">
                  <div className="text-[10px] text-amber-600 font-bold tracking-wide">휴원생</div>
                  <div className="text-base font-black text-amber-700 mt-1 font-mono">
                    {students.filter(s => s.status === '휴학').length + discharges.filter(d => d.status === '휴원').length} 명
                  </div>
                </div>
                <div className="bg-rose-50 border border-rose-100 rounded p-3 text-center">
                  <div className="text-[10px] text-rose-600 font-bold tracking-wide">퇴원생</div>
                  <div className="text-base font-black text-rose-700 mt-1 font-mono">
                    {students.filter(s => s.status === '퇴원').length + discharges.filter(d => d.status === '퇴원').length} 명
                  </div>
                </div>
                <div className="bg-sky-50 border border-sky-100 rounded p-3 text-center">
                  <div className="text-[10px] text-sky-600 font-bold tracking-wide">오늘 출석률</div>
                  <div className="text-base font-black text-sky-700 mt-1 font-mono">
                    {Math.round(students.reduce((acc, cur) => acc + cur.attendanceRate, 0) / students.length)} %
                  </div>
                </div>
                <div className="bg-teal-50 border border-teal-100 rounded p-3 text-center">
                  <div className="text-[10px] text-teal-600 font-bold tracking-wide">미납 원우</div>
                  <div className="text-base font-black text-teal-700 mt-1 font-mono">
                    {students.filter(s => s.paymentStatus === '미납').length} 명
                  </div>
                </div>
                <div className="bg-indigo-50 border border-indigo-100 rounded p-3 text-center">
                  <div className="text-[10px] text-indigo-600 font-bold tracking-wide">상담 필요</div>
                  <div className="text-base font-black text-indigo-700 mt-1 font-mono">
                    {consults.filter(c => c.status === '미등록').length} 건
                  </div>
                </div>
              </div>

              {/* Bottom Interactive Student Detail Tabs Panel matches design of Image 11 */}
              <div className="flex flex-col lg:flex-row gap-5">
                {/* Left side list */}
                <div className="w-full lg:w-1/3 border border-slate-300 rounded overflow-hidden">
                  <div className="bg-slate-100 p-2.5 font-bold text-xs text-slate-800 border-b border-slate-300 flex justify-between items-center">
                    <span>원생 목록 조회</span>
                    <span className="text-[10px] bg-sky-500 text-white px-1.5 rounded-full">{students.length} 명</span>
                  </div>
                  <div className="divide-y divide-slate-200 h-[280px] overflow-y-auto">
                    {students.map((st) => (
                      <div
                        key={st.id}
                        onClick={() => setActiveStudentInDashboard(st.id)}
                        className={`p-3 text-xs flex items-center justify-between cursor-pointer transition-colors ${
                          st.id === activeStudentInDashboard
                            ? 'bg-sky-100 font-bold text-sky-900 border-l-4 border-sky-500'
                            : 'hover:bg-slate-50 text-slate-705'
                        }`}
                      >
                        <div>
                          <div className="font-bold text-slate-800">{st.name}</div>
                          <div className="text-[10px] text-slate-400 mt-0.5">{st.gradeClass}</div>
                        </div>
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                          st.paymentStatus === '완납' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                        }`}>
                          {st.paymentStatus}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right side sub-tabs details matched perfectly to Image 11 */}
                <div className="flex-1 border border-slate-300 rounded overflow-hidden flex flex-col min-h-[320px] bg-white">
                  <div className="bg-slate-100 border-b border-slate-300 flex flex-wrap">
                    <button
                      onClick={() => setActiveSubTab('info')}
                      className={`px-4 py-2 text-xs font-bold border-r border-slate-200 transition-colors cursor-pointer ${
                        activeSubTab === 'info' ? 'bg-white text-sky-600 border-t-2 border-t-sky-500' : 'text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      기본정보
                    </button>
                    <button
                      onClick={() => setActiveSubTab('attendance')}
                      className={`px-4 py-2 text-xs font-bold border-r border-slate-200 transition-colors cursor-pointer ${
                        activeSubTab === 'attendance' ? 'bg-white text-sky-600 border-t-2 border-t-sky-500' : 'text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      출결현황
                    </button>
                    <button
                      onClick={() => setActiveSubTab('pay')}
                      className={`px-4 py-2 text-xs font-bold border-r border-slate-200 transition-colors cursor-pointer ${
                        activeSubTab === 'pay' ? 'bg-white text-sky-600 border-t-2 border-t-sky-500' : 'text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      수납현황
                    </button>
                    <button
                      onClick={() => setActiveSubTab('grade')}
                      className={`px-4 py-2 text-xs font-bold border-r border-slate-200 transition-colors cursor-pointer ${
                        activeSubTab === 'grade' ? 'bg-white text-sky-600 border-t-2 border-t-sky-500' : 'text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      성적계획 (Plan)
                    </button>
                  </div>

                  {/* Render tabs contents */}
                  <div className="p-4 flex-1 text-xs">
                    {selectedDashboardStudent ? (
                      <div className="animate-fade-in">
                        {activeSubTab === 'info' && (
                          <div className="grid grid-cols-2 gap-y-3 gap-x-4">
                            <div className="flex border-b pb-1"><span className="w-20 text-slate-400 font-bold">이름:</span><span className="font-bold text-slate-800">{selectedDashboardStudent.name}</span></div>
                            <div className="flex border-b pb-1"><span className="w-20 text-slate-400 font-bold">등록일:</span><span className="font-semibold text-slate-705">{selectedDashboardStudent.registrationDate}</span></div>
                            <div className="flex border-b pb-1"><span className="w-20 text-slate-400 font-bold">생년월일/나이:</span><span className="font-semibold">{selectedDashboardStudent.age}세 ({selectedDashboardStudent.gender})</span></div>
                            <div className="flex border-b pb-1"><span className="w-20 text-slate-400 font-bold">반 / 레벨:</span><span className="font-bold text-sky-700">{selectedDashboardStudent.gradeClass} ({selectedDashboardStudent.level}등급)</span></div>
                            <div className="flex border-b pb-1"><span className="w-20 text-slate-400 font-bold">학교 / 학년:</span><span className="font-semibold">{selectedDashboardStudent.schoolName} {selectedDashboardStudent.schoolGrade}</span></div>
                            <div className="flex border-b pb-1"><span className="w-20 text-slate-400 font-bold">담당교사:</span><span className="font-semibold">이성민 주임강사</span></div>
                            <div className="flex border-b pb-1"><span className="w-20 text-slate-400 font-bold">주소지:</span><span className="font-semibold flex-1 leading-tight">{selectedDashboardStudent.address}</span></div>
                            <div className="flex border-b pb-1"><span className="w-20 text-slate-400 font-bold">보호자:</span><span className="font-semibold">부: {selectedDashboardStudent.fatherName || '-'} / 모: {selectedDashboardStudent.motherName || '-'}</span></div>
                            <div className="flex border-b pb-1 col-span-2"><span className="w-20 text-slate-400 font-bold">학생연락처:</span><span className="font-mono font-bold text-slate-800">{selectedDashboardStudent.phoneStudent} (보호자: {selectedDashboardStudent.phoneParent})</span></div>
                          </div>
                        )}

                        {activeSubTab === 'attendance' && (
                          <div className="flex flex-col gap-3">
                            <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded border border-slate-200">
                              <span className="font-bold text-slate-700">종합 출석 연계 계산 수치</span>
                              <span className="font-mono font-black text-emerald-700 text-sm bg-emerald-55 bg-emerald-50 px-2 py-0.5 border border-emerald-150 rounded">
                                {selectedDashboardStudent.attendanceRate}% 완결
                              </span>
                            </div>
                            <p className="text-slate-500 font-medium">
                              매일 시스템에 탑승 버스 및 출결 비콘 수집을 연계하여 자동 추적된 성비입니다. 연도 누계는 총 등교일 48일 중 결석 1회로 안정적인 수업을 이수 중입니다.
                            </p>
                          </div>
                        )}

                        {activeSubTab === 'pay' && (
                          <div className="grid grid-cols-2 gap-4">
                            <div className="bg-slate-50 p-3 rounded border border-slate-200">
                              <span className="font-bold text-slate-500 text-[10px] block mb-1">이번 분기 수납 총액</span>
                              <span className="font-mono font-black text-slate-800 text-sm">
                                {selectedDashboardStudent.paidAmount.toLocaleString()}원
                              </span>
                            </div>
                            <div className={`p-3 rounded border ${selectedDashboardStudent.unpaidAmount > 0 ? 'bg-rose-50 border-rose-200 text-rose-800' : 'bg-slate-50 border-slate-200'}`}>
                              <span className="font-bold text-[10px] block mb-1">누적 미납액</span>
                              <span className="font-mono font-black text-sm">
                                {selectedDashboardStudent.unpaidAmount.toLocaleString()}원
                              </span>
                            </div>
                          </div>
                        )}

                        {activeSubTab === 'grade' && (
                          <div className="bg-yellow-50 border border-amber-200 rounded p-3 text-slate-800 leading-normal font-medium font-mono whitespace-pre-wrap">
                            {selectedDashboardStudent.notes || '작성된 전반 특기 메모계획안이 없습니다.'}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="text-slate-400 text-center py-12">선택된 원생 정보가 없습니다.</div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 시간표관리 */}
          {currentTab === '시간표관리' && (
            <div className="p-6 flex flex-col gap-4 animate-fade-in">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b pb-4 gap-4">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-850 flex items-center gap-2">
                    <span className="w-1.5 h-5 bg-sky-500 rounded-xs"></span>
                    시간표 및 강의 매칭 일지
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">매일 진행되는 정규 1~5교시 보강 시간대별 담당강사 및 수강 명부를 등록 매칭합니다.</p>
                </div>
              </div>

              {/* Table exact to Image 12 layout and content formatting */}
              <div className="border border-slate-300 rounded overflow-hidden shadow-xs">
                <table className="w-full text-left text-xs border-collapse font-sans">
                  <thead>
                    <tr className="bg-sky-200 border-b border-sky-300 text-slate-800 font-bold select-none text-center">
                      <th className="px-4 py-3 border-r border-sky-300 w-48">시작시간</th>
                      <th className="px-4 py-3 border-r border-sky-300 w-48">종료시간</th>
                      <th className="px-4 py-3 border-r border-sky-300 w-48">담당교사</th>
                      <th className="px-4 py-3">참여학생</th>
                    </tr>
                  </thead>
                  <tbody>
                    {timetables.map((slot) => (
                      <tr 
                        key={slot.id} 
                        className="hover:bg-sky-50/50 border-b border-slate-200 divide-x divide-slate-250 bg-white font-semibold text-center text-slate-800"
                      >
                        <td className="px-4 py-4 text-sm font-black text-slate-700">{slot.startTime}</td>
                        <td className="px-4 py-4 text-sm font-black text-slate-700">{slot.endTime}</td>
                        <td className="px-4 py-4">
                          <input
                            type="text"
                            value={slot.teacher}
                            onChange={(e) => {
                              const val = e.target.value;
                              setTimetables(prev => prev.map(t => t.id === slot.id ? { ...t, teacher: val } : t));
                            }}
                            className="bg-transparent hover:bg-slate-100 focus:bg-white text-center border-b border-transparent focus:border-sky-400 px-2 py-1 outline-none font-bold text-xs rounded transition-all max-w-[120px]"
                            placeholder="{ 작성 }"
                          />
                        </td>
                        <td className="px-4 py-4 text-[11px] text-sky-700 font-mono">
                          <input
                            type="text"
                            value={slot.students}
                            onChange={(e) => {
                              const val = e.target.value;
                              setTimetables(prev => prev.map(t => t.id === slot.id ? { ...t, students: val } : t));
                            }}
                            className="bg-transparent hover:bg-slate-100 focus:bg-white border-b border-transparent focus:border-sky-400 px-2 py-1 outline-none font-bold text-xs rounded transition-all w-full text-slate-800"
                            placeholder="{ 작성 }"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 교재관리 */}
          {currentTab === '교재관리' && (
            <div className="p-6 flex flex-col gap-4 animate-fade-in">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b pb-4 gap-4">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-850 flex items-center gap-2">
                    <span className="w-1.5 h-5 bg-sky-500 rounded-xs"></span>
                    시간별 사용교재 제어대장
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">교재의 미수령, 조율 상태를 확인하고 수업 교구재를 시간대 리스트에 기입합니다.</p>
                </div>
              </div>

              {/* Table exact to Image 13 layout */}
              <div className="border border-slate-300 rounded overflow-hidden shadow-xs">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-sky-200 border-b border-sky-300 text-slate-800 font-bold select-none text-center">
                      <th className="px-4 py-3 border-r border-sky-300 w-40">시작시간</th>
                      <th className="px-4 py-3 border-r border-sky-300 w-40">종료시간</th>
                      <th className="px-4 py-3 border-r border-sky-300 w-48">담당교사</th>
                      <th className="px-4 py-3">사용교재</th>
                    </tr>
                  </thead>
                  <tbody>
                    {timetables.map((slot) => (
                      <tr 
                        key={slot.id} 
                        className="hover:bg-sky-50/50 border-b border-slate-200 divide-x divide-slate-250 bg-white text-center font-semibold text-slate-800"
                      >
                        <td className="px-4 py-4 text-sm font-black text-slate-700">{slot.startTime}</td>
                        <td className="px-4 py-4 text-sm font-black text-slate-700">{slot.endTime}</td>
                        <td className="px-4 py-4 font-bold text-slate-800">{slot.teacher}</td>
                        <td className="px-4 py-4 text-left">
                          <input
                            type="text"
                            value={slot.textbook || ''}
                            onChange={(e) => {
                              const val = e.target.value;
                              setTimetables(prev => prev.map(t => t.id === slot.id ? { ...t, textbook: val } : t));
                            }}
                            className="bg-transparent hover:bg-slate-100 focus:bg-white border-b border-transparent focus:border-sky-400 px-3 py-1 outline-none font-bold text-xs rounded transition-all w-full text-slate-700 font-mono"
                            placeholder="교재명 기입..."
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 차량관리 */}
          {currentTab === '차량관리' && (
            <div className="p-6 flex flex-col gap-4 animate-fade-in">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b pb-4 gap-4">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-850 flex items-center gap-2">
                    <span className="w-1.5 h-5 bg-sky-500 rounded-xs"></span>
                    셔틀 노선망 및 배차 정보
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">상단 노선을 선택(1호차 / 2호차)하여 각 노선의 상세 종류, 번호 및 시간별 탑승 학생과 탑승 위치를 수정 배포합니다.</p>
                </div>
              </div>

              {/* Vehicle Select Dropdown styled to match Image 14, 15 */}
              <div className="flex flex-col md:flex-row gap-6 bg-sky-50 p-4 rounded border border-sky-200 items-start md:items-center justify-between shadow-3xs">
                <div className="flex items-center gap-3">
                  <span className="font-bold text-xs bg-white border border-slate-350 px-3 py-1.5 rounded text-slate-755 shadow-3xs">배차 선택:</span>
                  <select
                    value={selectedShuttleId}
                    onChange={(e) => setSelectedShuttleId(e.target.value as any)}
                    className="bg-white border border-sky-400 px-4 py-1 rounded text-sm font-bold text-sky-800 outline-sky-500"
                  >
                    <option value="1호차">🚌 1 호 차</option>
                    <option value="2호차">🚌 2 호 차</option>
                  </select>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 text-xs w-full sm:w-auto">
                  <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded border border-sky-200 shadow-3xs flex-1 sm:flex-initial">
                    <span className="font-bold text-slate-400 shrink-0">차량종류:</span>
                    <input
                      type="text"
                      value={shuttles.find(s => s.id === selectedShuttleId)?.type || ''}
                      onChange={(e) => {
                        const val = e.target.value;
                        setShuttles(prev => prev.map(sh => {
                          if (sh.id === selectedShuttleId) {
                            return { ...sh, type: val };
                          }
                          return sh;
                        }));
                      }}
                      className="font-bold text-slate-800 outline-none focus:bg-sky-50 px-1.5 py-0.5 rounded border border-transparent focus:border-slate-300 w-36 transition-colors"
                      placeholder="차종 입력..."
                    />
                  </div>
                  <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded border border-sky-200 shadow-3xs flex-1 sm:flex-initial">
                    <span className="font-bold text-slate-400 shrink-0">차량번호:</span>
                    <input
                      type="text"
                      value={shuttles.find(s => s.id === selectedShuttleId)?.number || ''}
                      onChange={(e) => {
                        const val = e.target.value;
                        setShuttles(prev => prev.map(sh => {
                          if (sh.id === selectedShuttleId) {
                            return { ...sh, number: val };
                          }
                          return sh;
                        }));
                      }}
                      className="font-bold font-mono text-slate-850 outline-none focus:bg-sky-50 px-1.5 py-0.5 rounded border border-transparent focus:border-slate-300 w-32 transition-colors"
                      placeholder="차량번호 입력..."
                    />
                  </div>
                </div>
              </div>

              {/* Transport grid exact layout matches Image 14, 15 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
                {/* Left Side: 탑승학생 */}
                <div className="border border-slate-300 rounded overflow-hidden">
                  <div className="bg-sky-250 bg-sky-200 text-slate-800 font-bold text-xs p-3.5 border-b border-sky-300 text-center select-none font-sans">
                    시간대별 탑승학생 명부
                  </div>
                  <div className="divide-y divide-slate-200 bg-white">
                    {shuttles.find(s => s.id === selectedShuttleId)?.slots.map((slot, index) => (
                      <div key={index} className="flex font-semibold text-xs text-slate-800 divide-x divide-slate-205">
                        <div className="w-24 p-4 text-center bg-slate-100 font-black text-sm text-slate-800 shrink-0">
                          {slot.time}
                        </div>
                        <div className="flex-1 p-3">
                          <input
                            type="text"
                            value={slot.students}
                            onChange={(e) => {
                              const val = e.target.value;
                              setShuttles(prev => prev.map(sh => {
                                if (sh.id === selectedShuttleId) {
                                  return {
                                    ...sh,
                                    slots: sh.slots.map(s => s.time === slot.time ? { ...s, students: val } : s)
                                  };
                                }
                                return sh;
                              }));
                            }}
                            className="w-full bg-transparent hover:bg-slate-50 focus:bg-white px-2 py-1 outline-sky-400 border border-transparent focus:border-sky-305 font-medium rounded text-slate-705"
                            placeholder="탑승학생을 입력하세요..."
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Side: 탑승위치 */}
                <div className="border border-slate-300 rounded overflow-hidden">
                  <div className="bg-sky-250 bg-sky-200 text-slate-800 font-bold text-xs p-3.5 border-b border-sky-300 text-center select-none font-sans">
                    시간대별 정차 / 탑승위치 라우트 경로
                  </div>
                  <div className="divide-y divide-slate-200 bg-white">
                    {shuttles.find(s => s.id === selectedShuttleId)?.slots.map((slot, index) => (
                      <div key={index} className="flex font-semibold text-xs text-slate-800 divide-x divide-slate-205">
                        <div className="w-24 p-4 text-center bg-slate-100 font-black text-sm text-slate-800 shrink-0">
                          {slot.time}
                        </div>
                        <div className="flex-1 p-3">
                          <input
                            type="text"
                            value={slot.locations}
                            onChange={(e) => {
                              const val = e.target.value;
                              setShuttles(prev => prev.map(sh => {
                                if (sh.id === selectedShuttleId) {
                                  return {
                                    ...sh,
                                    slots: sh.slots.map(s => s.time === slot.time ? { ...s, locations: val } : s)
                                  };
                                }
                                return sh;
                              }));
                            }}
                            className="w-full bg-transparent hover:bg-slate-50 focus:bg-white px-2 py-1 outline-sky-400 border border-transparent focus:border-sky-305 font-medium rounded text-slate-705"
                            placeholder="경로/정류장을 입력하세요..."
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 오답관리 */}
          {currentTab === '오답관리' && (
            <div className="p-6 flex flex-col gap-4 animate-fade-in">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b pb-4 gap-4">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-850 flex items-center gap-2">
                    <span className="w-1.5 h-5 bg-sky-500 rounded-xs"></span>
                    기타 - 주간 오답 피드백 이력 대장
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">학생별 틀린 단원, 오답 클리닉 학습 진행 현황을 일자 요일별로 기록 매칭합니다.</p>
                </div>
              </div>

              {/* Time select matches Image 16 */}
              <div className="flex items-center gap-4 bg-sky-50 p-4 rounded border border-sky-100 mb-2">
                <span className="font-bold text-xs bg-white border border-slate-300 px-3 py-1.5 rounded text-slate-755 shadow-3xs">시간 선택:</span>
                <select
                  value={selectedTimeRangeForError}
                  onChange={(e) => setSelectedTimeRangeForError(e.target.value)}
                  className="bg-white border border-sky-400 px-4 py-1 rounded text-sm font-bold text-sky-800 outline-sky-500"
                >
                  <option value="3:55-4:45">⏰ 1교시 (3 : 55 ~ 4 : 45)</option>
                  <option value="4:50-5:40">⏰ 2교시 (4 : 50 ~ 5 : 40)</option>
                  <option value="5:45-6:35">⏰ 3교시 (5 : 45 ~ 6 : 35)</option>
                </select>
              </div>

              {/* Table exact layout matches Image 16 */}
              <div className="border border-slate-300 rounded overflow-hidden shadow-xs">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-sky-200 border-b border-sky-300 text-slate-800 font-bold select-none text-center">
                      <th className="px-4 py-3 border-r border-sky-300 w-44">날짜 학생, 교재</th>
                      <th className="px-4 py-3 border-r border-sky-300">월</th>
                      <th className="px-4 py-3 border-r border-sky-300">화</th>
                      <th className="px-4 py-3 border-r border-sky-300">수</th>
                      <th className="px-4 py-3 border-r border-sky-300">목</th>
                      <th className="px-4 py-3">금</th>
                    </tr>
                  </thead>
                  <tbody>
                    {errorNotes
                      .map((note) => (
                        <tr 
                          key={note.id} 
                          className="hover:bg-sky-50/50 border-b border-slate-205 bg-white font-semibold text-slate-800"
                        >
                          <td className="px-4 py-4 border-r border-slate-200 bg-slate-50 text-center font-bold text-slate-800">
                            {note.studentBook}
                          </td>
                          <td className="px-3 py-4 border-r border-slate-200">
                            <textarea
                              value={note.monday}
                              onChange={(e) => {
                                const val = e.target.value;
                                setErrorNotes(prev => prev.map(n => n.id === note.id ? { ...n, monday: val } : n));
                              }}
                              className="w-full bg-transparent hover:bg-slate-55 p-1 resize-none border border-transparent hover:border-sky-200 rounded leading-normal outline-sky-400 font-medium text-[11px]"
                            />
                          </td>
                          <td className="px-3 py-4 border-r border-slate-200">
                            <textarea
                              value={note.tuesday}
                              onChange={(e) => {
                                const val = e.target.value;
                                setErrorNotes(prev => prev.map(n => n.id === note.id ? { ...n, tuesday: val } : n));
                              }}
                              className="w-full bg-transparent hover:bg-slate-55 p-1 resize-none border border-transparent hover:border-sky-200 rounded leading-normal outline-sky-400 font-medium text-[11px]"
                            />
                          </td>
                          <td className="px-3 py-4 border-r border-slate-200">
                            <textarea
                              value={note.wednesday}
                              onChange={(e) => {
                                const val = e.target.value;
                                setErrorNotes(prev => prev.map(n => n.id === note.id ? { ...n, wednesday: val } : n));
                              }}
                              className="w-full bg-transparent hover:bg-slate-55 p-1 resize-none border border-transparent hover:border-sky-200 rounded leading-normal outline-sky-400 font-medium text-[11px]"
                            />
                          </td>
                          <td className="px-3 py-4 border-r border-slate-200">
                            <textarea
                              value={note.thursday}
                              onChange={(e) => {
                                const val = e.target.value;
                                setErrorNotes(prev => prev.map(n => n.id === note.id ? { ...n, thursday: val } : n));
                              }}
                              className="w-full bg-transparent hover:bg-slate-55 p-1 resize-none border border-transparent hover:border-sky-200 rounded leading-normal outline-sky-400 font-medium text-[11px]"
                            />
                          </td>
                          <td className="px-3 py-4">
                            <textarea
                              value={note.friday}
                              onChange={(e) => {
                                const val = e.target.value;
                                setErrorNotes(prev => prev.map(n => n.id === note.id ? { ...n, friday: val } : n));
                              }}
                              className="w-full bg-transparent hover:bg-slate-55 p-1 resize-none border border-transparent hover:border-sky-200 rounded leading-normal outline-sky-400 font-medium text-[11px]"
                            />
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 학생맞춤수업 */}
          {currentTab === '학생맞춤수업' && (
            <div className="p-6 flex flex-col gap-4 animate-fade-in">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b pb-4 gap-4">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-850 flex items-center gap-2">
                    <span className="w-1.5 h-5 bg-sky-500 rounded-xs"></span>
                    기타 - 학생 멘토링 맞춤 수업 설계
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">타겟 정밀 진단을 토대로 개인 맞춤 계획을 기치화하여 밀착 관리합니다.</p>
                </div>
              </div>

              {/* Student Select matched to Image 17 */}
              <div className="flex items-center gap-4 bg-sky-50 p-4 rounded border border-sky-100 mb-2">
                <span className="font-bold text-xs bg-white border border-slate-300 px-3 py-1.5 rounded text-slate-755 shadow-3xs">학생 선택:</span>
                <select
                  value={selectedStudentForCustom || (students[0]?.id || '')}
                  onChange={(e) => setSelectedStudentForCustom(e.target.value)}
                  className="bg-white border border-sky-400 px-4 py-1 rounded text-sm font-bold text-sky-800 outline-sky-500"
                >
                  {students.map((st) => (
                    <option key={st.id} value={st.id}>👦 {st.name} ({st.gradeClass})</option>
                  ))}
                </select>
              </div>

              {/* Card design exact layout matching Image 17 */}
              {(() => {
                const activeId = selectedStudentForCustom || (students[0]?.id || '');
                const targetStudent = students.find(s => s.id === activeId);
                const targetPlan = customPlans.find(cp => cp.studentId === activeId);

                if (!targetStudent) return <div className="text-slate-400">등록된 학생이 존재하지 않습니다.</div>;

                return (
                  <div className="border border-slate-300 rounded overflow-hidden shadow-xs bg-slate-100 p-5 flex flex-col gap-4 font-sans text-xs">
                    <div className="bg-sky-200 border border-sky-305 text-sky-900 font-bold p-3.5 rounded">
                      학생 한 명을 위한 맞춤형 클리닉 카드 (Student Custom Match)
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-1 bg-white p-5 rounded border border-slate-205">
                      {/* Left: Info details */}
                      <div className="flex flex-col gap-3">
                        <div className="flex items-center gap-2">
                          <span className="w-16 text-right font-black text-slate-700">학생명:</span>
                          <span className="bg-slate-100 px-3 py-1.5 rounded font-black text-slate-800 w-full">{targetStudent.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="w-16 text-right font-black text-slate-700">나이:</span>
                          <span className="bg-slate-100 px-3 py-1.5 rounded font-semibold text-slate-755 w-full">{targetStudent.age}세</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="w-16 text-right font-black text-slate-700">수강반:</span>
                          <span className="bg-slate-100 px-3 py-1.5 rounded font-bold text-slate-800 w-full">{targetStudent.gradeClass}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="w-16 text-right font-black text-slate-700">셔틀차량:</span>
                          <span className="bg-slate-100 px-3 py-1.5 rounded font-bold text-slate-800 w-full">
                            {targetStudent.shuttleBus} {targetStudent.shuttleDetail ? `(${targetStudent.shuttleDetail})` : ''}
                          </span>
                        </div>
                        <div className="flex flex-col gap-1 mt-2">
                          <span className="font-bold text-slate-405">일반 인적 특이사항 메모:</span>
                          <textarea
                            value={targetStudent.notes}
                            onChange={(e) => {
                              const val = e.target.value;
                              setStudents(prev => prev.map(s => s.id === targetStudent.id ? { ...s, notes: val } : s));
                            }}
                            className="bg-yellow-50 border border-amber-300 p-2 h-20 rounded shadow-inner outline-amber-400 font-medium text-slate-800 resize-none font-mono"
                          />
                        </div>
                      </div>

                      {/* Right: Plan text matched to Image 17 */}
                      <div className="flex flex-col gap-1.5 justify-between">
                        <div className="flex flex-col gap-1">
                          <span className="font-bold text-slate-655 text-sm flex items-center gap-1.5">
                            <span className="w-1.5 h-3.5 bg-sky-500 rounded-2xs inline-block"></span>
                            심화 학습 계획 기획 (Plan):
                          </span>
                          <textarea
                            value={targetPlan?.plan || ''}
                            onChange={(e) => {
                              const val = e.target.value;
                              setCustomPlans(prev => {
                                const exist = prev.some(cp => cp.studentId === targetStudent.id);
                                if (exist) {
                                  return prev.map(cp => cp.studentId === targetStudent.id ? { ...cp, plan: val } : cp);
                                } else {
                                  return [...prev, {
                                    id: `pl-${Date.now()}`,
                                    studentId: targetStudent.id,
                                    studentName: targetStudent.name,
                                    age: targetStudent.age,
                                    gradeClass: targetStudent.gradeClass,
                                    shuttleBus: targetStudent.shuttleBus,
                                    notes: targetStudent.notes,
                                    plan: val
                                  }];
                                }
                              });
                            }}
                            className="w-full h-56 bg-yellow-101 bg-yellow-50 border border-amber-305 rounded p-3 font-semibold text-slate-800 leading-normal text-[11px] font-mono outline-amber-400 shadow-inner"
                            placeholder="1. 월별 타겟 성적 향상치...&#10;2. 세부 오답 분석 및 연동...&#10;3. 오답 교정 피드백 일지 밀착 모니터링"
                          />
                        </div>

                        <div className="flex justify-end gap-2 mt-4">
                          <button
                            type="button"
                            onClick={() => {
                              alert('정밀 맞춤형 학습 계획 및 오답 로드맵이 학생의 학적 계획안으로 영구 기재 완료되었습니다.');
                            }}
                            className="flex items-center gap-1 px-5 py-2.5 bg-sky-500 hover:bg-sky-600 font-bold border border-sky-600 text-white rounded cursor-pointer transition-all shadow-md active:scale-95"
                          >
                            <Save className="w-4 h-4" />
                            <span>계획등록</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {/* 미납자관리 */}
          {currentTab === '미납자관리' && (
            <div className="p-6 flex flex-col gap-4 animate-fade-in">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b pb-4 gap-4">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-850 flex items-center gap-2">
                    <span className="w-1.5 h-5 bg-sky-500 rounded-xs"></span>
                    기타 - 미납 원우 수납 촉구 관리 대장
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">납부 일정이 유보되거나 지연된 미납 회원의 사유와 촉구 내용을 엑셀 또는 표로 작성 관리합니다.</p>
                </div>
              </div>

              {/* Table exact layout and formatting matched to Image 18 */}
              <div className="border border-slate-305 rounded overflow-hidden shadow-xs">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-sky-200 border-b border-sky-300 text-slate-800 font-bold select-none text-center">
                      <th className="px-4 py-3 border-r border-sky-300 w-12">No.</th>
                      <th className="px-4 py-3 border-r border-sky-300 w-32">성 명</th>
                      <th className="px-4 py-3 border-r border-sky-300 w-44">반</th>
                      <th className="px-4 py-3 border-r border-sky-300 w-24">나 이</th>
                      <th className="px-4 py-3 border-r border-sky-300 w-40 text-right">미납금액</th>
                      <th className="px-4 py-3">미납사유</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students
                      .filter(s => s.paymentStatus === '미납')
                      .map((st, index) => (
                        <tr 
                          key={st.id} 
                          className="hover:bg-rose-50/50 border-b border-slate-200 divide-x divide-slate-205 bg-white font-semibold text-slate-800"
                        >
                          <td className="px-4 py-3 text-center font-mono font-semibold text-slate-500">{index + 1}</td>
                          <td className="px-4 py-3 text-center font-bold text-slate-800">{st.name}</td>
                          <td className="px-4 py-3 text-center font-medium text-slate-600">{st.gradeClass}</td>
                          <td className="px-4 py-3 text-center text-slate-650">{st.age}세</td>
                          <td className="px-4 py-3 text-right font-black text-rose-600 font-mono">
                            {st.unpaidAmount.toLocaleString()}원
                          </td>
                          <td className="px-4 py-3">
                            <input
                              type="text"
                              value={st.unpaidReason || ''}
                              onChange={(e) => {
                                const val = e.target.value;
                                setStudents(prev => prev.map(s => s.id === st.id ? { ...s, unpaidReason: val } : s));
                              }}
                              className="w-full bg-transparent hover:bg-slate-100 focus:bg-white px-2 py-1 outline-sky-400 border border-transparent font-medium text-slate-700 rounded transition-all"
                              placeholder="미납 원인 기재..."
                            />
                          </td>
                        </tr>
                      ))}
                    {students.filter(s => s.paymentStatus === '미납').length === 0 && (
                      <tr>
                        <td colSpan={6} className="text-center py-8 text-emerald-600 font-bold bg-slate-50">
                          🎉 완벽합니다! 현재 학사 장부상 수납 미납 원우가 한 명도 없습니다.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 보충수업일정 및 일정관리 */}
          {(currentTab === '보충수업일정' || currentTab === '일정관리') && (
            <div className="p-6 flex flex-col gap-4 animate-fade-in">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b pb-4 gap-4">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-850 flex items-center gap-2">
                    <span className="w-1.5 h-5 bg-sky-500 rounded-xs"></span>
                    기타 - 월별 보강 및 특별 학습 일정표
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">매월 주단위로 잡히는 임시 보충 및 중간/기말 지필평가 대비 특강 일정을 달력에 표시합니다.</p>
                </div>
              </div>

              {/* Calendar matched layout to Image 19, 20 */}
              <div className="border border-slate-350 bg-white p-5 rounded-lg flex flex-col gap-4">
                <div className="flex items-center justify-between border-b pb-3">
                  <span className="font-bold text-slate-800 text-sm">2026년 5월 학사 캘린더</span>
                  <div className="relative w-64">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                      <Search className="w-4 h-4 text-slate-400" />
                    </span>
                    <input
                      type="text"
                      className="w-full bg-slate-105 hover:bg-slate-200 border border-slate-300 rounded px-3 py-1 text-xs outline-sky-400"
                      placeholder="일정 검색..."
                    />
                  </div>
                </div>

                <div className="w-full border border-slate-300 rounded overflow-hidden shadow-xs">
                  <div className="grid grid-cols-7 bg-slate-100 font-bold border-b border-slate-300 p-2.5 text-center text-xs text-slate-800">
                    <span>월</span><span>화</span><span>수</span><span>목</span><span>금</span><span className="text-sky-600">토</span><span className="text-rose-600">일</span>
                  </div>
                  <div className="grid grid-cols-7 border-collapse divide-x divide-y divide-slate-200">
                    <div className="bg-slate-50 p-4 min-h-[70px]"></div>
                    <div className="bg-slate-50 p-4 min-h-[70px]"></div>
                    <div className="bg-slate-50 p-4 min-h-[70px]"></div>
                    <div className="bg-slate-50 p-4 min-h-[70px]"></div>
                    {Array.from({ length: 31 }).map((_, i) => (
                      <div 
                        key={i} 
                        onClick={() => alert(`5월 ${i+1}일의 정규 보강 상태를 정정합니다.`)}
                        className="p-2 min-h-[70px] bg-white hover:bg-sky-50 transition-colors flex flex-col gap-1 cursor-pointer"
                      >
                        <span className={`text-xs font-bold ${
                          (i+2)%7===0 ? 'text-sky-600' : (i+1)%7===3 ? 'text-rose-600' : 'text-slate-700'
                        }`}>{i + 1}</span>
                        {(i + 1) === 10 && <span className="text-[9px] bg-sky-100 text-sky-800 px-1 py-0.5 rounded leading-tight w-fit">수학보강</span>}
                        {(i + 1) === 21 && <span className="text-[9px] bg-amber-100 text-amber-800 px-1 py-0.5 rounded leading-tight w-fit">영어어휘</span>}
                      </div>
                    ))}
                    <div className="bg-slate-50 p-4 min-h-[70px]"></div>
                    <div className="bg-slate-50 p-4 min-h-[70px]"></div>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* MODAL / POPUPS STYLED ACCORDING TO IMAGES */}

      {/* Student Add/Edit Modal (Image 4) */}
      <StudentRegisterModal
        isOpen={isStudentModalOpen}
        onClose={() => setIsStudentModalOpen(false)}
        onSave={handleSaveStudent}
        editingStudent={editingStudent}
        isReadOnly={isStudentReadOnly}
      />

      {/* Discharge Add/Edit Modal (Image 10) */}
      <DischargeRegisterModal
        isOpen={isDischargeModalOpen}
        onClose={() => setIsDischargeModalOpen(false)}
        onSave={handleSaveDischarge}
        editingRecord={editingDischarge}
      />

      {/* System Memo Notepad Modal */}
      {isMemoOpen && (
        <div className="fixed inset-0 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in select-none">
          <div className="bg-slate-200 border-2 border-slate-400 rounded-lg shadow-2xl max-w-md w-full overflow-hidden flex flex-col font-sans">
            <div className="bg-gradient-to-r from-emerald-600 to-emerald-400 px-4 py-2 flex items-center justify-between text-white border-b border-emerald-750">
              <span className="font-bold text-sm">시스템 종합 메모장</span>
              <button onClick={() => setIsMemoOpen(false)} className="hover:bg-emerald-700 rounded p-0.5 transition-colors cursor-pointer">
                <XCircle className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 flex flex-col gap-4 text-xs">
              <span className="font-bold text-slate-655 text-xs">전체 원장이 공유하는 인계 메모 대사:</span>
              <textarea
                value={tempMemo}
                onChange={(e) => setTempMemo(e.target.value)}
                className="w-full h-48 bg-yellow-50 border border-amber-305 rounded p-3 font-semibold text-slate-800 leading-normal text-xs font-mono outline-amber-400 shadow-inner"
              />
              <div className="flex justify-end gap-2 mt-1">
                <button onClick={() => setIsMemoOpen(false)} className="px-4 py-2 bg-slate-300 hover:bg-slate-400 border border-slate-400 rounded font-bold cursor-pointer transition-colors text-slate-850 text-xs">취소</button>
                <button onClick={handleSaveAppMemo} className="px-5 py-2 bg-emerald-500 hover:bg-emerald-600 border border-emerald-650 rounded text-white font-bold cursor-pointer transition-colors text-xs">저장 완료</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* System Setting / Config Modal */}
      {isConfigOpen && (
        <div className="fixed inset-0 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in select-none">
          <div className="bg-slate-200 border-2 border-slate-400 rounded-lg shadow-2xl max-w-md w-full overflow-hidden flex flex-col font-sans">
            <div className="bg-gradient-to-r from-indigo-600 to-indigo-400 px-4 py-2 flex items-center justify-between text-white border-b border-indigo-755">
              <span className="font-bold text-sm">시스템 환경설정</span>
              <button onClick={() => setIsConfigOpen(false)} className="hover:bg-indigo-700 rounded p-0.5 cursor-pointer">
                <XCircle className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 flex flex-col gap-4 text-xs">
              <div className="bg-white p-4 border border-slate-300 rounded flex flex-col gap-3 font-semibold text-slate-800">
                <div className="flex justify-between border-b pb-2">
                  <span>자동 백업 동기화:</span>
                  <span className="text-emerald-600 font-black">ACTIVE</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span>셔틀버스 배차 정정 알림:</span>
                  <span className="text-indigo-600 font-bold">SMS SEND ENABLED</span>
                </div>
                <div className="flex justify-between">
                  <span>관리자 부서명:</span>
                  <span className="font-bold text-slate-600">중심업무 행정지원국</span>
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <button onClick={() => setIsConfigOpen(false)} className="px-5 py-2 bg-indigo-505 bg-indigo-500 hover:bg-indigo-600 border border-indigo-600 rounded font-bold cursor-pointer text-white transition-colors">확인</button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
