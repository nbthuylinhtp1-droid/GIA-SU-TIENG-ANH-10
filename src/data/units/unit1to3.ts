import { UnitData } from '../../types';

export const unit1: UnitData = {
  unitNumber: 1,
  title: 'Family Life',
  themeId: 'our_lives',
  pageRange: 'Trang 8 - 17',
  overview: 'Chủ đề xoay quanh đời sống gia đình, phân chia công việc nhà (household chores), vai trò của các thành viên (breadwinner, homemaker) và giá trị của sự gắn kết gia đình.',
  pedagogicalObjectives: {
    knowledge: [
      'Phát âm chính xác các tổ hợp phụ âm đầu: /br/, /kr/, và /tr/.',
      'Nắm vững và sử dụng từ vựng về trách nhiệm và công việc trong gia đình.',
      'Phân biệt và sử dụng thành thạo Thì Hiện tại đơn (Present Simple) và Thì Hiện tại tiếp diễn (Present Continuous), nhận biết động từ chỉ trạng thái (stative verbs).'
    ],
    skills: [
      'Đọc hiểu (Reading): Đọc trích xuất thông tin chi tiết về lợi ích của việc làm việc nhà đối với sự phát triển của trẻ em.',
      'Nói (Speaking): Thảo luận và giải thích lý do tại sao trẻ em nên hay không nên làm việc nhà.',
      'Nghe (Listening): Nghe hiểu thông tin chi tiết trong một buổi talk show về đời sống và sự hỗ trợ trong gia đình.',
      'Viết (Writing): Viết email mô tả nền nếp sinh hoạt hàng ngày (family routines) của gia đình.'
    ],
    attitudes: [
      'Xây dựng ý thức tự giác chia sẻ công việc nhà với cha mẹ và tôn trọng giá trị gia đình.'
    ]
  },
  pronunciation: {
    soundOrPattern: 'Consonant blends /br/, /kr/, /tr/',
    description: 'Luyện tập các cụm phụ âm đôi liền nhau mà không chèn nguyên âm đệm.',
    examples: [
      { word: 'breadwinner', ipa: "/'bredwɪnə(r)/", audioText: 'breadwinner' },
      { word: 'breakfast', ipa: "/'brekfəst/", audioText: 'breakfast' },
      { word: 'brown', ipa: '/braʊn/', audioText: 'brown' },
      { word: 'crash', ipa: '/kræʃ/', audioText: 'crash' },
      { word: 'crane', ipa: '/kreɪn/', audioText: 'crane' },
      { word: 'cream', ipa: '/kri:m/', audioText: 'cream' },
      { word: 'track', ipa: '/træk/', audioText: 'track' },
      { word: 'tree', ipa: '/tri:/', audioText: 'tree' },
      { word: 'train', ipa: '/treɪn/', audioText: 'train' }
    ],
    practiceSentences: [
      'I like ice cream, but my brother likes bread pudding.',
      'Tracy crashed her car into a tree and broke her leg.',
      'They often have crab soup for breakfast.'
    ],
    ruleTip: 'Khi phát âm các tổ hợp này, lướt nhanh từ âm thứ nhất sang âm /r/ mà không để phát ra âm /ə/ ở giữa.'
  },
  vocabulary: [
    {
      id: 'u1-1',
      word: 'breadwinner',
      type: 'noun',
      ipa: "/'bredwɪnə(r)/",
      meaningVi: 'người trụ cột đi làm nuôi gia đình',
      exampleEn: 'In many modern families, both parents are breadwinners.',
      exampleVi: 'Trong nhiều gia đình hiện đại, cả cha và mẹ đều là những người trụ cột kiếm tiền.',
      collocations: ['be the sole breadwinner', 'breadwinner of the family'],
      unit: 1
    },
    {
      id: 'u1-2',
      word: 'homemaker',
      type: 'noun',
      ipa: "/'həʊmmeɪkə(r)/",
      meaningVi: 'người nội trợ quán xuyến việc nhà',
      exampleEn: 'My father is a doctor and my mother is a homemaker.',
      exampleVi: 'Bố tôi là bác sĩ còn mẹ tôi là người nội trợ.',
      collocations: ['full-time homemaker'],
      unit: 1
    },
    {
      id: 'u1-3',
      word: 'heavy lifting',
      type: 'noun phrase',
      ipa: "/ˌhevi 'lɪftɪŋ/",
      meaningVi: 'công việc nặng nhọc, mang vác nặng',
      exampleEn: 'My dad usually cleans the house and does the heavy lifting.',
      exampleVi: 'Bố tôi thường dọn dẹp nhà cửa và làm các việc nặng.',
      collocations: ['do the heavy lifting'],
      unit: 1
    },
    {
      id: 'u1-4',
      word: 'groceries',
      type: 'noun (plural)',
      ipa: "/'ɡrəʊsəriz/",
      meaningVi: 'hàng tạp hóa, thực phẩm thiết yếu',
      exampleEn: 'Mum usually cooks and shops for groceries.',
      exampleVi: 'Mẹ thường nấu ăn và đi mua sắm thực phẩm thiết yếu.',
      collocations: ['shop for groceries', 'buy groceries'],
      unit: 1
    },
    {
      id: 'u1-5',
      word: 'gratitude',
      type: 'noun',
      ipa: "/'ɡrætɪtju:d/",
      meaningVi: 'lòng biết ơn, sự cảm kích',
      exampleEn: 'Doing chores helps develop children gratitude to their parents.',
      exampleVi: 'Làm việc nhà giúp phát triển lòng biết ơn của con cái đối với cha mẹ.',
      collocations: ['express gratitude to somebody', 'feel gratitude'],
      unit: 1
    },
    {
      id: 'u1-6',
      word: 'bond',
      type: 'noun / verb',
      ipa: '/bɒnd/',
      meaningVi: 'sự gắn bó, mối quan hệ khăng khít / gắn kết',
      exampleEn: 'Doing chores together helps strengthen family bonds.',
      exampleVi: 'Cùng làm việc nhà giúp củng cố mối gắn kết gia đình.',
      collocations: ['family bonds', 'strengthen bonds'],
      unit: 1
    }
  ],
  grammar: [
    {
      id: 'g1-1',
      title: 'Present Simple vs. Present Continuous (Hiện tại đơn vs Hiện tại tiếp diễn)',
      formula: 'S + V(s/es) (HT đơn)  VS  S + am/is/are + V-ing (HT tiếp diễn)',
      usage: [
        'Present Simple: Diễn tả thói quen, chân lý, sự việc lặp đi lặp lại hoặc lịch trình cố định.',
        'Present Continuous: Diễn tả hành động đang diễn ra tại thời điểm nói hoặc xung quanh thời điểm nói.',
        'Lưu ý quan trọng: KHÔNG dùng thì tiếp diễn với các động từ chỉ trạng thái (stative verbs) như like, love, hate, want, know, understand, believe, need, agree, own.'
      ],
      examples: [
        {
          en: 'My mum usually does the cooking, but she is working late today.',
          vi: 'Mẹ tôi thường nấu ăn, nhưng hôm nay mẹ đang phải làm việc muộn.',
          note: 'usually -> HT đơn; today / at the moment -> HT tiếp diễn'
        },
        {
          en: 'I want to see the movie. (NOT: I am wanting)',
          vi: 'Tôi muốn xem bộ phim này.',
          note: 'want là stative verb, không chia tiếp diễn.'
        }
      ],
      commonMistakes: [
        'Dùng thì tiếp diễn với động từ trạng thái (Ví dụ: "I am wanting to go" -> sai, phải là "I want to go").',
        'Quên thêm s/es cho chủ ngữ ngôi thứ 3 số ít ở thì hiện tại đơn.'
      ]
    }
  ],
  skills: {
    reading: {
      topic: 'Benefits of doing housework for children',
      title: 'Lợi ích của việc làm việc nhà đối với trẻ em',
      text: 'Most people think that housework is boring and is the responsibility of wives and mothers only. Many parents do not ask their children to do housework so that they have more time to play or study. However, studies show doing chores is good for children. Kids who do housework develop important life skills that they will need for the rest of their lives. Doing the laundry, cleaning the house, and taking care of others are among the important skills that children will need when they start their own families. Sharing housework also helps young people learn to take responsibility. They know that they have to try to finish their tasks even though they do not enjoy doing them. Doing chores also helps develop children’s gratitude to their parents. When doing housework, they learn to appreciate all the hard work their parents do around the house for them. In addition, doing chores together helps strengthen family bonds, creating special moments between children and parents. All in all, doing housework can bring a lot of benefits to children. It teaches them life skills and helps build their character.',
      translationVi: 'Hầu hết mọi người nghĩ việc nhà thật nhàm chán và chỉ là trách nhiệm của người vợ, người mẹ. Nhiều bậc cha mẹ không bảo con cái làm việc nhà để chúng có nhiều thời gian chơi hay học hơn. Tuy nhiên, các nghiên cứu chỉ ra rằng làm việc nhà rất tốt cho trẻ em. Những đứa trẻ làm việc nhà phát triển các kỹ năng sống quan trọng cần thiết cho cả cuộc đời sau này. Giặt đồ, dọn nhà và chăm sóc người khác là những kỹ năng cốt lõi khi các em lập gia đình riêng. Chia sẻ việc nhà cũng giúp thanh thiếu niên học cách chịu trách nhiệm và nuôi dưỡng lòng biết ơn cha mẹ, đồng thời thắt chặt tình cảm gia đình.',
      keyVocabulary: ['responsibility (trách nhiệm)', 'gratitude (lòng biết ơn)', 'strengthen (củng cố)', 'family bonds (gắn kết gia đình)', 'character (tính cách, nhân cách)'],
      comprehensionQuestions: [
        {
          question: 'What do most people think about housework?',
          options: [
            'It is exciting and easy for everyone.',
            'It is boring and is the responsibility of wives and mothers only.',
            'It should only be done by children.',
            'It takes no time at all.'
          ],
          answer: 'It is boring and is the responsibility of wives and mothers only.',
          explanation: 'Dẫn chứng câu đầu: "Most people think that housework is boring and is the responsibility of wives and mothers only."'
        },
        {
          question: 'Why does sharing housework help young people learn responsibility?',
          options: [
            'Because they are paid for every task.',
            'Because they learn to finish tasks even when they do not enjoy them.',
            'Because their parents do everything for them.',
            'Because it helps them get good exam marks.'
          ],
          answer: 'Because they learn to finish tasks even when they do not enjoy them.',
          explanation: 'Dẫn chứng: "They know that they have to try to finish their tasks even though they do not enjoy doing them."'
        }
      ]
    },
    speaking: {
      topic: 'Why should / shouldn’t children do housework?',
      situation: 'Tranh luận về việc trẻ em có nên làm việc nhà hay không.',
      usefulExpressions: [
        {
          category: 'Reasons for doing housework (Nên làm)',
          phrases: [
            'Doing housework helps them develop essential life skills.',
            'It teaches them how to take responsibility.',
            'It helps strengthen family bonds and gratitude.'
          ]
        },
        {
          category: 'Reasons against doing housework (Không nên làm)',
          phrases: [
            'Kids should be given plenty of playtime when young.',
            'They may break or damage things when doing housework.',
            'They need more time to focus on studying and exams.'
          ]
        }
      ],
      sampleDialogue: [
        {
          speaker: 'Anna',
          text: 'Nam, why do you think children should do housework?',
          textVi: 'Nam, tại sao bạn nghĩ trẻ em nên làm việc nhà?'
        },
        {
          speaker: 'Nam',
          text: 'Because it teaches them important life skills like cooking and cleaning for their future.',
          textVi: 'Bởi vì nó dạy cho các bạn kỹ năng sống quan trọng như nấu ăn, dọn dẹp cho tương lai.'
        },
        {
          speaker: 'Minh',
          text: 'I think kids are kids. They need more time to study and relax.',
          textVi: 'Tôi nghĩ trẻ em vẫn là trẻ em. Các bạn cần thêm thời gian để học tập và thư giãn.'
        }
      ],
      taskPrompt: 'Thực hành đóng vai cùng bạn thảo luận quan điểm ủng hộ hoặc phản đối việc phân công việc nhà cho trẻ nhỏ.'
    },
    listening: {
      topic: 'Family support & talk show about family life',
      context: 'Học sinh Hiếu chia sẻ về gia đình và thói quen sinh hoạt gắn kết trên chương trình truyền hình.',
      transcriptSummary: 'Hiếu chia sẻ về gia đình mình: bố mẹ luôn lắng nghe và động viên khi gặp khó khăn, anh trai là người bạn thân nhất để tâm sự và gia đình luôn duy trì các bữa tối cùng nhau vào cuối tuần.',
      sampleQuestions: [
        {
          question: "Hieu's parents always listen to him and cheer him up whenever he has difficulties.",
          answer: 'True',
          type: 'T/F'
        },
        {
          question: "Who is Hieu's best friend at home?",
          answer: 'His brother',
          type: 'Fill in'
        }
      ]
    },
    writing: {
      genre: 'Email about family routines (Thư điện tử về thói quen gia đình)',
      task: 'Viết email (khoảng 120-150 từ) kể cho một người bạn qua thư về 3 nếp sinh hoạt chính trong gia đình bạn.',
      outline: [
        'Opening greeting (Chào hỏi: Hi Dong / Dear Joey,...)',
        'Introductory sentence: Cảm ơn thư và giới thiệu chung về thói quen gia đình.',
        'Routine 1: Thói quen ăn tối cùng nhau (having dinner together) để trò chuyện.',
        'Routine 2: Cùng xem TV hoặc chơi game show mỗi tối thứ Sáu.',
        'Routine 3: Cùng dọn dẹp nhà cửa mỗi cuối tuần.',
        'Closing & Sign-off: Hỏi về thói quen của bạn và lời chào kết.'
      ],
      usefulStructures: [
        'First, my family always have dinner together...',
        'Second, we watch our favourite game show on TV every Friday evening...',
        'Third, every two weeks on Saturday we clean the house together...'
      ],
      sampleModel: 'Dear Dong,\n\nHow are you getting on? In your last email you asked me about my family routines. Well, we have quite a few routines to help us learn life skills and build family bonds, but I will tell you about three main ones.\n\nFirst, my family always have dinner together. Dinners are important for us since we share our daily experiences and talk about the latest news. Second, we watch our favourite game show on TV together every Friday evening. It is great fun every time we get a correct answer. Third, every two weeks on Saturday we clean the house together. We make a list of chores and choose tasks. We all feel proud when our home is spotless.\n\nDo you have similar family routines? Please write back soon.\n\nBest,\nJoey',
      sampleModelVi: 'Dong thân mến,\n\nDạo này bạn thế nào? Trong email trước bạn có hỏi mình về nề nếp sinh hoạt gia đình. Gia đình mình có một số thói quen giúp học kỹ năng sống và gắn kết tình cảm, nhưng mình xin kể 3 thói quen chính:\nĐầu tiên, cả nhà luôn ăn tối cùng nhau để chia sẻ chuyện trong ngày. Thứ hai, cả nhà cùng xem gameshow yêu thích vào tối thứ 6. Thứ ba, cứ hai tuần một lần vào thứ 7 cả nhà lại cùng nhau tổng vệ sinh nhà cửa.\nGia đình bạn có thói quen tương tự không? Hãy viết thư lại cho mình nhé!\nThân mến,\nJoey',
      wordCount: '120 - 150 từ'
    }
  },
  communicationAndCLIL: {
    everydayEnglish: {
      functionTitle: 'Expressing opinions (Bày tỏ ý kiến cá nhân)',
      expressions: [
        {
          category: 'Strong opinion (Ý kiến mạnh mẽ / Khẳng định chắc chắn)',
          phrases: ['I strongly believe that...', 'I am sure that...', 'I have no doubt that...']
        },
        {
          category: 'Neutral opinion (Ý kiến thông thường / Trung lập)',
          phrases: ['In my opinion,...', 'To my mind,...', 'I suppose that...']
        }
      ],
      dialogueExample: [
        { speaker: 'Anna', text: 'Do you think teenagers should do housework?' },
        { speaker: 'Minh', text: 'I strongly believe that doing household chores together helps build family bonds.' },
        { speaker: 'Tu', text: 'To my mind, teenagers should spend all their time studying to get into top universities.' }
      ]
    },
    cultureOrCLIL: {
      type: 'Culture',
      title: 'British Family Values in the 21st Century (Giá trị gia đình Anh thế kỷ 21)',
      contentSummary: 'Khảo sát tại Vương quốc Anh cho thấy dù đời sống hiện đại có nhiều thay đổi, 5 giá trị truyền thống vẫn được coi trọng hàng đầu: 1. Trung thực và chân thành (being truthful and honest); 2. Kính trọng người lớn tuổi (respecting older people); 3. Phép lịch sự trên bàn ăn (good table manners); 4. Nói lời "làm ơn" và "cảm ơn" (saying please and thank you); 5. Chia sẻ công việc nhà (helping with family chores).',
      keyTakeaway: 'So sánh với gia đình Việt Nam: Tương đồng về lòng kính trọng ông bà, sự lễ phép và hiếu thảo.'
    }
  },
  project: {
    title: 'Happy Family Day! (Ngày Gia đình Hạnh phúc)',
    instruction: 'Nghiên cứu về Ngày Gia đình tại Việt Nam (28/6) hoặc các nước khác và thuyết trình trước lớp.',
    steps: [
      'Xác định ngày lễ: Thời gian tổ chức (When) và Địa điểm (Where).',
      'Lịch sử ra đời: Lần đầu tiên tổ chức khi nào và vì sao (Why).',
      'Các hoạt động điển hình mà mọi người thường làm để kỷ niệm ngày này.',
      'Chuẩn bị poster/slide và bài nói 3-5 phút.'
    ]
  },
  quizQuestions: [
    {
      id: 'q1-1',
      type: 'multiple-choice',
      prompt: 'Who is the person that manages the home and raises children instead of earning money?',
      options: ['Breadwinner', 'Homemaker', 'Shop assistant', 'Volunteer'],
      correctAnswer: 'Homemaker',
      explanation: 'Homemaker là người nội trợ, chăm sóc gia đình trong khi breadwinner là người đi làm kiếm tiền nuôi gia đình.',
      category: 'vocabulary'
    },
    {
      id: 'q1-2',
      type: 'grammar-fix',
      prompt: 'Mrs Lam usually (do) ______ the cooking in her family, but she (not cook) ______ now.',
      options: ['does / is not cooking', 'is doing / does not cook', 'do / not cooks', 'did / was not cooking'],
      correctAnswer: 'does / is not cooking',
      explanation: '"usually" diễn tả thói quen dùng Hiện tại đơn (does); "now" diễn tả thời điểm hiện tại dùng Hiện tại tiếp diễn (is not cooking).',
      category: 'grammar'
    },
    {
      id: 'q1-3',
      type: 'multiple-choice',
      prompt: 'Which word contains the consonant blend /br/?',
      options: ['track', 'crash', 'breadwinner', 'cream'],
      correctAnswer: 'breadwinner',
      explanation: '"breadwinner" bắt đầu bằng tổ hợp âm /br/. "crash" & "cream" là /kr/, "track" là /tr/.',
      category: 'pronunciation'
    }
  ]
};

