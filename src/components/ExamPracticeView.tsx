import React, { useState, useEffect, useRef } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  XCircle,
  Clock,
  User,
  GraduationCap,
  Sparkles,
  RefreshCw,
  Sliders,
  Play,
  RotateCcw,
  Volume2,
  ChevronRight,
  ChevronLeft,
  Filter,
  Check,
  AlertCircle,
  Printer,
  Share2,
  Flame,
  Star,
  Zap,
  Target
} from 'lucide-react';
import { DifficultyLevel, QuizQuestion, StudentInfo, TestConfig, TestResult } from '../types';
import { allUnits } from '../data/units';
import { generateTestQuestions, getAllQuestions } from '../data/questionBank';
import { playVictorySound, playEncouragingSound, triggerGrandCelebration } from '../utils/soundEffects';
import { speakWord } from '../utils/audio';

interface ExamPracticeViewProps {
  studentInfo: StudentInfo;
  setStudentInfo: (info: StudentInfo) => void;
  onNavigateToUnit?: (unitNumber: number) => void;
}

export const ExamPracticeView: React.FC<ExamPracticeViewProps> = ({
  studentInfo,
  setStudentInfo,
  onNavigateToUnit
}) => {
  // Config state
  const [selectedUnits, setSelectedUnits] = useState<number[]>([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('tong_hop');
  const [questionCount, setQuestionCount] = useState<number>(20);
  const [examMode, setExamMode] = useState<'practice' | 'formal'>('practice'); // practice: instant feedback; formal: submit at the end
  const [timedMode, setTimedMode] = useState<boolean>(false);
  const [timeMinutes, setTimeMinutes] = useState<number>(20);

  // Active Test State
  const [isTesting, setIsTesting] = useState<boolean>(false);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [questionFeedback, setQuestionFeedback] = useState<Record<string, { isCorrect: boolean; showExplanation: boolean }>>({});
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const [testResult, setTestResult] = useState<TestResult | null>(null);

  // Timer ref
  const timerRef = useRef<any>(null);

  // Difficulty definitions
  const difficultyOptions = [
    {
      id: 'nhan_biet' as DifficultyLevel,
      name: 'Nhận Biết',
      badge: 'Cơ bản',
      color: 'bg-emerald-50 text-emerald-700 border-emerald-300',
      activeColor: 'bg-emerald-600 text-white border-emerald-600',
      description: 'Nhận diện từ vựng, phát âm, công thức ngữ pháp căn bản.'
    },
    {
      id: 'thong_hieu' as DifficultyLevel,
      name: 'Thông Hiểu',
      badge: 'Trung bình',
      color: 'bg-amber-50 text-amber-700 border-amber-300',
      activeColor: 'bg-amber-500 text-white border-amber-500',
      description: 'Hiểu ngữ cảnh, hòa hợp thì, từ đồng nghĩa/trái nghĩa, đọc hiểu.'
    },
    {
      id: 'van_dung' as DifficultyLevel,
      name: 'Vận Dụng',
      badge: 'Nâng cao',
      color: 'bg-rose-50 text-rose-700 border-rose-300',
      activeColor: 'bg-rose-600 text-white border-rose-600',
      description: 'Tìm lỗi sai, viết lại câu, câu bị động modal, câu điều kiện phức.'
    },
    {
      id: 'tong_hop' as DifficultyLevel,
      name: 'Tổng Hợp 3 Mức Độ',
      badge: 'Chuẩn Đề Thi',
      color: 'bg-indigo-50 text-indigo-700 border-indigo-300',
      activeColor: 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-indigo-600',
      description: 'Ma trận chuẩn đề thi: 40% Nhận biết, 40% Thông hiểu, 20% Vận dụng.'
    }
  ];

  // Unit toggle handlers
  const handleToggleUnit = (uNum: number) => {
    if (selectedUnits.includes(uNum)) {
      if (selectedUnits.length === 1) return; // Keep at least one
      setSelectedUnits(selectedUnits.filter(u => u !== uNum));
    } else {
      setSelectedUnits([...selectedUnits, uNum].sort((a, b) => a - b));
    }
  };

  const handleSelectAllUnits = () => {
    setSelectedUnits([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  };

  const handleSelectTerm1 = () => {
    setSelectedUnits([1, 2, 3, 4, 5]);
  };

  const handleSelectTerm2 = () => {
    setSelectedUnits([6, 7, 8, 9, 10]);
  };

  // Start Test
  const handleStartTest = () => {
    if (!studentInfo.name.trim()) {
      alert('Vui lòng nhập Tên học sinh trước khi bắt đầu ôn tập!');
      return;
    }

    const generated = generateTestQuestions(selectedUnits, difficulty, questionCount);
    if (generated.length === 0) {
      alert('Chưa tìm thấy câu hỏi phù hợp cho các Unit đã chọn. Vui lòng chọn thêm Unit!');
      return;
    }

    setQuestions(generated);
    setCurrentIndex(0);
    setUserAnswers({});
    setQuestionFeedback({});
    setIsFinished(false);
    setTestResult(null);
    setIsTesting(true);

    if (timedMode) {
      setTimeLeft(timeMinutes * 60);
    } else {
      setTimeLeft(0);
    }
  };

  // Countdown timer
  useEffect(() => {
    if (isTesting && timedMode && timeLeft > 0 && !isFinished) {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            handleFinishTest();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isTesting, timedMode, timeLeft, isFinished]);

  // Answer handler
  const handleSelectAnswer = (option: string) => {
    const currentQ = questions[currentIndex];
    if (!currentQ) return;

    // Save answer
    const newAnswers = { ...userAnswers, [currentQ.id]: option };
    setUserAnswers(newAnswers);

    const isCorrect = option.trim().charAt(0).toUpperCase() === currentQ.correctAnswer.trim().charAt(0).toUpperCase() ||
      option.trim().toLowerCase() === currentQ.correctAnswer.trim().toLowerCase() ||
      currentQ.correctAnswer.includes(option);

    if (examMode === 'practice') {
      // Instant feedback mode
      setQuestionFeedback(prev => ({
        ...prev,
        [currentQ.id]: { isCorrect, showExplanation: true }
      }));

      if (isCorrect) {
        playVictorySound();
        triggerGrandCelebration();
      } else {
        playEncouragingSound();
      }
    }
  };

  // Finish test & calculate results
  const handleFinishTest = () => {
    if (timerRef.current) clearInterval(timerRef.current);

    let correctCount = 0;
    questions.forEach(q => {
      const userAns = userAnswers[q.id];
      if (userAns) {
        const isCorrect = userAns.trim().charAt(0).toUpperCase() === q.correctAnswer.trim().charAt(0).toUpperCase() ||
          userAns.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase() ||
          q.correctAnswer.includes(userAns);
        if (isCorrect) correctCount++;
      }
    });

    const score = Number(((correctCount / questions.length) * 10).toFixed(1));
    const timeSpent = timedMode ? (timeMinutes * 60 - timeLeft) : 0;

    const result: TestResult = {
      studentName: studentInfo.name || 'Học sinh',
      className: studentInfo.className || 'Lớp 10',
      date: new Date().toLocaleDateString('vi-VN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      selectedUnits,
      difficulty,
      totalQuestions: questions.length,
      correctAnswersCount: correctCount,
      score,
      timeSpentSeconds: timeSpent,
      userAnswers,
      questions
    };

    setTestResult(result);
    setIsFinished(true);

    if (score >= 8.0) {
      playVictorySound();
      triggerGrandCelebration();
    } else {
      playEncouragingSound();
    }
  };

  // Retake failed questions
  const handleRetakeWrongQuestions = () => {
    if (!testResult) return;
    const wrongQs = testResult.questions.filter(q => {
      const userAns = testResult.userAnswers[q.id];
      if (!userAns) return true;
      const isCorrect = userAns.trim().charAt(0).toUpperCase() === q.correctAnswer.trim().charAt(0).toUpperCase() ||
        userAns.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase() ||
        q.correctAnswer.includes(userAns);
      return !isCorrect;
    });

    if (wrongQs.length === 0) {
      alert('Chúc mừng! Bạn đã làm đúng 100% tất cả các câu hỏi!');
      return;
    }

    setQuestions(wrongQs);
    setCurrentIndex(0);
    setUserAnswers({});
    setQuestionFeedback({});
    setIsFinished(false);
    setTestResult(null);
    setIsTesting(true);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Current Question
  const currentQ = questions[currentIndex];
  const currentFeedback = currentQ ? questionFeedback[currentQ.id] : null;
  const currentSelectedAnswer = currentQ ? userAnswers[currentQ.id] : null;

  // Render Configuration Screen
  if (!isTesting && !isFinished) {
    return (
      <div className="space-y-8 animate-fadeIn max-w-5xl mx-auto pb-16">
        {/* Hero Header */}
        <div className="bg-gradient-to-br from-blue-700 via-blue-600 to-orange-500 rounded-3xl p-6 sm:p-8 text-white shadow-xl shadow-blue-900/15 relative overflow-hidden">
          <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-64 h-64 bg-orange-400/20 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <span className="bg-orange-500 text-white font-extrabold text-xs px-3 py-1 rounded-full uppercase tracking-wider shadow-sm border border-orange-300/40 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> GIA SƯ TIẾNG ANH LỚP 10
                </span>
                <span className="bg-white/20 backdrop-blur-md text-white text-xs px-3 py-1 rounded-full font-semibold border border-white/30">
                  Tác giả: Thạc sĩ, Nhà giáo Ưu tú NGUYỄN BÙI THÙY LINH
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
                Phòng Luyện Thi & Ôn Tập Chuyên Sâu
              </h1>
              <p className="text-blue-100 text-sm sm:text-base mt-1.5 max-w-2xl">
                Hệ thống tạo đề ôn tập thông minh theo ma trận 3 mức độ (Nhận biết, Thông hiểu, Vận dụng) với âm thanh chúc mừng hoành tráng và pháo hoa rực rỡ!
              </p>
            </div>

            {/* Quick Stats Pill */}
            <div className="bg-white/15 backdrop-blur-md p-4 rounded-2xl border border-white/25 flex items-center gap-4 text-center">
              <div>
                <div className="text-2xl font-black text-amber-300">10</div>
                <div className="text-[11px] text-blue-100 uppercase font-bold">Units Sách GK</div>
              </div>
              <div className="w-px h-8 bg-white/20" />
              <div>
                <div className="text-2xl font-black text-orange-300">30</div>
                <div className="text-[11px] text-blue-100 uppercase font-bold">Câu Tối Đa/Đề</div>
              </div>
              <div className="w-px h-8 bg-white/20" />
              <div>
                <div className="text-2xl font-black text-emerald-300">3+1</div>
                <div className="text-[11px] text-blue-100 uppercase font-bold">Mức Độ Đề</div>
              </div>
            </div>
          </div>
        </div>

        {/* Setup Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/80 space-y-8">
          {/* 1. Thông tin Học Sinh */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm">
                1
              </div>
              <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <User className="w-5 h-5 text-blue-600" />
                Thông Tin Học Sinh & Lớp Học
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Họ và Tên Học Sinh <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    value={studentInfo.name}
                    onChange={(e) => setStudentInfo({ ...studentInfo, name: e.target.value })}
                    placeholder="Ví dụ: Nguyễn Văn An"
                    className="w-full pl-10 pr-4 py-2.5 bg-white rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm font-semibold text-slate-800 placeholder-slate-400 shadow-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Lớp Học <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <GraduationCap className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    value={studentInfo.className}
                    onChange={(e) => setStudentInfo({ ...studentInfo, className: e.target.value })}
                    placeholder="Ví dụ: 10A1 - THPT Chuyên"
                    className="w-full pl-10 pr-4 py-2.5 bg-white rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm font-semibold text-slate-800 placeholder-slate-400 shadow-sm"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 2. Chọn Bài Học (Units) */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center font-bold text-sm">
                  2
                </div>
                <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-orange-600" />
                  Chọn Bài Học (Units Cần Ôn Tập)
                </h2>
              </div>

              {/* Quick Select Buttons */}
              <div className="flex items-center gap-2 flex-wrap text-xs">
                <button
                  type="button"
                  onClick={handleSelectAllUnits}
                  className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                    selectedUnits.length === 10
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  Tất cả 10 Units
                </button>
                <button
                  type="button"
                  onClick={handleSelectTerm1}
                  className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                    selectedUnits.length === 5 && selectedUnits.every(u => u <= 5)
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  Học Kỳ 1 (U1-U5)
                </button>
                <button
                  type="button"
                  onClick={handleSelectTerm2}
                  className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                    selectedUnits.length === 5 && selectedUnits.every(u => u >= 6)
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  Học Kỳ 2 (U6-U10)
                </button>
              </div>
            </div>

            {/* Grid of Units */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
              {allUnits.map((u) => {
                const isSelected = selectedUnits.includes(u.unitNumber);
                return (
                  <button
                    key={u.unitNumber}
                    type="button"
                    onClick={() => handleToggleUnit(u.unitNumber)}
                    className={`p-3 rounded-2xl border text-left transition-all relative overflow-hidden flex flex-col justify-between ${
                      isSelected
                        ? 'border-orange-500 bg-orange-50/60 shadow-sm ring-2 ring-orange-400/30'
                        : 'border-slate-200 bg-white hover:border-slate-300 text-slate-600'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className={`text-xs font-black px-2 py-0.5 rounded-md ${
                        isSelected ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-600'
                      }`}>
                        Unit {u.unitNumber}
                      </span>
                      {isSelected ? (
                        <CheckCircle2 className="w-4 h-4 text-orange-600" />
                      ) : (
                        <div className="w-4 h-4 rounded-full border border-slate-300" />
                      )}
                    </div>
                    <div className="text-xs font-bold text-slate-800 line-clamp-1 mt-1">
                      {u.title}
                    </div>
                    <div className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                      {u.pedagogicalObjectives.knowledge[0] || 'Từ vựng & Ngữ pháp'}
                    </div>
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-slate-500 mt-2 italic">
              * Đã chọn <strong className="text-orange-600">{selectedUnits.length}</strong> / 10 bài. Đề ôn tập sẽ trích xuất câu hỏi từ các bài này.
            </p>
          </div>

          {/* 3. Mức Độ Câu Hỏi */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-sm">
                3
              </div>
              <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <Target className="w-5 h-5 text-emerald-600" />
                Mức Độ Nhận Thức (Độ Khó Đề Thi)
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {difficultyOptions.map((opt) => {
                const isActive = difficulty === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDifficulty(opt.id)}
                    className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                      isActive
                        ? `${opt.activeColor} shadow-md scale-[1.02]`
                        : 'border-slate-200 bg-white hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-extrabold text-sm">{opt.name}</span>
                        <span className={`text-[10px] uppercase font-black px-2 py-0.5 rounded-full ${
                          isActive ? 'bg-white/25 text-white' : 'bg-slate-100 text-slate-600'
                        }`}>
                          {opt.badge}
                        </span>
                      </div>
                      <p className={`text-xs ${isActive ? 'text-white/90' : 'text-slate-500'} leading-relaxed`}>
                        {opt.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Số Lượng Câu Hỏi & Chế Độ */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-slate-100">
            {/* Question Count (Max 30) */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-sm">
                    4
                  </div>
                  <h3 className="text-base font-bold text-slate-800">
                    Số Lượng Câu Hỏi (Tối đa 30 câu)
                  </h3>
                </div>
                <span className="text-lg font-black text-purple-700 bg-purple-50 px-3 py-1 rounded-xl border border-purple-200">
                  {questionCount} Câu
                </span>
              </div>

              {/* Slider */}
              <input
                type="range"
                min="5"
                max="30"
                step="5"
                value={questionCount}
                onChange={(e) => setQuestionCount(Number(e.target.value))}
                className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
              />

              {/* Quick Select Preset Buttons */}
              <div className="flex items-center justify-between gap-2 mt-3">
                {[5, 10, 15, 20, 25, 30].map(cnt => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() => setQuestionCount(cnt)}
                    className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                      questionCount === cnt
                        ? 'bg-purple-600 text-white border-purple-600 shadow-sm'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {cnt}
                  </button>
                ))}
              </div>
            </div>

            {/* Mode & Timing */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm">
                  5
                </div>
                <h3 className="text-base font-bold text-slate-800">
                  Chế Độ Làm Bài & Thời Gian
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setExamMode('practice')}
                  className={`p-3 rounded-2xl border text-left transition-all ${
                    examMode === 'practice'
                      ? 'border-blue-600 bg-blue-50/60 ring-2 ring-blue-500/20'
                      : 'border-slate-200 bg-white text-slate-600'
                  }`}
                >
                  <div className="font-bold text-xs text-blue-900 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                    Luyện Tập Tức Thì
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">
                    Biết ngay đúng/sai sau mỗi câu, có âm thanh chúc mừng & pháo hoa.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setExamMode('formal')}
                  className={`p-3 rounded-2xl border text-left transition-all ${
                    examMode === 'formal'
                      ? 'border-blue-600 bg-blue-50/60 ring-2 ring-blue-500/20'
                      : 'border-slate-200 bg-white text-slate-600'
                  }`}
                >
                  <div className="font-bold text-xs text-blue-900 flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-blue-600" />
                    Thi Thử Chuẩn
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">
                    Làm toàn bộ đề, nộp bài tính điểm thang 10 & xem bảng xếp loại.
                  </p>
                </button>
              </div>

              {/* Timed Toggle */}
              <div className="mt-3 flex items-center justify-between bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={timedMode}
                    onChange={(e) => setTimedMode(e.target.checked)}
                    className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
                  />
                  <span>Bật đồng hồ bấm giờ</span>
                </label>

                {timedMode && (
                  <select
                    value={timeMinutes}
                    onChange={(e) => setTimeMinutes(Number(e.target.value))}
                    className="text-xs font-bold text-blue-700 bg-white border border-slate-300 rounded-lg px-2 py-1 focus:outline-none"
                  >
                    <option value={10}>10 phút</option>
                    <option value={15}>15 phút</option>
                    <option value={20}>20 phút</option>
                    <option value={30}>30 phút</option>
                    <option value={45}>45 phút</option>
                  </select>
                )}
              </div>
            </div>
          </div>

          {/* Action Start Button */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-100">
            <div className="text-xs text-slate-500">
              Đề thi tự động tổng hợp từ ngân hàng câu hỏi chuẩn Sách giáo khoa Tiếng Anh 10 Global Success.
            </div>

            <button
              type="button"
              onClick={handleStartTest}
              className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-base rounded-2xl shadow-lg shadow-orange-500/30 transition-all transform active:scale-95 flex items-center justify-center gap-3 border border-orange-400"
            >
              <Play className="w-5 h-5 fill-current" />
              BẮT ĐẦU LÀM BÀI ÔN TẬP
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Render Test Result / Score Card Screen
  if (isFinished && testResult) {
    const isExcellence = testResult.score >= 8.5;
    const isGood = testResult.score >= 6.5 && testResult.score < 8.5;

    return (
      <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn pb-16">
        {/* Certificate / Score Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-200 text-center relative overflow-hidden print:border-none print:shadow-none">
          {/* Background Decorative Rings */}
          <div className="absolute -right-16 -top-16 w-64 h-64 bg-orange-100 rounded-full blur-2xl opacity-60 pointer-events-none" />
          <div className="absolute -left-16 -bottom-16 w-64 h-64 bg-blue-100 rounded-full blur-2xl opacity-60 pointer-events-none" />

          {/* Top Header Badge */}
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-700 to-indigo-700 text-white text-xs px-4 py-1.5 rounded-full font-extrabold uppercase tracking-widest shadow-sm mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" /> PHIẾU BÁO ĐIỂM ÔN TẬP GIA SƯ TIẾNG ANH 10
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight">
            KẾT QUẢ BÀI ÔN TẬP TIẾNG ANH 10
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
            Chương trình Tiếng Anh 10 Global Success • Tác giả: <strong>Thạc sĩ, Nhà giáo Ưu tú NGUYỄN BÙI THÙY LINH</strong>
          </p>

          {/* Student Info Box */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200 my-6 text-left">
            <div>
              <span className="text-[11px] text-slate-500 font-bold uppercase block">Học Sinh</span>
              <span className="text-sm font-extrabold text-blue-700">{testResult.studentName}</span>
            </div>
            <div>
              <span className="text-[11px] text-slate-500 font-bold uppercase block">Lớp Học</span>
              <span className="text-sm font-extrabold text-slate-800">{testResult.className}</span>
            </div>
            <div>
              <span className="text-[11px] text-slate-500 font-bold uppercase block">Mức Độ</span>
              <span className="text-sm font-bold text-orange-600 capitalize">
                {difficultyOptions.find(d => d.id === testResult.difficulty)?.name || 'Tổng hợp'}
              </span>
            </div>
            <div>
              <span className="text-[11px] text-slate-500 font-bold uppercase block">Thời Gian</span>
              <span className="text-sm font-bold text-slate-700">{testResult.date}</span>
            </div>
          </div>

          {/* Big Score Display */}
          <div className="my-8 flex flex-col items-center justify-center">
            <div className={`w-32 h-32 rounded-3xl flex flex-col items-center justify-center shadow-2xl border-4 ${
              isExcellence
                ? 'bg-gradient-to-tr from-amber-400 via-orange-500 to-amber-300 text-white border-amber-200'
                : isGood
                ? 'bg-gradient-to-tr from-blue-600 to-indigo-600 text-white border-blue-200'
                : 'bg-gradient-to-tr from-slate-600 to-slate-700 text-white border-slate-300'
            }`}>
              <span className="text-4xl sm:text-5xl font-black tracking-tight">{testResult.score}</span>
              <span className="text-xs font-bold uppercase tracking-wider text-white/90">Thang điểm 10</span>
            </div>

            <div className="mt-4">
              <span className={`inline-block text-sm sm:text-base font-extrabold px-4 py-1.5 rounded-full ${
                isExcellence
                  ? 'bg-amber-100 text-amber-900 border border-amber-300'
                  : isGood
                  ? 'bg-blue-100 text-blue-900 border border-blue-300'
                  : 'bg-slate-100 text-slate-800 border border-slate-300'
              }`}>
                {isExcellence ? '🎉 XUẤT SẮC - NẮM VỮNG KIẾN THỨC!' : isGood ? '👏 KHÁ GIỎI - PHÁT HUY THÊM NHÉ!' : '💪 CẦN CỐ GẮNG ÔN TẬP THÊM!'}
              </span>
            </div>

            <p className="text-sm text-slate-600 max-w-lg mt-3">
              Bạn đã trả lời đúng <strong className="text-blue-700">{testResult.correctAnswersCount}</strong> trên tổng số <strong>{testResult.totalQuestions}</strong> câu hỏi.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-4 border-t border-slate-100 print:hidden">
            <button
              onClick={handleStartTest}
              className="px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-bold text-sm shadow-md shadow-orange-500/20 transition-all flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Làm Đề Mới
            </button>

            {testResult.correctAnswersCount < testResult.totalQuestions && (
              <button
                onClick={handleRetakeWrongQuestions}
                className="px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-bold text-sm shadow-md shadow-rose-600/20 transition-all flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                Luyện Lại Câu Sai ({testResult.totalQuestions - testResult.correctAnswersCount} câu)
              </button>
            )}

            <button
              onClick={() => setIsTesting(false)}
              className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold text-sm transition-all flex items-center gap-2"
            >
              <Sliders className="w-4 h-4" />
              Cấu Hình Lại
            </button>

            <button
              onClick={() => window.print()}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-sm shadow-md shadow-blue-600/20 transition-all flex items-center gap-2"
            >
              <Printer className="w-4 h-4" />
              In Phiếu Điểm
            </button>
          </div>

          {/* Author Signature */}
          <div className="mt-8 pt-6 border-t border-dashed border-slate-200 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
            <div>Ứng dụng biên soạn hỗ trợ học tập Tiếng Anh 10 Global Success</div>
            <div className="font-bold text-slate-700">Tác giả biên soạn: NGUYỄN BÙI THÙY LINH</div>
          </div>
        </div>

        {/* Detailed Question Review List */}
        <div className="space-y-4">
          <h3 className="text-xl font-extrabold text-slate-800 flex items-center gap-2">
            <CheckCircle2 className="w-6 h-6 text-blue-600" />
            Chi Tiết Lời Giải Từng Câu Hỏi
          </h3>

          <div className="space-y-4">
            {testResult.questions.map((q, idx) => {
              const userAns = testResult.userAnswers[q.id];
              const isCorrect = userAns && (
                userAns.trim().charAt(0).toUpperCase() === q.correctAnswer.trim().charAt(0).toUpperCase() ||
                userAns.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase() ||
                q.correctAnswer.includes(userAns)
              );

              return (
                <div
                  key={q.id}
                  className={`p-5 rounded-2xl border transition-all ${
                    isCorrect
                      ? 'bg-white border-emerald-200 shadow-sm'
                      : 'bg-rose-50/40 border-rose-200 shadow-sm'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="w-7 h-7 rounded-lg bg-blue-100 text-blue-800 flex items-center justify-center font-bold text-xs">
                        {idx + 1}
                      </span>
                      {q.unitNumber && (
                        <span className="text-[11px] font-bold bg-orange-100 text-orange-800 px-2 py-0.5 rounded-md">
                          Unit {q.unitNumber}
                        </span>
                      )}
                      {q.difficulty && (
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md uppercase ${
                          q.difficulty === 'nhan_biet' ? 'bg-emerald-100 text-emerald-800' :
                          q.difficulty === 'thong_hieu' ? 'bg-amber-100 text-amber-800' :
                          'bg-rose-100 text-rose-800'
                        }`}>
                          {q.difficulty === 'nhan_biet' ? 'Nhận biết' : q.difficulty === 'thong_hieu' ? 'Thông hiểu' : 'Vận dụng'}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5">
                      {isCorrect ? (
                        <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                          <CheckCircle2 className="w-4 h-4" /> Chính xác
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">
                          <XCircle className="w-4 h-4" /> Chưa đúng
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="text-sm font-bold text-slate-800 mb-3 flex items-start justify-between gap-2">
                    <span>{q.prompt}</span>
                    <button
                      onClick={() => speakWord(q.prompt)}
                      className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg shrink-0"
                      title="Đọc phát âm"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Options */}
                  {q.options && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
                      {q.options.map(opt => {
                        const isThisUserAns = userAns === opt;
                        const isThisCorrectAns = opt.trim().charAt(0).toUpperCase() === q.correctAnswer.trim().charAt(0).toUpperCase() || q.correctAnswer.includes(opt);

                        let optClass = 'border-slate-200 bg-slate-50 text-slate-700';
                        if (isThisCorrectAns) {
                          optClass = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold ring-1 ring-emerald-400';
                        } else if (isThisUserAns && !isCorrect) {
                          optClass = 'border-rose-500 bg-rose-50 text-rose-900 font-bold';
                        }

                        return (
                          <div key={opt} className={`p-2.5 rounded-xl border text-xs flex items-center justify-between ${optClass}`}>
                            <span>{opt}</span>
                            {isThisCorrectAns && <Check className="w-4 h-4 text-emerald-600 shrink-0" />}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Explanation */}
                  <div className="bg-blue-50/70 p-3 rounded-xl border border-blue-200 text-xs text-blue-900 flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                    <div>
                      <strong>Giải thích chi tiết: </strong>
                      <span>{q.explanation}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Render Active Testing Screen
  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn pb-16">
      {/* Test Bar Header */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Left info */}
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs bg-orange-500 text-white font-black px-2.5 py-0.5 rounded-full">
              GIA SƯ TIẾNG ANH 10
            </span>
            <span className="text-xs text-slate-500 font-medium">
              Tác giả: <strong>Nguyễn Bùi Thùy Linh</strong>
            </span>
          </div>
          <div className="text-sm font-bold text-slate-800 mt-1 flex items-center gap-3">
            <span>Thí sinh: <strong className="text-blue-700">{studentInfo.name || 'Học sinh'}</strong></span>
            <span>•</span>
            <span>Lớp: <strong className="text-slate-700">{studentInfo.className || 'Lớp 10'}</strong></span>
          </div>
        </div>

        {/* Right Timer & Action */}
        <div className="flex items-center gap-3">
          {timedMode && (
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono font-bold text-sm border ${
              timeLeft <= 60 ? 'bg-rose-50 text-rose-600 border-rose-300 animate-pulse' : 'bg-blue-50 text-blue-700 border-blue-200'
            }`}>
              <Clock className="w-4 h-4" />
              <span>{formatTime(timeLeft)}</span>
            </div>
          )}

          <button
            onClick={handleFinishTest}
            className="px-4 py-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white text-xs font-extrabold rounded-xl shadow-md transition-all active:scale-95 flex items-center gap-1.5"
          >
            <CheckCircle2 className="w-4 h-4" />
            Nộp Bài Chấm Điểm
          </button>
        </div>
      </div>

      {/* Progress & Question Grid Quick Selector */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200">
        <div className="flex items-center justify-between text-xs font-bold text-slate-600 mb-2">
          <span>Tiến độ làm bài: {Object.keys(userAnswers).length}/{questions.length} câu</span>
          <span className="text-orange-600">Câu {currentIndex + 1} / {questions.length}</span>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden mb-4">
          <div
            className="bg-gradient-to-r from-blue-600 to-orange-500 h-full transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
          />
        </div>

        {/* Mini Grid */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {questions.map((q, i) => {
            const hasAnswered = !!userAnswers[q.id];
            const isCurrent = i === currentIndex;
            const feedback = questionFeedback[q.id];

            let btnColor = 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200';
            if (isCurrent) {
              btnColor = 'bg-blue-600 text-white border-blue-600 font-black scale-110 shadow-sm';
            } else if (feedback) {
              btnColor = feedback.isCorrect
                ? 'bg-emerald-100 text-emerald-800 border-emerald-300 font-bold'
                : 'bg-rose-100 text-rose-800 border-rose-300 font-bold';
            } else if (hasAnswered) {
              btnColor = 'bg-blue-100 text-blue-800 border-blue-300 font-bold';
            }

            return (
              <button
                key={q.id}
                onClick={() => setCurrentIndex(i)}
                className={`w-7 h-7 rounded-lg text-xs border flex items-center justify-center transition-all ${btnColor}`}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Question Card */}
      {currentQ && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/80 space-y-6">
          {/* Question Tag & Audio */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-extrabold bg-blue-600 text-white px-3 py-1 rounded-xl shadow-sm">
                CÂU {currentIndex + 1}
              </span>
              {currentQ.unitNumber && (
                <span className="text-xs font-bold bg-orange-100 text-orange-800 px-2.5 py-1 rounded-xl">
                  Unit {currentQ.unitNumber}
                </span>
              )}
              {currentQ.difficulty && (
                <span className={`text-[11px] font-bold px-2.5 py-1 rounded-xl uppercase ${
                  currentQ.difficulty === 'nhan_biet' ? 'bg-emerald-100 text-emerald-800' :
                  currentQ.difficulty === 'thong_hieu' ? 'bg-amber-100 text-amber-800' :
                  'bg-rose-100 text-rose-800'
                }`}>
                  {currentQ.difficulty === 'nhan_biet' ? '🟢 Nhận biết' : currentQ.difficulty === 'thong_hieu' ? '🟡 Thông hiểu' : '🔴 Vận dụng'}
                </span>
              )}
            </div>

            <button
              onClick={() => speakWord(currentQ.prompt)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-xl text-xs font-bold transition-all"
            >
              <Volume2 className="w-4 h-4" />
              <span>Đọc phát âm</span>
            </button>
          </div>

          {/* Prompt */}
          <div className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed bg-slate-50/80 p-4 sm:p-5 rounded-2xl border border-slate-200">
            {currentQ.prompt}
          </div>

          {/* Options */}
          {currentQ.options && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentQ.options.map(opt => {
                const isSelected = currentSelectedAnswer === opt;
                let optStyle = 'border-slate-200 bg-white hover:border-blue-400 text-slate-800';

                if (examMode === 'practice' && currentFeedback) {
                  const isThisCorrect = opt.trim().charAt(0).toUpperCase() === currentQ.correctAnswer.trim().charAt(0).toUpperCase() || currentQ.correctAnswer.includes(opt);
                  if (isThisCorrect) {
                    optStyle = 'border-emerald-500 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-400 font-bold';
                  } else if (isSelected && !currentFeedback.isCorrect) {
                    optStyle = 'border-rose-500 bg-rose-50 text-rose-900 font-bold';
                  }
                } else if (isSelected) {
                  optStyle = 'border-blue-600 bg-blue-50/70 ring-2 ring-blue-500/30 text-blue-900 font-bold';
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleSelectAnswer(opt)}
                    className={`p-4 rounded-2xl border text-left text-sm font-semibold transition-all transform active:scale-[0.99] flex items-center justify-between ${optStyle}`}
                  >
                    <span>{opt}</span>
                    {isSelected && (
                      <div className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs shrink-0">
                        ✓
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* Instant Feedback & Explanation in Practice Mode */}
          {examMode === 'practice' && currentFeedback && (
            <div className={`p-4 sm:p-5 rounded-2xl border animate-fadeIn ${
              currentFeedback.isCorrect
                ? 'bg-emerald-50/80 border-emerald-300 text-emerald-950'
                : 'bg-rose-50/80 border-rose-300 text-rose-950'
            }`}>
              <div className="flex items-center gap-2 font-black text-sm mb-2">
                {currentFeedback.isCorrect ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span className="text-emerald-700">CHÚC MỪNG! BẠN ĐÃ TRẢ LỜI RẤT CHÍNH XÁC!</span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-5 h-5 text-rose-600" />
                    <span className="text-rose-700">ĐÁP ÁN ĐÚNG LÀ: {currentQ.correctAnswer}</span>
                  </>
                )}
              </div>

              <div className="text-xs leading-relaxed text-slate-700 bg-white/70 p-3 rounded-xl border border-slate-200 mt-2">
                <strong>💡 Lời giải chi tiết: </strong>
                <span>{currentQ.explanation}</span>
              </div>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-100">
            <button
              onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
              disabled={currentIndex === 0}
              className="px-4 py-2.5 rounded-xl border border-slate-200 font-bold text-xs text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1.5 transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
              Câu Trước
            </button>

            {currentIndex < questions.length - 1 ? (
              <button
                onClick={() => setCurrentIndex(currentIndex + 1)}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs shadow-md shadow-blue-600/20 flex items-center gap-1.5 transition-all"
              >
                Câu Kế Tiếp
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleFinishTest}
                className="px-6 py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white rounded-xl font-bold text-xs shadow-md shadow-orange-500/20 flex items-center gap-1.5 transition-all"
              >
                <CheckCircle2 className="w-4 h-4" />
                Hoàn Thành & Xem Điểm
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
