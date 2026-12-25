import { BookModule } from '../types/book';

export const HERO_COVER_IMAGE = '/src/assets/images/hero_anatomy_cover_1798096686615.jpg';

export const BOOK_METADATA = {
  title: 'Cẩm nang chuyên sâu về cơ thể người',
  subtitle: 'Khám phá cấu trúc, hoạt động, khả năng tự sửa chữa và giới hạn của con người',
  editionLabel: 'Sách huấn luyện & đào tạo sinh học phổ thông',
  referenceWork: 'The Body: A Guide for Occupants – Bill Bryson (2019)',
  documentType:
    'Biên soạn khoa học phổ thông có chiều sâu; không phải bản dịch, bản tóm tắt theo chương hay bản thay thế tác phẩm gốc.',
  goal:
    'Giúp người đọc hiểu cơ thể từ tế bào đến hệ cơ quan, biết cách diễn giải các hiện tượng sinh học thường ngày và nhận diện giới hạn của kiến thức y học.',
  disclaimer:
    'Đây là tài liệu giáo dục, không thay thế khám, chẩn đoán hoặc điều trị. Đau ngực, khó thở nặng, dấu hiệu đột quỵ, mất ý thức, chảy máu nghiêm trọng hoặc phản ứng dị ứng nặng cần được cấp cứu.',
  epilogue: [
    'Cơ thể người vừa quen thuộc vừa kỳ lạ. Ta sống trong nó mỗi ngày nhưng phần lớn hoạt động của nó diễn ra ngoài ý thức: tế bào sửa chữa DNA, tim điều chỉnh nhịp, thận thay đổi lượng nước tiểu, hệ miễn dịch nhận diện tác nhân lạ và não liên tục dự đoán thế giới.',
    'Hiểu cơ thể không chỉ để ghi nhớ tên các cơ quan. Điều quan trọng hơn là nhìn thấy sự phối hợp giữa cấu trúc, chức năng, môi trường và thời gian. Khi hiểu được những mối liên hệ ấy, ta có nền tảng tốt hơn để đọc thông tin sức khỏe, đặt câu hỏi đúng và chăm sóc bản thân một cách tỉnh táo.',
  ],
};

export const BOOK_MODULES: BookModule[] = [
  {
    id: 'module-1',
    romanNumeral: 'Học phần I',
    title: 'Nền tảng sinh học & hàng rào cơ thể',
    subtitle: 'Chương 1–4',
    description:
      'Xây dựng tư duy hệ thống từ cấp độ nguyên tử, tế bào, năng lượng ATP cho đến da và hệ sinh thái vi sinh vật sống cùng cơ thể.',
    chapterRange: [1, 4],
    imageUrl: '/src/assets/images/module_cells_foundation_1798096687749.jpg',
    imageAlt: 'Minh họa mặt cắt tế bào nhân thực với nhân, ty thể, lưới nội chất và bộ máy Golgi',
    imageCaption: 'Hình I.1 — Cấu trúc cắt lớp tế bào nhân thực, đơn vị sống cơ bản của cơ thể.',
    learningOutcomes: [
      'Giải thích được nguyên lý hằng định nội môi và phản hồi âm.',
      'Phân biệt vai trò của ATP, DNA, biểu hiện gene và apoptosis.',
      'Hiểu đúng chức năng bảo vệ của da và hệ vi sinh vật.',
    ],
  },
  {
    id: 'module-2',
    romanNumeral: 'Học phần II',
    title: 'Điều khiển thần kinh, giác quan & tuần hoàn',
    subtitle: 'Chương 5–8',
    description:
      'Khám phá cách mạng lưới neuron, các giác quan, tim – mạch máu và hormone phối hợp truyền tín hiệu, vận chuyển oxy và duy trì chuyển hóa.',
    chapterRange: [5, 8],
    imageUrl: '/src/assets/images/module_neuro_cardio_1798096687735.jpg',
    imageAlt: 'Minh họa giải phẫu tim và mạng lưới sợi nhánh tế bào thần kinh',
    imageCaption: 'Hình II.1 — Mối liên hệ cấu trúc giữa hệ dẫn truyền thần kinh và hệ tim mạch.',
    learningOutcomes: [
      'Mô tả được cơ chế truyền tin qua synapse và tính mềm dẻo thần kinh.',
      'Trình bày đúng chu trình máu đi qua tim phải, phổi và tim trái.',
      'Hiểu vai trò của chuyển hóa, nội tiết và gan trong cân bằng hóa học.',
    ],
  },
  {
    id: 'module-3',
    romanNumeral: 'Học phần III',
    title: 'Vận động, phòng vệ & duy trì sự sống',
    subtitle: 'Chương 9–14',
    description:
      'Tìm hiểu bộ xương, cơ bắp, thăng bằng, hệ miễn dịch, hô hấp, tiêu hóa và vai trò lọc – điều chỉnh nội môi của thận và gan.',
    chapterRange: [9, 14],
    imageUrl: '/src/assets/images/module_systems_defense_1798096687709.jpg',
    imageAlt: 'Minh họa cây phế quản, phế nang, tế bào miễn dịch và sợi cơ',
    imageCaption: 'Hình III.1 — Hệ hô hấp phân nhánh đến phế nang kết hợp cùng sợi cơ và miễn dịch.',
    learningOutcomes: [
      'Phân biệt miễn dịch bẩm sinh và miễn dịch thích ứng.',
      'Nắm rõ quá trình trao đổi khí tại phế nang và hấp thu tại ruột non.',
      'Hiểu cơ chế lọc, tái hấp thu và bài tiết tại nephron.',
    ],
  },
  {
    id: 'module-4',
    romanNumeral: 'Học phần IV',
    title: 'Nhịp sinh học, bệnh lý & thực hành chăm sóc',
    subtitle: 'Chương 15–20',
    description:
      'Tổng hợp kiến thức về giấc ngủ, phát triển, đau và stress, bản chất ung thư và lão hóa, giới hạn của y học hiện đại và 10 nguyên tắc chăm sóc.',
    chapterRange: [15, 20],
    imageUrl: '/src/assets/images/module_sleep_care_1798096687237.jpg',
    imageAlt: 'Minh họa nhịp sinh học ngày đêm và sự cân bằng sinh học của con người',
    imageCaption: 'Hình IV.1 — Đồng hồ sinh học điều phối chu kỳ ngủ – thức và cân bằng dài hạn.',
    learningOutcomes: [
      'Nhận diện mối liên hệ giữa giấc ngủ, nhịp sinh học, đau và stress.',
      'Hiểu cách đọc kết quả xét nghiệm và bằng chứng y học một cách tỉnh táo.',
      'Áp dụng 10 nguyên tắc sức khỏe cộng đồng có nền tảng vững chắc.',
    ],
  },
];
