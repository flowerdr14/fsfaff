/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Student } from '../types';

interface StudentRegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (student: Omit<Student, 'id' | 'attendanceRate'>) => void;
  editingStudent?: Student | null;
  isReadOnly?: boolean;
}

export default function StudentRegisterModal({ isOpen, onClose, onSave, editingStudent, isReadOnly = false }: StudentRegisterModalProps) {
  const [name, setName] = useState('');
  const [age, setAge] = useState<number | string>('');
  const [gradeClass, setGradeClass] = useState('');
  const [fatherName, setFatherName] = useState('');
  const [motherName, setMotherName] = useState('');
  const [phoneStudent, setPhoneStudent] = useState('');
  const [phoneParent, setPhoneParent] = useState('');
  const [shuttleBus, setShuttleBus] = useState<'1호차' | '2호차' | '개인등원'>('개인등원');
  const [shuttleDetail, setShuttleDetail] = useState('');
  const [address, setAddress] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [gender, setGender] = useState<'남' | '여'>('남');
  const [status, setStatus] = useState<'재학중' | '휴학' | '퇴원'>('재학중');
  const [level, setLevel] = useState<'A' | 'B' | 'C'>('A');
  const [paidAmount, setPaidAmount] = useState<number>(250000);
  const [unpaidAmount, setUnpaidAmount] = useState<number>(0);
  const [notes, setNotes] = useState('');
  const [schoolGrade, setSchoolGrade] = useState('');
  const [schoolName, setSchoolName] = useState('');

  useEffect(() => {
    if (editingStudent) {
      setName(editingStudent.name);
      setAge(editingStudent.age);
      setGradeClass(editingStudent.gradeClass);
      setFatherName(editingStudent.fatherName);
      setMotherName(editingStudent.motherName);
      setPhoneStudent(editingStudent.phoneStudent);
      setPhoneParent(editingStudent.phoneParent);
      setShuttleBus(editingStudent.shuttleBus);
      setShuttleDetail(editingStudent.shuttleDetail || '');
      setAddress(editingStudent.address);
      setZipCode(editingStudent.zipCode);
      setGender(editingStudent.gender);
      setStatus(editingStudent.status);
      setLevel(editingStudent.level || 'A');
      setPaidAmount(editingStudent.paidAmount);
      setUnpaidAmount(editingStudent.unpaidAmount);
      setNotes(editingStudent.notes);
      setSchoolGrade(editingStudent.schoolGrade || '');
      setSchoolName(editingStudent.schoolName || '');
    } else {
      setName('');
      setAge('');
      setGradeClass('');
      setFatherName('');
      setMotherName('');
      setPhoneStudent('');
      setPhoneParent('');
      setShuttleBus('개인등원');
      setShuttleDetail('');
      setAddress('');
      setZipCode('');
      setGender('남');
      setStatus('재학중');
      setLevel('A');
      setPaidAmount(250000);
      setUnpaidAmount(0);
      setNotes('');
      setSchoolGrade('');
      setSchoolName('');
    }
  }, [editingStudent, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isReadOnly) return;
    if (!name.trim()) {
      alert('학생명을 입력해 주세요.');
      return;
    }

    onSave({
      name,
      age: Number(age) || 0,
      gradeClass: gradeClass || '일반 학습반',
      fatherName,
      motherName,
      phoneStudent,
      phoneParent,
      shuttleBus,
      shuttleDetail: shuttleBus === '개인등원' ? shuttleDetail : undefined,
      address,
      zipCode,
      gender,
      status,
      level,
      registrationDate: editingStudent?.registrationDate || new Date().toISOString().split('T')[0],
      paymentStatus: unpaidAmount > 0 ? '미납' : '완납',
      paidAmount: Number(paidAmount) || 0,
      unpaidAmount: Number(unpaidAmount) || 0,
      notes,
      schoolGrade: schoolGrade || '초등생',
      schoolName: schoolName || '일반학교',
      recentConsultDate: editingStudent?.recentConsultDate || new Date().toISOString().split('T')[0]
    });
  };

  return (
    <div className="fixed inset-0 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in select-none font-sans">
      <div className="bg-slate-200 border-2 border-slate-400 rounded-lg shadow-2xl max-w-2xl w-full overflow-hidden flex flex-col">
        {/* Title Bar like Classic App */}
        <div className="bg-gradient-to-r from-sky-600 to-sky-400 px-4 py-2 flex items-center justify-between text-white border-b border-sky-700">
          <div className="flex items-center gap-1.5 font-bold text-sm tracking-wide">
            <span>{isReadOnly ? '원생 상세 정보 열람' : (editingStudent ? '원생 정보 수정' : '학생등록')}</span>
          </div>
          <button 
            onClick={onClose}
            className="hover:bg-sky-700 rounded p-0.5 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 flex flex-col gap-4 text-xs">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50 p-4 rounded border border-slate-300">
            {/* Left Fields */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <span className="w-24 text-right font-bold text-slate-700">학생명:</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="flex-1 bg-white border border-slate-300 px-2 py-1 rounded outline-sky-400 font-medium disabled:bg-slate-100 disabled:text-slate-600"
                  placeholder="예: 김철수"
                  required
                  disabled={isReadOnly}
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="w-24 text-right font-bold text-slate-700">나이:</span>
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="flex-1 bg-white border border-slate-300 px-2 py-1 rounded outline-sky-400 disabled:bg-slate-100 disabled:text-slate-600"
                  placeholder="예: 12"
                  disabled={isReadOnly}
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="w-24 text-right font-bold text-slate-700">학년 / 학교:</span>
                <div className="flex-1 flex gap-1">
                  <input
                    type="text"
                    value={schoolGrade}
                    onChange={(e) => setSchoolGrade(e.target.value)}
                    className="w-1/2 bg-white border border-slate-300 px-2 py-0.5 rounded outline-sky-400 disabled:bg-slate-100 disabled:text-slate-600"
                    placeholder="5학년"
                    disabled={isReadOnly}
                  />
                  <input
                    type="text"
                    value={schoolName}
                    onChange={(e) => setSchoolName(e.target.value)}
                    className="w-1/2 bg-white border border-slate-300 px-2 py-0.5 rounded outline-sky-400 disabled:bg-slate-100 disabled:text-slate-600"
                    placeholder="매탄초"
                    disabled={isReadOnly}
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="w-24 text-right font-bold text-slate-700">수강반:</span>
                <input
                  type="text"
                  value={gradeClass}
                  onChange={(e) => setGradeClass(e.target.value)}
                  className="flex-1 bg-white border border-slate-300 px-2 py-1 rounded outline-sky-400 disabled:bg-slate-100 disabled:text-slate-600"
                  placeholder="예: 수학A반"
                  disabled={isReadOnly}
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="w-24 text-right font-bold text-slate-700">가족 (부):</span>
                <input
                  type="text"
                  value={fatherName}
                  onChange={(e) => setFatherName(e.target.value)}
                  className="flex-1 bg-white border border-slate-300 px-2 py-1 rounded outline-sky-400 disabled:bg-slate-100 disabled:text-slate-600"
                  disabled={isReadOnly}
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="w-24 text-right font-bold text-slate-700">가족 (모):</span>
                <input
                  type="text"
                  value={motherName}
                  onChange={(e) => setMotherName(e.target.value)}
                  className="flex-1 bg-white border border-slate-300 px-2 py-1 rounded outline-sky-400 disabled:bg-slate-100 disabled:text-slate-600"
                  disabled={isReadOnly}
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="w-24 text-right font-bold text-slate-700">연락처(학생):</span>
                <input
                  type="text"
                  value={phoneStudent}
                  onChange={(e) => setPhoneStudent(e.target.value)}
                  className="flex-1 bg-white border border-slate-300 px-2 py-1 rounded outline-sky-400 disabled:bg-slate-100 disabled:text-slate-600"
                  placeholder="010-0000-0000"
                  disabled={isReadOnly}
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="w-24 text-right font-bold text-slate-700">연락처(부모):</span>
                <input
                  type="text"
                  value={phoneParent}
                  onChange={(e) => setPhoneParent(e.target.value)}
                  className="flex-1 bg-white border border-slate-300 px-2 py-1 rounded outline-sky-400 disabled:bg-slate-100 disabled:text-slate-600"
                  placeholder="010-0000-0000"
                  disabled={isReadOnly}
                />
              </div>

              <div className="flex items-start gap-2 mt-1">
                <span className="w-24 text-right font-bold text-slate-700 pt-0.5">차량:</span>
                <div className="flex-1 flex flex-col gap-1.5">
                  <div className="flex items-center gap-3">
                    <label className="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="radio"
                        name="shuttle"
                        checked={shuttleBus === '1호차'}
                        onChange={() => setShuttleBus('1호차')}
                        className="scale-110 accent-sky-500"
                        disabled={isReadOnly}
                      />
                      <span>1호차 (봉고)</span>
                    </label>
                    <label className="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="radio"
                        name="shuttle"
                        checked={shuttleBus === '2호차'}
                        onChange={() => setShuttleBus('2호차')}
                        className="scale-110 accent-sky-500"
                        disabled={isReadOnly}
                      />
                      <span>2호차 (버스)</span>
                    </label>
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="radio"
                        name="shuttle"
                        checked={shuttleBus === '개인등원'}
                        onChange={() => setShuttleBus('개인등원')}
                        className="scale-110 accent-sky-500"
                        disabled={isReadOnly}
                      />
                      <span>개인등원</span>
                    </label>
                    {shuttleBus === '개인등원' && (
                      <input
                        type="text"
                        value={shuttleDetail}
                        onChange={(e) => setShuttleDetail(e.target.value)}
                        className="flex-1 bg-white border border-slate-300 px-1.5 py-0.5 rounded text-[10px] disabled:bg-slate-100 disabled:text-slate-600"
                        placeholder="Ex) 부모님 차"
                        disabled={isReadOnly}
                      />
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Fields */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <span className="w-20 text-right font-bold text-slate-700">거주지:</span>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="flex-1 bg-white border border-slate-300 px-2 py-1 rounded outline-sky-400 disabled:bg-slate-100 disabled:text-slate-600"
                  placeholder="예: 서울시 서초구 ..."
                  disabled={isReadOnly}
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="w-20 text-right font-bold text-slate-700">우편번호:</span>
                <input
                  type="text"
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value)}
                  className="flex-1 bg-white border border-slate-300 px-2 py-1 rounded outline-sky-400 disabled:bg-slate-100 disabled:text-slate-600"
                  placeholder="12345"
                  disabled={isReadOnly}
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="w-20 text-right font-bold text-slate-700">성별:</span>
                <div className="flex gap-4">
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="gender"
                      checked={gender === '남'}
                      onChange={() => setGender('남')}
                      className="accent-sky-500"
                      disabled={isReadOnly}
                    />
                    <span>남</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="gender"
                      checked={gender === '여'}
                      onChange={() => setGender('여')}
                      className="accent-sky-500"
                      disabled={isReadOnly}
                    />
                    <span>여</span>
                  </label>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="w-20 text-right font-bold text-slate-700">상태:</span>
                <div className="flex gap-3">
                  <label className="flex items-center gap-1 text-slate-700 cursor-pointer">
                    <input
                      type="radio"
                      name="status"
                      checked={status === '재학중'}
                      onChange={() => setStatus('재학중')}
                      className="accent-emerald-500"
                      disabled={isReadOnly}
                    />
                    <span className="font-semibold text-emerald-700 bg-emerald-50 px-1 rounded">재학중</span>
                  </label>
                  <label className="flex items-center gap-1 text-slate-700 cursor-pointer">
                    <input
                      type="radio"
                      name="status"
                      checked={status === '퇴원'}
                      onChange={() => setStatus('퇴원')}
                      className="accent-rose-500"
                      disabled={isReadOnly}
                    />
                    <span className="font-semibold text-rose-700 bg-rose-50 px-1 rounded">퇴원</span>
                  </label>
                  <label className="flex items-center gap-1 text-slate-700 cursor-pointer">
                    <input
                      type="radio"
                      name="status"
                      checked={status === '휴학'}
                      onChange={() => setStatus('휴학')}
                      className="accent-amber-500"
                      disabled={isReadOnly}
                    />
                    <span className="font-semibold text-amber-700 bg-amber-50 px-1 rounded">휴학</span>
                  </label>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="w-20 text-right font-bold text-slate-700">등급:</span>
                <select
                  value={level}
                  onChange={(e) => setLevel(e.target.value as 'A' | 'B' | 'C')}
                  className="bg-white border border-slate-300 px-2 py-1 rounded outline-sky-400 disabled:bg-slate-100 disabled:text-slate-600"
                  disabled={isReadOnly}
                >
                  <option value="A">A 등급 (기초)</option>
                  <option value="B">B 등급 (보통)</option>
                  <option value="C">C 등급 (심화)</option>
                </select>
              </div>

              <div className="flex items-center gap-2 mt-1">
                <span className="w-20 text-right font-bold text-slate-700">수납금액:</span>
                <input
                  type="number"
                  value={paidAmount}
                  onChange={(e) => setPaidAmount(Number(e.target.value))}
                  className="flex-1 bg-white border border-slate-300 px-2 py-1 rounded font-bold text-emerald-700 disabled:bg-slate-100 disabled:text-slate-600"
                  disabled={isReadOnly}
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="w-20 text-right font-bold text-slate-700">미납금액:</span>
                <input
                  type="number"
                  value={unpaidAmount}
                  onChange={(e) => setUnpaidAmount(Number(e.target.value))}
                  className="flex-1 bg-white border border-slate-300 px-2 py-1 rounded font-bold text-rose-700 disabled:bg-slate-100 disabled:text-slate-600"
                  disabled={isReadOnly}
                />
              </div>

              {/* Memo Block, Yellow Memo Box matches the image perfectly */}
              <div className="flex flex-col gap-1 mt-2">
                <span className="font-bold text-slate-700">메모:</span>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full h-24 bg-yellow-105 border border-amber-300 p-2 rounded text-slate-800 font-mono text-xs shadow-inner outline-amber-400 resize-none disabled:bg-amber-50 disabled:text-slate-600"
                  placeholder="학부모 피드백 전달 및 특이사항 기입..."
                  disabled={isReadOnly}
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2 mt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 bg-slate-300 hover:bg-slate-400 border border-slate-400 text-slate-850 font-bold rounded cursor-pointer transition-colors"
            >
              종료 / 닫기
            </button>
            {!isReadOnly && (
              <button
                type="submit"
                className="px-6 py-2 bg-sky-500 hover:bg-sky-600 border border-sky-600 text-white font-bold rounded cursor-pointer transition-colors shadow-md"
              >
                등록완료
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
