export interface ReviewItem {
  id: string;
  title: string;
  coveredUnits: string;
  pageRange: string;
  languageFocus: {
    pronunciation: string;
    vocabulary: string[];
    grammar: string[];
  };
  skillsFocus: {
    readingTopic: string;
    speakingTopic: string;
    listeningTopic: string;
    writingTopic: string;
  };
  practiceExercises: {
    id: string;
    type: 'phonetics' | 'grammar' | 'vocab' | 'reading';
    question: string;
    options?: string[];
    answer: string;
    explanation: string;
  }[];
}

export const reviewsData: ReviewItem[] = [
  {
    id: 'rev-1',
    title: 'Review 1 (Units 1 - 3)',
    coveredUnits: 'Unit 1: Family Life | Unit 2: Humans and the Environment | Unit 3: Music',
    pageRange: 'Trang 38 - 41',
    languageFocus: {
      pronunciation: 'Consonant blends: /br/, /kr/, /tr/, /kl/, /pl/, /gr/, /pr/; Trọng âm từ 2 âm tiết.',
      vocabulary: ['household chores', 'breadwinner', 'carbon footprint', 'eco-friendly', 'appliances', 'audience', 'judge', 'single'],
      grammar: [
        'Present Simple vs. Present Continuous',
        'Future with Will vs. Be Going To',
        'Passive Voice (Hiện tại / Quá khứ đơn)',
        'Compound sentences with and, but, or, so',
        'To-infinitives and bare infinitives'
      ]
    },
    skillsFocus: {
      readingTopic: 'Collect water to live a green life (Thu gom nước mưa và công nghệ tạo nước từ không khí)',
      speakingTopic: 'Talk about your favourite singer or musician',
      listeningTopic: "Elvis Presley's life and career",
      writingTopic: 'Ways of living a green lifestyle (Paragraph 120 words)'
    },
    practiceExercises: [
      {
        id: 'rev1-ex1',
        type: 'grammar',
        question: 'Nam often (clean) ______ the house, but he cannot now because he (help) ______ his sister.',
        options: ['cleans / is helping', 'is cleaning / helps', 'cleaned / helped', 'clean / help'],
        answer: 'cleans / is helping',
        explanation: '"often" chỉ thói quen dùng Hiện tại đơn (cleans); "now" chỉ thời điểm hiện tại dùng Hiện tại tiếp diễn (is helping).'
      },
      {
        id: 'rev1-ex2',
        type: 'grammar',
        question: 'Change into passive: "They collect the rubbish in the neighbourhood three times a week."',
        options: [
          'The rubbish in the neighbourhood is collected three times a week.',
          'The rubbish was collected three times a week.',
          'The rubbish will be collected three times a week.',
          'The rubbish is collect three times a week.'
        ],
        answer: 'The rubbish in the neighbourhood is collected three times a week.',
        explanation: 'Câu gốc ở Hiện tại đơn -> Bị động: S + is/are + V3/ed.'
      }
    ]
  },
  {
    id: 'rev-2',
    title: 'Review 2 (Units 4 - 5)',
    coveredUnits: 'Unit 4: For a Better Community | Unit 5: Inventions',
    pageRange: 'Trang 62 - 65',
    languageFocus: {
      pronunciation: 'Trọng âm từ 2 âm tiết đồng tự dị âm (record, increase, present, export); Trọng âm danh từ 3 âm tiết (invention, computer, holiday).',
      vocabulary: ['volunteer', 'community development', 'remote', 'generous', 'AI', 'processor', 'RAM', 'hardware', 'driverless'],
      grammar: [
        'Past Simple vs. Past Continuous with When / While',
        'Adjective suffixes: -ed / -ing, -ful / -less',
        'Present Perfect with since, for, already, just',
        'Gerunds (V-ing) vs To-infinitives'
      ]
    },
    skillsFocus: {
      readingTopic: 'Community service and voluntary activities (Tình nguyện và kỹ năng sống)',
      speakingTopic: 'Smart home features and how they help us',
      listeningTopic: 'Smart home technology for comfort and security',
      writingTopic: 'Application letter for a volunteer job collecting books for poor children'
    },
    practiceExercises: [
      {
        id: 'rev2-ex1',
        type: 'grammar',
        question: 'Since penicillin (discover) ______, doctors (use) ______ it around the world to save millions of lives.',
        options: ['was discovered / have used', 'discovered / used', 'has been discovered / were using', 'is discovered / use'],
        answer: 'was discovered / have used',
        explanation: 'Mệnh đề Since + Quá khứ đơn (was discovered) -> Mệnh đề chính chia Hiện tại hoàn thành (have used).'
      }
    ]
  },
  {
    id: 'rev-3',
    title: 'Review 3 (Units 6 - 8)',
    coveredUnits: 'Unit 6: Gender Equality | Unit 7: Viet Nam and International Organisations | Unit 8: New Ways to Learn',
    pageRange: 'Trang 96 - 99',
    languageFocus: {
      pronunciation: 'Trọng âm tính từ & động từ 3 âm tiết; Trọng âm từ trên 3 âm tiết; Trọng âm câu (Sentence stress).',
      vocabulary: ['gender equality', 'domestic violence', 'surgeon', 'peacekeeping', 'poverty reduction', 'commit', 'blended learning', 'distraction'],
      grammar: [
        'Passive voice with modal verbs (modal + be + V3/ed)',
        'Comparative and Superlative adjectives (So sánh hơn và nhất)',
        'Relative clauses (Defining & Non-defining relative clauses with who, which, that, whose)'
      ]
    },
    skillsFocus: {
      readingTopic: 'Gender Equality in Sports (Rugby coaching programme in Fiji)',
      speakingTopic: 'Advantages of learning English and other subjects online',
      listeningTopic: 'Using electronic devices and online apps to learn English',
      writingTopic: 'Paragraph (120-150 words) about an international organisation (UN, UNICEF, WTO)'
    },
    practiceExercises: [
      {
        id: 'rev3-ex1',
        type: 'grammar',
        question: 'The United Nations is the largest international organisation. -> Rewrite with "larger":',
        options: [
          'No international organisation is larger than the United Nations.',
          'The United Nations is larger than no organisation.',
          'All organisations are larger than the United Nations.',
          'The United Nations is as large as other organisations.'
        ],
        answer: 'No international organisation is larger than the United Nations.',
        explanation: 'Cấu trúc viết lại câu từ so sánh nhất sang so sánh hơn mang nghĩa phủ định tương đương.'
      }
    ]
  },
  {
    id: 'rev-4',
    title: 'Review 4 (Units 9 - 10)',
    coveredUnits: 'Unit 9: Protecting the Environment | Unit 10: Ecotourism',
    pageRange: 'Trang 120 - 123',
    languageFocus: {
      pronunciation: 'Rhythm in sentences (Nhịp điệu câu); Intonation (Ngữ điệu lên/xuống cuối câu).',
      vocabulary: ['biodiversity', 'habitat', 'ecosystem', 'deforestation', 'endangered', 'ecotourism', 'responsible tourism', 'stalactite', 'mass tourism'],
      grammar: [
        'Reported speech (Statements, Yes/No questions, Wh-questions)',
        'Conditional Sentences Type 1 (Real condition)',
        'Conditional Sentences Type 2 (Unreal condition at present)'
      ]
    },
    skillsFocus: {
      readingTopic: 'Reducing environmental impact of tourism (Du lịch giảm thiểu tác động tiêu cực)',
      speakingTopic: 'Planning an eco-friendly day trip with Dos and Don’ts',
      listeningTopic: 'Information about a sustainable day trip to an ancient village',
      writingTopic: 'Paragraph (120-150 words) on things you should and shouldn’t do when travelling'
    },
    practiceExercises: [
      {
        id: 'rev4-ex1',
        type: 'grammar',
        question: 'If there (be) ______ no air and water, there (be) ______ no life on earth.',
        options: ['were / would be', 'is / will be', 'are / would be', 'was / will be'],
        answer: 'were / would be',
        explanation: 'Câu điều kiện loại 2 giả định trái ngược với hiện tại: If + were, S + would + be.'
      }
    ]
  }
];