export const unit2: UnitData = {
  unitNumber: 2,
  title: 'Humans and the Environment',
  themeId: 'our_lives',
  pageRange: 'Trang 18 - 27',
  overview: 'Chủ đề về tác động của con người tới môi trường, lối sống xanh (green living), giảm dấu chân carbon (carbon footprint) và bảo vệ hệ sinh thái.',
  pedagogicalObjectives: {
    knowledge: [
      'Phát âm chính xác các tổ hợp phụ âm /kl/, /pl/, /gr/, và /pr/.',
      'Từ vựng liên quan đến hoạt động của con người và môi trường (eco-friendly, sustainable, carbon footprint, appliances, organic...).',
      'Phân biệt thì tương lai với "will" và "be going to"; Nắm vững câu bị động (Passive voice).'
    ],
    skills: [
      'Đọc hiểu (Reading): Đọc tìm ý chính và thông tin chi tiết về các giải pháp sống xanh (Green living).',
      'Nói (Speaking): Thảo luận về những việc học sinh nên và không nên làm để bảo vệ môi trường.',
      'Nghe (Listening): Nghe thông báo về sự kiện "Go Green Weekend" và ghi chú thông tin cụ thể.',
      'Viết (Writing): Viết đoạn văn đưa ra các đề xuất cải thiện môi trường học đường hoặc khu dân cư.'
    ],
    attitudes: [
      'Hình thành ý thức bảo vệ môi trường, tiết kiệm điện nước và giảm thiểu rác thải nhựa.'
    ]
  },
  pronunciation: {
    soundOrPattern: 'Consonant blends /kl/, /pl/, /gr/, /pr/',
    description: 'Luyện tập phát âm các phụ âm ghép liền nhau: club /kl/, please /pl/, green /gr/, practise /pr/.',
    examples: [
      { word: 'club', ipa: '/klʌb/', audioText: 'club' },
      { word: 'clean', ipa: '/kli:n/', audioText: 'clean' },
      { word: 'please', ipa: '/pli:z/', audioText: 'please' },
      { word: 'plastic', ipa: "/'plæstɪk/", audioText: 'plastic' },
      { word: 'green', ipa: '/ɡri:n/', audioText: 'green' },
      { word: 'ground', ipa: '/ɡraʊnd/', audioText: 'ground' },
      { word: 'protect', ipa: '/prəˈtekt/', audioText: 'protect' },
      { word: 'practise', ipa: "/'præktɪs/", audioText: 'practise' }
    ],
    practiceSentences: [
      'The club members will clean up all the classrooms.',
      'Our group will make the playground green again.',
      'The students are practising their presentation on environmental protection.'
    ],
    ruleTip: 'Giữ luồng hơi liên tục khi chuyển từ âm bật sang âm tiếp theo.'
  },
  vocabulary: [
    {
      id: 'u2-1',
      word: 'carbon footprint',
      type: 'noun',
      ipa: "/ˌkɑ:bən 'fʊtprɪnt/",
      meaningVi: 'dấu chân cacbon (tổng lượng khí CO2 do hoạt động của người/tổ chức thải ra)',
      exampleEn: 'Turning off unused devices helps reduce your carbon footprint.',
      exampleVi: 'Tắt thiết bị không dùng giúp giảm dấu chân cacbon của bạn.',
      collocations: ['reduce carbon footprint', 'calculate carbon footprint'],
      unit: 2
    },
    {
      id: 'u2-2',
      word: 'eco-friendly',
      type: 'adjective',
      ipa: "/ˌi:kəʊ 'frendli/",
      meaningVi: 'thân thiện với môi trường',
      exampleEn: 'We should use eco-friendly products like reusable bags.',
      exampleVi: 'Chúng ta nên sử dụng các sản phẩm thân thiện với môi trường như túi tái sử dụng.',
      collocations: ['eco-friendly products', 'eco-friendly lifestyle'],
      unit: 2
    },
    {
      id: 'u2-3',
      word: 'household appliances',
      type: 'noun phrase',
      ipa: "/'haʊshəʊld ə'plaɪənsɪz/",
      meaningVi: 'thiết bị gia dụng điện tử trong nhà (tủ lạnh, TV, máy giặt...)',
      exampleEn: 'Modern household appliances make our daily housework much easier.',
      exampleVi: 'Thiết bị gia dụng hiện đại giúp công việc nhà hàng ngày dễ dàng hơn nhiều.',
      collocations: ['electrical household appliances'],
      unit: 2
    },
    {
      id: 'u2-4',
      word: 'sustainable',
      type: 'adjective',
      ipa: "/sə'steɪnəbl/",
      meaningVi: 'bền vững, không gây hại cho môi trường lâu dài',
      exampleEn: 'We need to develop sustainable energy sources like solar and wind power.',
      exampleVi: 'Chúng ta cần phát triển các nguồn năng lượng bền vững như năng lượng mặt trời và gió.',
      collocations: ['sustainable development', 'sustainable lifestyle'],
      unit: 2
    },
    {
      id: 'u2-5',
      word: 'organic',
      type: 'adjective',
      ipa: "/ɔ:ˈɡænɪk/",
      meaningVi: 'hữu cơ (không dùng hóa chất nhân tạo)',
      exampleEn: 'Organic food is healthier because it is grown without harmful chemicals.',
      exampleVi: 'Thực phẩm hữu cơ tốt cho sức khỏe hơn vì được trồng không hóa chất độc hại.',
      collocations: ['organic farming', 'organic vegetables'],
      unit: 2
    }
  ],
  grammar: [
    {
      id: 'g2-1',
      title: 'Future: Will vs. Be Going To (Tương lai với Will và Be Going To)',
      formula: 'Will + V (bare)  VS  am/is/are + going to + V (bare)',
      usage: [
        'WILL: Quyết định đưa ra ngay tại thời điểm nói (spontaneous decision); Dự đoán dựa trên quan điểm/suy nghĩ cá nhân (think, believe, hope, probably).',
        'BE GOING TO: Kế hoạch, dự định đã được chuẩn bị trước thời điểm nói; Dự đoán dựa trên bằng chứng cụ thể ở hiện tại (Look at the dark clouds! It is going to rain).'
      ],
      examples: [
        {
          en: 'I forgot to phone Dad. I will do it right after lunch.',
          vi: 'Tôi quên gọi cho Bố rồi. Tôi sẽ gọi ngay sau bữa trưa.',
          note: 'Quyết định bộc phát ngay lúc nhận ra -> dùng will'
        },
        {
          en: 'We have already made the decision. We are going to buy a new house next month.',
          vi: 'Chúng tôi đã quyết định rồi. Chúng tôi dự định sẽ mua nhà mới vào tháng sau.',
          note: 'Kế hoạch đã định trước -> dùng be going to'
        }
      ]
    },
    {
      id: 'g2-2',
      title: 'Passive Voice (Câu bị động)',
      formula: 'Active: S + V + O  --->  Passive: S(từ O) + be + V3/ed + (by O)',
      usage: [
        'Dùng khi muốn nhấn mạnh vào hành động hoặc đối tượng chịu tác động hơn là người thực hiện hành động.',
        'Hiện tại đơn: S + am/is/are + V3/ed',
        'Quá khứ đơn: S + was/were + V3/ed',
        'Tương lai đơn: S + will be + V3/ed'
      ],
      examples: [
        {
          en: 'A green lifestyle is adopted by more and more people.',
          vi: 'Lối sống xanh đang được ngày càng nhiều người tiếp nhận.'
        },
        {
          en: 'The rubbish was put into the bins after the party.',
          vi: 'Rác đã được vứt vào thùng sau bữa tiệc.'
        }
      ]
    }
  ],
  skills: {
    reading: {
      topic: 'Green Living (Lối sống xanh)',
      title: 'Các biện pháp thiết thực để theo đuổi lối sống xanh',
      text: 'More and more people adopt a green lifestyle. It is a choice we make to change to a greener and more sustainable lifestyle. There are many things you can do to become an eco-friendly person. Turning off your appliances when they are not in use is one of the easiest ways to save energy and reduce your carbon footprint. Buying products that are grown using more natural and organic methods helps reduce the use of harmful chemicals in food. Cutting down on plastic use really helps the environment because it takes many years for plastic waste to break down into small pieces. Bring a reusable bag when you go shopping, and your own refillable bottle instead of buying bottled water. Recycling as much as possible prevents pollution because it reduces the need to collect new raw materials and protects natural resources.',
      translationVi: 'Ngày càng có nhiều người áp dụng lối sống xanh nhằm hướng tới một cuộc sống bền vững hơn. Tắt thiết bị khi không dùng giúp tiết kiệm điện và giảm khí thải carbon. Mua thực phẩm hữu cơ hạn chế hóa chất độc hại. Giảm đồ nhựa (mang theo túi vải và bình nước cá nhân) giúp chống ô nhiễm rác thải khó phân hủy. Tái chế tối đa giúp bảo vệ tài nguyên thiên nhiên.',
      keyVocabulary: ['sustainable', 'organic', 'cutting down on', 'natural resources', 'refillable bottle'],
      comprehensionQuestions: [
        {
          question: 'What is one of the easiest ways to save energy mentioned in the text?',
          options: [
            'Buying expensive new appliances.',
            'Turning off appliances when they are not in use.',
            'Never using electricity at all.',
            'Throwing away old machines.'
          ],
          answer: 'Turning off appliances when they are not in use.',
          explanation: 'Dẫn chứng: "Turning off your appliances when they are not in use is one of the easiest ways to save energy..."'
        }
      ]
    },
    speaking: {
      topic: 'Living green activities (Thảo luận các hoạt động sống xanh)',
      situation: 'Nhóm học sinh trao đổi về những việc thanh thiếu niên nên và không nên làm vì môi trường.',
      usefulExpressions: [
        {
          category: 'Should do (Nên làm)',
          phrases: ['We should recycle used items.', 'We ought to plant more trees for shade and fresh air.', 'We should bring refillable water bottles.']
        },
        {
          category: 'Shouldn’t do (Không nên làm)',
          phrases: ['We shouldn’t leave appliances on when not in use.', 'We should avoid dropping litter in the street.', 'We shouldn’t use single-use plastic bags.']
        }
      ],
      taskPrompt: 'Trình bày trước lớp kế hoạch hành động xanh của nhóm em trong 1 tuần.'
    },
    listening: {
      topic: 'Go Green Weekend announcement',
      context: 'Thông báo phân công nhiệm vụ dọn dẹp và phân loại rác cho câu lạc bộ tình nguyện.',
      transcriptSummary: 'Clean-up Team sẽ dọn dẹp công viên trung tâm, thu gom chai lọ và túi nhựa; Donation Team thu gom đồ cũ để quyên góp; Media Team chụp ảnh đăng bài tuyên truyền.',
      sampleQuestions: [
        {
          question: 'The Clean-up Team will pick up rubbish in the central market.',
          answer: 'False (In the central park)',
          type: 'T/F'
        }
      ]
    },
    writing: {
      genre: 'Writing suggestions for improving the environment',
      task: 'Viết đoạn văn (120-150 từ) đề xuất các giải pháp bảo vệ và cải thiện môi trường tại trường học.',
      outline: [
        'Topic sentence: Khẳng định có nhiều cách thiết thực để làm cho trường học xanh hơn.',
        'First suggestion: Tổ chức dọn vệ sinh lớp học và sân trường định kỳ cuối tuần.',
        'Second suggestion: Đặt thêm các thùng rác phân loại (hữu cơ, nhựa, giấy) tại các góc sân trường.',
        'Third suggestion: Trồng thêm cây xanh và hoa dọc các hành lang lớp học.',
        'Concluding sentence: Tóm tắt ý nghĩa của việc hành động từ những việc nhỏ.'
      ],
      usefulStructures: [
        'First, we should clean up all areas regularly. For example,...',
        'Second, setting up more recycling bins will make waste collection easier...',
        'In conclusion, even small actions can make a big difference.'
      ],
      sampleModel: 'There are three things we can do to improve the environment in our school. First, we should clean up all areas regularly. For example, we can organise clean-up activities at weekends. By doing this, we can keep our environment clean, beautiful, and safe for everyone. Second, we should plant more trees and flowers in the school garden. This reduces CO2 and makes the air much fresher. Third, setting up more rubbish bins in public areas like the school yard will encourage students to dispose of trash properly. In conclusion, we can improve the environment in our school in many ways and even small actions can make a big difference.',
      sampleModelVi: 'Có ba điều chúng ta có thể làm để cải thiện môi trường học đường. Thứ nhất, dọn dẹp định kỳ vào cuối tuần. Thứ hai, trồng thêm cây xanh và hoa để thanh lọc không khí. Thứ ba, lắp đặt thêm các thùng rác ở sân trường để rèn thói quen vứt rác đúng nơi quy định. Tóm lại, những hành động nhỏ cũng mang lại sự thay đổi lớn.',
      wordCount: '120 - 150 từ'
    }
  },
  communicationAndCLIL: {
    everydayEnglish: {
      functionTitle: 'Asking for and giving advice (Hỏi và đưa ra lời khuyên)',
      expressions: [
        {
          category: 'Asking for advice',
          phrases: ['What should I do?', 'What do you advise me to do?', 'Do you have any suggestions for me?']
        },
        {
          category: 'Giving advice',
          phrases: ['I think you should...', 'If I were you, I would...', 'My advice would be to...']
        }
      ],
      dialogueExample: [
        { speaker: 'Lan', text: 'I was asked to give a presentation on climate change next week. What should I do, Mai?' },
        { speaker: 'Mai', text: 'You should search for information about the topic on the Internet and library.' }
      ]
    },
    cultureOrCLIL: {
      type: 'CLIL',
      title: 'Carbon Footprint & Global Warming (Dấu chân Cacbon & Sự nóng lên toàn cầu)',
      contentSummary: 'Dấu chân carbon đo lường lượng khí thải nhà kính (đặc biệt là CO2). Trung bình toàn cầu mỗi người thải ra hơn 4 tấn CO2 mỗi năm. Để cắt giảm, cần tắm nhanh hơn, dùng phương tiện công cộng, đi bộ hoặc xe đạp, và tái chế đồ dùng.',
      keyTakeaway: 'Ý thức cá nhân có tác động trực tiếp đến hiện tượng biến đổi khí hậu toàn cầu.'
    }
  },
  project: {
    title: 'Go Green Weekend Planning',
    instruction: 'Lập kế hoạch chi tiết cho một sự kiện vì môi trường vào cuối tuần tại khu dân cư hoặc trường học.',
    steps: [
      'Xác định các hoạt động: Nhặt rác, trồng cây, quyên góp sách cũ, vẽ tranh cổ động.',
      'Phân bổ thời gian, địa điểm và dụng cụ cần chuẩn bị.',
      'Nêu rõ mục tiêu và kết quả dự kiến đạt được (Expected results).'
    ]
  },
  quizQuestions: [
    {
      id: 'q2-1',
      type: 'multiple-choice',
      prompt: 'Look at the dark clouds! It ______ rain soon.',
      options: ['will', 'is going to', 'is raining', 'rained'],
      correctAnswer: 'is going to',
      explanation: 'Dự đoán có căn cứ/dấu hiệu rõ ràng ở hiện tại ("dark clouds") bắt buộc dùng "is going to".',
      category: 'grammar'
    },
    {
      id: 'q2-2',
      type: 'multiple-choice',
      prompt: 'Change to passive: "The students planted many trees in the schoolyard yesterday."',
      options: [
        'Many trees were planted in the schoolyard yesterday by the students.',
        'Many trees are planted in the schoolyard yesterday.',
        'Many trees will be planted yesterday.',
        'Many trees planted the students yesterday.'
      ],
      correctAnswer: 'Many trees were planted in the schoolyard yesterday by the students.',
      explanation: 'Câu gốc ở Quá khứ đơn: S + V-ed + O -> Bị động: O + was/were + V3/ed + by S.',
      category: 'grammar'
    }
  ]
};

