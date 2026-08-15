import React, { useState } from 'react';
import { reviewsData, ReviewItem } from '../data/reviewsData';
import { CheckCircle2, Award, BookOpen, Layers, Sparkles, PartyPopper, HeartHandshake, XCircle } from 'lucide-react';
import { playVictorySound, playEncouragingSound, triggerGrandCelebration } from '../utils/soundEffects';

export const ReviewsExamView: React.FC = () => {
  const [selectedReviewId, setSelectedReviewId] = useState<string>('rev-1');
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState<boolean>(false);
  const [feedbackStatus, setFeedbackStatus] = useState<'perfect' | 'encouraging' | null>(null);

  const currentReview = reviewsData.find(r => r.id === selectedReviewId) || reviewsData[0];

  const handleSelectOption = (exerciseId: string, option: string) => {
    setUserAnswers(prev => ({ ...prev, [exerciseId]: option }));
  };

  const handleCheckAnswers = () => {
    setShowResults(true);
    let correctCount = 0;
    const total = currentReview.practiceExercises.length;

    currentReview.practiceExercises.forEach(ex => {
      if (userAnswers[ex.id] === ex.answer) {
        correctCount++;
      }
    });

    if (correctCount === total && total > 0) {
      setFeedbackStatus('perfect');
      playVictorySound();
      triggerGrandCelebration();
    } else {
      setFeedbackStatus('encouraging');
      playEncouragingSound();
    }
  };

  const handleReset = () => {
    setUserAnswers({});
    setShowResults(false);
    setFeedbackStatus(null);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Banner in Bright Blue & Orange */}
      <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 text-white p-6 sm:p-8 rounded-3xl border border-blue-400/30 shadow-lg shadow-blue-500/10 space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500 text-white text-xs font-black shadow-sm">
          <Sparkles className="w-3.5 h-3.5" /> 4 BÀI ÔN TẬP ĐỊNH KỲ (REVIEWS 1 - 4)
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-white">
          Luyện Tập & Củng Cố Kiến Thức Trọng Tâm
        </h2>
        <p className="text-xs sm:text-sm text-blue-100 max-w-3xl font-medium">
          Tổng hợp theo đúng 4 đợt ôn tập lớn trong SGK Tiếng Anh 10: Sau mỗi 2 hoặc 3 Units, hệ thống hóa toàn bộ Ngữ âm (Pronunciation), Từ vựng (Vocabulary), Ngữ pháp (Grammar) và 4 Kỹ năng (Skills).
        </p>
      </div>

      {/* Review Selector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {reviewsData.map((rev) => {
          const isSelected = rev.id === selectedReviewId;
          return (
            <button
              key={rev.id}
              onClick={() => {
                setSelectedReviewId(rev.id);
                setUserAnswers({});
                setShowResults(false);
                setFeedbackStatus(null);
              }}
              className={`p-4 sm:p-5 rounded-2xl border-2 text-left transition-all ${
                isSelected
                  ? 'bg-blue-600 text-white border-blue-600 shadow-md ring-2 ring-orange-400 scale-[1.02]'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300 hover:bg-blue-50/50'
              }`}
            >
              <span className={`text-xs font-black uppercase block mb-1 ${isSelected ? 'text-orange-300' : 'text-orange-600'}`}>
                {rev.pageRange}
              </span>
              <h3 className="font-extrabold text-sm sm:text-base">{rev.title}</h3>
              <p className={`text-xs mt-1 truncate ${isSelected ? 'text-blue-100' : 'text-slate-500'}`}>
                {rev.coveredUnits}
              </p>
            </button>
          );
        })}
      </div>

      {/* Review Details Card */}
      <div className="bg-white rounded-2xl border-2 border-blue-100 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="border-b border-slate-100 pb-4">
          <span className="text-xs font-black uppercase text-blue-700 bg-blue-100 px-3 py-1 rounded-full">
            {currentReview.coveredUnits}
          </span>
          <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-2">{currentReview.title} - Phân Tích Nội Dung</h3>
        </div>

        {/* Feedback Banner */}
        {showResults && feedbackStatus === 'perfect' && (
          <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-400 via-orange-500 to-amber-500 text-white shadow-lg flex items-center space-x-4 animate-bounce">
            <div className="p-3 bg-white/20 rounded-2xl">
              <PartyPopper className="w-8 h-8 text-white" />
            </div>
            <div>
              <h4 className="font-black text-lg">XUẤT SẮC! BẠN ĐÃ TRẢ LỜI ĐÚNG HẾT! 🎉🎉🎉</h4>
              <p className="text-xs sm:text-sm text-white/95">
                Kiến thức phần ôn tập của bạn rất vững chắc! Hãy tiếp tục phát huy ở các bài học tiếp theo nhé!
              </p>
            </div>
          </div>
        )}

        {showResults && feedbackStatus === 'encouraging' && (
          <div className="p-5 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-md flex items-center space-x-4">
            <div className="p-3 bg-white/20 rounded-2xl">
              <HeartHandshake className="w-8 h-8 text-amber-300" />
            </div>
            <div>
              <h4 className="font-bold text-base">CỐ GẮNG THÊM MỘT CHÚT NHÉ! 💪✨</h4>
              <p className="text-xs sm:text-sm text-blue-100">
                Hãy đọc kỹ phần giải thích chi tiết bên dưới để ôn lại ngữ pháp và thử làm lại nhé!
              </p>
            </div>
          </div>
        )}

        {/* Matrix comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Language focus */}
          <div className="p-5 rounded-2xl bg-blue-50/50 border border-blue-200 space-y-3">
            <h4 className="text-sm font-extrabold text-blue-900 flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
              Trọng tâm Ngôn ngữ (Language Focus):
            </h4>
            <div className="space-y-2 text-xs sm:text-sm text-slate-700">
              <p>
                <strong>Ngữ âm:</strong> {currentReview.languageFocus.pronunciation}
              </p>
              <div>
                <strong>Từ vựng cốt lõi:</strong>
                <div className="flex flex-wrap gap-1 mt-1">
                  {currentReview.languageFocus.vocabulary.map((v, i) => (
                    <span key={i} className="bg-white px-2.5 py-1 rounded-lg border border-blue-200 font-semibold text-blue-800">
                      {v}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <strong>Ngữ pháp cần nhớ:</strong>
                <ul className="list-disc pl-4 space-y-1 mt-1 font-medium">
                  {currentReview.languageFocus.grammar.map((g, i) => (
                    <li key={i}>{g}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Skills focus */}
          <div className="p-5 rounded-2xl bg-orange-50/50 border border-orange-200 space-y-3">
            <h4 className="text-sm font-extrabold text-orange-950 flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-orange-500" />
              Trọng tâm Kỹ năng (Skills Focus):
            </h4>
            <div className="space-y-2 text-xs sm:text-sm text-orange-950">
              <p>
                <strong>Đọc (Reading):</strong> {currentReview.skillsFocus.readingTopic}
              </p>
              <p>
                <strong>Nói (Speaking):</strong> {currentReview.skillsFocus.speakingTopic}
              </p>
              <p>
                <strong>Nghe (Listening):</strong> {currentReview.skillsFocus.listeningTopic}
              </p>
              <p>
                <strong>Viết (Writing):</strong> {currentReview.skillsFocus.writingTopic}
              </p>
            </div>
          </div>
        </div>

        {/* Practice Questions */}
        <div className="space-y-4 pt-4 border-t border-slate-100">
          <div className="flex items-center justify-between">
            <h4 className="text-base font-extrabold text-slate-900">Bài tập ôn luyện điển hình (Sample Test Questions):</h4>
            {showResults && (
              <button
                onClick={handleReset}
                className="text-xs text-blue-700 hover:text-white hover:bg-blue-600 bg-blue-50 px-4 py-1.5 rounded-xl border border-blue-200 font-bold transition-all"
              >
                Làm lại
              </button>
            )}
          </div>

          <div className="space-y-4">
            {currentReview.practiceExercises.map((ex, idx) => {
              const selected = userAnswers[ex.id];
              const isCorrect = selected === ex.answer;
              return (
                <div
                  key={ex.id}
                  className={`p-5 rounded-2xl border-2 transition-all ${
                    showResults
                      ? isCorrect
                        ? 'bg-blue-50/60 border-blue-400'
                        : 'bg-orange-50/60 border-orange-300'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-500 uppercase">
                      Câu {idx + 1} • {ex.type}
                    </span>
                    {showResults && (
                      <span className={`text-xs font-bold flex items-center gap-1 ${isCorrect ? 'text-blue-700' : 'text-orange-700'}`}>
                        {isCorrect ? <CheckCircle2 className="w-4 h-4 text-blue-600" /> : <XCircle className="w-4 h-4 text-orange-600" />}
                        {isCorrect ? 'Chính xác' : 'Chưa chính xác'}
                      </span>
                    )}
                  </div>

                  <p className="text-sm sm:text-base font-bold text-slate-900 mb-3">{ex.question}</p>

                  {ex.options && (
                    <div className="space-y-2">
                      {ex.options.map((opt, oIdx) => {
                        const isSelected = selected === opt;
                        let optStyle = 'bg-white border-slate-200 text-slate-700 hover:border-blue-300';
                        if (showResults) {
                          if (opt === ex.answer) {
                            optStyle = 'bg-blue-600 text-white border-blue-600 font-bold';
                          } else if (isSelected && !isCorrect) {
                            optStyle = 'bg-orange-500 text-white border-orange-500 font-bold';
                          } else {
                            optStyle = 'bg-slate-100 text-slate-400 border-slate-200';
                          }
                        } else if (isSelected) {
                          optStyle = 'bg-orange-50 border-orange-500 text-orange-950 font-bold ring-2 ring-orange-400';
                        }

                        return (
                          <button
                            key={oIdx}
                            disabled={showResults}
                            onClick={() => handleSelectOption(ex.id, opt)}
                            className={`w-full p-3 rounded-xl text-xs sm:text-sm text-left border-2 transition-all ${optStyle}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {showResults && (
                    <div className="mt-3 p-3.5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed">
                      <span className="font-bold text-blue-800">💡 Giải thích: </span>
                      {ex.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {!showResults && (
            <div className="pt-2">
              <button
                onClick={handleCheckAnswers}
                className="px-8 py-3.5 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-black text-sm shadow-lg shadow-orange-500/25 transition-all flex items-center space-x-2"
              >
                <CheckCircle2 className="w-5 h-5" />
                <span>Kiểm Tra Đáp Án & Xem Lời Giải</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
