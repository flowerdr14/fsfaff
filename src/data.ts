/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Student, Consultation, Attendance, DischargeRecord, TimeTableSlot, ShuttleVehicle, ErrorNoteWeek, CustomClassPlan } from './types';

export const initialStudents: Student[] = [
  {
    id: 'st-01',
    name: '김민준',
    age: 11,
    gradeClass: '초등 수학A반',
    fatherName: '김아빠',
    motherName: '이엄마',
    phoneStudent: '010-1234-5678',
    phoneParent: '010-5678-1234',
    shuttleBus: '1호차',
    address: '서울특별시 서초구 반포동 반포아파트 101동',
    zipCode: '06543',
    gender: '남',
    status: '재학중',
    level: 'A',
    registrationDate: '2026-03-02',
    paymentStatus: '완납',
    paidAmount: 250000,
    unpaidAmount: 0,
    unpaidReason: '5월 10일 신한카드 수납 완료 (형제 할인 5% 일괄 적용)',
    notes: '수학적 이해도가 뛰어나나 연산 실수가 가끔 있음.',
    schoolGrade: '초등 4학년',
    schoolName: '반포초등학교',
    attendanceRate: 98,
    recentConsultDate: '2026-05-12'
  },
  {
    id: 'st-02',
    name: '박서연',
    age: 12,
    gradeClass: '초등 영어B반',
    fatherName: '박아빠',
    motherName: '최엄마',
    phoneStudent: '010-8765-4321',
    phoneParent: '010-4321-8765',
    shuttleBus: '2호차',
    address: '서울특별시 강남구 대치동 은마아파트 202동',
    zipCode: '06290',
    gender: '여',
    status: '재학중',
    level: 'B',
    registrationDate: '2026-02-10',
    paymentStatus: '미납',
    paidAmount: 0,
    unpaidAmount: 280000,
    unpaidReason: '학부모 해외 출장으로 5월분 납부 지연 (6월 초 합산 송금 약속)',
    notes: '영단어 암기 속도가 빠름. 발표 능력이 우수함.',
    schoolGrade: '초등 5학년',
    schoolName: '대치초등학교',
    attendanceRate: 92,
    recentConsultDate: '2026-05-20'
  },
  {
    id: 'st-03',
    name: '이도현',
    age: 10,
    gradeClass: '초등 국어A반',
    fatherName: '이아빠',
    motherName: '정엄마',
    phoneStudent: '010-3456-7890',
    phoneParent: '010-7890-3456',
    shuttleBus: '개인등원',
    shuttleDetail: '부모님 픽업',
    address: '서울특별시 송파구 잠실동 엘스아파트 105동',
    zipCode: '05555',
    gender: '남',
    status: '재학중',
    level: 'A',
    registrationDate: '2026-04-01',
    paymentStatus: '완납',
    paidAmount: 220000,
    unpaidAmount: 0,
    unpaidReason: '5월 12일 국민은행 계좌이체 완료 (현금영수증 발행 필)',
    notes: '독서 의욕이 높음. 문해력이 우수한 편.',
    schoolGrade: '초등 3학년',
    schoolName: '잠실초등학교',
    attendanceRate: 100,
    recentConsultDate: '2026-04-30'
  },
  {
    id: 'st-04',
    name: '최예은',
    age: 13,
    gradeClass: '중등 영어A반',
    fatherName: '최아빠',
    motherName: '윤엄마',
    phoneStudent: '010-2345-6789',
    phoneParent: '010-6789-2345',
    shuttleBus: '1호차',
    address: '서울특별시 마포구 도화동 풍림아파트',
    zipCode: '04157',
    gender: '여',
    status: '재학중',
    level: 'C',
    registrationDate: '2026-01-15',
    paymentStatus: '미납',
    paidAmount: 50000,
    unpaidAmount: 300000,
    unpaidReason: '교재 분실 재배치로 인한 일부 수납 보류 (이체 계좌 변경 확인 중)',
    notes: '기초 문법 보강이 시급하여 클리닉 수업 배치 필요.',
    schoolGrade: '중등 1학년',
    schoolName: '도화중학교',
    attendanceRate: 85,
    recentConsultDate: '2026-05-18'
  },
  {
    id: 'st-05',
    name: '정지우',
    age: 14,
    gradeClass: '중등 수학B반',
    fatherName: '정아빠',
    motherName: '김엄마',
    phoneStudent: '010-9876-5432',
    phoneParent: '010-5432-9876',
    shuttleBus: '2호차',
    address: '서울특별시 영등포구 여의도동 삼익아파트',
    zipCode: '07328',
    gender: '여',
    status: '재학중',
    level: 'B',
    registrationDate: '2026-05-02',
    paymentStatus: '완납',
    paidAmount: 320000,
    unpaidAmount: 0,
    unpaidReason: '5월 15일 카카오페이 가맹점 직접 결제 완료',
    notes: '이해는 빠르지만 심화 문제집 복습이 필요함.',
    schoolGrade: '중등 2학년',
    schoolName: '여의도중학교',
    attendanceRate: 95,
    recentConsultDate: '2026-05-03'
  }
];

