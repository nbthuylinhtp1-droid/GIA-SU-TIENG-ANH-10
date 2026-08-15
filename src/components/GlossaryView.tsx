import React, { useState } from 'react';
import { comprehensiveGlossary } from '../data/glossaryData';
import { playEnglishAudio } from '../utils/audio';
import { Volume2, Search, Filter, RotateCw, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';

export const GlossaryView: React.FC = () => {
  const [selectedUnit, setSelectedUnit] = useState<number | 'all'>('all');
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<'list' | 'flashcard'>('list');
  const [currentFlashcardIndex, setCurrentFlashcardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const filtered = comprehensiveGlossary.filter(item => {
    const matchesUnit = selectedUnit === 'all' || item.unit === selectedUnit;
    const matchesSearch =
      item.word.toLowerCase().includes(search.toLowerCase()) ||
      item.meaningVi.toLowerCase().includes(search.toLowerCase()) ||
      item.ipa.toLowerCase().includes(search.toLowerCase());
    return matchesUnit && matchesSearch;
  });

  const nextCard = () => {
    setIsFlipped(false);
    setCurrentFlashcardIndex(prev => (prev + 1) % (filtered.length || 1));
  };

  const prevCard = () => {
    setIsFlipped(false);
    setCurrentFlashcardIndex(prev => (prev - 1 + (filtered.length || 1)) % (filtered.length || 1));
  };

  const currentCard = filtered[currentFlashcardIndex];

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner with Bright Blue & Orange Theme */}
      <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 text-white p-6 sm:p-8 rounded-3xl border border-blue-400/30 shadow-lg shadow-blue-500/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500 text-white text-xs font-black shadow-sm">
            <Sparkles className="w-3.5 h-3.5" /> TỪ ĐIỂN SGK TIẾNG ANH 10 (GLOSSARY)
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Tra Cứu & Luyện Phát Âm Toàn Bộ {comprehensiveGlossary.length} Từ Vựng
          </h2>
          <p className="text-xs sm:text-sm text-blue-100 font-medium">
            Trích xuất từ mục Glossary (Trang 124 - 131) sách học sinh Global Success kèm phiên âm quốc tế chuẩn IPA và giọng đọc bản ngữ.
          </p>
        </div>

        {/* View Mode toggle */}
        <div className="flex items-center space-x-1.5 bg-white/20 backdrop-blur-md p-1.5 rounded-2xl border border-white/25 shadow-inner">
          <button
            onClick={() => setViewMode('list')}
            className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${
              viewMode === 'list' ? 'bg-orange-500 text-white shadow-md' : 'text-blue-100 hover:text-white'
            }`}
          >
            📋 Danh sách bảng
          </button>
          <button
            onClick={() => {
              setViewMode('flashcard');
              setCurrentFlashcardIndex(0);
              setIsFlipped(false);
            }}
            className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${
              viewMode === 'flashcard' ? 'bg-orange-500 text-white shadow-md' : 'text-blue-100 hover:text-white'
            }`}
          >
            🎴 Thẻ Flashcard
          </button>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border-2 border-slate-200 shadow-sm">
        {/* Unit Selector */}
        <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar">
          <span className="text-xs font-extrabold text-slate-700 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5 text-blue-600" /> Unit:
          </span>
          <button
            onClick={() => {
              setSelectedUnit('all');
              setCurrentFlashcardIndex(0);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all ${
              selectedUnit === 'all' ? 'bg-blue-600 text-white shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-blue-50'
            }`}
          >
            Tất cả
          </button>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
            <button
              key={num}
              onClick={() => {
                setSelectedUnit(num);
                setCurrentFlashcardIndex(0);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all ${
                selectedUnit === num ? 'bg-orange-500 text-white shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-orange-50'
              }`}
            >
              U{num}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <input
            type="text"
            placeholder="Tìm từ vựng hoặc nghĩa..."
            value={search}
            onChange={e => {
              setSearch(e.target.value);
              setCurrentFlashcardIndex(0);
            }}
            className="w-full bg-slate-50 text-xs sm:text-sm text-slate-800 placeholder-slate-400 px-3.5 py-2 pl-9 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
        </div>
      </div>

      {/* FLASHCARD MODE */}
      {viewMode === 'flashcard' && (
        <div className="max-w-xl mx-auto space-y-4">
          {filtered.length === 0 ? (
            <div className="text-center py-12 text-slate-500">Không tìm thấy từ vựng phù hợp.</div>
          ) : (
            <>
              <div className="flex items-center justify-between text-xs text-slate-600 px-2 font-bold">
                <span>
                  Thẻ {currentFlashcardIndex + 1} / {filtered.length}
                </span>
                <span className="text-blue-700">Unit {currentCard.unit}</span>
              </div>

              {/* Card */}
              <div
                onClick={() => setIsFlipped(!isFlipped)}
                className={`w-full min-h-80 rounded-3xl p-8 cursor-pointer select-none border-2 shadow-md flex flex-col justify-between transition-all transform duration-300 ${
                  isFlipped
                    ? 'bg-gradient-to-br from-blue-900 via-indigo-900 to-blue-950 text-white border-blue-600 shadow-blue-900/20'
                    : 'bg-white text-slate-900 border-blue-200 hover:border-orange-400 hover:shadow-xl'
                }`}
              >
                {!isFlipped ? (
                  <div className="flex flex-col items-center justify-center h-full space-y-4 text-center my-auto">
                    <span className="text-xs font-black uppercase tracking-wider text-orange-700 bg-orange-100 px-3.5 py-1.5 rounded-full">
                      Unit {currentCard.unit} • {currentCard.type}
                    </span>
                    <h3 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
                      {currentCard.word}
                    </h3>
                    <span className="text-base font-mono text-blue-700 font-bold">{currentCard.ipa}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        playEnglishAudio(currentCard.word);
                      }}
                      className="p-3.5 rounded-2xl bg-orange-50 hover:bg-orange-500 text-orange-600 hover:text-white transition-all shadow-sm"
                      title="Phát âm"
                    >
                      <Volume2 className="w-6 h-6" />
                    </button>
                    <p className="text-xs text-slate-400 pt-2 flex items-center gap-1 font-medium">
                      <RotateCw className="w-3.5 h-3.5 text-orange-500" /> Chạm vào thẻ để lật xem nghĩa tiếng Việt & ví dụ
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col justify-between h-full space-y-4">
                    <div>
                      <div className="flex items-center justify-between border-b border-white/15 pb-2 mb-3">
                        <span className="text-sm font-mono text-orange-300 font-bold">{currentCard.word} ({currentCard.type})</span>
                        <span className="text-xs text-blue-200 font-mono">{currentCard.ipa}</span>
                      </div>
                      <h4 className="text-2xl font-black text-amber-300 mb-2">🇻🇳 {currentCard.meaningVi}</h4>
                    </div>

                    <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 text-xs sm:text-sm space-y-1">
                      <p className="italic text-white font-medium">"{currentCard.exampleEn}"</p>
                      <p className="text-blue-200">{currentCard.exampleVi}</p>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          playEnglishAudio(currentCard.exampleEn);
                        }}
                        className="text-xs text-orange-300 hover:text-white flex items-center gap-1 font-bold"
                      >
                        <Volume2 className="w-4 h-4" /> Nghe câu ví dụ
                      </button>
                      <span className="text-xs text-blue-200">Chạm để quay lại</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Controls */}
              <div className="flex items-center justify-center space-x-4 pt-2">
                <button
                  onClick={prevCard}
                  className="p-3 rounded-2xl border-2 border-slate-200 bg-white hover:bg-blue-50 text-slate-700 hover:border-blue-400 transition-colors shadow-sm"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setIsFlipped(!isFlipped)}
                  className="px-8 py-3 rounded-2xl bg-blue-600 hover:bg-orange-500 text-white text-xs font-black transition-all shadow-md"
                >
                  Lật Thẻ
                </button>
                <button
                  onClick={nextCard}
                  className="p-3 rounded-2xl border-2 border-slate-200 bg-white hover:bg-blue-50 text-slate-700 hover:border-blue-400 transition-colors shadow-sm"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* LIST TABLE MODE */}
      {viewMode === 'list' && (
        <div className="bg-white rounded-2xl border-2 border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white">
                  <th className="p-3.5 font-bold">Từ vựng (Word)</th>
                  <th className="p-3.5 font-bold">Từ loại</th>
                  <th className="p-3.5 font-bold">Phiên âm IPA</th>
                  <th className="p-3.5 font-bold">Nghĩa tiếng Việt</th>
                  <th className="p-3.5 font-bold">Ví dụ minh họa</th>
                  <th className="p-3.5 font-bold text-center">Unit</th>
                  <th className="p-3.5 font-bold text-center">Phát âm</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-blue-50/40 transition-colors">
                    <td className="p-3.5 font-extrabold text-slate-900 whitespace-nowrap">{item.word}</td>
                    <td className="p-3.5">
                      <span className="bg-blue-50 text-blue-800 border border-blue-200 px-2 py-0.5 rounded-md font-mono text-xs font-bold">
                        {item.type}
                      </span>
                    </td>
                    <td className="p-3.5 text-blue-700 font-mono font-bold whitespace-nowrap">{item.ipa}</td>
                    <td className="p-3.5 font-bold text-slate-900">{item.meaningVi}</td>
                    <td className="p-3.5 text-slate-600 max-w-sm">
                      <div className="italic text-slate-900 font-medium">"{item.exampleEn}"</div>
                      <div className="text-slate-500">{item.exampleVi}</div>
                    </td>
                    <td className="p-3.5 text-center whitespace-nowrap">
                      <span className="bg-orange-100 text-orange-800 border border-orange-200 px-2 py-0.5 rounded-md font-black">
                        U{item.unit}
                      </span>
                    </td>
                    <td className="p-3.5 text-center whitespace-nowrap">
                      <button
                        onClick={() => playEnglishAudio(item.word)}
                        className="p-2 rounded-xl bg-orange-50 text-orange-600 hover:bg-orange-500 hover:text-white transition-colors shadow-sm"
                        title="Nghe phát âm chuẩn"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
