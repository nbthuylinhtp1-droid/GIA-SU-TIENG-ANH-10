import React from 'react';
import { textbookOverview, themesData } from '../data/overviewAnalysis';
import { allUnits } from '../data/units';
import { BookOpen, CheckCircle, Award, Compass, Sparkles, ChevronRight, Layers, GraduationCap, Flame, ArrowRight } from 'lucide-react';

interface OverviewViewProps {
  onSelectUnit: (unitNum: number) => void;
}

export const OverviewView: React.FC<OverviewViewProps> = ({ onSelectUnit }) => {
  return (
    <div className="space-y-8 pb-12">
      {/* Hero Banner with Vibrant Blue & Orange Aesthetic */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-800 text-white p-6 sm:p-10 border border-blue-400/30 shadow-xl shadow-blue-500/10">
        {/* Subtle decorative glow circles */}
        <div className="absolute -right-12 -top-12 w-64 h-64 rounded-full bg-orange-500/20 blur-3xl pointer-events-none" />
        <div className="absolute -left-12 -bottom-12 w-64 h-64 rounded-full bg-blue-400/20 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/90 border border-orange-300 text-white text-xs font-extrabold tracking-wide shadow-sm">
            <Sparkles className="w-3.5 h-3.5" /> BÁO CÁO PHÂN TÍCH CHUYÊN SÂU SÁCH GIÁO KHOA
          </div>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white drop-shadow-sm">
            Tiếng Anh 10 – Global Success
          </h1>
          <p className="text-sm sm:text-base text-blue-50 leading-relaxed max-w-3xl font-normal">
            Biên soạn theo <strong>Chương trình Giáo dục phổ thông 2018 (Thông tư 32/2018/TT-BGDĐT)</strong> của Bộ Giáo dục và Đào tạo, phát triển bởi <strong>NXB Giáo dục Việt Nam</strong> hợp tác cùng Tập đoàn Giáo dục Quốc tế <strong>Pearson</strong>.
          </p>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3">
            <div className="bg-white/15 backdrop-blur-md rounded-2xl p-3.5 border border-white/20 shadow-sm">
              <span className="text-xs text-blue-100 block font-medium">Chủ điểm cốt lõi</span>
              <span className="text-2xl font-black text-amber-300">4 Themes</span>
            </div>
            <div className="bg-white/15 backdrop-blur-md rounded-2xl p-3.5 border border-white/20 shadow-sm">
              <span className="text-xs text-blue-100 block font-medium">Đơn vị bài học</span>
              <span className="text-2xl font-black text-orange-300">10 Units</span>
            </div>
            <div className="bg-white/15 backdrop-blur-md rounded-2xl p-3.5 border border-white/20 shadow-sm">
              <span className="text-xs text-blue-100 block font-medium">Bài ôn tập & Đề</span>
              <span className="text-2xl font-black text-sky-200">4 Reviews</span>
            </div>
            <div className="bg-white/15 backdrop-blur-md rounded-2xl p-3.5 border border-white/20 shadow-sm">
              <span className="text-xs text-blue-100 block font-medium">Phân phối thời lượng</span>
              <span className="text-2xl font-black text-white">105 Tiết</span>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Large Themes Matrix */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center font-bold">
              <Layers className="w-4 h-4" />
            </div>
            <h2 className="text-xl font-extrabold text-slate-900">1. Ma Trận 4 Chủ Điểm Cốt Lõi (Themes)</h2>
          </div>
          <span className="text-xs text-blue-700 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full font-bold">
            10 Units xoay quanh đời sống thực tiễn
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {themesData.map((theme, idx) => {
            const themeUnits = allUnits.filter(u => theme.units.includes(u.unitNumber));
            const themeColor = idx % 2 === 0 ? 'border-blue-200 hover:border-blue-400' : 'border-orange-200 hover:border-orange-400';
            const badgeColor = idx % 2 === 0 ? 'bg-blue-600 text-white' : 'bg-orange-500 text-white';

            return (
              <div
                key={theme.id}
                className={`bg-white rounded-2xl border-2 ${themeColor} p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full ${badgeColor}`}>
                      Chủ điểm 0{idx + 1}
                    </span>
                    <span className="text-xs font-bold text-blue-700">{theme.titleEn}</span>
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900 mb-1.5">{theme.titleVi}</h3>
                  <p className="text-sm text-slate-600 mb-4">{theme.description}</p>
                </div>

                <div className="space-y-2 pt-3 border-t border-slate-100">
                  {themeUnits.map((u) => (
                    <button
                      key={u.unitNumber}
                      onClick={() => onSelectUnit(u.unitNumber)}
                      className="w-full flex items-center justify-between p-3 rounded-xl bg-blue-50/50 hover:bg-orange-50/80 text-left transition-all group border border-blue-100 hover:border-orange-200"
                    >
                      <div className="flex items-center space-x-3">
                        <span className="w-7 h-7 rounded-lg bg-blue-600 text-white font-extrabold text-xs flex items-center justify-center flex-shrink-0 group-hover:bg-orange-500 transition-colors">
                          {u.unitNumber}
                        </span>
                        <div>
                          <span className="text-sm font-bold text-slate-900 group-hover:text-orange-700 block">
                            Unit {u.unitNumber}: {u.title}
                          </span>
                          <span className="text-xs text-slate-500">
                            {u.grammar[0]?.title.split('(')[0] || 'Ngữ pháp & Kỹ năng'}
                          </span>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-orange-600 transition-transform group-hover:translate-x-1" />
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 8-Component Unit Pedagogical Architecture */}
      <div className="bg-white rounded-2xl border border-blue-100 p-6 sm:p-8 shadow-sm space-y-4">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
            <GraduationCap className="w-4 h-4" />
          </div>
          <h2 className="text-xl font-extrabold text-slate-900">2. Cấu Trúc Sư Phạm 8 Phần Chuẩn Của Mỗi Unit</h2>
        </div>
        <p className="text-sm text-slate-600 leading-relaxed">
          Mỗi Unit trong Tiếng Anh 10 Global Success được thiết kế khoa học theo chu trình tiếp thu ngôn ngữ tự nhiên từ <strong>Dẫn nhập (Input)</strong> → <strong>Hình thành năng lực ngôn ngữ (Language Focus)</strong> → <strong>Thực hành 4 Kỹ năng (Skills Integration)</strong> → <strong>Mở rộng văn hóa / CLIL</strong> → <strong>Ứng dụng dự án thực tế (Output/Project)</strong>:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
          {textbookOverview.structure.lessonsPerUnit.map((lesson, idx) => {
            const [code, ...rest] = lesson.split(' (');
            const desc = rest.join(' (').replace(')', '');
            return (
              <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-blue-300 hover:shadow-md transition-all group">
                <div className="flex items-center space-x-2 mb-1.5">
                  <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-extrabold flex items-center justify-center group-hover:bg-orange-500 transition-colors">
                    {idx + 1}
                  </span>
                  <span className="text-xs font-bold text-slate-900 tracking-tight">{code}</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* In-depth Book Map Table */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4 overflow-hidden">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center font-bold">
              <Compass className="w-4 h-4" />
            </div>
            <h2 className="text-xl font-extrabold text-slate-900">3. Bảng Ma Trận Tổng Quan Toàn Bộ Sách (Book Map)</h2>
          </div>
          <span className="text-xs text-orange-700 bg-orange-50 border border-orange-200 font-bold px-3 py-1 rounded-full">
            Trang 4 - 7 trong SGK
          </span>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white">
                <th className="p-3.5 font-bold">Unit & Chủ đề</th>
                <th className="p-3.5 font-bold">Ngữ âm (Pronunciation)</th>
                <th className="p-3.5 font-bold">Từ vựng (Vocabulary)</th>
                <th className="p-3.5 font-bold">Ngữ pháp (Grammar)</th>
                <th className="p-3.5 font-bold">Kỹ năng Đọc & Viết</th>
                <th className="p-3.5 font-bold text-center">Hành động</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {allUnits.map((u) => (
                <tr key={u.unitNumber} className="hover:bg-blue-50/50 transition-colors">
                  <td className="p-3 font-bold text-slate-900 whitespace-nowrap">
                    <span className="inline-block w-6 h-6 text-center leading-6 rounded-lg bg-blue-600 text-white font-black text-xs mr-2">
                      {u.unitNumber}
                    </span>
                    {u.title}
                  </td>
                  <td className="p-3 text-slate-700 font-mono">{u.pronunciation.soundOrPattern}</td>
                  <td className="p-3 text-slate-600 max-w-xs truncate">{u.vocabulary.map(v => v.word).join(', ')}</td>
                  <td className="p-3 text-blue-900 font-semibold">{u.grammar[0]?.title.split('(')[0]}</td>
                  <td className="p-3 text-slate-600">
                    <div className="font-semibold text-slate-800">Đọc: {u.skills.reading.topic}</div>
                    <div className="text-slate-500">Viết: {u.skills.writing.genre}</div>
                  </td>
                  <td className="p-3 text-center">
                    <button
                      onClick={() => onSelectUnit(u.unitNumber)}
                      className="px-3 py-1.5 rounded-lg bg-orange-50 text-orange-700 hover:bg-orange-500 hover:text-white font-bold text-xs transition-all whitespace-nowrap inline-flex items-center gap-1 border border-orange-200 hover:border-orange-500"
                    >
                      Chi tiết <ArrowRight className="w-3 h-3" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pedagogical Evaluation & Strengths */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-blue-50/70 rounded-2xl border-2 border-blue-200 p-6 space-y-3 shadow-sm">
          <div className="flex items-center space-x-2 text-blue-900">
            <Award className="w-5 h-5 text-blue-700" />
            <h3 className="text-lg font-bold">4. Đánh Giá Điểm Nổi Bật Về Phương Pháp Sư Phạm</h3>
          </div>
          <ul className="space-y-2 text-sm text-blue-950">
            {textbookOverview.keyStrengths.map((st, i) => (
              <li key={i} className="flex items-start space-x-2">
                <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                <span>{st}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-orange-50/70 rounded-2xl border-2 border-orange-200 p-6 space-y-3 shadow-sm">
          <div className="flex items-center space-x-2 text-orange-950">
            <Flame className="w-5 h-5 text-orange-600" />
            <h3 className="text-lg font-bold">5. Khuyến Nghị Giảng Dạy & Học Tập Hiệu Quả</h3>
          </div>
          <ul className="space-y-2 text-sm text-orange-950">
            {textbookOverview.teachingRecommendations.map((rec, i) => (
              <li key={i} className="flex items-start space-x-2">
                <div className="w-2 h-2 rounded-full bg-orange-500 mt-2 flex-shrink-0" />
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
