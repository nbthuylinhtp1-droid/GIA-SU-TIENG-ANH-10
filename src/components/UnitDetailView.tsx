import React, { useState } from 'react';
import { UnitData } from '../types';
import { allUnits } from '../data/units';
import { playEnglishAudio } from '../utils/audio';
import { playVictorySound, playEncouragingSound, triggerGrandCelebration } from '../utils/soundEffects';
import {
  Volume2,
  BookOpen,
  FileText,
  MessageSquare,
  Globe,
  Award,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  Eye,
  EyeOff,
  Flame,
  PartyPopper,
  HeartHandshake
} from 'lucide-react';

interface UnitDetailViewProps {
  currentUnitNumber: number;
  onSelectUnit: (unitNum: number) => void;
}

export const UnitDetailView: React.FC<UnitDetailViewProps> = ({
  currentUnitNumber,
  onSelectUnit
}) => {
  const unit = allUnits.find(u => u.unitNumber === currentUnitNumber) || allUnits[0];
  const [activeSection, setActiveSection] = useState<'overview' | 'pronunciation' | 'vocabulary' | 'grammar' | 'skills' | 'clil' | 'project' | 'quiz'>('overview');
  const [activeSkillTab, setActiveSkillTab] = useState<'reading' | 'speaking' | 'listening' | 'writing'>('reading');
  const [showTranslations, setShowTranslations] = useState<boolean>(true);

  // Quiz state for this unit
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [showQuizResults, setShowQuizResults] = useState<boolean>(false);
  const [feedbackStatus, setFeedbackStatus] = useState<'perfect' | 'encouraging' | null>(null);

  const sections = [
    { id: 'overview', label: 'Mục Tiêu & Tổng Quan', icon: BookOpen },
    { id: 'pronunciation', label: 'Ngữ Âm (Pronunciation)', icon: Volume2 },
    { id: 'vocabulary', label: 'Từ Vựng (Vocabulary)', icon: FileText },
    { id: 'grammar', label: 'Ngữ Pháp (Grammar)', icon: Sparkles },
    { id: 'skills', label: '4 Kỹ Năng (Skills)', icon: Globe },
    { id: 'clil', label: 'Giao Tiếp & CLIL', icon: MessageSquare },
    { id: 'project', label: 'Dự Án (Project)', icon: Award },
    { id: 'quiz', label: 'Luyện Tập Trắc Nghiệm', icon: CheckCircle2 }
  ];

  const handleSelectQuizAnswer = (questionId: string, option: string) => {
    setUserAnswers(prev => ({ ...prev, [questionId]: option }));
  };

  const handleCheckQuiz = () => {
    setShowQuizResults(true);

    let correctCount = 0;
    const total = unit.quizQuestions.length;

    unit.quizQuestions.forEach(q => {
      if (userAnswers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });

    if (correctCount === total && total > 0) {
      // 100% Correct: Grand Celebration Fanfare + Confetti Flowers
      setFeedbackStatus('perfect');
      playVictorySound();
      triggerGrandCelebration();
    } else if (correctCount >= total * 0.7) {
      // Good score: Fanfare + Confetti
      setFeedbackStatus('perfect');
      playVictorySound();
      triggerGrandCelebration();
    } else {
      // Made mistakes: Soft encouraging chime
      setFeedbackStatus('encouraging');
      playEncouragingSound();
    }
  };

  const handleResetQuiz = () => {
    setUserAnswers({});
    setShowQuizResults(false);
    setFeedbackStatus(null);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Unit Switcher Top Bar (Vibrant Blue & Orange) */}
      <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 text-white p-4 sm:p-5 rounded-2xl shadow-lg shadow-blue-500/10 border border-blue-400/30 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3 w-full md:w-auto">
          <button
            disabled={unit.unitNumber <= 1}
            onClick={() => onSelectUnit(unit.unitNumber - 1)}
            className="p-2.5 rounded-xl bg-white/15 hover:bg-white/25 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            title="Unit trước"
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>

          <div className="flex-1 md:flex-initial">
            <div className="flex items-center gap-2">
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-orange-500 text-white font-extrabold shadow-sm uppercase">
                Unit {unit.unitNumber}
              </span>
              <span className="text-xs text-blue-100 font-medium">{unit.pageRange}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">{unit.title}</h2>
          </div>

          <button
            disabled={unit.unitNumber >= allUnits.length}
            onClick={() => onSelectUnit(unit.unitNumber + 1)}
            className="p-2.5 rounded-xl bg-white/15 hover:bg-white/25 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            title="Unit tiếp theo"
          >
            <ChevronRight className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Quick select pills */}
        <div className="flex items-center space-x-1.5 overflow-x-auto max-w-full no-scrollbar py-1">
          {allUnits.map(u => (
            <button
              key={u.unitNumber}
              onClick={() => onSelectUnit(u.unitNumber)}
              className={`w-9 h-9 rounded-xl text-xs font-black transition-all flex items-center justify-center ${
                u.unitNumber === unit.unitNumber
                  ? 'bg-orange-500 text-white ring-2 ring-white shadow-md scale-105'
                  : 'bg-white/15 text-blue-100 hover:bg-white/25 hover:text-white'
              }`}
            >
              {u.unitNumber}
            </button>
          ))}
        </div>
      </div>

      {/* Internal Unit Sub-navigation Tabs */}
      <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar pb-2">
        {sections.map(sec => {
          const Icon = sec.icon;
          const isActive = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              onClick={() => setActiveSection(sec.id as any)}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all whitespace-nowrap ${
                isActive
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20 scale-[1.02]'
                  : 'bg-white text-slate-700 hover:bg-blue-50 border border-slate-200 hover:border-blue-300'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-orange-300' : 'text-blue-600'}`} />
              <span>{sec.label}</span>
            </button>
          );
        })}
      </div>

      {/* SECTION 1: OVERVIEW & OBJECTIVES */}
      {activeSection === 'overview' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border-2 border-blue-100 p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
                <BookOpen className="w-4 h-4" />
              </div>
              <h3 className="text-xl font-extrabold text-slate-900">Tổng Quan Chủ Đề Bài Học</h3>
            </div>
            <p className="text-slate-700 leading-relaxed text-sm sm:text-base bg-blue-50/50 p-5 rounded-2xl border border-blue-100 font-medium">
              {unit.overview}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl border-2 border-blue-100 p-5 shadow-sm space-y-3">
              <div className="flex items-center space-x-2 text-blue-700 font-bold text-sm">
                <span className="w-3 h-3 rounded-full bg-blue-600" />
                <h4>Mục Tiêu Kiến Thức (Knowledge)</h4>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                {unit.pedagogicalObjectives.knowledge.map((k, i) => (
                  <li key={i} className="flex items-start space-x-2">
                    <span className="text-blue-500 font-bold">•</span>
                    <span>{k}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl border-2 border-orange-100 p-5 shadow-sm space-y-3">
              <div className="flex items-center space-x-2 text-orange-700 font-bold text-sm">
                <span className="w-3 h-3 rounded-full bg-orange-500" />
                <h4>Mục Tiêu Kỹ Năng (Skills)</h4>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                {unit.pedagogicalObjectives.skills.map((s, i) => (
                  <li key={i} className="flex items-start space-x-2">
                    <span className="text-orange-500 font-bold">•</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl border-2 border-amber-100 p-5 shadow-sm space-y-3">
              <div className="flex items-center space-x-2 text-amber-800 font-bold text-sm">
                <span className="w-3 h-3 rounded-full bg-amber-500" />
                <h4>Thái Độ & Phẩm Chất (Attitudes)</h4>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                {unit.pedagogicalObjectives.attitudes.map((a, i) => (
                  <li key={i} className="flex items-start space-x-2">
                    <span className="text-amber-500 font-bold">•</span>
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: PRONUNCIATION */}
      {activeSection === 'pronunciation' && (
        <div className="bg-white rounded-2xl border-2 border-blue-100 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-orange-700 bg-orange-100 px-3 py-1 rounded-full">
                Ngữ Âm Trọng Tâm
              </span>
              <h3 className="text-2xl font-black text-slate-900 mt-2">{unit.pronunciation.soundOrPattern}</h3>
            </div>
            <span className="text-xs text-blue-700 font-bold bg-blue-50 px-3 py-1.5 rounded-xl border border-blue-200">
              Ấn biểu tượng loa để nghe phát âm
            </span>
          </div>

          <p className="text-sm text-slate-700 leading-relaxed bg-blue-50/40 p-5 rounded-2xl border border-blue-100">
            <strong>Nguyên tắc phát âm:</strong> {unit.pronunciation.description}
          </p>

          {/* Example Words Grid */}
          <div className="space-y-3">
            <h4 className="text-sm font-extrabold text-slate-900">Từ vựng luyện phát âm mẫu:</h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {unit.pronunciation.examples.map((ex, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3.5 rounded-xl border-2 border-slate-200 bg-slate-50/70 hover:border-orange-400 hover:bg-orange-50/40 transition-all group"
                >
                  <div>
                    <span className="font-extrabold text-sm text-slate-900 block">{ex.word}</span>
                    <span className="text-xs font-mono text-blue-700 font-bold">{ex.ipa}</span>
                  </div>
                  <button
                    onClick={() => playEnglishAudio(ex.audioText || ex.word)}
                    className="p-2 rounded-lg bg-white text-blue-600 group-hover:text-white group-hover:bg-orange-500 shadow-sm border border-slate-200 transition-all"
                    title="Nghe phát âm chuẩn"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Practice Sentences */}
          {unit.pronunciation.practiceSentences && (
            <div className="space-y-3 pt-2">
              <h4 className="text-sm font-extrabold text-slate-900">Câu thực hành ngữ cảnh:</h4>
              <div className="space-y-2">
                {unit.pronunciation.practiceSentences.map((sent, i) => (
                  <div key={i} className="flex items-center justify-between p-3.5 rounded-xl bg-blue-50/40 border border-blue-100">
                    <p className="text-sm text-slate-800 font-semibold">{sent}</p>
                    <button
                      onClick={() => playEnglishAudio(sent)}
                      className="p-2 rounded-lg bg-blue-600 text-white hover:bg-orange-500 transition-all flex-shrink-0 ml-3 shadow-sm"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {unit.pronunciation.ruleTip && (
            <div className="p-4 rounded-2xl bg-orange-50 border border-orange-200 text-orange-950 text-xs sm:text-sm">
              <strong>💡 Mẹo ghi nhớ:</strong> {unit.pronunciation.ruleTip}
            </div>
          )}
        </div>
      )}

      {/* SECTION 3: VOCABULARY */}
      {activeSection === 'vocabulary' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-extrabold text-slate-900">
              Danh Sách Từ Vựng Cốt Lõi ({unit.vocabulary.length} Từ / Cụm từ)
            </h3>
            <button
              onClick={() => setShowTranslations(!showTranslations)}
              className="flex items-center space-x-1 text-xs font-bold px-3.5 py-2 rounded-xl border border-blue-200 bg-white hover:bg-blue-50 text-blue-700 shadow-sm"
            >
              {showTranslations ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              <span>{showTranslations ? 'Ẩn nghĩa tiếng Việt' : 'Hiện nghĩa tiếng Việt'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {unit.vocabulary.map((vocab) => (
              <div
                key={vocab.id}
                className="bg-white rounded-2xl border-2 border-slate-200 hover:border-blue-400 p-5 shadow-sm transition-all flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-black text-slate-900">{vocab.word}</span>
                      <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 font-bold">
                        {vocab.type}
                      </span>
                    </div>
                    <button
                      onClick={() => playEnglishAudio(vocab.word)}
                      className="p-2 rounded-xl bg-orange-50 text-orange-600 hover:bg-orange-500 hover:text-white transition-colors shadow-sm"
                      title="Phát âm"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>

                  <span className="text-xs font-mono text-blue-700 font-bold block mb-2">{vocab.ipa}</span>

                  {showTranslations && (
                    <div className="text-sm font-bold text-slate-900 bg-blue-50/60 p-2.5 rounded-xl mb-2 border border-blue-100">
                      🇻🇳 {vocab.meaningVi}
                    </div>
                  )}

                  <div className="text-xs space-y-1 text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <p className="italic text-slate-900 font-medium">"{vocab.exampleEn}"</p>
                    {showTranslations && <p className="text-slate-500">{vocab.exampleVi}</p>}
                  </div>
                </div>

                {vocab.collocations && vocab.collocations.length > 0 && (
                  <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-1">
                    <span className="text-xs text-slate-400 font-bold mr-1">Collocations:</span>
                    {vocab.collocations.map((col, i) => (
                      <span key={i} className="text-xs bg-orange-50 text-orange-800 border border-orange-200 px-2 py-0.5 rounded-md font-medium">
                        {col}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 4: GRAMMAR */}
      {activeSection === 'grammar' && (
        <div className="space-y-6">
          {unit.grammar.map((rule) => (
            <div key={rule.id} className="bg-white rounded-2xl border-2 border-blue-100 p-6 sm:p-8 shadow-sm space-y-4">
              <div className="flex items-center space-x-2 border-b border-slate-100 pb-3">
                <Sparkles className="w-5 h-5 text-orange-500" />
                <h3 className="text-xl font-extrabold text-slate-900">{rule.title}</h3>
              </div>

              {/* Formula card */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-900 to-indigo-900 text-white font-mono text-sm leading-relaxed border border-blue-800 shadow-md">
                <span className="text-xs text-orange-300 font-sans block mb-1 font-extrabold uppercase tracking-wider">
                  CÔNG THỨC TRỌNG TÂM:
                </span>
                <pre className="whitespace-pre-wrap font-mono text-amber-200 font-bold">{rule.formula}</pre>
              </div>

              {/* Usage */}
              <div className="space-y-2">
                <h4 className="text-sm font-extrabold text-slate-900">Cách sử dụng & Quy tắc:</h4>
                <ul className="space-y-1.5 text-sm text-slate-700">
                  {rule.usage.map((u, i) => (
                    <li key={i} className="flex items-start space-x-2">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>{u}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Examples */}
              <div className="space-y-2 pt-2">
                <h4 className="text-sm font-extrabold text-slate-900">Ví dụ minh họa chi tiết:</h4>
                <div className="space-y-2">
                  {rule.examples.map((ex, i) => (
                    <div key={i} className="p-3.5 rounded-xl bg-blue-50/50 border border-blue-100 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-slate-900">{ex.en}</span>
                        <button
                          onClick={() => playEnglishAudio(ex.en)}
                          className="p-1.5 text-blue-600 hover:text-orange-600 transition-colors"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-slate-600">{ex.vi}</p>
                      {ex.note && (
                        <p className="text-xs text-orange-900 font-medium bg-orange-50 p-1.5 rounded-lg border border-orange-200">
                          📌 {ex.note}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Common mistakes */}
              {rule.commonMistakes && (
                <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-950 text-xs sm:text-sm space-y-1">
                  <span className="font-bold block text-rose-800">⚠️ Lỗi sai học sinh hay mắc phải:</span>
                  <ul className="list-disc pl-5 space-y-1">
                    {rule.commonMistakes.map((m, idx) => (
                      <li key={idx}>{m}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* SECTION 5: 4 SKILLS INTEGRATION */}
      {activeSection === 'skills' && (
        <div className="space-y-6">
          {/* Sub-skill switcher */}
          <div className="flex items-center space-x-2 bg-slate-200/80 p-1.5 rounded-2xl">
            <button
              onClick={() => setActiveSkillTab('reading')}
              className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all ${
                activeSkillTab === 'reading' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-700 hover:text-blue-700'
              }`}
            >
              📖 Reading (Đọc hiểu)
            </button>
            <button
              onClick={() => setActiveSkillTab('speaking')}
              className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all ${
                activeSkillTab === 'speaking' ? 'bg-orange-500 text-white shadow-md' : 'text-slate-700 hover:text-orange-600'
              }`}
            >
              🗣️ Speaking (Kỹ năng Nói)
            </button>
            <button
              onClick={() => setActiveSkillTab('listening')}
              className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all ${
                activeSkillTab === 'listening' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-700 hover:text-blue-700'
              }`}
            >
              🎧 Listening (Luyện Nghe)
            </button>
            <button
              onClick={() => setActiveSkillTab('writing')}
              className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all ${
                activeSkillTab === 'writing' ? 'bg-orange-500 text-white shadow-md' : 'text-slate-700 hover:text-orange-600'
              }`}
            >
              ✍️ Writing (Luyện Viết)
            </button>
          </div>

          {/* READING TAB */}
          {activeSkillTab === 'reading' && (
            <div className="bg-white rounded-2xl border-2 border-blue-100 p-6 sm:p-8 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <span className="text-xs font-black uppercase text-blue-700 bg-blue-100 px-3 py-1 rounded-full">
                    Reading Comprehension
                  </span>
                  <h3 className="text-xl font-extrabold text-slate-900 mt-2">{unit.skills.reading.topic}</h3>
                </div>
                <button
                  onClick={() => playEnglishAudio(unit.skills.reading.text)}
                  className="flex items-center space-x-1 text-xs px-3.5 py-2 rounded-xl bg-blue-600 text-white hover:bg-orange-500 font-bold transition-all shadow-sm"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Đọc bài</span>
                </button>
              </div>

              {/* Text side-by-side or stacked */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-slate-800 text-sm leading-relaxed space-y-2">
                  <span className="text-xs font-black text-blue-700 uppercase tracking-wider block">
                    🇬🇧 Original English Text:
                  </span>
                  <p className="font-normal">{unit.skills.reading.text}</p>
                </div>
                <div className="p-5 rounded-2xl bg-orange-50/40 border border-orange-100 text-slate-800 text-sm leading-relaxed space-y-2">
                  <span className="text-xs font-black text-orange-700 uppercase tracking-wider block">
                    🇻🇳 Bản dịch tiếng Việt:
                  </span>
                  <p className="font-normal">{unit.skills.reading.translationVi}</p>
                </div>
              </div>

              {/* Key vocabulary from reading */}
              <div className="space-y-2">
                <h4 className="text-sm font-extrabold text-slate-900">Từ khóa trọng tâm trong bài đọc:</h4>
                <div className="flex flex-wrap gap-2">
                  {unit.skills.reading.keyVocabulary.map((kw, i) => (
                    <span key={i} className="text-xs bg-blue-50 text-blue-800 border border-blue-200 px-3 py-1 rounded-lg font-bold">
                      {kw}
                    </span>
                  ))}
                </div>
              </div>

              {/* Comprehension Questions */}
              <div className="space-y-4 pt-2 border-t border-slate-100">
                <h4 className="text-sm font-extrabold text-slate-900">Câu hỏi kiểm tra đọc hiểu (Comprehension Questions):</h4>
                <div className="space-y-3">
                  {unit.skills.reading.comprehensionQuestions.map((q, idx) => (
                    <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
                      <p className="text-sm font-bold text-slate-900">
                        {idx + 1}. {q.question}
                      </p>
                      {q.options && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                          {q.options.map((opt, oIdx) => (
                            <div
                              key={oIdx}
                              className={`p-2.5 rounded-lg text-xs font-semibold border ${
                                opt === q.answer
                                  ? 'bg-blue-100 border-blue-400 text-blue-900 font-extrabold'
                                  : 'bg-white border-slate-200 text-slate-600'
                              }`}
                            >
                              {opt} {opt === q.answer && '✓ (Đáp án đúng)'}
                            </div>
                          ))}
                        </div>
                      )}
                      <div className="text-xs text-slate-600 bg-white p-2.5 rounded-lg border border-slate-100">
                        <span className="font-bold text-blue-700">💡 Giải thích: </span>
                        {q.explanation}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SPEAKING TAB */}
          {activeSkillTab === 'speaking' && (
            <div className="bg-white rounded-2xl border-2 border-orange-100 p-6 sm:p-8 shadow-sm space-y-6">
              <div>
                <span className="text-xs font-black uppercase text-orange-700 bg-orange-100 px-3 py-1 rounded-full">
                  Speaking Activity
                </span>
                <h3 className="text-xl font-extrabold text-slate-900 mt-2">{unit.skills.speaking.topic}</h3>
                <p className="text-sm text-slate-600 mt-1">{unit.skills.speaking.situation}</p>
              </div>

              {/* Useful expressions */}
              <div className="space-y-3">
                <h4 className="text-sm font-extrabold text-slate-900">Mẫu câu giao tiếp hữu ích (Useful Expressions):</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {unit.skills.speaking.usefulExpressions.map((cat, i) => (
                    <div key={i} className="p-4 rounded-xl border border-orange-200 bg-orange-50/40 space-y-2">
                      <span className="text-xs font-bold text-orange-950 uppercase block">{cat.category}</span>
                      <ul className="space-y-1.5 text-xs text-slate-700">
                        {cat.phrases.map((p, pIdx) => (
                          <li key={pIdx} className="flex items-center justify-between">
                            <span>• {p}</span>
                            <button
                              onClick={() => playEnglishAudio(p)}
                              className="p-1 text-orange-600 hover:text-orange-900"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sample Dialogue */}
              {unit.skills.speaking.sampleDialogue && (
                <div className="space-y-3 pt-2 border-t border-slate-100">
                  <h4 className="text-sm font-extrabold text-slate-900">Đoạn hội thoại mẫu (Sample Dialogue):</h4>
                  <div className="space-y-2 bg-slate-50 p-4 rounded-xl border border-slate-200">
                    {unit.skills.speaking.sampleDialogue.map((d, dIdx) => (
                      <div key={dIdx} className="flex items-start space-x-3 text-xs sm:text-sm">
                        <span className="font-bold text-blue-700 min-w-16">{d.speaker}:</span>
                        <div className="space-y-0.5 flex-1">
                          <p className="text-slate-800 font-semibold">{d.text}</p>
                          <p className="text-slate-500 text-xs italic">{d.textVi}</p>
                        </div>
                        <button
                          onClick={() => playEnglishAudio(d.text)}
                          className="p-1 text-slate-400 hover:text-orange-600"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* LISTENING TAB */}
          {activeSkillTab === 'listening' && (
            <div className="bg-white rounded-2xl border-2 border-blue-100 p-6 sm:p-8 shadow-sm space-y-6">
              <div>
                <span className="text-xs font-black uppercase text-blue-700 bg-blue-100 px-3 py-1 rounded-full">
                  Listening Comprehension
                </span>
                <h3 className="text-xl font-extrabold text-slate-900 mt-2">{unit.skills.listening.topic}</h3>
                <p className="text-sm text-slate-600 mt-1">Bối cảnh: {unit.skills.listening.context}</p>
              </div>

              <div className="p-5 rounded-2xl bg-blue-50/50 border border-blue-200 space-y-2">
                <span className="text-xs font-bold text-blue-900 uppercase">Tóm tắt nội dung bài nghe:</span>
                <p className="text-sm text-slate-800 leading-relaxed">{unit.skills.listening.transcriptSummary}</p>
                <button
                  onClick={() => playEnglishAudio(unit.skills.listening.transcriptSummary)}
                  className="flex items-center space-x-1.5 text-xs px-3.5 py-2 rounded-xl bg-blue-600 text-white hover:bg-orange-500 font-bold transition-all mt-2 shadow-sm"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Nghe tóm tắt</span>
                </button>
              </div>

              {/* Sample listening questions */}
              <div className="space-y-3 pt-2">
                <h4 className="text-sm font-extrabold text-slate-900">Câu hỏi trọng tâm bài nghe:</h4>
                <div className="space-y-2">
                  {unit.skills.listening.sampleQuestions.map((sq, i) => (
                    <div key={i} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between">
                      <div className="space-y-1">
                        <span className="text-xs bg-slate-200 text-slate-700 px-2 py-0.5 rounded font-mono font-bold">
                          {sq.type}
                        </span>
                        <p className="text-sm font-bold text-slate-900">{sq.question}</p>
                      </div>
                      <div className="text-xs font-bold text-blue-900 bg-blue-100 px-3 py-1.5 rounded-lg border border-blue-200">
                        Đáp án: {sq.answer}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* WRITING TAB */}
          {activeSkillTab === 'writing' && (
            <div className="bg-white rounded-2xl border-2 border-orange-100 p-6 sm:p-8 shadow-sm space-y-6">
              <div>
                <span className="text-xs font-black uppercase text-orange-700 bg-orange-100 px-3 py-1 rounded-full">
                  Writing Focus ({unit.skills.writing.wordCount})
                </span>
                <h3 className="text-xl font-extrabold text-slate-900 mt-2">{unit.skills.writing.genre}</h3>
                <p className="text-sm text-slate-700 mt-1 font-semibold">Đề bài: {unit.skills.writing.task}</p>
              </div>

              {/* Outline & Structures */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <span className="text-xs font-bold text-slate-900 uppercase">Dàn ý chuẩn (Outline):</span>
                  <ul className="space-y-1 text-xs text-slate-700">
                    {unit.skills.writing.outline.map((out, i) => (
                      <li key={i} className="flex items-start space-x-2">
                        <span className="text-orange-500 font-bold">•</span>
                        <span>{out}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-orange-50/40 border border-orange-200 space-y-2">
                  <span className="text-xs font-bold text-orange-950 uppercase">Cấu trúc câu hữu ích:</span>
                  <ul className="space-y-1 text-xs text-slate-700">
                    {unit.skills.writing.usefulStructures.map((st, i) => (
                      <li key={i} className="flex items-start space-x-2">
                        <span className="text-orange-500 font-bold">✓</span>
                        <span className="font-mono text-slate-800">{st}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Sample Model */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-extrabold text-slate-900">Bài viết mẫu đạt điểm cao (Model Sample):</h4>
                  <button
                    onClick={() => playEnglishAudio(unit.skills.writing.sampleModel)}
                    className="p-2 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white transition-colors"
                    title="Nghe đọc bài mẫu"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-5 rounded-2xl bg-gradient-to-r from-slate-900 to-blue-950 text-white text-xs sm:text-sm font-sans leading-relaxed whitespace-pre-wrap border border-blue-900 shadow-md">
                  {unit.skills.writing.sampleModel}
                </div>

                <div className="p-4 rounded-xl bg-blue-50/60 border border-blue-200 text-xs sm:text-sm text-blue-950 leading-relaxed whitespace-pre-wrap">
                  <span className="font-bold block text-blue-900 mb-1">Dịch nghĩa & Phân tích sư phạm:</span>
                  {unit.skills.writing.sampleModelVi}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* SECTION 6: EVERYDAY ENGLISH & CLIL */}
      {activeSection === 'clil' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Everyday English */}
          <div className="bg-white rounded-2xl border-2 border-blue-100 p-6 shadow-sm space-y-4">
            <div className="flex items-center space-x-2 border-b border-slate-100 pb-3">
              <MessageSquare className="w-5 h-5 text-blue-600" />
              <div>
                <span className="text-xs text-blue-600 uppercase font-bold">Everyday English</span>
                <h3 className="text-base font-extrabold text-slate-900">{unit.communicationAndCLIL.everydayEnglish.functionTitle}</h3>
              </div>
            </div>

            <div className="space-y-3">
              {unit.communicationAndCLIL.everydayEnglish.expressions.map((exp, i) => (
                <div key={i} className="p-3.5 rounded-xl bg-blue-50/40 border border-blue-100 space-y-1.5">
                  <span className="text-xs font-bold text-blue-950 block">{exp.category || exp.context}:</span>
                  <div className="space-y-1">
                    {exp.phrases.map((phrase, pIdx) => (
                      <div key={pIdx} className="flex items-center justify-between text-xs text-slate-700">
                        <span>• {phrase}</span>
                        <button onClick={() => playEnglishAudio(phrase)} className="text-blue-500 hover:text-orange-600">
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {unit.communicationAndCLIL.everydayEnglish.dialogueExample && (
              <div className="p-4 rounded-xl bg-orange-50/50 border border-orange-200 space-y-1 text-xs">
                <span className="font-bold text-orange-950 block mb-1">Ví dụ đoạn hội thoại:</span>
                {unit.communicationAndCLIL.everydayEnglish.dialogueExample.map((d, idx) => (
                  <p key={idx}>
                    <strong>{d.speaker}:</strong> {d.text}
                  </p>
                ))}
              </div>
            )}
          </div>

          {/* Culture / CLIL */}
          <div className="bg-white rounded-2xl border-2 border-orange-100 p-6 shadow-sm space-y-4">
            <div className="flex items-center space-x-2 border-b border-slate-100 pb-3">
              <Globe className="w-5 h-5 text-orange-500" />
              <div>
                <span className="text-xs text-orange-600 uppercase font-bold">
                  {unit.communicationAndCLIL.cultureOrCLIL.type} Integration
                </span>
                <h3 className="text-base font-extrabold text-slate-900">{unit.communicationAndCLIL.cultureOrCLIL.title}</h3>
              </div>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed bg-orange-50/40 p-4 rounded-xl border border-orange-100">
              {unit.communicationAndCLIL.cultureOrCLIL.contentSummary}
            </p>

            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 text-xs sm:text-sm">
              <strong>💡 Ý nghĩa cốt lõi:</strong> {unit.communicationAndCLIL.cultureOrCLIL.keyTakeaway}
            </div>
          </div>
        </div>
      )}

      {/* SECTION 7: PROJECT */}
      {activeSection === 'project' && (
        <div className="bg-white rounded-2xl border-2 border-blue-100 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center space-x-2 border-b border-slate-100 pb-3">
            <Award className="w-5 h-5 text-orange-500" />
            <div>
              <span className="text-xs font-bold text-orange-700 bg-orange-50 px-2.5 py-0.5 rounded">
                Dự Án Học Tập Trải Nghiệm
              </span>
              <h3 className="text-xl font-extrabold text-slate-900 mt-1">{unit.project.title}</h3>
            </div>
          </div>

          <p className="text-sm text-slate-700 bg-blue-50/50 p-5 rounded-2xl border border-blue-100">
            <strong>Nhiệm vụ:</strong> {unit.project.instruction}
          </p>

          <div className="space-y-3">
            <h4 className="text-sm font-extrabold text-slate-900">Các bước thực hiện theo chuẩn SGK:</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {unit.project.steps.map((step, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-start space-x-3">
                  <span className="w-7 h-7 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                    {idx + 1}
                  </span>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SECTION 8: INTERACTIVE QUIZ WITH CELEBRATION & ENCOURAGEMENT SOUNDS */}
      {activeSection === 'quiz' && (
        <div className="bg-white rounded-2xl border-2 border-blue-100 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-orange-700 bg-orange-100 px-3 py-1 rounded-full">
                Luyện tập trắc nghiệm
              </span>
              <h3 className="text-xl font-black text-slate-900 mt-2">Kiểm Tra Nhanh Kiến Thức Unit {unit.unitNumber}</h3>
            </div>
            {showQuizResults && (
              <button
                onClick={handleResetQuiz}
                className="text-xs text-blue-700 hover:text-white hover:bg-blue-600 bg-blue-50 px-4 py-2 rounded-xl border border-blue-200 font-bold transition-all"
              >
                Làm lại
              </button>
            )}
          </div>

          {/* Feedback Banner if results shown */}
          {showQuizResults && feedbackStatus === 'perfect' && (
            <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-400 via-orange-500 to-amber-500 text-white shadow-lg flex items-center space-x-4 animate-bounce">
              <div className="p-3 bg-white/20 rounded-2xl">
                <PartyPopper className="w-8 h-8 text-white" />
              </div>
              <div>
                <h4 className="font-black text-lg">XUẤT SẮC! BẠN ĐÃ LÀM RẤT TỐT! 🎉🎉🎉</h4>
                <p className="text-xs sm:text-sm text-white/95">
                  Chúc mừng bạn đã nắm vững toàn bộ kiến thức của Unit {unit.unitNumber}. Hãy tiếp tục phát huy nhé!
                </p>
              </div>
            </div>
          )}

          {showQuizResults && feedbackStatus === 'encouraging' && (
            <div className="p-5 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-md flex items-center space-x-4">
              <div className="p-3 bg-white/20 rounded-2xl">
                <HeartHandshake className="w-8 h-8 text-amber-300" />
              </div>
              <div>
                <h4 className="font-bold text-base">CỐ LÊN NHÉ, BẠN ĐÃ LÀM RẤT CỐ GẮNG! 💪✨</h4>
                <p className="text-xs sm:text-sm text-blue-100">
                  Hãy đọc kỹ phần giải thích chi tiết bên dưới mỗi câu để hiểu rõ hơn và làm lại để đạt điểm tuyệt đối nhé!
                </p>
              </div>
            </div>
          )}

          <div className="space-y-5">
            {unit.quizQuestions.map((q, idx) => {
              const selected = userAnswers[q.id];
              const isCorrect = selected === q.correctAnswer;
              return (
                <div
                  key={q.id}
                  className={`p-5 rounded-2xl border-2 transition-all ${
                    showQuizResults
                      ? isCorrect
                        ? 'bg-blue-50/50 border-blue-400'
                        : 'bg-orange-50/50 border-orange-300'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-500 uppercase">
                      Câu hỏi 0{idx + 1} • {q.category}
                    </span>
                    {showQuizResults && (
                      <span
                        className={`text-xs font-bold flex items-center gap-1 ${
                          isCorrect ? 'text-blue-700' : 'text-orange-700'
                        }`}
                      >
                        {isCorrect ? <CheckCircle2 className="w-4 h-4 text-blue-600" /> : <XCircle className="w-4 h-4 text-orange-600" />}
                        {isCorrect ? 'Chính xác (+1 điểm)' : 'Chưa chính xác'}
                      </span>
                    )}
                  </div>

                  <p className="text-base font-bold text-slate-900 mb-3">{q.prompt}</p>

                  {q.options && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {q.options.map((opt, oIdx) => {
                        const isOptionSelected = selected === opt;
                        let btnStyle = 'bg-white border-slate-200 text-slate-700 hover:border-blue-400';

                        if (showQuizResults) {
                          if (opt === q.correctAnswer) {
                            btnStyle = 'bg-blue-600 text-white border-blue-600 font-bold';
                          } else if (isOptionSelected && !isCorrect) {
                            btnStyle = 'bg-orange-500 text-white border-orange-500 font-bold';
                          } else {
                            btnStyle = 'bg-slate-100 text-slate-400 border-slate-200';
                          }
                        } else if (isOptionSelected) {
                          btnStyle = 'bg-orange-50 border-orange-500 text-orange-950 font-bold ring-2 ring-orange-400';
                        }

                        return (
                          <button
                            key={oIdx}
                            disabled={showQuizResults}
                            onClick={() => handleSelectQuizAnswer(q.id, opt)}
                            className={`p-3.5 rounded-xl text-xs sm:text-sm text-left border-2 transition-all ${btnStyle}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {showQuizResults && (
                    <div className="mt-3 p-3.5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed">
                      <span className="font-bold text-blue-800">💡 Giải thích chi tiết: </span>
                      {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {!showQuizResults && (
            <div className="pt-3">
              <button
                onClick={handleCheckQuiz}
                className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-black text-sm shadow-lg shadow-orange-500/25 transition-all flex items-center justify-center space-x-2"
              >
                <CheckCircle2 className="w-5 h-5" />
                <span>Nộp Bài & Xem Lời Giải Chi Tiết</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
