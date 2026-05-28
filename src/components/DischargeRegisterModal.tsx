/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { DischargeRecord } from '../types';

interface DischargeRegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (record: Omit<DischargeRecord, 'id'>) => void;
  editingRecord?: DischargeRecord | null;
}

export default function DischargeRegisterModal({ isOpen, onClose, onSave, editingRecord }: DischargeRegisterModalProps) {
  const [studentName, setStudentName] = useState('');
  const [age, setAge] = useState<number | string>('');
  const [gradeClass, setGradeClass] = useState('');
  const [fatherName, setFatherName] = useState('');
  const [motherName, setMotherName] = useState('');
  const [phoneStudent, setPhoneStudent] = useState('');
  const [phoneParent, setPhoneParent] = useState('');
  const [reasonSummary, setReasonSummary] = useState('');
  const [registrationDate, setRegistrationDate] = useState('');
  const [dischargeDate, setDischargeDate] = useState('');
  const [reasonDetail, setReasonDetail] = useState('');
  const [status, setStatus] = useState<'휴원' | '장기결석' | '재등록 예정' | '퇴원' | '상담필요'>('퇴원');

  useEffect(() => {
    if (editingRecord) {
      setStudentName(editingRecord.studentName);
      setAge(editingRecord.age);
      setGradeClass(editingRecord.gradeClass);
      setFatherName(editingRecord.fatherName);
      setMotherName(editingRecord.motherName);
      setPhoneStudent(editingRecord.phoneStudent);
      setPhoneParent(editingRecord.phoneParent);
      setReasonSummary(editingRecord.reasonSummary);
      setRegistrationDate(editingRecord.registrationDate);
      setDischargeDate(editingRecord.dischargeDate);
      setReasonDetail(editingRecord.reasonDetail);
      setStatus(editingRecord.status);
    } else {
      setStudentName('');
      setAge('');
      setGradeClass('');
      setFatherName('');
      setMotherName('');
      setPhoneStudent('');
      setPhoneParent('');
      setReasonSummary('');
      setRegistrationDate(new Date().toISOString().split('T')[0]);
      setDischargeDate(new Date().toISOString().split('T')[0]);
      setReasonDetail('');
      setStatus('퇴원');
    }
  }, [editingRecord, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim()) {
      alert('학생명을 입력해 주세요.');
      return;
    }

    onSave({
      studentName,
      age: Number(age) || 0,
      gradeClass,
      fatherName,
      motherName,
      phoneStudent,
      phoneParent,
      reasonSummary,
      registrationDate,
      dischargeDate,
      reasonDetail,
      status
    });
  };

  return (
    <div className="fixed inset-0 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in select-none">
      <div className="bg-slate-200 border-2 border-slate-400 rounded-lg shadow-2xl max-w-2xl w-full overflow-hidden flex flex-col font-sans">
        {/* Title Bar */}
        <div className="bg-gradient-to-r from-red-600 to-red-400 px-4 py-2 flex items-center justify-between text-white border-b border-red-700">
          <div className="flex items-center gap-1.5 font-bold text-sm tracking-wide">
            <span>{editingRecord ? '퇴원생 정보 수정' : '퇴원생등록'}</span>
          </div>
          <button 
            onClick={onClose}
            className="hover:bg-red-700 rounded p-0.5 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 flex flex-col gap-4 text-xs">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50 p-4 rounded border border-slate-300">
            {/* Left fields */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <span className="w-24 text-right font-bold text-slate-700">학생명:</span>
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="flex-1 bg-white border border-slate-300 px-2 py-1 rounded font-medium outline-sky-400"
                  required
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="w-24 text-right font-bold text-slate-700">나이:</span>
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="flex-1 bg-white border border-slate-300 px-2 py-1 rounded outline-sky-400"
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="w-24 text-right font-bold text-slate-700">수강반:</span>
                <input
                  type="text"
                  value={gradeClass}
                  onChange={(e) => setGradeClass(e.target.value)}
                  className="flex-1 bg-white border border-slate-300 px-2 py-1 rounded outline-sky-400"
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="w-24 text-right font-bold text-slate-700">가족 (부):</span>
                <input
                  type="text"
                  value={fatherName}
                  onChange={(e) => setFatherName(e.target.value)}
                  className="flex-1 bg-white border border-slate-300 px-2 py-1 rounded outline-sky-400"
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="w-24 text-right font-bold text-slate-700">가족 (모):</span>
                <input
                  type="text"
                  value={motherName}
                  onChange={(e) => setMotherName(e.target.value)}
                  className="flex-1 bg-white border border-slate-300 px-2 py-1 rounded outline-sky-400"
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="w-24 text-right font-bold text-slate-700">연락처(학생):</span>
                <input
                  type="text"
                  value={phoneStudent}
                  onChange={(e) => setPhoneStudent(e.target.value)}
                  className="flex-1 bg-white border border-slate-300 px-2 py-1 rounded outline-sky-400"
                  placeholder="010-0000-0000"
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="w-24 text-right font-bold text-slate-700">연락처(부모):</span>
                <input
                  type="text"
                  value={phoneParent}
                  onChange={(e) => setPhoneParent(e.target.value)}
                  className="flex-1 bg-white border border-slate-300 px-2 py-1 rounded outline-sky-400"
                  placeholder="010-0000-0000"
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="w-24 text-right font-bold text-slate-700">사유요약:</span>
                <input
                  type="text"
                  value={reasonSummary}
                  onChange={(e) => setReasonSummary(e.target.value)}
                  className="flex-1 bg-white border border-slate-300 px-2 py-1 rounded outline-sky-400"
                  placeholder="예: 이사, 개인사유 등"
                />
              </div>
            </div>

            {/* Right fields */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <span className="w-20 text-right font-bold text-slate-700">등록일:</span>
                <input
                  type="date"
                  value={registrationDate}
                  onChange={(e) => setRegistrationDate(e.target.value)}
                  className="flex-1 bg-white border border-slate-300 px-2 py-1 rounded outline-sky-400"
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="w-20 text-right font-bold text-slate-700">종료일:</span>
                <input
                  type="date"
                  value={dischargeDate}
                  onChange={(e) => setDischargeDate(e.target.value)}
                  className="flex-1 bg-white border border-slate-300 px-2 py-1 rounded outline-sky-400"
                />
              </div>

              <div className="flex flex-col gap-1">
                <span className="font-bold text-slate-700">사유상세:</span>
                <textarea
                  value={reasonDetail}
                  onChange={(e) => setReasonDetail(e.target.value)}
                  className="w-full h-[100px] bg-yellow-105 bg-yellow-50 border border-amber-300 p-2 rounded text-slate-800 font-mono text-xs shadow-inner outline-amber-400 resize-none"
                  placeholder="상세한 퇴원/휴원 분석 사유 기재..."
                />
              </div>

              <div className="flex items-center gap-2 mt-1">
                <span className="w-20 text-right font-bold text-slate-700">상태:</span>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as any)}
                  className="flex-1 bg-white border border-slate-300 px-2 py-1.5 rounded font-bold text-slate-800 outline-sky-400"
                >
                  <option value="휴원">휴원</option>
                  <option value="장기결석">장기결석</option>
                  <option value="재등록 예정">재등록 예정</option>
                  <option value="퇴원">퇴원</option>
                  <option value="상담필요">상담필요</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2 mt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-300 hover:bg-slate-400 border border-slate-400 text-slate-800 font-bold rounded cursor-pointer transition-colors"
            >
              취소
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-red-500 hover:bg-red-600 border border-red-600 text-white font-bold rounded cursor-pointer transition-colors shadow-md"
            >
              등록완료
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
