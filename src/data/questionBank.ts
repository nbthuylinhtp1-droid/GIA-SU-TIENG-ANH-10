import { QuizQuestion, DifficultyLevel } from '../types';
import { allUnits } from './units';

// Comprehensive Question Bank categorized by Unit and Difficulty
export const comprehensiveQuestionBank: QuizQuestion[] = [
  // ==================== UNIT 1: FAMILY LIFE ====================
  // Nhận biết
  {
    id: 'u1-nb-1',
    unitNumber: 1,
    difficulty: 'nhan_biet',
    category: 'vocabulary',
    type: 'multiple-choice',
    prompt: 'Từ nào sau đây có nghĩa là "trụ cột gia đình" (người kiếm tiền chính nuôi sống gia đình)?',
    options: ['A. Homemaker', 'B. Breadwinner', 'C. Housekeeper', 'D. Breadmaker'],
    correctAnswer: 'B. Breadwinner',
    explanation: '"Breadwinner" (/ˈbredwɪnər/) là danh từ chỉ người trụ cột kiếm tiền nuôi sống gia đình trong Unit 1.'
  },
  {
    id: 'u1-nb-2',
    unitNumber: 1,
    difficulty: 'nhan_biet',
    category: 'pronunciation',
    type: 'multiple-choice',
    prompt: 'Chọn từ có phần gạch chân chứa phụ âm kép /br/ khác với các từ còn lại:',
    options: ['A. bread', 'B. brother', 'C. crash', 'D. brush'],
    correctAnswer: 'C. crash',
    explanation: '"crash" phát âm bắt đầu bằng phụ âm kép /kr/, trong khi "bread", "brother", "brush" đều bắt đầu bằng /br/.'
  },
  {
    id: 'u1-nb-3',
    unitNumber: 1,
    difficulty: 'nhan_biet',
    category: 'grammar',
    type: 'multiple-choice',
    prompt: 'Thì Hiện Tại Đơn (Present Simple) được dùng để diễn tả:',
    options: [
      'A. Hành động đang xảy ra tại thời điểm nói',
      'B. Thói quen, sự thật hiển nhiên hoặc thời khóa biểu cố định',
      'C. Hành động đã xảy ra và chấm dứt hoàn toàn trong quá khứ',
      'D. Dự định chắc chắn trong tương lai'
    ],
    correctAnswer: 'B. Thói quen, sự thật hiển nhiên hoặc thời khóa biểu cố định',
    explanation: 'Thì Hiện tại đơn dùng để nói về thói quen hàng ngày, chân lý hiển nhiên, sự việc lặp đi lặp lại.'
  },
  {
    id: 'u1-nb-4',
    unitNumber: 1,
    difficulty: 'nhan_biet',
    category: 'vocabulary',
    type: 'multiple-choice',
    prompt: 'Cụm từ "do the laundry" mang nghĩa là gì trong Unit 1?',
    options: ['A. Rửa bát đĩa', 'B. Đi đổ rác', 'C. Giặt giũ quần áo', 'D. Nấu bữa tối'],
    correctAnswer: 'C. Giặt giũ quần áo',
    explanation: '"Do the laundry" = giặt giũ quần áo.'
  },
  // Thông hiểu
  {
    id: 'u1-th-1',
    unitNumber: 1,
    difficulty: 'thong_hieu',
    category: 'grammar',
    type: 'multiple-choice',
    prompt: 'My brother usually ________ (wash) the dishes, but today he ________ (study) for his midterm exam.',
    options: [
      'A. washes / is studying',
      'B. is washing / studies',
      'C. wash / studies',
      'D. washes / studies'
    ],
    correctAnswer: 'A. washes / is studying',
    explanation: '"Usually" diễn tả thói quen lặp lại (Hiện tại đơn -> washes), "today / at the moment" diễn tả sự việc tạm thời khác thường (Hiện tại tiếp diễn -> is studying).'
  },
  {
    id: 'u1-th-2',
    unitNumber: 1,
    difficulty: 'thong_hieu',
    category: 'vocabulary',
    type: 'multiple-choice',
    prompt: 'Sharing household chores helps children develop a sense of ________ and life skills.',
    options: ['A. responsible', 'B. responsibility', 'C. responsibly', 'D. responsiveness'],
    correctAnswer: 'B. responsibility',
    explanation: 'Sau giới từ "of" ta cần một danh từ. "Responsibility" (trách nhiệm) tạo thành cụm "a sense of responsibility" (ý thức trách nhiệm).'
  },
  {
    id: 'u1-th-3',
    unitNumber: 1,
    difficulty: 'thong_hieu',
    category: 'grammar',
    type: 'multiple-choice',
    prompt: 'Chọn câu đúng về động từ chỉ trạng thái (stative verbs) trong Unit 1:',
    options: [
      'A. I am knowing the answer right now.',
      'B. This soup is tasting very delicious.',
      'C. She understands the English lesson clearly.',
      'D. He is having two cars.'
    ],
    correctAnswer: 'C. She understands the English lesson clearly.',
    explanation: 'Các động từ chỉ nhận thức, cảm giác, sở hữu như know, understand, have (sở hữu) không chia ở thì tiếp diễn.'
  },
  // Vận dụng
  {
    id: 'u1-vd-1',
    unitNumber: 1,
    difficulty: 'van_dung',
    category: 'grammar',
    type: 'multiple-choice',
    prompt: 'Tìm lỗi sai trong câu sau: "Look! The sun rises and the birds are singing happily."',
    options: [
      'A. Look',
      'B. The sun',
      'C. rises (sửa thành is rising)',
      'D. happily'
    ],
    correctAnswer: 'C. rises (sửa thành is rising)',
    explanation: 'Từ tín hiệu "Look!" chỉ hành động đang diễn ra ngay lúc nói, nên "rises" phải chuyển thành thì Hiện tại tiếp diễn "is rising".'
  },
  {
    id: 'u1-vd-2',
    unitNumber: 1,
    difficulty: 'van_dung',
    category: 'reading',
    type: 'multiple-choice',
    prompt: 'Viết lại câu sau mà nghĩa không đổi: "My father is responsible for earning money, while my mother takes care of household chores."',
    options: [
      'A. My father is the homemaker, while my mother is the breadwinner.',
      'B. My father is the breadwinner, while my mother is the homemaker.',
      'C. Both my father and my mother are breadwinners in the family.',
      'D. My mother earns money and my father does all housework.'
    ],
    correctAnswer: 'B. My father is the breadwinner, while my mother is the homemaker.',
    explanation: 'Người kiếm tiền = breadwinner, người quản xuyến nội trợ = homemaker.'
  },

  // ==================== UNIT 2: HUMANS AND THE ENVIRONMENT ====================
  // Nhận biết
  {
    id: 'u2-nb-1',
    unitNumber: 2,
    difficulty: 'nhan_biet',
    category: 'vocabulary',
    type: 'multiple-choice',
    prompt: 'Thuật ngữ "Carbon footprint" trong Unit 2 có nghĩa là gì?',
    options: [
      'A. Dấu chân in trên than đá',
      'B. Vết bẩn carbon trong không khí',
      'C. Vết carbon (tổng lượng phát thải khí nhà kính do cá nhân/tổ chức tạo ra)',
      'D. Thiết bị đo nhiệt độ môi trường'
    ],
    correctAnswer: 'C. Vết carbon (tổng lượng phát thải khí nhà kính do cá nhân/tổ chức tạo ra)',
    explanation: '"Carbon footprint" là lượng khí CO2 và các khí nhà kính thải ra do hoạt động của con người.'
  },
  {
    id: 'u2-nb-2',
    unitNumber: 2,
    difficulty: 'nhan_biet',
    category: 'grammar',
    type: 'multiple-choice',
    prompt: 'Cấu trúc câu bị động ở thì Tương Lai Đơn (Future Simple Passive) là:',
    options: [
      'A. S + will + V-ing',
      'B. S + will be + Past Participle (V3/ed)',
      'C. S + is/are going to + V1',
      'D. S + has been + V3/ed'
    ],
    correctAnswer: 'B. S + will be + Past Participle (V3/ed)',
    explanation: 'Bị động tương lai đơn có dạng: S + will + be + V3/ed (+ by O).'
  },
  {
    id: 'u2-nb-3',
    unitNumber: 2,
    difficulty: 'nhan_biet',
    category: 'pronunciation',
    type: 'multiple-choice',
    prompt: 'Chọn từ có tổ hợp phụ âm /pl/ trong cách phát âm:',
    options: ['A. proud', 'B. plastic', 'C. trash', 'D. green'],
    correctAnswer: 'B. plastic',
    explanation: '"plastic" bắt đầu bằng tổ hợp phụ âm /pl/ (/ˈplæstɪk/).'
  },
  // Thông hiểu
  {
    id: 'u2-th-1',
    unitNumber: 2,
    difficulty: 'thong_hieu',
    category: 'grammar',
    type: 'multiple-choice',
    prompt: 'Look at those dark clouds in the sky! It ________ rain soon.',
    options: ['A. will', 'B. is going to', 'C. shall', 'D. rains'],
    correctAnswer: 'B. is going to',
    explanation: 'Dự đoán dựa trên bằng chứng cụ thể trước mắt ("Look at those dark clouds") -> dùng "be going to".'
  },
  {
    id: 'u2-th-2',
    unitNumber: 2,
    difficulty: 'thong_hieu',
    category: 'vocabulary',
    type: 'multiple-choice',
    prompt: 'People are encouraged to adopt an ________ lifestyle to protect the planet.',
    options: ['A. ecology', 'B. ecological', 'C. eco-friendly', 'D. ecosystem'],
    correctAnswer: 'C. eco-friendly',
    explanation: '"Eco-friendly lifestyle" là lối sống thân thiện với môi trường.'
  },
  // Vận dụng
  {
    id: 'u2-vd-1',
    unitNumber: 2,
    difficulty: 'van_dung',
    category: 'grammar',
    type: 'multiple-choice',
    prompt: 'Chuyển câu sau sang thể bị động: "Local volunteers will clean up the dirty beach tomorrow morning."',
    options: [
      'A. The dirty beach will clean up by local volunteers tomorrow morning.',
      'B. The dirty beach will be cleaned up by local volunteers tomorrow morning.',
      'C. The dirty beach is going to clean up tomorrow morning.',
      'D. The dirty beach will been cleaned up tomorrow morning.'
    ],
    correctAnswer: 'B. The dirty beach will be cleaned up by local volunteers tomorrow morning.',
    explanation: 'Tân ngữ "The dirty beach" lên đầu câu + "will be cleaned up" + "by local volunteers" + trạng từ thời gian.'
  },
  {
    id: 'u2-vd-2',
    unitNumber: 2,
    difficulty: 'van_dung',
    category: 'grammar',
    type: 'multiple-choice',
    prompt: 'Chọn câu đáp lại phù hợp trong tình huống: A: "I forgot my reusable water bottle at home!" - B: "Don\'t worry, ________"',
    options: [
      'A. I am going to buy a new one for you tomorrow according to plan.',
      'B. I will lend you my spare cup.',
      'C. I lend you my cup right now.',
      'D. I am lending you yesterday.'
    ],
    correctAnswer: 'B. I will lend you my spare cup.',
    explanation: 'Quyết định đưa ra ngay tại thời điểm nói (On-the-spot decision) dùng "will + V".'
  },

  // ==================== UNIT 3: MUSIC ====================
  // Nhận biết
  {
    id: 'u3-nb-1',
    unitNumber: 3,
    difficulty: 'nhan_biet',
    category: 'vocabulary',
    type: 'multiple-choice',
    prompt: 'Từ nào sau đây chỉ "nhạc cụ" trong Unit 3?',
    options: ['A. Musical instrument', 'B. Music equipment', 'C. Sound device', 'D. Rhythm tool'],
    correctAnswer: 'A. Musical instrument',
    explanation: '"Musical instrument" (/ˌmjuːzɪkl ˈɪnstrəmənt/) là nhạc cụ.'
  },
  {
    id: 'u3-nb-2',
    unitNumber: 3,
    difficulty: 'nhan_biet',
    category: 'grammar',
    type: 'multiple-choice',
    prompt: 'Liên từ đẳng lập "FANBOYS" trong Unit 3 gồm những từ nào?',
    options: [
      'A. For, And, Nor, But, Or, Yet, So',
      'B. From, After, Next, Before, On, Yes, Since',
      'C. Free, As, Not, Because, Over, You, Soon',
      'D. For, At, Now, By, Out, Yet, So'
    ],
    correctAnswer: 'A. For, And, Nor, But, Or, Yet, So',
    explanation: 'FANBOYS là mẹo ghi nhớ 7 liên từ kết hợp liên kết 2 mệnh đề độc lập.'
  },
  // Thông hiểu
  {
    id: 'u3-th-1',
    unitNumber: 3,
    difficulty: 'thong_hieu',
    category: 'grammar',
    type: 'multiple-choice',
    prompt: 'She decided ________ (participate) in the international singing competition.',
    options: ['A. participate', 'B. participating', 'C. to participate', 'D. participated'],
    correctAnswer: 'C. to participate',
    explanation: 'Động từ "decide" theo sau bởi to-infinitive (decide to do sth).'
  },
  {
    id: 'u3-th-2',
    unitNumber: 3,
    difficulty: 'thong_hieu',
    category: 'grammar',
    type: 'multiple-choice',
    prompt: 'The teacher made the students ________ (listen) carefully to the traditional folk song.',
    options: ['A. to listen', 'B. listen', 'C. listening', 'D. listened'],
    correctAnswer: 'B. listen',
    explanation: 'Cấu trúc sai khiến: make someone + do sth (bare infinitive - V nguyên thể không "to").'
  },
  // Vận dụng
  {
    id: 'u3-vd-1',
    unitNumber: 3,
    difficulty: 'van_dung',
    category: 'grammar',
    type: 'multiple-choice',
    prompt: 'Kết hợp 2 câu sau dùng liên từ đẳng lập: "He practiced singing every day. He wanted to win the contest."',
    options: [
      'A. He practiced singing every day, but he wanted to win the contest.',
      'B. He practiced singing every day, for he wanted to win the contest.',
      'C. He practiced singing every day, or he wanted to win the contest.',
      'D. He practiced singing every day, nor he wanted to win the contest.'
    ],
    correctAnswer: 'B. He practiced singing every day, for he wanted to win the contest.',
    explanation: '"For" ở đây đóng vai trò liên từ đẳng lập mang nghĩa "bởi vì / vì lẽ rằng" giải thích lý do.'
  },

  // ==================== UNIT 4: FOR A BETTER COMMUNITY ====================
  // Nhận biết
  {
    id: 'u4-nb-1',
    unitNumber: 4,
    difficulty: 'nhan_biet',
    category: 'vocabulary',
    type: 'multiple-choice',
    prompt: 'Tính từ mang nghĩa "có ích / hữu ích" trong Unit 4 là:',
    options: ['A. Helpful / Useful', 'B. Helpless', 'C. Useless', 'D. Hopeless'],
    correctAnswer: 'A. Helpful / Useful',
    explanation: 'Hậu tố "-ful" tạo tính từ mang nghĩa "đầy/có" (helpful = hay giúp đỡ/hữu ích).'
  },
  {
    id: 'u4-nb-2',
    unitNumber: 4,
    difficulty: 'nhan_biet',
    category: 'grammar',
    type: 'multiple-choice',
    prompt: 'Cấu trúc thì Quá Khứ Tiếp Diễn (Past Continuous) là:',
    options: [
      'A. S + have/has + V3/ed',
      'B. S + was/were + V-ing',
      'C. S + is/are + V-ing',
      'D. S + had + V3/ed'
    ],
    correctAnswer: 'B. S + was/were + V-ing',
    explanation: 'Quá khứ tiếp diễn: S + was/were + V-ing.'
  },
  // Thông hiểu
  {
    id: 'u4-th-1',
    unitNumber: 4,
    difficulty: 'thong_hieu',
    category: 'grammar',
    type: 'multiple-choice',
    prompt: 'While we ________ (clean) the community park, it suddenly ________ (start) to rain heavily.',
    options: [
      'A. cleaned / was starting',
      'B. were cleaning / started',
      'C. are cleaning / starts',
      'D. were cleaning / was starting'
    ],
    correctAnswer: 'B. were cleaning / started',
    explanation: 'Hành động đang diễn ra trong quá khứ (were cleaning) thì có hành động ngắn khác xen vào (started).'
  },
  {
    id: 'u4-th-2',
    unitNumber: 4,
    difficulty: 'thong_hieu',
    category: 'vocabulary',
    type: 'multiple-choice',
    prompt: 'Many teenagers participate in charity projects to help ________ children in rural areas.',
    options: ['A. advantage', 'B. advantaged', 'C. disadvantaged', 'D. advantageous'],
    correctAnswer: 'C. disadvantaged',
    explanation: '"Disadvantaged children" = trẻ em có hoàn cảnh khó khăn, thiệt thòi.'
  },
  // Vận dụng
  {
    id: 'u4-vd-1',
    unitNumber: 4,
    difficulty: 'van_dung',
    category: 'grammar',
    type: 'multiple-choice',
    prompt: 'Tìm lỗi sai trong câu sau: "When the volunteer team was arriving at the village, the villagers were welcoming them warmly."',
    options: [
      'A. When',
      'B. was arriving (sửa thành arrived)',
      'C. the villagers',
      'D. warmly'
    ],
    correctAnswer: 'B. was arriving (sửa thành arrived)',
    explanation: 'Hành động "đến làng" (arrive) là một thời điểm xác định xen vào hành động chào đón hoặc diễn ra dứt khoát -> dùng thì Quá khứ đơn (arrived).'
  },

  // ==================== UNIT 5: INVENTIONS ====================
  // Nhận biết
  {
    id: 'u5-nb-1',
    unitNumber: 5,
    difficulty: 'nhan_biet',
    category: 'vocabulary',
    type: 'multiple-choice',
    prompt: 'Trọng âm của danh từ ghép "smartphone" rơi vào âm tiết thứ mấy?',
    options: ['A. Âm tiết thứ nhất (/ˈsmɑːt.fəʊn/)', 'B. Âm tiết thứ hai', 'C. Cả 2 âm đều có trọng âm chính', 'D. Không có trọng âm'],
    correctAnswer: 'A. Âm tiết thứ nhất (/ˈsmɑːt.fəʊn/)',
    explanation: 'Quy tắc trọng âm danh từ ghép (Compound nouns) thường nhấn vào từ đầu tiên.'
  },
  {
    id: 'u5-nb-2',
    unitNumber: 5,
    difficulty: 'nhan_biet',
    category: 'grammar',
    type: 'multiple-choice',
    prompt: 'Cấu trúc diễn tả công dụng của đồ vật trong Unit 5 là:',
    options: [
      'A. Used to + V1 hoặc Used for + V-ing',
      'B. Used by + V1',
      'C. Used in + V-ed',
      'D. Used with + to-V'
    ],
    correctAnswer: 'A. Used to + V1 hoặc Used for + V-ing',
    explanation: 'Be used to + V1 hoặc be used for + V-ing diễn đạt mục đích/công dụng.'
  },
  // Thông hiểu
  {
    id: 'u5-th-1',
    unitNumber: 5,
    difficulty: 'thong_hieu',
    category: 'grammar',
    type: 'multiple-choice',
    prompt: 'Scientists ________ (invent) many useful digital devices since the beginning of the 21st century.',
    options: ['A. invent', 'B. invented', 'C. have invented', 'D. are inventing'],
    correctAnswer: 'C. have invented',
    explanation: '"Since + mốc thời gian" là dấu hiệu của thì Hiện Tại Hoàn Thành (have invented).'
  },
  {
    id: 'u5-th-2',
    unitNumber: 5,
    difficulty: 'thong_hieu',
    category: 'vocabulary',
    type: 'multiple-choice',
    prompt: 'Artificial intelligence (AI) has become an ________ tool in modern healthcare and education.',
    options: ['A. dispensable', 'B. indispensable', 'C. expensive', 'D. artificial'],
    correctAnswer: 'B. indispensable',
    explanation: '"Indispensable" mang nghĩa là thiết yếu, không thể thiếu được.'
  },
  // Vận dụng
  {
    id: 'u5-vd-1',
    unitNumber: 5,
    difficulty: 'van_dung',
    category: 'grammar',
    type: 'multiple-choice',
    prompt: 'Viết lại câu sau dùng thì Hiện tại hoàn thành: "The last time Alexander used a 3D printer was two years ago."',
    options: [
      'A. Alexander hasn\'t used a 3D printer for two years.',
      'B. Alexander has used a 3D printer since two years.',
      'C. Alexander used a 3D printer for two years.',
      'D. Alexander is using a 3D printer two years ago.'
    ],
    correctAnswer: 'A. Alexander hasn\'t used a 3D printer for two years.',
    explanation: 'The last time S + V2/ed + was + time ago = S + haven\'t/hasn\'t + V3/ed + for + time.'
  },

  // ==================== UNIT 6: GENDER EQUALITY ====================
  // Nhận biết
  {
    id: 'u6-nb-1',
    unitNumber: 6,
    difficulty: 'nhan_biet',
    category: 'vocabulary',
    type: 'multiple-choice',
    prompt: 'Thuật ngữ "Gender equality" có nghĩa là gì?',
    options: ['A. Phân biệt giới tính', 'B. Bình đẳng giới', 'C. Định kiến xã hội', 'D. Vai trò nam nữ'],
    correctAnswer: 'B. Bình đẳng giới',
    explanation: '"Gender equality" là sự bình đẳng về quyền lợi, cơ hội giữa nam và nữ.'
  },
  {
    id: 'u6-nb-2',
    unitNumber: 6,
    difficulty: 'nhan_biet',
    category: 'grammar',
    type: 'multiple-choice',
    prompt: 'Cấu trúc câu bị động với động từ khuyết thiếu (Passive voice with Modals) là:',
    options: [
      'A. S + modal verb + V-ing',
      'B. S + modal verb + be + Past Participle (V3/ed)',
      'C. S + modal verb + have + V1',
      'D. S + modal verb + being + V3/ed'
    ],
    correctAnswer: 'B. S + modal verb + be + Past Participle (V3/ed)',
    explanation: 'Modal Passives: S + can/could/must/should/may + be + V3/ed.'
  },
  // Thông hiểu
  {
    id: 'u6-th-1',
    unitNumber: 6,
    difficulty: 'thong_hieu',
    category: 'grammar',
    type: 'multiple-choice',
    prompt: 'Both men and women should ________ equal career opportunities in all professions.',
    options: ['A. give', 'B. given', 'C. be given', 'D. being given'],
    correctAnswer: 'C. be given',
    explanation: 'Chủ ngữ "Both men and women" là đối tượng được trao cơ hội -> bị động với modal verb "should be given".'
  },
  {
    id: 'u6-th-2',
    unitNumber: 6,
    difficulty: 'thong_hieu',
    category: 'vocabulary',
    type: 'multiple-choice',
    prompt: 'Women should not be limited to doing ________ work; they can also be pilots and engineers.',
    options: ['A. domestic', 'B. international', 'C. technical', 'D. physical'],
    correctAnswer: 'A. domestic',
    explanation: '"Domestic work" = công việc nội trợ, gia đình.'
  },
  // Vận dụng
  {
    id: 'u6-vd-1',
    unitNumber: 6,
    difficulty: 'van_dung',
    category: 'grammar',
    type: 'multiple-choice',
    prompt: 'Chuyển sang thể bị động: "Governments must eliminate gender discrimination in the workplace."',
    options: [
      'A. Gender discrimination must eliminate by governments in the workplace.',
      'B. Gender discrimination must be eliminated in the workplace by governments.',
      'C. Gender discrimination must being eliminated in the workplace.',
      'D. Gender discrimination in the workplace must eliminate governments.'
    ],
    correctAnswer: 'B. Gender discrimination must be eliminated in the workplace by governments.',
    explanation: 'S (Gender discrimination) + must be eliminated + in the workplace + by governments.'
  },

  // ==================== UNIT 7: VIET NAM AND INTERNATIONAL ORGANISATIONS ====================
  // Nhận biết
  {
    id: 'u7-nb-1',
    unitNumber: 7,
    difficulty: 'nhan_biet',
    category: 'vocabulary',
    type: 'multiple-choice',
    prompt: 'Tổ chức UNICEF là viết tắt của tổ chức nào?',
    options: [
      'A. Quỹ Nhi đồng Liên Hợp Quốc (United Nations Children\'s Fund)',
      'B. Tổ chức Thương mại Thế giới',
      'C. Tổ chức Y tế Thế giới',
      'D. Hiệp hội các quốc gia Đông Nam Á'
    ],
    correctAnswer: 'A. Quỹ Nhi đồng Liên Hợp Quốc (United Nations Children\'s Fund)',
    explanation: 'UNICEF là Quỹ Nhi đồng Liên Hợp Quốc chuyên hỗ trợ bảo vệ và giáo dục trẻ em.'
  },
  {
    id: 'u7-nb-2',
    unitNumber: 7,
    difficulty: 'nhan_biet',
    category: 'grammar',
    type: 'multiple-choice',
    prompt: 'Dạng so sánh hơn của tính từ ngắn và tính từ dài lần lượt là:',
    options: [
      'A. adj-est và most + adj',
      'B. adj-er + than và more + adj + than',
      'C. as + adj + as và less + adj',
      'D. adj-er và more + adj-er'
    ],
    correctAnswer: 'B. adj-er + than và more + adj + than',
    explanation: 'Tính từ ngắn: adj-er + than; Tính từ dài: more + adj + than.'
  },
  // Thông hiểu
  {
    id: 'u7-th-1',
    unitNumber: 7,
    difficulty: 'thong_hieu',
    category: 'grammar',
    type: 'multiple-choice',
    prompt: 'Joining international organisations has made Viet Nam become much ________ attractive to foreign investors.',
    options: ['A. more', 'B. most', 'C. as', 'D. the most'],
    correctAnswer: 'A. more',
    explanation: 'Attractive là tính từ dài, so sánh hơn có "much" bổ trợ -> "much more attractive".'
  },
  {
    id: 'u7-th-2',
    unitNumber: 7,
    difficulty: 'thong_hieu',
    category: 'vocabulary',
    type: 'multiple-choice',
    prompt: 'Viet Nam is an active and ________ member of the United Nations.',
    options: ['A. committed', 'B. commitment', 'C. commit', 'D. committal'],
    correctAnswer: 'A. committed',
    explanation: 'Cần một tính từ song song với "active" đứng trước danh từ "member" -> "committed" (tận tâm, cam kết).'
  },
  // Vận dụng
  {
    id: 'u7-vd-1',
    unitNumber: 7,
    difficulty: 'van_dung',
    category: 'grammar',
    type: 'multiple-choice',
    prompt: 'Viết lại câu sau mà nghĩa không đổi: "No other country in ASEAN is growing faster than Viet Nam in digital economy."',
    options: [
      'A. Viet Nam is the slowest growing country in ASEAN in digital economy.',
      'B. Viet Nam is growing the fastest among ASEAN countries in digital economy.',
      'C. Other countries in ASEAN are growing as fast as Viet Nam.',
      'D. Viet Nam is not as fast as other ASEAN countries in digital economy.'
    ],
    correctAnswer: 'B. Viet Nam is growing the fastest among ASEAN countries in digital economy.',
    explanation: 'Chuyển đổi từ so sánh hơn phủ định "No other..." sang so sánh nhất "the fastest".'
  },

  // ==================== UNIT 8: BECOMING INDEPENDENT ====================
  // Nhận biết
  {
    id: 'u8-nb-1',
    unitNumber: 8,
    difficulty: 'nhan_biet',
    category: 'grammar',
    type: 'multiple-choice',
    prompt: 'Đại từ quan hệ nào dùng để thay thế cho danh từ chỉ NGƯỜI làm chủ ngữ trong câu?',
    options: ['A. Which', 'B. Who', 'C. Where', 'D. When'],
    correctAnswer: 'B. Who',
    explanation: '"Who" thay thế cho danh từ chỉ người làm chủ ngữ hoặc tân ngữ.'
  },
  {
    id: 'u8-nb-2',
    unitNumber: 8,
    difficulty: 'nhan_biet',
    category: 'vocabulary',
    type: 'multiple-choice',
    prompt: 'Kỹ năng quản lý thời gian trong tiếng Anh là:',
    options: ['A. Time management skill', 'B. Money management', 'C. Coping skill', 'D. Decision making'],
    correctAnswer: 'A. Time management skill',
    explanation: '"Time management" là kỹ năng quản lý và phân bổ thời gian hiệu quả.'
  },
  // Thông hiểu
  {
    id: 'u8-th-1',
    unitNumber: 8,
    difficulty: 'thong_hieu',
    category: 'grammar',
    type: 'multiple-choice',
    prompt: 'The self-study skills ________ we learned in Unit 8 are very useful for university life.',
    options: ['A. who', 'B. which', 'C. whom', 'D. where'],
    correctAnswer: 'B. which',
    explanation: '"The self-study skills" là danh từ chỉ vật/sự việc, dùng đại từ quan hệ "which" hoặc "that".'
  },
  {
    id: 'u8-th-2',
    unitNumber: 8,
    difficulty: 'thong_hieu',
    category: 'grammar',
    type: 'multiple-choice',
    prompt: 'Mr. Nam, ________ taught us life skills last semester, is a very dedicated teacher.',
    options: ['A. that', 'B. who', 'C. which', 'D. whose'],
    correctAnswer: 'B. who',
    explanation: 'Mệnh đề quan hệ không xác định (có dấu phẩy ngăn cách) không được dùng "that", chỉ người làm chủ ngữ -> dùng "who".'
  },
  // Vận dụng
  {
    id: 'u8-vd-1',
    unitNumber: 8,
    difficulty: 'van_dung',
    category: 'grammar',
    type: 'multiple-choice',
    prompt: 'Nối 2 câu sau thành câu có mệnh đề quan hệ: "I admire the young boy. His determination helped him overcome difficulties."',
    options: [
      'A. I admire the young boy who determination helped him overcome difficulties.',
      'B. I admire the young boy whose determination helped him overcome difficulties.',
      'C. I admire the young boy which determination helped him overcome difficulties.',
      'D. I admire the young boy whom determination helped him overcome difficulties.'
    ],
    correctAnswer: 'B. I admire the young boy whose determination helped him overcome difficulties.',
    explanation: '"His determination" (sự quyết tâm của anh ấy) chỉ sở hữu -> dùng đại từ quan hệ "whose + N".'
  },

  // ==================== UNIT 9: PROTECTING THE ENVIRONMENT ====================
  // Nhận biết
  {
    id: 'u9-nb-1',
    unitNumber: 9,
    difficulty: 'nhan_biet',
    category: 'vocabulary',
    type: 'multiple-choice',
    prompt: 'Hiện tượng ấm lên toàn cầu trong tiếng Anh là:',
    options: ['A. Global warming', 'B. Climate impact', 'C. Greenhouse roof', 'D. Deforestation'],
    correctAnswer: 'A. Global warming',
    explanation: '"Global warming" (/ˌɡləʊbl ˈwɔːmɪŋ/) là hiện tượng ấm lên toàn cầu do biến đổi khí hậu.'
  },
  {
    id: 'u9-nb-2',
    unitNumber: 9,
    difficulty: 'nhan_biet',
    category: 'grammar',
    type: 'multiple-choice',
    prompt: 'Khi chuyển từ câu trực tiếp sang câu gián tiếp (Reported Speech), từ "now" thường được đổi thành:',
    options: ['A. then', 'B. today', 'C. ago', 'D. before'],
    correctAnswer: 'A. then',
    explanation: 'Trong câu tường thuật: now -> then.'
  },
  // Thông hiểu
  {
    id: 'u9-th-1',
    unitNumber: 9,
    difficulty: 'thong_hieu',
    category: 'grammar',
    type: 'multiple-choice',
    prompt: '"We are planting trees to save the forest," the students said. -> The students said that they ________ trees to save the forest.',
    options: ['A. are planting', 'B. were planting', 'C. have planted', 'D. will plant'],
    correctAnswer: 'B. were planting',
    explanation: 'Câu trực tiếp ở thì Hiện tại tiếp diễn (are planting) lùi thì sang Quá khứ tiếp diễn (were planting).'
  },
  {
    id: 'u9-th-2',
    unitNumber: 9,
    difficulty: 'thong_hieu',
    category: 'vocabulary',
    type: 'multiple-choice',
    prompt: 'Cutting down trees leads to severe ________ and loss of natural habitats.',
    options: ['A. reforestation', 'B. deforestation', 'C. forestry', 'D. plantation'],
    correctAnswer: 'B. deforestation',
    explanation: '"Deforestation" là nạn phá rừng, tàn phá môi trường sinh thái.'
  },
  // Vận dụng
  {
    id: 'u9-vd-1',
    unitNumber: 9,
    difficulty: 'van_dung',
    category: 'grammar',
    type: 'multiple-choice',
    prompt: 'Chuyển câu sau sang gián tiếp: "I will attend the green club meeting tomorrow," Lan said.',
    options: [
      'A. Lan said that she will attend the green club meeting tomorrow.',
      'B. Lan said that she would attend the green club meeting the following day.',
      'C. Lan said that I would attend the green club meeting the next day.',
      'D. Lan said that she attends the green club meeting the following day.'
    ],
    correctAnswer: 'B. Lan said that she would attend the green club meeting the following day.',
    explanation: 'Lùi thì will -> would, đổi ngôi I -> she, đổi trạng từ tomorrow -> the following day / the next day.'
  },

  // ==================== UNIT 10: ECOTOURISM ====================
  // Nhận biết
  {
    id: 'u10-nb-1',
    unitNumber: 10,
    difficulty: 'nhan_biet',
    category: 'vocabulary',
    type: 'multiple-choice',
    prompt: 'Thuật ngữ "Ecotourism" trong Unit 10 nghĩa là gì?',
    options: ['A. Du lịch sinh thái', 'B. Du lịch đại trà', 'C. Du lịch mạo hiểm', 'D. Du lịch nghỉ dưỡng'],
    correctAnswer: 'A. Du lịch sinh thái',
    explanation: '"Ecotourism" là loại hình du lịch sinh thái có trách nhiệm với môi trường và văn hóa bản địa.'
  },
  {
    id: 'u10-nb-2',
    unitNumber: 10,
    difficulty: 'nhan_biet',
    category: 'grammar',
    type: 'multiple-choice',
    prompt: 'Cấu trúc câu điều kiện loại 1 (Conditional Type 1) là:',
    options: [
      'A. If + S + V(hiện tại đơn), S + will/can + V1',
      'B. If + S + V(quá khứ đơn), S + would + V1',
      'C. If + S + had + V3, S + would have + V3',
      'D. If + S + will + V, S + V'
    ],
    correctAnswer: 'A. If + S + V(hiện tại đơn), S + will/can + V1',
    explanation: 'Câu điều kiện loại 1 diễn tả sự việc có thể xảy ra ở hiện tại hoặc tương lai.'
  },
  {
    id: 'u10-nb-3',
    unitNumber: 10,
    difficulty: 'nhan_biet',
    category: 'grammar',
    type: 'multiple-choice',
    prompt: 'Cấu trúc câu điều kiện loại 2 (Conditional Type 2) là:',
    options: [
      'A. If + S + V(quá khứ đơn / were), S + would/could + V1',
      'B. If + S + V(hiện tại đơn), S + will + V1',
      'C. If + S + had + V3, S + would + V1',
      'D. If + S + would + V, S + V2'
    ],
    correctAnswer: 'A. If + S + V(quá khứ đơn / were), S + would/could + V1',
    explanation: 'Câu điều kiện loại 2 diễn tả điều giả định trái ngược với thực tế ở hiện tại.'
  },
  // Thông hiểu
  {
    id: 'u10-th-1',
    unitNumber: 10,
    difficulty: 'thong_hieu',
    category: 'grammar',
    type: 'multiple-choice',
    prompt: 'If tourists ________ (drop) litter in the national park, they ________ (be) fined heavily.',
    options: [
      'A. drop / will be',
      'B. dropped / will be',
      'C. will drop / are',
      'D. drop / would be'
    ],
    correctAnswer: 'A. drop / will be',
    explanation: 'Câu điều kiện loại 1 diễn tả khả năng thực tế: Mệnh đề if chia hiện tại đơn (drop), mệnh đề chính dùng will be.'
  },
  {
    id: 'u10-th-2',
    unitNumber: 10,
    difficulty: 'thong_hieu',
    category: 'grammar',
    type: 'multiple-choice',
    prompt: 'If I ________ (have) enough money right now, I ________ (travel) to Phong Nha - Ke Bang National Park.',
    options: [
      'A. have / will travel',
      'B. had / would travel',
      'C. had had / would travel',
      'D. have / travel'
    ],
    correctAnswer: 'B. had / would travel',
    explanation: 'Điều kiện loại 2 giả định trái với thực tế hiện tại ("right now") -> If + had, would travel.'
  },
  // Vận dụng
  {
    id: 'u10-vd-1',
    unitNumber: 10,
    difficulty: 'van_dung',
    category: 'reading',
    type: 'multiple-choice',
    prompt: 'Viết lại câu sau dùng câu điều kiện thích hợp: "I don\'t have a bicycle, so I cannot cycle around the eco-village."',
    options: [
      'A. If I have a bicycle, I will cycle around the eco-village.',
      'B. If I had a bicycle, I could cycle around the eco-village.',
      'C. If I didn\'t have a bicycle, I couldn\'t cycle around the eco-village.',
      'D. If I had had a bicycle, I would cycle around the eco-village.'
    ],
    correctAnswer: 'B. If I had a bicycle, I could cycle around the eco-village.',
    explanation: 'Thực tế hiện tại không có xe đạp -> Dùng câu điều kiện loại 2 giả định ngược lại: "If I had a bicycle, I could cycle...".'
  },
  {
    id: 'u10-vd-2',
    unitNumber: 10,
    difficulty: 'van_dung',
    category: 'vocabulary',
    type: 'multiple-choice',
    prompt: 'Chọn câu thể hiện đúng bản chất của "Ecotourist" (khách du lịch sinh thái có trách nhiệm):',
    options: [
      'A. They buy endangered animal souvenirs to support the locals.',
      'B. They respect local cultures and minimize damage to the natural environment.',
      'C. They build large modern resorts inside the national parks.',
      'D. They pick rare flowers and feed wild animals.'
    ],
    correctAnswer: 'B. They respect local cultures and minimize damage to the natural environment.',
    explanation: 'Khách du lịch sinh thái tôn trọng văn hóa bản xứ và giảm thiểu tối đa tác động tiêu cực đến tự nhiên.'
  }
];

