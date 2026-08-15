export type ThemeId = 'our_lives' | 'our_society' | 'our_environment' | 'our_future';

export interface Theme {
  id: ThemeId;
  titleVi: string;
  titleEn: string;
  description: string;
  color: string;
  units: number[];
}

export interface VocabItem {
  id: string;
  word: string;
  type: string;
  ipa: string;
  meaningVi: string;
  exampleEn: string;
  exampleVi: string;
  collocations?: string[];
  unit: number;
}

export interface GrammarRule {
  id: string;
  title: string;
  formula: string;
  usage: string[];
  examples: { en: string; vi: string; note?: string }[];
  commonMistakes?: string[];
}

export interface PronunciationItem {
  soundOrPattern: string;
  description: string;
  examples: { word: string; ipa: string; audioText?: string }[];
  practiceSentences?: string[];
  ruleTip?: string;
}

export interface SkillDetail {
  reading: {
    topic: string;
    title: string;
    text: string;
    translationVi: string;
    keyVocabulary: string[];
    comprehensionQuestions: {
      question: string;
      options?: string[];
      answer: string;
      explanation: string;
    }[];
  };
  speaking: {
    topic: string;
    situation: string;
    usefulExpressions: { category: string; phrases: string[] }[];
    sampleDialogue?: { speaker: string; text: string; textVi: string }[];
    taskPrompt: string;
  };
  listening: {
    topic: string;
    context: string;
    transcriptSummary: string;
    sampleQuestions: {
      question: string;
      answer: string;
      type: 'T/F' | 'Multiple Choice' | 'Fill in';
    }[];
  };
  writing: {
    genre: string;
    task: string;
    outline: string[];
    usefulStructures: string[];
    sampleModel: string;
    sampleModelVi: string;
    wordCount: string;
  };
}

export interface CommunicationAndCLIL {
  everydayEnglish: {
    functionTitle: string;
    expressions: { category?: string; context?: string; phrases: string[] }[];
    dialogueExample: { speaker: string; text: string }[];
  };
  cultureOrCLIL: {
    type: 'Culture' | 'CLIL';
    title: string;
    contentSummary: string;
    keyTakeaway: string;
  };
}

export interface UnitData {
  unitNumber: number;
  title: string;
  themeId: ThemeId;
  pageRange: string;
  overview: string;
  pedagogicalObjectives: {
    knowledge: string[];
    skills: string[];
    attitudes: string[];
  };
  pronunciation: PronunciationItem;
  vocabulary: VocabItem[];
  grammar: GrammarRule[];
  skills: SkillDetail;
  communicationAndCLIL: CommunicationAndCLIL;
  project: {
    title: string;
    instruction: string;
    steps: string[];
  };
  quizQuestions: QuizQuestion[];
}

export type DifficultyLevel = 'nhan_biet' | 'thong_hieu' | 'van_dung' | 'tong_hop';

export interface QuizQuestion {
  id: string;
  type: 'multiple-choice' | 'fill-in' | 'true-false' | 'grammar-fix';
  prompt: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  category: 'vocabulary' | 'grammar' | 'reading' | 'pronunciation';
  difficulty?: 'nhan_biet' | 'thong_hieu' | 'van_dung';
  unitNumber?: number;
}

export interface StudentInfo {
  name: string;
  className: string;
}

export interface TestConfig {
  studentName: string;
  className: string;
  selectedUnits: number[]; // e.g. [1], [1, 2], [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  difficulty: DifficultyLevel;
  questionCount: number; // 5 to 30
  timedMode: boolean;
  timeMinutes: number;
}

export interface TestResult {
  studentName: string;
  className: string;
  date: string;
  selectedUnits: number[];
  difficulty: DifficultyLevel;
  totalQuestions: number;
  correctAnswersCount: number;
  score: number; // Thang điểm 10
  timeSpentSeconds: number;
  userAnswers: Record<string, string>;
  questions: QuizQuestion[];
}

export interface TextbookAnalysisOverview {
  title: string;
  authors: string[];
  publisher: string;
  framework: string;
  approach: string;
  structure: {
    totalUnits: number;
    totalReviews: number;
    lessonsPerUnit: string[];
    timeAllocation: string;
  };
  keyStrengths: string[];
  teachingRecommendations: string[];
}
