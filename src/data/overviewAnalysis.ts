import { TextbookAnalysisOverview, Theme } from '../types';

export const textbookOverview: TextbookAnalysisOverview = {
  title: 'Tiếng Anh 10 - Global Success (Sách Học Sinh)',
  authors: [
    'Hoàng Văn Vân (Tổng Chủ biên)',
    'Hoàng Thị Xuân Hoa (Chủ biên)',
    'Chu Quang Bình',
    'Vũ Hải Hà',
    'Hoàng Thị Hồng Hải',
    'Kiều Thị Thu Hương',
    'Nguyễn Thị Kim Phượng'
  ],
  publisher: 'Nhà xuất bản Giáo dục Việt Nam (kết hợp Tập đoàn Giáo dục Pearson)',
  framework: 'Chương trình Giáo dục phổ thông môn Tiếng Anh (Thông tư 32/2018/TT-BGDĐT)',
  approach: 'Đường hướng giao tiếp (Communicative Approach) & Lấy người học làm trung tâm (Learner-Centered)',
  structure: {
    totalUnits: 10,
    totalReviews: 4,
    lessonsPerUnit: [
      'I. GETTING STARTED (Khởi động, dẫn nhập ngữ cảnh)',
      'II. LANGUAGE (Pronunciation, Vocabulary, Grammar)',
      'III. READING (Đọc hiểu chuyên sâu & phát triển từ vựng)',
      'IV. SPEAKING (Thực hành nói theo ngữ cảnh thực tế)',
      'V. LISTENING (Luyện nghe hiểu & trích xuất thông tin)',
      'VI. WRITING (Kỹ năng viết theo thể loại chuẩn học thuật/thực tế)',
      'VII. COMMUNICATION AND CULTURE / CLIL (Giao tiếp hàng ngày & Tích hợp liên môn)',
      'VIII. LOOKING BACK & PROJECT (Củng cố kiến thức & Dự án trải nghiệm)'
    ],
    timeAllocation: '3 tiết/tuần x 35 tuần = 105 tiết/năm học'
  },
  keyStrengths: [
    'Chuẩn hóa quốc tế nhờ sự hợp tác biên soạn và thẩm định của NXB Giáo dục Việt Nam & Pearson.',
    'Bám sát khung 4 chủ điểm lớn gần gũi: Our Lives, Our Society, Our Environment, Our Future.',
    'Tích hợp đầy đủ CLIL (Content and Language Integrated Learning) giúp học sinh mở rộng hiểu biết văn hóa và khoa học tự nhiên - xã hội.',
    'Phương pháp tiếp cận toàn diện 4 kỹ năng (Nghe - Nói - Đọc - Viết) lồng ghép mượt mà với Ngữ âm, Từ vựng, Ngữ pháp.',
    'Dự án học tập (Project) ở cuối mỗi Unit khuyến khích làm việc nhóm, thuyết trình và phát triển tư duy phản biện.'
  ],
  teachingRecommendations: [
    'Giáo viên nên khai thác triệt để phần Getting Started để tạo không khí hứng khởi và kích hoạt kiến thức nền (Warm-up).',
    'Ứng dụng phương pháp dạy học phân hóa, kết hợp bài tập củng cố trong Looking Back và mở rộng trong Project.',
    'Tận dụng các tình huống Everyday English để tăng phản xạ giao tiếp tự nhiên thay vì chỉ học ngữ pháp thụ động.',
    'Kết nối nội dung bài học với bối cảnh địa phương Việt Nam (như Ca trù, Chầu văn, Bảo vệ động vật quý hiếm, Du lịch sinh thái ĐBSCL).'
  ]
};

export const themesData: Theme[] = [
  {
    id: 'our_lives',
    titleVi: 'Cuộc Sống Của Chúng Ta',
    titleEn: 'Our Lives',
    description: 'Tập trung vào đời sống cá nhân, gia đình, lối sống xanh và thế giới âm nhạc nghệ thuật.',
    color: 'emerald',
    units: [1, 2, 3]
  },
  {
    id: 'our_society',
    titleVi: 'Xã Hội Của Chúng Ta',
    titleEn: 'Our Society',
    description: 'Khám phá hoạt động thiện nguyện vì cộng đồng và những sáng chế, công nghệ đột phá.',
    color: 'blue',
    units: [4, 5]
  },
  {
    id: 'our_environment',
    titleVi: 'Môi Trường & Hội Nhập',
    titleEn: 'Our Environment & Global Links',
    description: 'Thúc đẩy bình đẳng giới, hội nhập các tổ chức quốc tế và các phương thức học tập hiện đại.',
    color: 'indigo',
    units: [6, 7, 8]
  },
  {
    id: 'our_future',
    titleVi: 'Tương Lai Của Chúng Ta',
    titleEn: 'Our Future',
    description: 'Hành động bảo vệ môi trường trái đất và phát triển du lịch sinh thái bền vững cho tương lai.',
    color: 'amber',
    units: [9, 10]
  }
];