// Combine all questions from units + extra curated bank
export function getAllQuestions(): QuizQuestion[] {
  const allUnitQuestions: QuizQuestion[] = [];

  // Extract from units and add difficulty metadata if not present
  allUnits.forEach(unit => {
    unit.quizQuestions.forEach((q, idx) => {
      let diff: 'nhan_biet' | 'thong_hieu' | 'van_dung' = 'thong_hieu';
      if (idx === 0) diff = 'nhan_biet';
      else if (idx === 1) diff = 'thong_hieu';
      else diff = 'van_dung';

      allUnitQuestions.push({
        ...q,
        unitNumber: unit.unitNumber,
        difficulty: q.difficulty || diff
      });
    });
  });

  // Merge unique by id or prompt
  const combined = [...comprehensiveQuestionBank];
  allUnitQuestions.forEach(uq => {
    if (!combined.some(c => c.prompt === uq.prompt)) {
      combined.push(uq);
    }
  });

  return combined;
}

// Generate practice test dynamically based on User criteria
export function generateTestQuestions(
  selectedUnits: number[],
  difficulty: DifficultyLevel,
  count: number = 20
): QuizQuestion[] {
  const all = getAllQuestions();

  // 1. Filter by selected units (if empty, take all units 1..10)
  const unitFilter = selectedUnits.length > 0
    ? all.filter(q => q.unitNumber !== undefined && selectedUnits.includes(q.unitNumber))
    : all;

  // 2. Filter by difficulty
  let eligibleQuestions: QuizQuestion[] = [];

  if (difficulty === 'tong_hop') {
    // Balanced sampling: 40% Nhận biết, 40% Thông hiểu, 20% Vận dụng
    const nbList = unitFilter.filter(q => q.difficulty === 'nhan_biet');
    const thList = unitFilter.filter(q => q.difficulty === 'thong_hieu');
    const vdList = unitFilter.filter(q => q.difficulty === 'van_dung');

    const nbCount = Math.max(1, Math.round(count * 0.4));
    const thCount = Math.max(1, Math.round(count * 0.4));
    const vdCount = Math.max(1, count - nbCount - thCount);

    const shuffledNb = [...nbList].sort(() => 0.5 - Math.random());
    const shuffledTh = [...thList].sort(() => 0.5 - Math.random());
    const shuffledVd = [...vdList].sort(() => 0.5 - Math.random());

    eligibleQuestions = [
      ...shuffledNb.slice(0, nbCount),
      ...shuffledTh.slice(0, thCount),
      ...shuffledVd.slice(0, vdCount)
    ];

    // If not enough, fill with any remaining
    if (eligibleQuestions.length < count) {
      const remaining = unitFilter.filter(q => !eligibleQuestions.some(e => e.id === q.id));
      const shuffledRem = remaining.sort(() => 0.5 - Math.random());
      eligibleQuestions = [...eligibleQuestions, ...shuffledRem.slice(0, count - eligibleQuestions.length)];
    }
  } else {
    // Specific single level
    const matched = unitFilter.filter(q => q.difficulty === difficulty);
    if (matched.length >= count) {
      eligibleQuestions = [...matched].sort(() => 0.5 - Math.random()).slice(0, count);
    } else {
      // If not enough questions in exact level, take all matched + fill from other levels
      const other = unitFilter.filter(q => q.difficulty !== difficulty);
      const shuffledOther = [...other].sort(() => 0.5 - Math.random());
      eligibleQuestions = [...matched, ...shuffledOther.slice(0, count - matched.length)];
    }
  }

  // Shuffle final list
  const finalQuestions = eligibleQuestions.sort(() => 0.5 - Math.random()).slice(0, Math.min(count, 30));
  return finalQuestions;
}
