/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Student {
  id: string;
  name: string;
  age: number | string;
  gradeClass: string; // 수강반
  fatherName: string; // 가족 (부)
  motherName: string; // 가족 (모)
  phoneStudent: string; // 연락처 (학생)
  phoneParent: string; // 연락처 (부모)
  shuttleBus: '1호차' | '2호차' | '개인등원';
  shuttleDetail?: string; // 개인등원 상세 (예: 부모님 차)
  address: string; // 거주지
  zipCode: string; // 우편번호
  gender: '남' | '여';
  status: '재학중' | '휴학' | '퇴원';
  level: 'A' | 'B' | 'C'; // 등급
  registrationDate: string; // 등록일
  paymentStatus: '완납' | '미납';
  paidAmount: number; // 수납금액
  unpaidAmount: number; // 미납금액
  unpaidReason?: string; // 미납사유
  notes: string; // 비고 / 메모
  schoolGrade: string; // 학년 (예: 초등3, 중등1)
  schoolName: string; // 학교명
  attendanceRate: number; // 출석률 (%)
  recentConsultDate: string; // 최근상담일
}

export interface Consultation {
  id: string;
  studentId: string;
  consultDate: string;
  studentName: string;
  phone: string;
  age: number | string;
  zipCode: string;
  status: '등록' | '미등록';
  notes: string;
}

export interface Attendance {
  id: string;
  studentName: string;
  date: string; // YYYY-MM-DD
  status: '출석' | '결석' | '지각' | '조퇴';
  memo: string;
}

export interface DischargeRecord {
  id: string;
  studentName: string;
  age: number | string;
  gradeClass: string;
  fatherName: string;
  motherName: string;
  phoneStudent: string;
  phoneParent: string;
  reasonSummary: string; // 사유 요약
  registrationDate: string; // 등록일
  dischargeDate: string; // 종료일(퇴원일)
  reasonDetail: string; // 사유 (텍스트)
  status: '휴원' | '장기결석' | '재등록 예정' | '퇴원' | '상담필요';
}

export interface TimeTableSlot {
  id: string;
  timeSlot: string; // "3 : 55 ~ 4 : 45" 등
  startTime: string; // "3 : 55"
  endTime: string; // "4 : 45"
  teacher: string;
  students: string;
  textbook?: string; // 교재관리에서 쓰는 사용교재
}

export interface ShuttleVehicle {
  id: '1호차' | '2호차';
  name: string; // "1 호 차"
  type: string; // 차량 종류 (예: 봉고, 버스)
  number: string; // 차량 번호 (예: 12가 3456)
  slots: {
    time: string; // "3 : 55", "4 : 50" 등
    students: string; // 탑승학생
    locations: string; // 탑승위치
  }[];
}

export interface ErrorNoteWeek {
  id: string;
  timeRange: string; // "3:55-4:45" 등
  studentBook: string; // 학생명 {교재}
  monday: string;
  tuesday: string;
  wednesday: string;
  thursday: string;
  friday: string;
}

export interface CustomClassPlan {
  id: string;
  studentId: string;
  studentName: string;
  age: number | string;
  gradeClass: string;
  shuttleBus: string;
  shuttleDetail?: string;
  notes: string;
  plan: string;
}
