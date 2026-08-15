import React, { useState } from 'react';
import { BookOpen, Layers, Sparkles, FileText, CheckCircle2, Volume2, User, GraduationCap, Target, Award, Edit3 } from 'lucide-react';
import { StudentInfo } from '../types';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  studentInfo: StudentInfo;
  setStudentInfo: (info: StudentInfo) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  studentInfo,
  setStudentInfo,
}) => {
  const [showStudentModal, setShowStudentModal] = useState(false);

  const tabs = [
    { id: 'exam-practice', label: '🎯 Luyện Thi & Ôn Tập (30 Câu)', icon: Target, highlight: true },
    { id: 'overview', label: 'Phân Tích Tổng Quan', icon: BookOpen },
    { id: 'units', label: '10 Units Chi Tiết', icon: Layers },
    { id: 'grammar', label: 'Sổ Tay Ngữ Pháp', icon: FileText },
    { id: 'glossary', label: 'Từ Điển & Flashcards', icon: Volume2 },
    { id: 'reviews', label: '4 Bài Ôn & Đề Thi', icon: CheckCircle2 },
    { id: 'ai-tutor', label: 'Gia Sư AI 10', icon: Sparkles },
  ];

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 text-white border-b border-blue-500/30 shadow-lg shadow-blue-900/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header Bar */}
        <div className="flex flex-col lg:flex-row items-center justify-between py-3 gap-3">
          {/* Logo & Brand & Author */}
          <div className="flex items-center space-x-3 cursor-pointer select-none" onClick={() => setActiveTab('exam-practice')}>
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-orange-500 via-amber-400 to-yellow-300 flex items-center justify-center shadow-lg shadow-orange-500/30 text-white font-black text-2xl tracking-tight border-2 border-white/30 shrink-0">
              10
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-black text-xl text-white tracking-tight drop-shadow-sm uppercase">
                  GIA SƯ TIẾNG ANH LỚP 10
                </span>
                <span className="text-[11px] bg-orange-500 text-white px-2.5 py-0.5 rounded-full font-extrabold shadow-sm border border-orange-300/40">
                  Global Success
                </span>
              </div>
              <p className="text-xs text-amber-200 font-bold flex items-center gap-1.5 mt-0.5 flex-wrap">
                <span>Tác giả: <strong className="text-white underline decoration-amber-400 font-extrabold">Thạc sĩ, Nhà giáo Ưu tú NGUYỄN BÙI THÙY LINH</strong></span>
                <span className="text-blue-200 hidden sm:inline">•</span>
                <span className="text-blue-100 font-normal hidden sm:inline">Hệ thống ôn luyện & thi trắc nghiệm thông minh</span>
              </p>
            </div>
          </div>

          {/* Right Side: Student Info Badge & Quick Search */}
          <div className="flex items-center gap-3 w-full lg:w-auto justify-between lg:justify-end">
            {/* Student Info Capsule */}
            <div
              onClick={() => setShowStudentModal(true)}
              className="bg-white/15 hover:bg-white/25 backdrop-blur-md px-3.5 py-1.5 rounded-2xl border border-white/30 cursor-pointer transition-all flex items-center gap-2.5 shadow-sm text-left group"
              title="Nhấn để đổi tên học sinh hoặc lớp học"
            >
              <div className="w-8 h-8 rounded-xl bg-orange-500 text-white flex items-center justify-center font-bold text-xs shadow-sm">
                <User className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] uppercase font-bold text-blue-200 flex items-center gap-1">
                  <span>Học Sinh</span>
                  <Edit3 className="w-3 h-3 opacity-70 group-hover:opacity-100" />
                </div>
                <div className="text-xs font-black text-white truncate max-w-[130px] sm:max-w-[160px]">
                  {studentInfo.name || 'Nhập tên HS'} • {studentInfo.className || 'Lớp 10'}
                </div>
              </div>
            </div>

            {/* Quick Search */}
            <div className="w-48 sm:w-64 relative">
              <input
                type="text"
                placeholder="Tìm từ vựng, Unit..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/15 backdrop-blur-md text-xs text-white placeholder-blue-200 px-3 py-2 pl-8 rounded-xl border border-white/25 focus:outline-none focus:bg-white focus:text-slate-900 focus:placeholder-slate-400 focus:ring-2 focus:ring-orange-400 transition-all shadow-inner"
              />
              <svg
                className="w-3.5 h-3.5 text-blue-200 absolute left-2.5 top-2.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2 top-2 text-[10px] text-white hover:text-orange-200 bg-black/20 px-1 py-0.5 rounded"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center space-x-1.5 overflow-x-auto no-scrollbar py-2 border-t border-white/15">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-orange-500 text-white shadow-md shadow-orange-950/20 border border-orange-400 scale-[1.02]'
                    : tab.highlight
                    ? 'bg-white/20 text-amber-200 hover:bg-white/30 border border-amber-300/40'
                    : 'text-blue-100 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : tab.highlight ? 'text-amber-300' : 'text-blue-200'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Student Info Quick Edit Modal */}
      {showStudentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-white text-slate-900 rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center font-bold">
                  <User className="w-4 h-4" />
                </div>
                <h3 className="font-extrabold text-base text-slate-800">Cập Nhật Thông Tin Học Sinh</h3>
              </div>
              <button
                onClick={() => setShowStudentModal(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">
                  Họ và Tên Học Sinh
                </label>
                <input
                  type="text"
                  value={studentInfo.name}
                  onChange={(e) => setStudentInfo({ ...studentInfo, name: e.target.value })}
                  placeholder="Ví dụ: Nguyễn Văn An"
                  className="w-full px-3.5 py-2.5 bg-slate-50 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-bold text-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">
                  Lớp Học
                </label>
                <input
                  type="text"
                  value={studentInfo.className}
                  onChange={(e) => setStudentInfo({ ...studentInfo, className: e.target.value })}
                  placeholder="Ví dụ: 10A1 - THPT"
                  className="w-full px-3.5 py-2.5 bg-slate-50 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-bold text-slate-800"
                />
              </div>
            </div>

            <div className="pt-3 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowStudentModal(false)}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-md"
              >
                Lưu & Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