export const initialConsultations: Consultation[] = [
  {
    id: 'con-01',
    studentId: 'st-01',
    consultDate: '2026-05-12',
    studentName: '김민준',
    phone: '010-5678-1234',
    age: 11,
    zipCode: '06543',
    status: '등록',
    notes: '성적이 꾸준히 향상하고 있지만 시험 불안증이 약간 있어 격려해 줌. 경시대회 참가 제안.'
  },
  {
    id: 'con-02',
    studentId: 'st-02',
    consultDate: '2026-05-20',
    studentName: '박서연',
    phone: '010-4321-8765',
    age: 12,
    zipCode: '06290',
    status: '등록',
    notes: '학부모 수납 지연 관련 면담 진행. 다음주 월요일 전액 이체 약속하셨음. 수학 교과 대비 방법 가이드.'
  },
  {
    id: 'con-03',
    studentId: '',
    consultDate: '2026-05-25',
    studentName: '강태윤',
    phone: '010-1111-2222',
    age: 9,
    zipCode: '03033',
    status: '미등록',
    notes: '신규 입학 상담. 기초 수학 레벨 테스트 결과 연산 강화반 배치 권유. 학부모 의견 조율중.'
  }
];

export const initialDischargeRecords: DischargeRecord[] = [
  {
    id: 'dis-01',
    studentName: '홍길동',
    age: 13,
    gradeClass: '초등 수학C반',
    fatherName: '홍아빠',
    motherName: '김엄마',
    phoneStudent: '010-9999-8888',
    phoneParent: '010-8888-9999',
    reasonSummary: '가족 영구 귀국 및 지방 이사',
    registrationDate: '2025-06-10',
    dischargeDate: '2026-04-30',
    reasonDetail: '아버님의 지방 발령으로 전 가족이 세종시로 이사하게 됨. 출중한 성적으로 아쉬운 송별.',
    status: '퇴원'
  },
  {
    id: 'dis-02',
    studentName: '윤하은',
    age: 14,
    gradeClass: '중등 영어C반',
    fatherName: '윤아빠',
    motherName: '한엄마',
    phoneStudent: '010-4444-5555',
    phoneParent: '010-5555-4444',
    reasonSummary: '장기 해외 연수 (3개월)',
    registrationDate: '2025-11-01',
    dischargeDate: '2026-05-15',
    reasonDetail: '여름 방학 동안 캐나다 단기 어학 연수로 한 학기 동안 학원 일시 정지(휴원) 요청.',
    status: '휴원'
  }
];

export const initialTimeTable: TimeTableSlot[] = [
  { id: 'tt-1', timeSlot: '3 : 55 ~ 4 : 45', startTime: '3 : 55', endTime: '4 : 45', teacher: '이성민', students: '김민준, 박서연, 이도현', textbook: '개념원리 수학' },
  { id: 'tt-2', timeSlot: '4 : 50 ~ 5 : 40', startTime: '4 : 50', endTime: '5 : 40', teacher: '한주희', students: '최예은, 정지우, 강태윤', textbook: '3800제 영문법' },
  { id: 'tt-3', timeSlot: '5 : 45 ~ 6 : 35', startTime: '5 : 45', endTime: '6 : 35', teacher: '김성우', students: '이도현, 김민준', textbook: '자이스토리 독해' },
  { id: 'tt-4', timeSlot: '6 : 40 ~ 7 : 30', startTime: '6 : 40', endTime: '7 : 30', teacher: '이지해', students: '정지우, 최예은', textbook: '쎈 고등 수학' },
  { id: 'tt-5', timeSlot: '7 : 35 ~ 8 : 25', startTime: '7 : 35', endTime: '8 : 25', teacher: '이성민', students: '김민준, 정지우', textbook: '수학의 바이블' }
];