export const unit3: UnitData = {
  unitNumber: 3,
  title: 'Music',
  themeId: 'our_lives',
  pageRange: 'Trang 28 - 37',
  overview: 'Khám phá thế giới âm nhạc đương đại và truyền thống, các cuộc thi truyền hình thực tế (reality talent shows), các thể loại âm nhạc và nghệ thuật dân gian Việt Nam.',
  pedagogicalObjectives: {
    knowledge: [
      'Quy tắc đánh trọng âm ở từ có 2 âm tiết (Stress in two-syllable words: danh từ/tính từ thường trọng âm 1, động từ thường trọng âm 2).',
      'Từ vựng về âm nhạc, biểu diễn, giải thưởng và nhạc cụ dân tộc.',
      'Câu ghép (Compound sentences với and, but, or, so); Cấu trúc động từ nguyên mẫu có to (to-infinitives) và nguyên mẫu không to (bare infinitives).'
    ],
    skills: [
      'Đọc hiểu (Reading): Đọc tìm thông tin chi tiết về các chương trình truyền hình âm nhạc nổi tiếng (American Idol, Vietnam Idol).',
      'Nói (Speaking): Thuyết trình giới thiệu về một chương trình âm nhạc thực tế giả định ("I know your face").',
      'Nghe (Listening): Nghe trích xuất thông tin phỏng vấn về lễ hội âm nhạc thanh niên quốc tế.',
      'Viết (Writing): Viết bài blog chia sẻ trải nghiệm tham dự một sự kiện âm nhạc.'
    ],
    attitudes: [
      'Bồi dưỡng tình yêu nghệ thuật âm nhạc, trân trọng và bảo tồn di sản âm nhạc truyền thống như Hát Xoan, Hát Chầu Văn.'
    ]
  },
  pronunciation: {
    soundOrPattern: 'Stress in two-syllable words (Trọng âm từ 2 âm tiết)',
    description: 'Quy tắc cơ bản: Danh từ và tính từ 2 âm tiết thường nhấn âm tiết 1; Động từ 2 âm tiết thường nhấn âm tiết 2.',
    examples: [
      { word: 'singer', ipa: "/'sɪŋə(r)/", audioText: 'singer' },
      { word: 'programme', ipa: "/'prəʊɡræm/", audioText: 'programme' },
      { word: 'common', ipa: "/'kɒmən/", audioText: 'common' },
      { word: 'careful', ipa: "/'keəfl/", audioText: 'careful' },
      { word: 'relax', ipa: '/rɪˈlæks/', audioText: 'relax' },
      { word: 'perform', ipa: '/pəˈfɔ:m/', audioText: 'perform' },
      { word: 'attract', ipa: '/əˈtrækt/', audioText: 'attract' },
      { word: 'decide', ipa: '/dɪˈsaɪd/', audioText: 'decide' }
    ],
    practiceSentences: [
      'She is a famous artist.',
      'I enjoy his songs about friendship.',
      'Their latest show received a lot of good comments.'
    ],
    ruleTip: 'Lưu ý một số từ ngoại lệ và từ có cách phát âm thay đổi khi chuyển dạng từ (ví dụ record, present).'
  },
  vocabulary: [
    {
      id: 'u3-1',
      word: 'audience',
      type: 'noun',
      ipa: "/'ɔ:diəns/",
      meaningVi: 'khán giả, người theo dõi',
      exampleEn: 'The TV show attracted an audience of more than 5 million.',
      exampleVi: 'Chương trình truyền hình đã thu hút lượng khán giả hơn 5 triệu người.',
      collocations: ['large audience', 'attract an audience'],
      unit: 3
    },
    {
      id: 'u3-2',
      word: 'judge',
      type: 'noun / verb',
      ipa: '/dʒʌdʒ/',
      meaningVi: 'giám khảo / đánh giá, chấm thi',
      exampleEn: 'She was invited to be a judge on a popular TV talent show.',
      exampleVi: 'Cô ấy được mời làm giám khảo cho một cuộc thi tài năng truyền hình nổi tiếng.',
      collocations: ['panel of judges', 'judge a competition'],
      unit: 3
    },
    {
      id: 'u3-3',
      word: 'single',
      type: 'noun',
      ipa: "/'sɪŋɡl/",
      meaningVi: 'đĩa đơn (bài hát phát hành riêng lẻ)',
      exampleEn: 'Have you heard their new hit single?',
      exampleVi: 'Bạn đã nghe đĩa đơn mới cực hot của họ chưa?',
      collocations: ['hit single', 'debut single'],
      unit: 3
    },
    {
      id: 'u3-4',
      word: 'talented',
      type: 'adjective',
      ipa: "/'tæləntɪd/",
      meaningVi: 'có tài năng, tài hoa',
      exampleEn: 'He is a very talented musician who can play four instruments.',
      exampleVi: 'Anh ấy là một nhạc sĩ rất tài năng, có thể chơi 4 loại nhạc cụ.',
      collocations: ['talented artist', 'talented singer'],
      unit: 3
    },
    {
      id: 'u3-5',
      word: 'bamboo clappers',
      type: 'noun',
      ipa: "/ˌbæm'bu: 'klæpəz/",
      meaningVi: 'phách tre (nhạc cụ gõ truyền thống)',
      exampleEn: 'Bamboo clappers are essential instruments in Chau van performances.',
      exampleVi: 'Phách tre là nhạc cụ thiết yếu trong các buổi biểu diễn Hát Chầu văn.',
      collocations: ['play bamboo clappers'],
      unit: 3
    }
  ],
  grammar: [
    {
      id: 'g3-1',
      title: 'Compound Sentences (Câu ghép với and, but, or, so)',
      formula: 'Clause 1, + Coordinating Conjunction (and / but / or / so) + Clause 2',
      usage: [
        'and: Bổ sung thêm thông tin tương đồng.',
        'but: Diễn tả sự tương phản, đối lập.',
        'or: Đưa ra sự lựa chọn.',
        'so: Chỉ kết quả, hệ quả.'
      ],
      examples: [
        {
          en: 'I am a jazz fan, and my favourite style is from the late 1960s.',
          vi: 'Tôi là fan của nhạc jazz, và phong cách yêu thích của tôi là từ cuối thập niên 1960.'
        },
        {
          en: 'The concert didn’t happen, so we stayed at home.',
          vi: 'Buổi hòa nhạc đã không diễn ra, vì vậy chúng tôi ở nhà.'
        }
      ]
    },
    {
      id: 'g3-2',
      title: 'To-infinitives and Bare infinitives (Động từ nguyên mẫu có To và không To)',
      formula: 'V + to-V  hoặc  V + V(bare)',
      usage: [
        'Theo sau bởi TO-V: decide, expect, plan, want, promise, agree, hope, hesitate, ask, manage...',
        'Theo sau bởi BARE-V (nguyên thể không to): make, let, hear, notice, see (thể chủ động)...',
        'Lưu ý: Sau động từ khuyết thiếu (modal verbs: can, could, will, must...) luôn dùng Bare-infinitive.'
      ],
      examples: [
        {
          en: 'Her fans planned to send her a surprise birthday gift.',
          vi: 'Người hâm mộ của cô ấy đã lên kế hoạch gửi một món quà sinh nhật bất ngờ.',
          note: 'plan + to-V'
        },
        {
          en: 'Her parents won’t let her watch such TV shows.',
          vi: 'Bố mẹ cô ấy sẽ không cho phép cô ấy xem những chương trình như vậy.',
          note: 'let + O + V(bare)'
        }
      ]
    }
  ],
  skills: {
    reading: {
      topic: 'American Idol & Reality TV Music Shows',
      title: 'Lịch sử và sức hút của cuộc thi American Idol',
      text: 'American Idol was shown for the first time on television in January 2002. At that time, there were many movies and TV series, but no reality competitions on TV. The participants in this programme are ordinary people who the audience can really identify with. First, judges travel all round America in search of the best singers and bring them to Hollywood. Twenty-four to thirty-six participants are then chosen to go on to the next stages where they perform live on TV, and receive the judges’ opinions. From the semi-final onwards, people over 13 living in the US can vote for their preferred singers online or through text messaging. The singer with the lowest number of votes is eliminated. The most popular singer becomes the winner. Vietnam Idol was also shown in 2007 with great success.',
      translationVi: 'American Idol lên sóng lần đầu vào tháng 1/2002. Thời điểm đó chưa từng có cuộc thi truyền hình thực tế nào. Thí sinh là những người bình thường mà khán giả có thể dễ dàng đồng cảm. Ban giám khảo tuyển chọn khắp nước Mỹ. Từ vòng bán kết, khán giả bình chọn trực tiếp và thí sinh ít phiếu nhất sẽ bị loại. Người chiến thắng sau đó đều phát triển sự nghiệp rực rỡ.',
      keyVocabulary: ['series', 'identify with', 'in search of', 'eliminate', 'vote'],
      comprehensionQuestions: [
        {
          question: 'Who chooses the winner from the semi-final stage onwards in American Idol?',
          options: ['The judges only', 'The TV producers', 'The audience through voting', 'The school teachers'],
          answer: 'The audience through voting',
          explanation: 'Dẫn chứng: "From the semi-final onwards, people over 13 living in the US can vote for their preferred singers... The most popular singer becomes the winner."'
        }
      ]
    },
    speaking: {
      topic: 'Talking about a TV music show',
      situation: 'Lập dàn ý và giới thiệu một format chương trình âm nhạc mới cho lớp học.',
      usefulExpressions: [
        {
          category: 'Introducing the show',
          phrases: ['We came up with an idea about a TV music show which is called...', 'In our show, there will be six participants...']
        },
        {
          category: 'Rules and prize',
          phrases: ['The participants have to dress up and perform...', 'The winner will receive a cash prize and a recording contract.']
        }
      ],
      taskPrompt: 'Thuyết trình về luật chơi, cơ cấu ban giám khảo và giải thưởng của gameshow âm nhạc do nhóm tự sáng tạo.'
    },
    listening: {
      topic: 'International Youth Music Festival',
      context: 'Bài phỏng vấn ban tổ chức về công tác chuẩn bị cho lễ hội âm nhạc ngoài trời.',
      transcriptSummary: 'Lễ hội năm nay được tổ chức tại công viên đồng quê rộng lớn thay vì bãi biển như năm ngoái. Có nhiều nghệ sĩ quốc tế tham gia, quầy ẩm thực đa quốc gia và vé được bán trực tuyến.',
      sampleQuestions: [
        {
          question: 'Where was the festival held last year?',
          answer: 'On the beach',
          type: 'Fill in'
        }
      ]
    },
    writing: {
      genre: 'Blog post about a music event experience',
      task: 'Viết bài blog (khoảng 120 từ) chia sẻ cảm nhận sau khi đi xem một lễ hội âm nhạc.',
      outline: [
        'Title of the blog post',
        'When and where the event took place',
        'Who you went with',
        'The atmosphere, artists, and music performances',
        'Special highlights (food, lights, meeting friends)',
        'Your overall feelings and recommendation'
      ],
      usefulStructures: [
        'Last Saturday, I went to the International Youth Music Festival with...',
        'The atmosphere was incredible and relaxing...',
        'We had a chance to see our favourite idols perform live...'
      ],
      sampleModel: 'Last Saturday, I went to the International Youth Music Festival with some close friends. This year the festival was held in a huge country park, so there was plenty of space to enjoy the music and relax. There were a lot of exciting performances with famous bands and singers from all over the world. They were really energetic on stage! We had a chance to see our favourite idols perform live and listen to their greatest hits. We also tasted delicious street food from Korea, Mexico, and Thailand. We all felt thrilled because we could make new friends and immerse ourselves in the vibrant party atmosphere. I hope to come back again next year!',
      sampleModelVi: 'Thứ Bảy tuần trước, mình đã tham gia Lễ hội Âm nhạc Thanh niên Quốc tế cùng bạn bè tại một công viên rộng lớn. Không khí vô cùng sôi động với các màn trình diễn đỉnh cao của các nghệ sĩ nổi tiếng thế giới. Chúng mình đã được nghe trực tiếp các ca khúc hit, thưởng thức ẩm thực đường phố và kết thêm nhiều bạn mới. Một trải nghiệm thật tuyệt vời!',
      wordCount: '120 từ'
    }
  },
  communicationAndCLIL: {
    everydayEnglish: {
      functionTitle: 'Making and responding to suggestions (Đưa ra và phản hồi lời gợi ý)',
      expressions: [
        {
          category: 'Making suggestions',
          phrases: ['Shall we do something together?', 'Why don’t we go to the concert?', 'How about watching a live show?', 'Let’s check the weekend programme.']
        },
        {
          category: 'Responding to suggestions',
          phrases: ['Yes, I’d love to.', 'That’s a good idea!', 'I don’t feel like it.', 'I’d really want to, but I have to study.']
        }
      ],
      dialogueExample: [
        { speaker: 'Ann', text: 'Shall we go to the Saturday music show at the Modern Arts Centre?' },
        { speaker: 'Mai', text: 'Yes, I’d love to! This band looks so cool.' }
      ]
    },
    cultureOrCLIL: {
      type: 'Culture',
      title: 'Chau Van Singing (Nghệ thuật Hát Chầu Văn Việt Nam)',
      contentSummary: 'Hát Chầu văn là loại hình nghệ thuật diễn xướng dân gian độc đáo của Việt Nam kết hợp giữa ca hát và vũ đạo, bắt nguồn từ vùng đồng bằng Bắc Bộ thế kỷ 16. Thường dùng trong nghi thức thờ Mẫu để ca ngợi thần linh và anh hùng dân tộc. Nhạc cụ chính gồm đàn nguyệt (moon-shaped lute), phách tre (bamboo clappers), trống và thanh la (gong). Trang phục rực rỡ mang tính quy ước theo các giá đồng.',
      keyTakeaway: 'Hát Chầu văn đã được công nhận là Di sản văn hóa phi vật thể quốc gia cần được giữ gìn và phát huy.'
    }
  },
  project: {
    title: 'Traditional Music in Viet Nam',
    instruction: 'Nghiên cứu về một loại hình âm nhạc truyền thống của Việt Nam (Hát Xoan Phú Thọ, Ca Trù, Đờn Ca Tài Tử, Nhã Nhạc Cung Đình Huế...) và thuyết trình.',
    steps: [
      'Xuất xứ: Nơi bắt nguồn và thời gian ra đời.',
      'Nhạc cụ sử dụng (Instruments).',
      'Đặc trưng về thể loại, nghệ sĩ biểu diễn và trang phục truyền thống.',
      'Giá trị văn hóa và các biện pháp bảo tồn trong thời đại mới.'
    ]
  },
  quizQuestions: [
    {
      id: 'q3-1',
      type: 'multiple-choice',
      prompt: 'Which verb is followed by a BARE INFINITIVE?',
      options: ['decide', 'plan', 'let', 'agree'],
      correctAnswer: 'let',
      explanation: 'Cấu trúc: let + O + V(bare) (cho phép ai làm gì). Các động từ còn lại đi với to-infinitive (decide to V, plan to V, agree to V).',
      category: 'grammar'
    },
    {
      id: 'q3-2',
      type: 'multiple-choice',
      prompt: 'Which of the following two-syllable verbs has stress on the SECOND syllable?',
      options: ['singer', 'perform', 'careful', 'programme'],
      correctAnswer: 'perform',
      explanation: 'perform /pəˈfɔ:m/ là động từ có trọng âm rơi vào âm tiết thứ 2. Các từ còn lại là danh từ/tính từ có trọng âm rơi vào âm 1.',
      category: 'pronunciation'
    }
  ]
};
