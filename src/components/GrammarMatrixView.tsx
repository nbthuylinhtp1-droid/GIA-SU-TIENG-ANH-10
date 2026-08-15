import React, { useState } from 'react';
import { allUnits } from '../data/units';
import { playEnglishAudio } from '../utils/audio';
import { Sparkles, Search, Volume2, BookCheck, AlertCircle, ChevronDown, ChevronUp } from 'lucide-react';

export const GrammarMatrixView: React.FC = () => {
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Extract all grammar rules across units
  const allGrammar = allUnits.flatMap(u =>
    u.grammar.map(g => ({
      ...g,
      unitNumber: u.unitNumber,
      unitTitle: u.title
    }))
  );

  const filtered = allGrammar.filter(
    g =>
      g.title.toLowerCase().includes(search.toLowerCase()) ||
      g.formula.toLowerCase().includes(search.toLowerCase()) ||
      g.usage.some(u => u.toLowerCase().includes(search.toLowerCase())) ||
      `unit ${g.unitNumber}`.includes(search.toLowerCase())
  );

  const toggleExpand = (id: string) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header with Vibrant Blue & Orange Theme */}
      <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 text-white p-6 sm:p-8 rounded-3xl border border-blue-400/30 shadow-lg shadow-blue-500/10 space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500 text-white text-xs font-black shadow-sm">
          <Sparkles className="w-3.5 h-3.5" /> SỔ TAY NGỮ PHÁP TIẾNG ANH 10 TOÀN TẬP
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-white">
          Hệ Thống Ngữ Pháp Trọng Tâm 10 Units
        </h2>
        <p className="text-xs sm:text-sm text-blue-100 max-w-3xl font-medium">
          Tổng hợp đầy đủ công thức, cấu trúc, cách phân biệt, ví dụ thực tiễn và các lỗi bẫy thường gặp trong các kỳ kiểm tra 15 phút, giữa kỳ, cuối kỳ và thi tuyển sinh.
        </p>

        {/* Search */}
        <div className="pt-2 max-w-md relative">
          <input
            type="text"
            placeholder="Tìm cấu trúc (ví dụ: passive, relative clause, if, will...)"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-white/15 backdrop-blur-md text-sm text-white placeholder-blue-200 px-4 py-2.5 pl-10 rounded-2xl border border-white/25 focus:outline-none focus:bg-white focus:text-slate-900 focus:placeholder-slate-400 focus:ring-2 focus:ring-orange-400 transition-all shadow-inner"
          />
          <Search className="w-4 h-4 text-blue-200 absolute left-3.5 top-5" />
        </div>
      </div>

      {/* Grammar Cards */}
      <div className="space-y-4">
        {filtered.map((item) => {
          const isExpanded = expandedId === item.id || search.length > 0;
          return (
            <div
              key={item.id}
              className="bg-white rounded-2xl border-2 border-slate-200 shadow-sm overflow-hidden transition-all hover:border-blue-400"
            >
              <div
                onClick={() => toggleExpand(item.id)}
                className="p-5 flex items-center justify-between cursor-pointer select-none bg-slate-50/70 hover:bg-blue-50/40 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <span className="w-9 h-9 rounded-xl bg-blue-600 text-white font-black text-xs flex items-center justify-center flex-shrink-0 shadow-sm">
                    U{item.unitNumber}
                  </span>
                  <div>
                    <h3 className="text-base sm:text-lg font-extrabold text-slate-900">{item.title}</h3>
                    <span className="text-xs text-blue-700 font-bold">Unit {item.unitNumber}: {item.unitTitle}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="hidden sm:inline-block text-xs font-mono bg-blue-100 text-blue-800 px-2.5 py-1 rounded-lg font-semibold">
                    {item.formula.slice(0, 30)}...
                  </span>
                  {isExpanded ? (
                    <ChevronUp className="w-5 h-5 text-orange-600" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400" />
                  )}
                </div>
              </div>

              {isExpanded && (
                <div className="p-6 pt-3 border-t border-slate-100 space-y-4">
                  {/* Formula */}
                  <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-950 to-indigo-950 text-amber-300 font-mono text-xs sm:text-sm border border-blue-900 shadow-sm">
                    <span className="text-orange-400 block font-sans text-xs font-extrabold mb-1 uppercase tracking-wider">
                      Công thức:
                    </span>
                    <pre className="whitespace-pre-wrap font-mono font-bold">{item.formula}</pre>
                  </div>

                  {/* Usage */}
                  <div className="space-y-1.5">
                    <span className="text-xs font-extrabold text-slate-900 uppercase">Quy tắc & Cách dùng:</span>
                    <ul className="space-y-1 text-xs sm:text-sm text-slate-700">
                      {item.usage.map((u, i) => (
                        <li key={i} className="flex items-start space-x-2">
                          <span className="text-blue-600 font-bold">•</span>
                          <span>{u}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Examples */}
                  <div className="space-y-2">
                    <span className="text-xs font-extrabold text-slate-900 uppercase">Ví dụ chuẩn SGK:</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {item.examples.map((ex, i) => (
                        <div key={i} className="p-3.5 rounded-xl bg-blue-50/50 border border-blue-100 space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-xs sm:text-sm font-bold text-slate-900">{ex.en}</span>
                            <button
                              onClick={() => playEnglishAudio(ex.en)}
                              className="p-1.5 text-blue-600 hover:text-orange-600"
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="text-xs text-slate-600">{ex.vi}</p>
                          {ex.note && <p className="text-xs text-orange-900 font-medium bg-orange-50 p-1.5 rounded-lg border border-orange-200">📌 {ex.note}</p>}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Common mistakes */}
                  {item.commonMistakes && (
                    <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs sm:text-sm text-rose-950 space-y-1">
                      <div className="flex items-center space-x-1 font-bold text-rose-800">
                        <AlertCircle className="w-4 h-4" />
                        <span>Bẫy đề thi cần tránh:</span>
                      </div>
                      <ul className="list-disc pl-5 space-y-0.5">
                        {item.commonMistakes.map((m, mIdx) => (
                          <li key={mIdx}>{m}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
