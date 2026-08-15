import { UnitData } from '../../types';

export const unit4: UnitData = {
  unitNumber: 4,
  title: 'For a Better Community',
  themeId: 'our_society',
  pageRange: 'Trang 42 - 51',
  overview: 'Chủ đề về các hoạt động thiện nguyện, phát triển cộng đồng, giúp đỡ trẻ em cơ nhỡ, người khuyết tật và các tổ chức phi chính phủ (NGOs) như Save the Children.',
  pedagogicalObjectives: {
    knowledge: [
      'Phát âm: Quy tắc đánh trọng âm ở các từ 2 âm tiết có cùng cách viết (Stress in two-syllable words with the same spelling: record, increase, present, export...).',
      'Từ vựng về công tác xã hội và hậu tố tính từ (-ed vs -ing; -ful vs -less).',
      'Ngữ pháp: Quá khứ đơn phối hợp với Quá khứ tiếp diễn dùng liên từ WHEN và WHILE.'
    ],
    skills: [
      'Đọc hiểu (Reading): Đọc tìm ý chính và thông tin chi tiết về câu lạc bộ tình nguyện học sinh.',
      'Nói (Speaking): Thảo luận về lợi ích của các hoạt động tình nguyện đối với sự phát triển bản thân và cộng đồng.',
      'Nghe (Listening): Nghe thông báo tuyển tình nguyện viên của Trung tâm Phát triển Cộng đồng.',
      'Viết (Writing): Viết thư ứng tuyển (application letter) vị trí tình nguyện viên theo mẫu chuẩn trang trọng.'
    ],
    attitudes: [
      'Nuôi dưỡng tinh thần tương thân tương ái, cống hiến cho xã hội và rèn luyện kỹ năng sống.'
    ]
  },
  pronunciation: {
    soundOrPattern: 'Stress in two-syllable words with the same spelling',
    description: 'Từ có 2 âm tiết giữ nguyên cách viết nhưng thay đổi trọng âm theo từ loại: Danh từ nhấn âm 1, Động từ nhấn âm 2.',
    examples: [
      { word: "'record (n)", ipa: "/'rekɔ:d/", audioText: 'record' },
      { word: "re'cord (v)", ipa: "/rɪˈkɔ:d/", audioText: 'record' },
      { word: "'increase (n)", ipa: "/'ɪŋkri:s/", audioText: 'increase' },
      { word: "in'crease (v)", ipa: "/ɪnˈkri:s/", audioText: 'increase' },
      { word: "'present (n)", ipa: "/'preznt/", audioText: 'present' },
      { word: "pre'sent (v)", ipa: "/prɪˈzent/", audioText: 'present' },
      { word: "'export (n)", ipa: "/'ekspɔ:t/", audioText: 'export' },
      { word: "ex'port (v)", ipa: "/ɪkˈspɔ:t/", audioText: 'export' }
    ],
    practiceSentences: [
      "The centre keeps a 'record (n) of all donations.",
      "We will re'cord (v) the charity live show for those who cannot watch it live.",
      "We want to in'crease (v) students' interest in volunteering."
    ],
    ruleTip: 'Ghi nhớ quy tắc: Noun/Adjective -> trọng âm 1; Verb -> trọng âm 2.'
  },
  vocabulary: [
    {
      id: 'u4-1',
      word: 'volunteer',
      type: 'noun / verb',
      ipa: "/ˌvɒlənˈtɪə(r)/",
      meaningVi: 'tình nguyện viên / tình nguyện làm việc không hưởng lương',
      exampleEn: 'She works as a volunteer at our local community development centre.',
      exampleVi: 'Cô ấy làm việc như một tình nguyện viên tại trung tâm phát triển cộng đồng địa phương.',
      collocations: ['volunteer work', 'volunteer project'],
      unit: 4
    },
    {
      id: 'u4-2',
      word: 'community development',
      type: 'noun phrase',
      ipa: "/kəˌmju:nəti dɪˈveləpmənt/",
      meaningVi: 'sự phát triển cộng đồng',
      exampleEn: 'Community development projects aim to improve people’s quality of life.',
      exampleVi: 'Các dự án phát triển cộng đồng nhằm nâng cao chất lượng cuộc sống của người dân.',
      unit: 4
    },
    {
      id: 'u4-3',
      word: 'remote',
      type: 'adjective',
      ipa: "/rɪˈməʊt/",
      meaningVi: 'hẻo lánh, xa xôi',
      exampleEn: 'The organisation provides free books for children in remote areas.',
      exampleVi: 'Tổ chức cung cấp sách miễn phí cho trẻ em ở các vùng sâu vùng xa.',
      collocations: ['remote areas', 'remote villages'],
      unit: 4
    },
    {
      id: 'u4-4',
      word: 'generous',
      type: 'adjective',
      ipa: "/'dʒenərəs/",
      meaningVi: 'hào phóng, rộng lượng',
      exampleEn: 'Our charity received generous donations from local sponsors.',
      exampleVi: 'Quỹ từ thiện của chúng tôi đã nhận được sự quyên góp hào phóng từ các nhà tài trợ địa phương.',
      collocations: ['generous donation', 'generous support'],
      unit: 4
    },
    {
      id: 'u4-5',
      word: 'non-governmental',
      type: 'adjective',
      ipa: "/ˌnɒn ˌɡʌvnˈmentl/",
      meaningVi: 'phi chính phủ (NGO)',
      exampleEn: 'Save the Children is an international non-governmental organisation.',
      exampleVi: 'Save the Children là một tổ chức phi chính phủ quốc tế.',
      unit: 4
    }
  ],
  grammar: [
    {
      id: 'g4-1',
      title: 'Past Simple vs. Past Continuous with When and While',
      formula: 'While + S + was/were + V-ing, S + V-ed (hoặc S + was/were + V-ing when S + V-ed)',
      usage: [
        'Hành động đang diễn ra trong quá khứ (hành động dài) chia ở Quá khứ tiếp diễn (was/were + V-ing).',
        'Hành động khác bất chợt xen vào (hành động ngắn) chia ở Quá khứ đơn (V-ed/V2).',
        'Thường dùng WHILE cho mệnh đề tiếp diễn và WHEN cho mệnh đề hành động ngắn xen vào.'
      ],
      examples: [
        {
          en: 'While Lan was working as a volunteer in the countryside, she met an old friend.',
          vi: 'Trong lúc Lan đang làm tình nguyện ở nông thôn, cô ấy đã gặp lại một người bạn cũ.'
        },
        {
          en: 'We were watching TV when we heard the breaking news about the flood.',
          vi: 'Chúng tôi đang xem TV thì nghe tin tức khẩn cấp về trận lũ lụt.'
        }
      ]
    },
    {
      id: 'g4-2',
      title: 'Adjective Suffixes (-ed vs -ing; -ful vs -less)',
      formula: '-ed (cảm xúc của người) / -ing (tính chất của sự vật/hiện tượng); -ful (có nhiều/đầy đủ) / -less (không có/thiếu)',
      usage: [
        'interested (cảm thấy hứng thú) vs interesting (điều gì đó thú vị)',
        'careful (cẩn thận) vs careless (bất cẩn)',
        'hopeful (tràn đầy hy vọng) vs hopeless (vô vọng)'
      ],
      examples: [
        {
          en: 'I am interested in community development activities.',
          vi: 'Tôi cảm thấy rất hứng thú với các hoạt động phát triển cộng đồng.'
        },
        {
          en: 'We need to be careful when we record the financial donations.',
          vi: 'Chúng ta cần phải cẩn thận khi ghi chép các khoản quyên góp tài chính.'
        }
      ]
    }
  ],
  skills: {
    reading: {
      topic: 'Teenagers and Voluntary Work',
      title: 'Học sinh trung học và hoạt động tình nguyện',
      text: 'I joined the Volunteer Club when I started secondary school. The club was formed fifteen years ago. Since then, it has organised various volunteering activities for all students to participate. One of the most popular activities of our club is selling handmade items to raise money for the local orphanage and homeless old people. Last year, we also raised over one hundred million VND to help people in flooded areas. The money was used to buy warm clothes, blankets, food, and clean water. Our club welcomes different types of donations: clothes, picture books, unused notebooks... Volunteering has helped me gain life experiences and find my sense of purpose in life.',
      translationVi: 'Tôi tham gia CLB Tình nguyện khi bước vào cấp hai. CLB được thành lập 15 năm trước. Một trong những hoạt động phổ biến nhất là bán đồ thủ công gây quỹ cho trại trẻ mồ côi và người già neo đơn. Năm ngoái chúng tôi đã quyên góp được hơn 100 triệu đồng giúp đỡ đồng bào vùng lũ. Hoạt động tình nguyện giúp tôi tích lũy kỹ năng sống và tìm thấy mục đích sống cao đẹp.',
      keyVocabulary: ['participate (tham gia)', 'various (đa dạng)', 'items (đồ vật)', 'raised (gây quỹ)', 'delivering (phân phát)'],
      comprehensionQuestions: [
        {
          question: 'What is the main purpose of selling handmade items in the Volunteer Club?',
          options: [
            'To make personal profit for members.',
            'To raise money for the local orphanage and homeless people.',
            'To build a new school.',
            'To buy video games.'
          ],
          answer: 'To raise money for the local orphanage and homeless people.',
          explanation: 'Dẫn chứng: "...selling handmade items to raise money for the local orphanage and homeless old people."'
        }
      ]
    },
    speaking: {
      topic: 'Benefits of Volunteering Activities',
      situation: 'Trình bày trước lớp 3 lợi ích quan trọng nhất của việc tham gia hoạt động tình nguyện.',
      usefulExpressions: [
        {
          category: 'Structuring points',
          phrases: ['First of all,... For example,...', 'Second,... For instance,...', 'Third / Finally,... such as...']
        },
        {
          category: 'Benefits phrases',
          phrases: ['Coming into contact with other teenagers with similar interests', 'Improving essential life skills (time management, teamwork)', 'Helping teenagers find a sense of purpose in life']
        }
      ],
      taskPrompt: 'Thực hành bài nói 2 phút về lý do học sinh nên tham gia ít nhất một dự án thiện nguyện mỗi năm.'
    },
    listening: {
      topic: 'Announcement for Volunteer Positions',
      context: 'Trung tâm Phát triển Cộng đồng Cầu Giấy (Hà Nội) tuyển tình nguyện viên hỗ trợ cuối tuần.',
      transcriptSummary: 'Trung tâm hỗ trợ người dân địa phương, tổ chức các khóa đào tạo nghề cho thanh thiếu niên. Các bạn trẻ được làm việc cùng tình nguyện viên giàu kinh nghiệm và kết bạn với nhiều người cùng chí hướng.',
      sampleQuestions: [
        {
          question: 'Who does the non-profit organisation support?',
          answer: 'Local people and communities',
          type: 'Multiple Choice'
        }
      ]
    },
    writing: {
      genre: 'Application letter for volunteer work (Thư ứng tuyển tình nguyện)',
      task: 'Viết lá thư trang trọng (120-150 từ) ứng tuyển vào một vị trí tình nguyện viên.',
      outline: [
        'Sender & Recipient address + Date',
        'Salutation: Dear Sir or Madam,',
        'Paragraph 1: Vị trí ứng tuyển và nguồn thông tin biết được tin tuyển dụng.',
        'Paragraph 2: Lý do ứng tuyển và những kỹ năng, phẩm chất phù hợp.',
        'Paragraph 3: Thời gian rảnh sẵn sàng tham gia phỏng vấn và bắt đầu công việc.',
        'Sign-off: Yours faithfully, + Full name'
      ],
      usefulStructures: [
        'I am writing to apply for the volunteer position at...',
        'I am interested in this project because I really care about...',
        'I am available for an interview on any weekday afternoon...'
      ],
      sampleModel: '187 Giang Vo Street, Dong Da, Ha Noi\n1 January 2026\n\nHeart to Heart Charitable Organisation\n100 Ha Thanh Street, Ha Noi\n\nDear Sir or Madam,\n\nI am writing to apply for a volunteer position at your organisation. I heard about this opportunity in a public announcement last Monday.\n\nI am interested in your community development projects because I really care about helping disadvantaged children in our area. I consider myself reliable, enthusiastic, and patient. Last year, I had experience organising games for kids in my local neighbourhood.\n\nI have already filled in the online application form. I am available for an interview on any weekday afternoon after 4.30 p.m. or at weekends. If my application is successful, I can start immediately.\n\nI look forward to hearing from you soon.\n\nYours faithfully,\nNguyen Ha Vi',
      sampleModelVi: 'Mẫu thư ứng tuyển tình nguyện viên chuẩn mực gồm 3 phần: Nêu rõ vị trí và nguồn tin -> Bày tỏ nguyện vọng và phẩm chất phù hợp -> Cung cấp thời gian rảnh để phỏng vấn và nhận việc.',
      wordCount: '135 từ'
    }
  },
  communicationAndCLIL: {
    everydayEnglish: {
      functionTitle: 'Expressing feelings (Bày tỏ cảm xúc)',
      expressions: [
        {
          category: 'Positive feelings',
          phrases: ['I feel excited / pleased / confident...', 'Volunteering made me feel grateful and proud.']
        },
        {
          category: 'Uncertainty / Stress',
          phrases: ['To be honest, I was a little bit confused at first.', 'I felt stressed / worried about the tasks.']
        }
      ],
      dialogueExample: [
        { speaker: 'Nam', text: 'Hi Lan! How was your volunteer trip to the mountains?' },
        { speaker: 'Lan', text: 'Great! I was a bit confused at first, but the local people were so friendly and helpful.' }
      ]
    },
    cultureOrCLIL: {
      type: 'Culture',
      title: 'Save the Children Organisation (Tổ chức Cứu trợ Trẻ em)',
      contentSummary: 'Save the Children là tổ chức phi chính phủ quốc tế thành lập tại Vương quốc Anh năm 1919, hiện hoạt động tại hơn 120 quốc gia. Bắt đầu hoạt động tại Việt Nam từ năm 1990, tập trung nâng cao chất lượng giáo dục, ứng dụng công nghệ trong lớp học, hỗ trợ sách vở đồ dùng học tập cho trẻ em vùng sâu vùng xa và huấn luyện kỹ năng sinh tồn ứng phó thiên tai.',
      keyTakeaway: 'Vai trò thiết yếu của các tổ chức nhân đạo quốc tế trong việc đảm bảo quyền học tập và phát triển của mọi trẻ em.'
    }
  },
  project: {
    title: 'A Volunteer Project in Our Community',
    instruction: 'Thiết kế một dự án tình nguyện thực tế tại khu phố hoặc trường học.',
    steps: [
      'Tên dự án và mục tiêu cốt lõi (Aims).',
      'Đối tượng thụ hưởng (Who will benefit).',
      'Địa điểm và danh sách hoạt động chính (Main activities).',
      'Kế hoạch phân công và kêu gọi tình nguyện viên tham gia.'
    ]
  },
  quizQuestions: [
    {
      id: 'q4-1',
      type: 'multiple-choice',
      prompt: 'While Lan was working as a volunteer in the village, she ______ a great mentor.',
      options: ['met', 'was meeting', 'meets', 'has met'],
      correctAnswer: 'met',
      explanation: 'Hành động đang diễn ra trong quá khứ dùng Quá khứ tiếp diễn (was working), hành động xen vào dùng Quá khứ đơn (met).',
      category: 'grammar'
    },
    {
      id: 'q4-2',
      type: 'multiple-choice',
      prompt: 'Which suffix converts the noun "care" into an adjective meaning "without care/reckless"?',
      options: ['-ful', '-less', '-ed', '-ing'],
      correctAnswer: '-less',
      explanation: 'Suffix "-less" mang nghĩa thiếu/không có: careless = bất cẩn, cẩu thả.',
      category: 'vocabulary'
    }
  ]
};

