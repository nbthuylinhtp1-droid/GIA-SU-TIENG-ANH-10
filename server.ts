import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini AI Client lazily
  let aiClient: GoogleGenAI | null = null;
  function getGeminiClient(): GoogleGenAI | null {
    if (!aiClient && process.env.GEMINI_API_KEY) {
      aiClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    }
    return aiClient;
  }

  // API endpoint: Ask Gemini AI about Tiếng Anh 10 Global Success
  app.post('/api/ask-gemini', async (req, res) => {
    try {
      const { prompt, unitContext } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: 'Prompt is required' });
      }

      const client = getGeminiClient();
      if (!client) {
        // Fallback friendly response if no API key is set yet
        return res.json({
          reply: `[Chế độ giải đáp kiến thức Tiếng Anh 10]\nBạn đang hỏi về: "${prompt}".\nKiến thức trong SGK Tiếng Anh 10 Global Success (Kết nối tri thức) bám sát khung 4 chủ điểm: Our Lives, Our Society, Our Environment, Our Future. Hãy lựa chọn các Unit cụ thể trên menu để tra cứu công thức ngữ pháp, từ vựng và bài tập trắc nghiệm chi tiết!`,
          isMock: true
        });
      }

      const systemInstruction = `Bạn là Gia sư Tiếng Anh 10 chuyên nghiệp, am hiểu sâu sắc bộ sách giáo khoa Tiếng Anh 10 - Global Success (Kết Nối Tri Thức Với Cuộc Sống, NXB Giáo Dục Việt Nam & Pearson).
Nhiệm vụ của bạn là giải thích ngữ pháp, từ vựng, chấm bài viết, hướng dẫn phát âm IPA, và tạo câu hỏi luyện tập bám sát 10 Units trong sách:
- Unit 1: Family Life (Present simple vs continuous, /br/, /kr/, /tr/)
- Unit 2: Humans and the Environment (Will vs be going to, passive voice, /kl/, /pl/, /gr/, /pr/)
- Unit 3: Music (Compound sentences, to-infinitives & bare infinitives, two-syllable stress)
- Unit 4: For a Better Community (Past simple vs continuous with when/while, adjective suffixes)
- Unit 5: Inventions (Present perfect, gerunds and to-infinitives, 3-syllable nouns stress)
- Unit 6: Gender Equality (Passive with modals, 3-syllable verbs/adjectives stress)
- Unit 7: Viet Nam and International Organisations (Comparatives & superlatives, words > 3 syllables)
- Unit 8: New Ways to Learn (Relative clauses with who/which/that/whose, sentence stress)
- Unit 9: Protecting the Environment (Reported speech, rhythm)
- Unit 10: Ecotourism (Conditional type 1 & type 2, intonation)

Hãy trả lời bằng tiếng Việt thân thiện, rõ ràng, sư phạm, kèm ví dụ tiếng Anh có phiên âm và dịch nghĩa.`;

      const response = await client.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
          {
            role: 'user',
            parts: [{ text: `${systemInstruction}\n\nNgữ cảnh người dùng đang xem: ${unitContext || 'Toàn bộ SGK 10'}\n\nCâu hỏi của học sinh/giáo viên: ${prompt}` }]
          }
        ]
      });

      const reply = response.text || 'Không nhận được câu trả lời từ AI.';
      return res.json({ reply, isMock: false });
    } catch (error: any) {
      console.error('Error calling Gemini:', error);
      return res.status(500).json({ error: error.message || 'Lỗi xử lý yêu cầu' });
    }
  });

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
