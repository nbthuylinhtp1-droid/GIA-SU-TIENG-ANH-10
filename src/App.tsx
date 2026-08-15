import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { ExamPracticeView } from './components/ExamPracticeView';
import { OverviewView } from './components/OverviewView';
import { UnitDetailView } from './components/UnitDetailView';
import { GrammarMatrixView } from './components/GrammarMatrixView';
import { GlossaryView } from './components/GlossaryView';
import { ReviewsExamView } from './components/ReviewsExamView';
import { AIAssistantView } from './components/AIAssistantView';
import { allUnits } from './data/units';
import { comprehensiveGlossary } from './data/glossaryData';
import { playEnglishAudio } from './utils/audio';
import { StudentInfo } from './types';
import { BookOpen, Search, Volume2, ArrowRight, Sparkles, GraduationCap, Target, Heart } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('exam-practice');
  const [currentUnitNumber, setCurrentUnitNumber] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Student Info state with localStorage persistence
  const [studentInfo, setStudentInfo] = useState<StudentInfo>(() => {
    try {
      const saved = localStorage.getItem('gia_su_student_info');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return { name: 'Nguyễn Văn An', className: '10A1' };
  });

  // Save student info
  useEffect(() => {
    try {
      localStorage.setItem('gia_su_student_info', JSON.stringify(studentInfo));
    } catch (e) {}
  }, [studentInfo]);

  const handleSelectUnit = (unitNum: number) => {
    setCurrentUnitNumber(unitNum);
    setActiveTab('units');
  };

  // Search Results filtering
  const matchingUnits = searchQuery.trim()
    ? allUnits.filter(
        u =>
          u.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          u.overview.toLowerCase().includes(searchQuery.toLowerCase()) ||
          `unit ${u.unitNumber}`.includes(searchQuery.toLowerCase())
      )
    : [];

  const matchingVocab = searchQuery.trim()
    ? comprehensiveGlossary.filter(
        v =>
          v.word.toLowerCase().includes(searchQuery.toLowerCase()) ||
          v.meaningVi.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50/50 via-slate-50 to-orange-50/30 text-slate-900 flex flex-col font-sans antialiased selection:bg-orange-500 selection:text-white">
      {/* Top Navigation */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        studentInfo={studentInfo}
        setStudentInfo={setStudentInfo}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {/* Global Search Results Overlay/View if search active */}
        {searchQuery.trim() !== '' ? (
          <div className="space-y-6 pb-12">
            <div className="flex items-center justify-between bg-white p-5 rounded-2xl border-2 border-blue-100 shadow-sm">
              <div className="flex items-center space-x-2.5">
                <Search className="w-5 h-5 text-orange-500" />
                <h2 className="text-lg font-bold text-slate-900">
                  Kết quả tìm kiếm cho: <span className="text-blue-600 font-black">"{searchQuery}"</span>
                </h2>
              </div>
              <button
                onClick={() => setSearchQuery('')}
                className="text-xs text-slate-600 hover:text-white hover:bg-orange-500 bg-slate-100 px-3.5 py-2 rounded-xl font-bold transition-all"
              >
                Đóng tìm kiếm
              </button>
            </div>

            {/* Units Matched */}
            {matchingUnits.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-xs font-black text-blue-900 uppercase tracking-wider">
                  Bài học liên quan ({matchingUnits.length})
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {matchingUnits.map(u => (
                    <div
                      key={u.unitNumber}
                      onClick={() => {
                        handleSelectUnit(u.unitNumber);
                        setSearchQuery('');
                      }}
                      className="p-4 rounded-2xl bg-white border-2 border-slate-200 hover:border-orange-400 shadow-sm cursor-pointer transition-all flex items-center justify-between group"
                    >
                      <div className="flex items-center space-x-3">
                        <span className="w-9 h-9 rounded-xl bg-blue-600 group-hover:bg-orange-500 text-white font-black text-xs flex items-center justify-center transition-colors">
                          U{u.unitNumber}
                        </span>
                        <div>
                          <h4 className="font-extrabold text-slate-900 group-hover:text-orange-600">
                            Unit {u.unitNumber}: {u.title}
                          </h4>
                          <p className="text-xs text-slate-500 line-clamp-1">{u.overview}</p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-orange-500 transition-transform group-hover:translate-x-1" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Vocab Matched */}
            {matchingVocab.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-xs font-black text-orange-900 uppercase tracking-wider">
                  Từ vựng liên quan ({matchingVocab.length})
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {matchingVocab.map(v => (
                    <div
                      key={v.id}
                      className="p-4 rounded-2xl bg-white border-2 border-slate-200 hover:border-blue-300 shadow-sm flex items-center justify-between transition-all"
                    >
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-black text-base text-slate-900">{v.word}</span>
                          <span className="text-xs bg-blue-50 text-blue-800 border border-blue-200 px-2 py-0.5 rounded-md font-mono font-bold">
                            {v.type}
                          </span>
                        </div>
                        <p className="text-xs text-blue-700 font-mono font-semibold">{v.ipa}</p>
                        <p className="text-xs font-bold text-slate-900 mt-1">🇻🇳 {v.meaningVi}</p>
                      </div>
                      <button
                        onClick={() => playEnglishAudio(v.word)}
                        className="p-2.5 rounded-xl bg-orange-50 text-orange-600 hover:bg-orange-500 hover:text-white transition-colors shadow-sm"
                        title="Nghe phát âm"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {matchingUnits.length === 0 && matchingVocab.length === 0 && (
              <div className="text-center py-16 bg-white rounded-3xl border-2 border-slate-200 text-slate-500 space-y-2">
                <p className="text-base font-bold text-slate-700">Không tìm thấy nội dung phù hợp với "{searchQuery}".</p>
                <p className="text-xs text-slate-500">Hãy thử tìm theo tên bài học (vd: Family, Environment, Music) hoặc từ khóa ngữ pháp.</p>
              </div>
            )}
          </div>
        ) : (
          <>
            {activeTab === 'exam-practice' && (
              <ExamPracticeView
                studentInfo={studentInfo}
                setStudentInfo={setStudentInfo}
                onNavigateToUnit={handleSelectUnit}
              />
            )}
            {activeTab === 'overview' && <OverviewView onSelectUnit={handleSelectUnit} />}
            {activeTab === 'units' && (
              <UnitDetailView
                currentUnitNumber={currentUnitNumber}
                onSelectUnit={setCurrentUnitNumber}
              />
            )}
            {activeTab === 'grammar' && <GrammarMatrixView />}
            {activeTab === 'glossary' && <GlossaryView />}
            {activeTab === 'reviews' && <ReviewsExamView />}
            {activeTab === 'ai-tutor' && <AIAssistantView />}
          </>
        )}
      </main>

      {/* Educational Footer with Bright Blue & Orange Accents */}
      <footer className="bg-gradient-to-r from-blue-900 via-blue-950 to-indigo-950 text-blue-200 text-xs border-t border-blue-800/40 mt-12 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="space-y-1.5 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-orange-400 animate-pulse" />
              <p className="text-white font-black text-sm uppercase tracking-wide">
                GIA SƯ TIẾNG ANH LỚP 10 • GLOBAL SUCCESS
              </p>
            </div>
            <p className="text-amber-200 font-bold">
              Tác giả biên soạn: <strong className="text-white">Thạc sĩ, Nhà giáo Ưu tú NGUYỄN BÙI THÙY LINH</strong>
            </p>
            <p className="text-blue-300 text-[11px]">
              Ứng dụng ôn tập, luyện thi trắc nghiệm thông minh & phân tích toàn diện sách giáo khoa Tiếng Anh 10 (Kết Nối Tri Thức Với Cuộc Sống).
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 text-blue-200 font-semibold text-[11px]">
            <span className="bg-orange-500 text-white font-bold px-2.5 py-1 rounded-lg shadow-sm">
              Đề thi tối đa 30 câu
            </span>
            <span className="bg-blue-800/80 px-2.5 py-1 rounded-lg border border-blue-700">
              3 Mức độ nhận thức
            </span>
            <span className="bg-blue-800/80 px-2.5 py-1 rounded-lg border border-blue-700">
              10 Units Sách GK
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