export const unit5: UnitData = {
  unitNumber: 5,
  title: 'Inventions',
  themeId: 'our_society',
  pageRange: 'Trang 52 - 61',
  overview: 'Khám phá các phát minh công nghệ vĩ đại đã thay đổi cuộc sống: máy tính, điện thoại thông minh, trí tuệ nhân tạo (AI), in 3D và robot tự hành.',
  pedagogicalObjectives: {
    knowledge: [
      'Trọng âm ở danh từ 3 âm tiết (Stress in three-syllable nouns: computer, invention, holiday, century...).',
      'Từ vựng chuyên sâu về phần cứng, phần mềm, thiết bị điện tử và công nghệ thông tin.',
      'Ngữ pháp: Thì Hiện tại hoàn thành (Present Perfect) và Danh động từ / Động từ nguyên mẫu (Gerunds & To-infinitives).'
    ],
    skills: [
      'Đọc hiểu (Reading): Đọc về sự phát triển của Trí tuệ nhân tạo (Artificial Intelligence - Robot Asimo & Sophia).',
      'Nói (Speaking): Thuyết trình về công dụng và lợi ích của các phát minh (Internet, e-readers, 3D printing, driverless cars).',
      'Nghe (Listening): Nghe hiểu hướng dẫn và cấu tạo của robot hút bụi (RoboVacuum).',
      'Viết (Writing): Viết đoạn văn phân tích các lợi ích của một phát minh công nghệ trong học tập và đời sống.'
    ],
    attitudes: [
      'Khơi gợi niềm đam mê khoa học công nghệ và ý thức sử dụng công nghệ một cách thông minh, văn minh.'
    ]
  },
  pronunciation: {
    soundOrPattern: 'Stress in three-syllable nouns (Trọng âm danh từ 3 âm tiết)',
    description: 'Quy tắc trọng âm danh từ 3 âm tiết phổ biến: Nhấn âm 1 (holiday, century, internet, chocolate) hoặc nhấn âm 2 (invention, computer, advantage).',
    examples: [
      { word: 'in’vention', ipa: "/ɪnˈvenʃn/", audioText: 'invention' },
      { word: 'com’puter', ipa: "/kəmˈpju:tə(r)/", audioText: 'computer' },
      { word: "’holiday", ipa: "/'hɒlədeɪ/", audioText: 'holiday' },
      { word: "’century", ipa: "/'sentʃəri/", audioText: 'century' },
      { word: "’Internet", ipa: "/'ɪntənet/", audioText: 'Internet' },
      { word: "ad’vantage", ipa: "/ədˈvɑ:ntɪdʒ/", audioText: 'advantage' }
    ],
    practiceSentences: [
      'The invention of the computer has changed human history.',
      'We use the Internet every day during our holiday.'
    ],
    ruleTip: 'Các danh từ có đuôi -tion/-sion thường có trọng âm rơi vào âm tiết ngay trước nó (in-VEN-tion).'
  },
  vocabulary: [
    {
      id: 'u5-1',
      word: 'Artificial Intelligence (AI)',
      type: 'noun phrase',
      ipa: "/ˌɑ:tɪˈfɪʃl ɪnˈtelɪdʒəns/",
      meaningVi: 'trí tuệ nhân tạo (khả năng máy móc sao chép tư duy con người)',
      exampleEn: 'AI is considered one of the most transformative inventions of the 21st century.',
      exampleVi: 'AI được coi là một trong những phát minh mang tính biến đổi mạnh mẽ nhất của thế kỷ 21.',
      unit: 5
    },
    {
      id: 'u5-2',
      word: 'processor',
      type: 'noun',
      ipa: "/'prəʊsesə(r)/",
      meaningVi: 'bộ xử lý CPU máy tính (điều khiển mọi hoạt động)',
      exampleEn: 'A high-speed processor allows the computer to run heavy applications smoothly.',
      exampleVi: 'Bộ xử lý tốc độ cao cho phép máy tính chạy các ứng dụng nặng một cách mượt mà.',
      unit: 5
    },
    {
      id: 'u5-3',
      word: 'storage space',
      type: 'noun phrase',
      ipa: "/'stɔ:rɪdʒ speɪs/",
      meaningVi: 'dung lượng lưu trữ dữ liệu',
      exampleEn: 'This laptop has 1,000 GB of storage space for documents and videos.',
      exampleVi: 'Chiếc máy tính xách tay này có dung lượng lưu trữ 1.000 GB cho tài liệu và video.',
      unit: 5
    },
    {
      id: 'u5-4',
      word: 'driverless car',
      type: 'noun phrase',
      ipa: "/ˌdraɪvələs 'kɑ:(r)/",
      meaningVi: 'xe tự hành, ô tô không người lái',
      exampleEn: 'Driverless cars use smart sensors and AI to navigate safely on roads.',
      exampleVi: 'Xe tự lái sử dụng cảm biến thông minh và AI để di chuyển an toàn trên đường phố.',
      unit: 5
    },
    {
      id: 'u5-5',
      word: 'hardware',
      type: 'noun',
      ipa: "/'hɑ:dweə(r)/",
      meaningVi: 'phần cứng máy tính (linh kiện vật lý)',
      exampleEn: 'A computer needs both hardware and software to run.',
      exampleVi: 'Một chiếc máy tính cần cả phần cứng và phần mềm để vận hành.',
      unit: 5
    }
  ],
  grammar: [
    {
      id: 'g5-1',
      title: 'Present Perfect Tense (Thì Hiện tại hoàn thành)',
      formula: 'S + have/has + V3/ed',
      usage: [
        'Hành động đã xảy ra trong quá khứ nhưng kết quả vẫn còn liên quan/ảnh hưởng tới hiện tại.',
        'Hành động bắt đầu trong quá khứ và vẫn đang tiếp diễn ở hiện tại (thường đi với since / for).',
        'Hành động vừa mới diễn ra (đi với just, already, recently).'
      ],
      examples: [
        {
          en: 'Since laptops were invented, they have allowed us to study and work anywhere.',
          vi: 'Kể từ khi máy tính xách tay được phát minh, chúng đã cho phép chúng ta học tập và làm việc ở bất cứ đâu.'
        },
        {
          en: 'Scientists have just created a new generation of AI robots.',
          vi: 'Các nhà khoa học vừa mới tạo ra một thế hệ robot AI mới.'
        }
      ]
    },
    {
      id: 'g5-2',
      title: 'Gerunds and To-infinitives (Danh động từ V-ing và Động từ nguyên mẫu To-V)',
      formula: 'V + V-ing  hoặc  V + to-V',
      usage: [
        'Theo sau bởi Gerund (V-ing): avoid, enjoy, finish, consider, practise, suggest, mind...',
        'Theo sau bởi To-infinitive: want, decide, promise, hope, allow (sb to do), need, plan...',
        'Dùng V-ing hoặc To-V làm chủ ngữ của câu (Ví dụ: "Learning English is fun" hoặc "To learn English is fun").',
        'Sau tính từ bắt đầu bằng cấu trúc "It is + adj + to V" (Ví dụ: It is convenient to study online).'
      ],
      examples: [
        {
          en: 'Many children enjoy using modern electronic devices nowadays.',
          vi: 'Nhiều trẻ em ngày nay thích sử dụng các thiết bị điện tử hiện đại.',
          note: 'enjoy + V-ing'
        },
        {
          en: 'I decided to study computer science at university.',
          vi: 'Tôi đã quyết định theo học ngành khoa học máy tính ở đại học.',
          note: 'decide + to-V'
        }
      ]
    }
  ],
  skills: {
    reading: {
      topic: 'Artificial Intelligence (Trí tuệ nhân tạo)',
      title: 'Hành trình phát triển và ứng dụng của Trí tuệ nhân tạo',
      text: 'In 2000, Asimo, a robot created by Honda, amazed everyone by just walking down the stairs. Twenty years later, a robot named Sophia can even communicate with people by using human language and expressing emotions. However, robots are just one example of Artificial Intelligence (AI) – the study and development of machines that can copy human intelligence. Nowadays, AI has been applied to various areas of life: At home, devices such as robot vacuum cleaners can measure room size and clean effectively. In transport, AI is used in smart route planners and driverless cars. At work, AI chatbots and software help customers book tickets and answer questions. AI is undeniably one of the greatest inventions of our era.',
      translationVi: 'Năm 2000, robot Asimo của Honda khiến thế giới kinh ngạc chỉ với việc bước xuống cầu thang. Hai mươi năm sau, robot Sophia đã có thể trò chuyện bằng ngôn ngữ tự nhiên và biểu lộ cảm xúc. AI hiện diện ở khắp mọi nơi: tại gia đình (robot hút bụi), giao thông (dẫn đường thông minh, xe tự lái), và công việc (chatbot chăm sóc khách hàng). AI thực sự là phát minh then chốt của thế kỷ 21.',
      keyVocabulary: ['artificial intelligence', 'communicate', 'measure', 'driverless', 'chatbots'],
      comprehensionQuestions: [
        {
          question: 'What made Asimo famous in the year 2000?',
          options: ['It could cook food.', 'It amazed everyone by walking down the stairs.', 'It could paint pictures.', 'It could drive a car.'],
          answer: 'It amazed everyone by walking down the stairs.',
          explanation: 'Dẫn chứng: "In 2000, Asimo... amazed everyone by just walking down the stairs."'
        }
      ]
    },
    speaking: {
      topic: 'Inventions and their uses (Các phát minh và công dụng)',
      situation: 'Trình bày về một phát minh công nghệ: Công dụng, tần suất sử dụng và tầm ảnh hưởng.',
      usefulExpressions: [
        {
          category: 'Describing functions',
          phrases: ['... helps / allows us to do sth', '... is / are used for doing sth', 'People can use ... to communicate over long distances.']
        }
      ],
      taskPrompt: 'Chọn 1 trong các phát minh: 3D printing, E-readers, Internet, hoặc Driverless cars để thuyết trình.'
    },
    listening: {
      topic: 'RoboVacuum - The Smart Cleaning Device',
      context: 'Bài giới thiệu các nút bấm điều khiển và thời gian sạc/hoạt động của robot hút bụi thông minh.',
      transcriptSummary: 'RoboVacuum có nút Clean để làm sạch toàn bộ sàn nhà, nút Extra clean để đánh bay vết bẩn cứng đầu, thời gian sạc đầy là 5 tiếng và thời gian hoạt động liên tục 50 phút.',
      sampleQuestions: [
        {
          question: 'How long does it take to charge RoboVacuum fully?',
          answer: '5 hours',
          type: 'Fill in'
        }
      ]
    },
    writing: {
      genre: 'Paragraph about the benefits of an invention',
      task: 'Viết đoạn văn (120-150 từ) làm rõ 2-3 lợi ích lớn nhất của một phát minh (ví dụ: Smartphone hoặc Máy tính xách tay).',
      outline: [
        'Topic sentence: Giới thiệu tên phát minh và vai trò quan trọng của nó.',
        'Benefit 1: Giúp tìm kiếm thông tin và học tập trực tuyến nhanh chóng.',
        'Benefit 2: Giữ liên lạc với bạn bè, người thân qua mạng xã hội và cuộc gọi video.',
        'Benefit 3: Giải trí (nghe nhạc, xem phim, chơi game) sau giờ học.',
        'Concluding sentence: Tóm tắt lại giá trị của phát minh trong đời sống hiện đại.'
      ],
      usefulStructures: [
        'First, ... enables / allows us to...',
        'Second, doing sth is one of the many benefits of...',
        'Last but not least, it is useful for sb to do sth...'
      ],
      sampleModel: 'Smartphones are among the most useful inventions in the modern world. First, they allow us to study and access educational resources easily. With a smartphone connected to the Internet, students can look up new words, take online courses, and read e-books anytime and anywhere. Second, smartphones make long-distance communication much faster and cheaper. We can send instant messages or make video calls to our family and friends around the world with just one tap. Finally, smartphones provide various entertainment options such as listening to music, playing educational games, and taking photos. In conclusion, smartphones have revolutionized the way we learn, communicate, and entertain ourselves.',
      sampleModelVi: 'Điện thoại thông minh là một trong những phát minh hữu ích nhất hiện đại: giúp tiếp cận kho tri thức học tập mọi lúc mọi nơi, liên lạc video tức thì với chi phí rẻ, và là phương tiện giải trí đa năng.',
      wordCount: '130 từ'
    }
  },
  communicationAndCLIL: {
    everydayEnglish: {
      functionTitle: 'Making and responding to requests (Đưa ra và phản hồi lời yêu cầu)',
      expressions: [
        {
          category: 'Making requests',
          phrases: ['Can you please recommend a good laptop for me?', 'Could you let me know about the storage capacity?']
        },
        {
          category: 'Responding to requests',
          phrases: ['Certainly!', 'Sure, no problem.', 'Feel free to ask me if you need further information.']
        }
      ],
      dialogueExample: [
        { speaker: 'Tim', text: 'Hello, I’m looking for a lightweight laptop for my studies. Can you please recommend a good one?' },
        { speaker: 'Shop assistant', text: 'Certainly! This ultra-slim model with 16GB RAM and fast processor is perfect for you.' }
      ]
    },
    cultureOrCLIL: {
      type: 'CLIL',
      title: 'Computer Hardware Basics (Cấu tạo Phần cứng Máy tính)',
      contentSummary: 'Hiểu các thông số phần cứng thiết yếu: 1. Processor (Bộ vi xử lý đo bằng GHz, quyết định tốc độ xử lý tác vụ); 2. RAM (Random Access Memory đo bằng GB, cho phép chạy đa nhiệm nhiều chương trình cùng lúc); 3. Storage space (Ổ cứng SSD/HDD đo bằng GB/TB, lưu trữ tài liệu, phần mềm, video).',
      keyTakeaway: 'Lựa chọn cấu hình máy tính phù hợp với nhu cầu học tập và tài chính cá nhân.'
    }
  },
  project: {
    title: 'Inventions for the Classroom',
    instruction: 'Thiết kế hoặc cải tiến một phát minh công nghệ phục vụ trực tiếp cho lớp học thông minh.',
    steps: [
      'Đặt tên sáng tạo cho phát minh (Invention name).',
      'Mô tả hình dáng bên ngoài và các tính năng chính (What does it look like? What are its uses?).',
      'Giải thích lý do tại sao phát minh này sẽ giúp học sinh và giáo viên học tập hiệu quả hơn.'
    ]
  },
  quizQuestions: [
    {
      id: 'q5-1',
      type: 'multiple-choice',
      prompt: 'Since laptops were invented, they ______ our working habits completely.',
      options: ['have changed', 'changed', 'are changing', 'change'],
      correctAnswer: 'have changed',
      explanation: 'Mệnh đề đi với "Since + quá khứ đơn" -> mệnh đề chính chia ở Thì Hiện tại hoàn thành (have/has + V3/ed).',
      category: 'grammar'
    },
    {
      id: 'q5-2',
      type: 'multiple-choice',
      prompt: 'Which hardware component temporarily holds data to run multiple programmes at the same time?',
      options: ['RAM', 'Monitor', 'Keyboard', 'Speaker'],
      correctAnswer: 'RAM',
      explanation: 'RAM (Random Access Memory) là bộ nhớ truy xuất ngẫu nhiên giúp máy tính xử lý đa nhiệm mượt mà.',
      category: 'vocabulary'
    }
  ]
};