export const initialShuttleVehicles: ShuttleVehicle[] = [
  {
    id: '1호차',
    name: '1 호 차',
    type: '그랜드 스타렉스 (12인승)',
    number: '서울70바 1102',
    slots: [
      { time: '3 : 55', students: '김민준, 최예은', locations: '사당역 5번출구 -> 반포자이아파트 정문' },
      { time: '4 : 50', students: '강태윤, 이도현', locations: '방배동 현대아파트 백화점 뒤 -> 학원 정문' },
      { time: '5 : 45', students: '김민준, 정지우', locations: '압구정 현대상가 앞 -> 한양아파트 103동' },
      { time: '6 : 40', students: '박서연, 최예은', locations: '잠실엘스 상가주차장 -> 신천역 앞' },
      { time: '7 : 35', students: '정지우', locations: '반포 도서관 앞 -> 서초래미안 정원' }
    ]
  },
  {
    id: '2호차',
    name: '2 호 차',
    type: '현대 쏠라티 (15인승)',
    number: '경기72아 9845',
    slots: [
      { time: '3 : 55', students: '박서연, 정지우', locations: '대치동 은마상가 농협 앞 -> 대치중 정문' },
      { time: '4 : 50', students: '최예은, 정지우', locations: '개포주공 5단지 파출소 앞 -> 학원 정문' },
      { time: '5 : 45', students: '이도현', locations: '잠실 리센츠 정문 버스정류장 -> 파인애플상가' },
      { time: '6 : 40', students: '김민준', locations: '여의도 삼익아파트 우체통 앞 -> 시범상가' },
      { time: '7 : 35', students: '강태윤, 박서연', locations: '교대역 13번출구 지하철역 -> 도화타운' }
    ]
  }
];

export const initialErrorNoteWeek: ErrorNoteWeek[] = [
  {
    id: 'en-1',
    timeRange: '3:55-4:45',
    studentBook: '김민준 {개념원리}',
    monday: '2단원 인수분해 오답풀이',
    tuesday: '자가테스트 미진구 보강',
    wednesday: '복소수 기초 개념 재수업',
    thursday: '오답 정리 노트 작성 완료',
    friday: '주간 오답 클리닉 완결 및 통과'
  },
  {
    id: 'en-2',
    timeRange: '4:50-5:40',
    studentBook: '박서연 {기적의 계산법}',
    monday: '소수 나눗셈 집중 연습',
    tuesday: '분수의 난이도 조절 테스트',
    wednesday: '서술형 오리지널 피드백',
    thursday: '연산 스피드 단축 클리닉',
    friday: '수행평가 완벽 대비 복습'
  },
  {
    id: 'en-3',
    timeRange: '5:45-6:35',
    studentBook: '최예은 {3800제 영문법}',
    monday: '관계대명사 관계부사 정리',
    tuesday: '시제 일치 보강 노트',
    wednesday: '수동태 틀린 문항 수정',
    thursday: '영작 피드백 구문 첨삭',
    friday: '영어 단어 및 단원 평가 완료'
  }
];

export const initialCustomClassPlans: CustomClassPlan[] = [
  {
    id: 'pl-1',
    studentId: 'st-01',
    studentName: '김민준',
    age: 11,
    gradeClass: '초등 수학A반',
    shuttleBus: '1호차',
    notes: '초등 수학 기본과 심화를 병행하여 연산 가속화 예정.',
    plan: '1. 월/수/금 테마별 오답 분석 진행\n2. 오답 노트 주말 과제화 유도\n3. 격주 실전 동형 모의고사 10회분 실행'
  },
  {
    id: 'pl-2',
    studentId: 'st-02',
    studentName: '박서연',
    age: 12,
    gradeClass: '초등 영어B반',
    shuttleBus: '2호차',
    notes: '학습 집중도가 높고 활발함. 기복 보완 필요.',
    plan: '1. 문법 보조 프린터 파일 매 수업 제공\n2. 중등 수능 기초 어휘 암기 트레이닝\n3. 본문 쉐도잉 녹음 파일 주 2회 카카오톡 피드백'
  }
];
