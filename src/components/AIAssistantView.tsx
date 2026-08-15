import React, { useState } from 'react';
import { Sparkles, Send, Bot, User, Volume2, HelpCircle, Loader2, BookOpen } from 'lucide-react';
import { playEnglishAudio } from '../utils/audio';

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

export const AIAssistantView: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: 'Xin chào bạn! Tôi là Trợ Lý Học Tập & Gia Sư Tiếng Anh 10 (Global Success). Bạn có thể hỏi tôi bất kỳ điều gì về: từ vựng, ngữ pháp 10 Units, sửa lỗi bài viết (Writing), tạo đề kiểm tra, hoặc giải thích các đoạn đọc hiểu SGK!',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const samplePrompts = [
    'Phân biệt Present Simple và Present Continuous (Unit 1)',
    'Viết mẫu thư ứng tuyển tình nguyện viên (Unit 4 Writing)',
    'Quy tắc Mệnh đề quan hệ Defining vs Non-defining (Unit 8)',
    'Tạo 3 câu trắc nghiệm Passive Voice with Modals (Unit 6)',
    'Giải thích 4 hình thái du lịch trong Unit 10 CLIL'
  ];

  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || input;
    if (!textToSend.trim() || loading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!customText) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/ask-gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: textToSend })
      });

      const data = await res.json();
      const aiReplyText = data.reply || data.error || 'Xin lỗi, không thể nhận được phản hồi lúc này.';

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: aiReplyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (err: any) {
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: 'Đang hoạt động ở chế độ giải đáp học tập nhanh. Bạn hãy chọn các tab "10 Units Chi Tiết" hoặc "Sổ Tay Ngữ Pháp" trên thanh công cụ để tra cứu đầy đủ nhất nhé!',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4 pb-12 max-w-4xl mx-auto">
      {/* Banner with Bright Blue & Orange Theme */}
      <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 text-white p-6 rounded-3xl border border-blue-400/30 shadow-lg shadow-blue-500/10 flex items-center justify-between">
        <div className="flex items-center space-x-3.5">
          <div className="w-12 h-12 rounded-2xl bg-orange-500 flex items-center justify-center text-white font-bold shadow-md shadow-orange-500/30">
            <Bot className="w-7 h-7" />
          </div>
          <div>
            <h2 className="font-black text-xl text-white">Gia Sư & Trợ Lý Tiếng Anh 10 Global Success</h2>
            <p className="text-xs text-blue-100 font-medium">Hỏi đáp ngữ pháp, chấm chữa bài viết, luyện phát âm và tạo bài tập tương tác</p>
          </div>
        </div>
      </div>

      {/* Suggested quick chips */}
      <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar py-1">
        <span className="text-xs font-extrabold text-blue-900 whitespace-nowrap">Gợi ý câu hỏi:</span>
        {samplePrompts.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(prompt)}
            disabled={loading}
            className="text-xs bg-white hover:bg-orange-50 text-slate-700 hover:text-orange-700 px-3.5 py-2 rounded-xl border border-slate-200 hover:border-orange-300 shadow-sm transition-all whitespace-nowrap font-semibold"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Chat Messages Container */}
      <div className="bg-white rounded-3xl border-2 border-slate-200 shadow-sm p-4 sm:p-6 min-h-[420px] max-h-[550px] overflow-y-auto space-y-4 flex flex-col">
        {messages.map(msg => {
          const isAi = msg.sender === 'ai';
          return (
            <div
              key={msg.id}
              className={`flex items-start space-x-3 ${isAi ? 'justify-start' : 'justify-end'}`}
            >
              {isAi && (
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center flex-shrink-0 mt-0.5 font-bold">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-[85%] sm:max-w-[75%] rounded-3xl p-4 sm:p-5 text-xs sm:text-sm leading-relaxed shadow-sm space-y-2 ${
                  isAi
                    ? 'bg-blue-50/50 border border-blue-100 text-slate-800'
                    : 'bg-blue-600 text-white font-medium shadow-md shadow-blue-600/15'
                }`}
              >
                <div className="flex items-center justify-between gap-2 border-b pb-1 mb-1 border-slate-200/40">
                  <span className="font-extrabold text-xs">{isAi ? 'Gia sư AI 10' : 'Bạn'}</span>
                  <span className={`text-[10px] ${isAi ? 'text-slate-400' : 'text-blue-200'}`}>
                    {msg.timestamp}
                  </span>
                </div>

                <div className="whitespace-pre-wrap font-sans">{msg.text}</div>

                {isAi && msg.id !== 'welcome' && (
                  <div className="pt-2 flex items-center justify-end">
                    <button
                      onClick={() => playEnglishAudio(msg.text)}
                      className="text-xs text-slate-600 hover:text-orange-600 flex items-center gap-1 bg-white px-2.5 py-1 rounded-lg border border-slate-200 shadow-sm transition-colors"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-blue-600" /> Nghe đọc tiếng Anh
                    </button>
                  </div>
                )}
              </div>

              {!isAi && (
                <div className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center flex-shrink-0 mt-0.5 font-bold shadow-sm">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          );
        })}

        {loading && (
          <div className="flex items-center space-x-2 text-blue-700 text-xs p-3.5 bg-blue-50 rounded-2xl max-w-xs border border-blue-100">
            <Loader2 className="w-4 h-4 animate-spin text-orange-500" />
            <span className="font-semibold">Gia sư AI đang soạn câu trả lời chuẩn SGK...</span>
          </div>
        )}
      </div>

      {/* Input Box */}
      <div className="flex items-center space-x-2 bg-white p-2 rounded-2xl border-2 border-slate-200 shadow-sm focus-within:border-blue-500 transition-colors">
        <input
          type="text"
          placeholder="Nhập câu hỏi ngữ pháp, từ vựng hoặc yêu cầu hỗ trợ bài học..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSendMessage();
            }
          }}
          className="flex-1 px-4 py-2.5 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none"
        />
        <button
          disabled={!input.trim() || loading}
          onClick={() => handleSendMessage()}
          className="p-3 rounded-xl bg-orange-500 hover:bg-orange-600 disabled:opacity-40 disabled:cursor-not-allowed text-white transition-colors shadow-md shadow-orange-500/20"
          title="Gửi câu hỏi"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
