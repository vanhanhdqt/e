import { Chapter } from '../types/book';

export const CHAPTERS_PART_1: Chapter[] = [
  {
    number: 1,
    slug: 'co-the-nguoi-he-thong-song',
    moduleId: 'module-1',
    title: 'Cơ thể người: một hệ thống sống thống nhất',
    summary:
      'Vì sao không cơ quan nào hoạt động độc lập, 7 cấp độ tổ chức sinh học và cơ chế hằng định nội môi qua phản hồi âm.',
    readMinutes: 6,
    learningObjectives: [
      'Phân tích được sự phối hợp liên hệ cơ quan khi cơ thể vận động.',
      'Sắp xếp đúng 7 cấp độ tổ chức từ nguyên tử đến toàn bộ cơ thể.',
      'Giải thích hằng định nội môi (homeostasis) và cơ chế phản hồi âm bằng ví dụ cụ thể.',
    ],
    intro: [
      {
        type: 'paragraph',
        text: 'Ta thường nghĩ cơ thể là tập hợp các bộ phận: tim để bơm máu, phổi để thở, dạ dày để tiêu hóa, não để suy nghĩ. Cách nhìn này đúng nhưng chưa đủ. Cơ thể là một mạng lưới liên kết, trong đó thay đổi ở một hệ có thể tác động đến nhiều hệ khác.',
      },
      {
        type: 'paragraph',
        text: 'Ví dụ, khi chạy:',
      },
      {
        type: 'list',
        items: [
          { text: 'Cơ bắp tiêu thụ ATP và cần thêm oxy, glucose.' },
          { text: 'Tim tăng nhịp và cung lượng để đưa máu đến cơ.' },
          { text: 'Phổi tăng thông khí để trao đổi khí.' },
          { text: 'Mạch máu điều chỉnh phân phối máu.' },
          { text: 'Não và hệ thần kinh tự chủ phối hợp vận động, nhịp tim và hô hấp.' },
          { text: 'Tuyến mồ hôi và mạch máu da hỗ trợ thải nhiệt.' },
        ],
      },
      {
        type: 'note',
        label: 'Nguyên lý nền tảng',
        text: 'Không có cơ quan nào làm việc hoàn toàn độc lập.',
      },
    ],
    sections: [
      {
        id: 'sec-1-1',
        heading: '1.1. Các cấp độ tổ chức',
        blocks: [
          {
            type: 'table',
            caption: 'Bảng 1.1 — Các cấp độ tổ chức của cơ thể người',
            headers: ['Cấp độ', 'Ý nghĩa', 'Ví dụ'],
            rows: [
              ['Nguyên tử, phân tử', 'Thành phần hóa học', 'Carbon, nước, protein'],
              ['Bào quan', 'Cấu trúc thực hiện nhiệm vụ trong tế bào', 'Ty thể, nhân'],
              ['Tế bào', 'Đơn vị sống cơ bản', 'Tế bào thần kinh'],
              ['Mô', 'Nhóm tế bào và chất nền phối hợp', 'Mô cơ'],
              ['Cơ quan', 'Nhiều loại mô cùng tạo chức năng', 'Tim'],
              ['Hệ cơ quan', 'Nhiều cơ quan phối hợp', 'Hệ tuần hoàn'],
              ['Cơ thể', 'Toàn bộ hệ thống sống', 'Con người'],
            ],
          },
        ],
      },
      {
        id: 'sec-1-2',
        heading: '1.2. Nội môi và cân bằng động',
        blocks: [
          {
            type: 'paragraph',
            text: 'Cơ thể duy trì môi trường bên trong tương đối ổn định, gọi là hằng định nội môi (homeostasis). Đây không phải trạng thái bất động mà là sự điều chỉnh liên tục.',
          },
          {
            type: 'paragraph',
            text: 'Các biến số quan trọng gồm:',
          },
          {
            type: 'list',
            items: [
              { text: 'Nhiệt độ cơ thể.' },
              { text: 'Nồng độ glucose máu.' },
              { text: 'pH máu.' },
              { text: 'Nồng độ ion và nước.' },
              { text: 'Huyết áp và lượng oxy.' },
              { text: 'Nồng độ carbon dioxide.' },
            ],
          },
          {
            type: 'paragraph',
            text: 'Một ví dụ là điều hòa thân nhiệt: khi nóng, cơ thể tăng tiết mồ hôi và giãn mạch da; khi lạnh, cơ thể co mạch da và có thể run cơ để tạo nhiệt.',
          },
          {
            type: 'paragraph',
            isBoldLead: 'Phản hồi âm',
            text: 'là cơ chế phổ biến: khi một biến số lệch khỏi vùng điều chỉnh, cơ thể tạo phản ứng chống lại độ lệch. Điều hòa đường huyết bằng insulin và glucagon là ví dụ điển hình.',
          },
          {
            type: 'diagram',
            diagramId: 'homeostasis',
            caption: 'Sơ đồ tương tác 1.1 — Cơ chế phản hồi âm duy trì thân nhiệt và glucose máu.',
          },
        ],
      },
    ],
    trainingCase: {
      title: 'Tình huống đào tạo: Phân tích một người đang chạy bộ giữa trưa nắng',
      scenario:
        'Một học viên chạy bộ 30 phút dưới trời nóng ẩm. Chỉ sau 10 phút, nhịp tim và nhịp thở tăng nhanh, mặt đỏ hơn và mồ hôi ra nhiều.',
      prompt:
        'Thay vì chỉ nhìn nhận đây là “tim đập nhanh” hay “nóng người”, hãy giải thích tối thiểu 3 hệ cơ quan đang phối hợp với nhau như thế nào.',
      guidance:
        'Hệ cơ xương tiêu thụ ATP và sinh nhiệt làm tăng nhu cầu oxy. Hệ tuần hoàn tăng cung lượng tim và giãn mạch da để vừa cấp máu cho cơ vừa tỏa nhiệt. Hệ hô hấp tăng thông khí thải CO₂. Hệ thần kinh tự chủ điều phối toàn bộ phản hồi âm này để giữ thân nhiệt và pH máu trong vùng an toàn.',
    },
    quickCheck: {
      question: 'Vì sao hằng định nội môi được gọi là “cân bằng động” chứ không phải trạng thái bất động?',
      answer:
        'Vì môi trường bên ngoài và nhu cầu bên trong luôn biến đổi, nên cơ thể phải liên tục đo lường và phát tín hiệu điều chỉnh ngược lại độ lệch để giữ các biến số sinh học trong vùng phù hợp.',
    },
    keyTakeaway:
      'Muốn hiểu đúng sức khỏe, luôn đặt một triệu chứng hay một chỉ số vào bức tranh mạng lưới các hệ cơ quan đang tương tác.',
  },
  {
    number: 2,
    slug: 'tu-nguyen-tu-den-te-bao',
    moduleId: 'module-1',
    title: 'Từ nguyên tử đến tế bào',
    summary:
      'Thành phần hóa học của cơ thể, cấu trúc bào quan, vai trò đồng tiền năng lượng ATP, biểu hiện gene và apoptosis.',
    readMinutes: 7,
    learningObjectives: [
      'Liệt kê 5 nhóm thành phần hóa học thiết yếu cấu tạo cơ thể.',
      'Nhận diện chức năng chính của màng tế bào, nhân, ty thể, ribosome, lưới nội chất, Golgi và lysosome.',
      'Giải thích vì sao cùng một bộ DNA nhưng các tế bào lại có chức năng khác biệt.',
    ],
    intro: [
      {
        type: 'paragraph',
        text: 'Từ những nguyên tử vô tri như carbon, hydro, oxy hay nitơ, cơ thể tổ chức thành những phân tử phức tạp và đơn vị sống cơ bản nhất là tế bào. Mọi hoạt động sinh lý của chúng ta đều bắt nguồn từ các phản ứng hóa học và sự điều phối bên trong hàng nghìn tỷ tế bào chuyên hóa.',
      },
    ],
    sections: [
      {
        id: 'sec-2-1',
        heading: '2.1. Cơ thể được tạo nên từ những gì?',
        blocks: [
          {
            type: 'paragraph',
            text: 'Cơ thể chứa nhiều nước và các hợp chất hữu cơ như protein, lipid, carbohydrate và acid nucleic. Tỷ lệ thành phần thay đổi theo tuổi, giới tính sinh học, thành phần cơ thể và tình trạng sức khỏe; không nên coi một tỷ lệ duy nhất là đúng cho tất cả mọi người.',
          },
          {
            type: 'list',
            items: [
              { lead: 'Nước', text: 'dung môi cho phản ứng sinh hóa, vận chuyển chất và điều hòa nhiệt.' },
              { lead: 'Protein', text: 'enzyme, cấu trúc, vận chuyển, miễn dịch và tín hiệu.' },
              { lead: 'Lipid', text: 'màng tế bào, dự trữ năng lượng, hormone và cách nhiệt.' },
              { lead: 'Carbohydrate', text: 'nguồn năng lượng và thành phần của một số cấu trúc tế bào.' },
              { lead: 'DNA và RNA', text: 'lưu trữ, truyền đạt và sử dụng thông tin di truyền.' },
            ],
          },
        ],
      },
      {
        id: 'sec-2-2',
        heading: '2.2. Tế bào – đơn vị cơ bản của sự sống',
        blocks: [
          {
            type: 'paragraph',
            text: 'Mỗi tế bào có màng bao bọc, hệ thống chuyển hóa và cơ chế trao đổi thông tin. Những loại tế bào khác nhau được chuyên hóa cho các nhiệm vụ khác nhau.',
          },
          {
            type: 'paragraph',
            text: 'Một số cấu trúc quan trọng:',
          },
          {
            type: 'list',
            items: [
              { lead: 'Màng tế bào', text: 'kiểm soát trao đổi chất và tiếp nhận tín hiệu.' },
              { lead: 'Nhân', text: 'chứa phần lớn DNA của tế bào.' },
              { lead: 'Ty thể', text: 'tham gia tạo ATP thông qua chuyển hóa năng lượng.' },
              { lead: 'Ribosome', text: 'tổng hợp protein.' },
              { lead: 'Lưới nội chất và bộ máy Golgi', text: 'tổng hợp, xử lý và vận chuyển nhiều phân tử.' },
              { lead: 'Lysosome', text: 'phân giải và tái chế vật chất trong tế bào.' },
            ],
          },
        ],
      },
      {
        id: 'sec-2-3',
        heading: '2.3. ATP – đồng tiền năng lượng',
        blocks: [
          {
            type: 'paragraph',
            text: 'ATP (adenosine triphosphate) là phân tử trung gian cung cấp năng lượng trực tiếp cho nhiều hoạt động: co cơ, vận chuyển chủ động qua màng, tổng hợp phân tử và dẫn truyền tín hiệu.',
          },
          {
            type: 'paragraph',
            text: 'Thức ăn không biến thành năng lượng cơ học một cách trực tiếp. Cơ thể phải tiêu hóa, hấp thu, chuyển hóa và điều phối năng lượng qua các con đường sinh hóa.',
          },
        ],
      },
      {
        id: 'sec-2-4',
        heading: '2.4. DNA, gene và biểu hiện gene',
        blocks: [
          {
            type: 'paragraph',
            text: 'DNA chứa thông tin di truyền. Gene là những đoạn DNA có chức năng tạo sản phẩm RNA hoặc protein. Tuy nhiên, gene không phải bản thiết kế cứng nhắc quyết định toàn bộ số phận một người.',
          },
          {
            type: 'paragraph',
            text: 'Biểu hiện gene chịu ảnh hưởng của:',
          },
          {
            type: 'list',
            items: [
              { text: 'Loại tế bào và giai đoạn phát triển.' },
              { text: 'Tín hiệu hormone và môi trường tế bào.' },
              { text: 'Dinh dưỡng, stress và một số yếu tố môi trường.' },
              { text: 'Các cơ chế điều hòa biểu sinh.' },
            ],
          },
          {
            type: 'note',
            label: 'Điểm mấu chốt',
            text: 'Hai tế bào có thể mang gần như cùng bộ gene nhưng hoạt động rất khác nhau vì chúng bật/tắt những nhóm gene khác nhau.',
          },
        ],
      },
      {
        id: 'sec-2-5',
        heading: '2.5. Phân chia tế bào và chết tế bào có kiểm soát',
        blocks: [
          {
            type: 'paragraph',
            text: 'Tế bào cần được thay mới ở nhiều mô. Quá trình phân chia phải được kiểm soát chặt chẽ. Cơ thể cũng loại bỏ một số tế bào bằng apoptosis – chết tế bào theo chương trình. Khi kiểm soát phân chia và sửa chữa DNA bị rối loạn, nguy cơ hình thành ung thư có thể tăng.',
          },
        ],
      },
    ],
    trainingCase: {
      title: 'Tình huống đào tạo: Giải mã quan niệm “gene quyết định tất cả”',
      scenario:
        'Một người đọc kết quả xét nghiệm di truyền và lo lắng rằng bản thân “chắc chắn sẽ mắc bệnh” vì mang một biến thể liên quan.',
      prompt:
        'Dựa trên kiến thức về biểu hiện gene (mục 2.4), hãy giải thích ngắn gọn và khoa học để người học hiểu đúng.',
      guidance:
        'DNA cung cấp tiềm năng và xác suất chứ không phải kịch bản bất biến. Biểu hiện gene còn phụ thuộc vào tín hiệu nội môi, dinh dưỡng, vận động, stress và môi trường sống (điều hòa biểu sinh).',
    },
    quickCheck: {
      question: 'Mối quan hệ giữa thức ăn, ty thể và phân tử ATP là gì?',
      answer:
        'Thức ăn được tiêu hóa và hấp thu thành nguyên liệu hóa học; ty thể tham gia các con đường chuyển hóa năng lượng từ nguyên liệu đó để tạo ATP — dạng năng lượng trung gian tế bào có thể dùng trực tiếp.',
    },
    keyTakeaway:
      'Tế bào vừa là đơn vị cấu trúc vừa là nhà máy hóa học tự điều chỉnh; sống khỏe gắn liền với việc bảo vệ khả năng tạo ATP và sửa chữa DNA của tế bào.',
  },
  {
    number: 3,
    slug: 'da-toc-hang-rao-bao-ve',
    moduleId: 'module-1',
    title: 'Da, tóc và hàng rào bảo vệ',
    summary:
      'Ba lớp cấu trúc của da, cơ chế làm mát qua mồ hôi và sự thật về “thải độc qua da”, cùng yếu tố ảnh hưởng lão hóa da.',
    readMinutes: 5,
    learningObjectives: [
      'Phân biệt biểu bì, trung bì và mô dưới da.',
      'Giải thích cơ chế bay hơi của mồ hôi và vì sao độ ẩm cao gây nóng bức.',
      'Nhận diện đúng vai trò bảo vệ và phòng chống tổn thương tia UV đối với da.',
    ],
    intro: [
      {
        type: 'paragraph',
        text: 'Da là cơ quan lớn, tạo ranh giới giữa cơ thể và môi trường.',
      },
    ],
    sections: [
      {
        id: 'sec-3-1',
        heading: '3.1. Các lớp chính',
        blocks: [
          {
            type: 'list',
            items: [
              { lead: 'Biểu bì', text: 'lớp ngoài, có tế bào sừng và hàng rào bảo vệ.' },
              { lead: 'Trung bì', text: 'chứa collagen, elastin, mạch máu, thần kinh, nang lông và tuyến.' },
              { lead: 'Mô dưới da', text: 'giàu mô mỡ và mô liên kết, góp phần cách nhiệt, dự trữ năng lượng và giảm chấn động.' },
            ],
          },
          {
            type: 'paragraph',
            text: 'Da có nhiều chức năng: ngăn mất nước, hạn chế tác nhân xâm nhập, cảm nhận nhiệt và đau, điều hòa nhiệt, tham gia tổng hợp vitamin D khi có tia UV phù hợp.',
          },
        ],
      },
      {
        id: 'sec-3-2',
        heading: '3.2. Mồ hôi và điều hòa nhiệt',
        blocks: [
          {
            type: 'paragraph',
            text: 'Mồ hôi làm mát cơ thể chủ yếu nhờ bay hơi. Độ ẩm cao khiến mồ hôi bay hơi kém, vì vậy cảm giác nóng bức có thể tăng dù nhiệt độ không đổi.',
          },
          {
            type: 'note',
            label: 'Đính chính hiểu lầm phổ biến',
            text: 'Mồ hôi không phải phương pháp “thải độc” chính. Gan và thận mới là các cơ quan chủ chốt trong chuyển hóa, xử lý và đào thải nhiều chất.',
          },
        ],
      },
      {
        id: 'sec-3-3',
        heading: '3.3. Tóc, móng và lão hóa da',
        blocks: [
          {
            type: 'paragraph',
            text: 'Tóc và móng hình thành từ tế bào biểu mô chuyên hóa, giàu keratin. Lão hóa da chịu tác động của tuổi, di truyền, ánh nắng, hút thuốc, môi trường và nhiều yếu tố khác. Chống nắng giúp giảm tổn thương do tia cực tím, nhưng không thể đảo ngược hoàn toàn mọi thay đổi sinh học.',
          },
        ],
      },
    ],
    trainingCase: {
      title: 'Tình huống đào tạo: Hiểu đúng về xông hơi “thải độc”',
      scenario:
        'Trong một buổi tập huấn sức khỏe cộng đồng, có người hỏi liệu việc xông hơi ra thật nhiều mồ hôi có giúp thay thế gan thận để thải độc cơ thể hay không.',
      prompt: 'Bạn sẽ trả lời như thế nào dựa trên kiến thức sinh lý học ở mục 3.2?',
      guidance:
        'Khẳng định rõ nhiệm vụ chính của mồ hôi là điều hòa thân nhiệt qua bay hơi. Gan mới là trung tâm chuyển hóa hóa chất và thận là cơ quan lọc – bài tiết chất hòa tan trong nước; xông hơi quá lâu còn có nguy cơ mất nước và điện giải.',
    },
    quickCheck: {
      question: 'Tại sao cùng ở 34°C nhưng ngày trời ẩm ướt lại thấy oi bức hơn ngày trời khô ráo?',
      answer:
        'Vì mồ hôi làm mát cơ thể chủ yếu nhờ sự bay hơi. Khi không khí đã bão hòa hơi ẩm, mồ hôi bay hơi chậm hơn nhiều nên khả năng thải nhiệt giảm sút.',
    },
    keyTakeaway:
      'Da là tấm khiên sinh học sống động giúp giữ nước, cảm nhận thế giới và tỏa nhiệt — chăm sóc da thực tế bắt đầu từ bảo vệ trước tia UV và giữ nguyên hàng rào tự nhiên.',
  },
  {
    number: 4,
    slug: 'he-vi-sinh-vat',
    moduleId: 'module-1',
    title: 'Hệ vi sinh vật: chúng ta không sống một mình',
    summary:
      'Phân biệt microbiota và microbiome, các lợi ích thiết thực của vi sinh vật đường ruột và nguyên tắc dùng kháng sinh có trách nhiệm.',
    readMinutes: 5,
    learningObjectives: [
      'Phân biệt chính xác khái niệm microbiota và microbiome.',
      'Nêu 4 cơ chế hỗ trợ của vi sinh vật đường ruột đối với cơ thể.',
      'Trình bày nguyên tắc an toàn khi sử dụng kháng sinh để bảo vệ hệ sinh thái vi sinh.',
    ],
    intro: [
      {
        type: 'paragraph',
        text: 'Cơ thể người là môi trường sống của nhiều vi sinh vật, đặc biệt tại ruột, da và khoang miệng. Tập hợp gene của cộng đồng vi sinh vật được gọi là hệ gene vi sinh vật (microbiome); còn cộng đồng sinh vật được gọi là microbiota.',
      },
    ],
    sections: [
      {
        id: 'sec-4-1',
        heading: '4.1. Vi sinh vật có ích như thế nào?',
        blocks: [
          {
            type: 'paragraph',
            text: 'Một số vi sinh vật đường ruột có thể:',
          },
          {
            type: 'list',
            items: [
              { text: 'Lên men chất xơ mà enzyme người không tiêu hóa được.' },
              { text: 'Tạo các acid béo chuỗi ngắn.' },
              { text: 'Tương tác với hệ miễn dịch.' },
              { text: 'Cạnh tranh vị trí và nguồn dinh dưỡng với một số mầm bệnh.' },
            ],
          },
          {
            type: 'paragraph',
            text: 'Tuy nhiên, không phải mọi vi khuẩn đều có lợi và không có một “hệ vi sinh hoàn hảo” giống nhau cho tất cả mọi người.',
          },
        ],
      },
      {
        id: 'sec-4-2',
        heading: '4.2. Kháng sinh và hệ vi sinh',
        blocks: [
          {
            type: 'paragraph',
            text: 'Kháng sinh cần thiết để điều trị nhiễm khuẩn phù hợp, nhưng có thể ảnh hưởng cả vi khuẩn gây bệnh lẫn một phần vi khuẩn có lợi. Không nên tự dùng kháng sinh, dùng lại đơn cũ hoặc ngừng thuốc tùy tiện.',
          },
          {
            type: 'note',
            label: 'Điểm cần nhớ',
            text: 'Hệ vi sinh là một hệ sinh thái biến động; chế độ ăn, thuốc, tuổi và môi trường đều có thể ảnh hưởng đến nó.',
          },
        ],
      },
    ],
    trainingCase: {
      title: 'Tình huống đào tạo: Khi nào không nên tự uống lại đơn kháng sinh cũ?',
      scenario:
        'Một người bị đau họng và sốt nhẹ, định lấy vài viên kháng sinh còn dư từ đợt bệnh trước để uống cho nhanh khỏi.',
      prompt: 'Nêu hai rủi ro lớn dựa trên hiểu biết về hệ vi sinh và kháng sinh.',
      guidance:
        'Thứ nhất, chưa chắc nguyên nhân là vi khuẩn (có thể là virus nên kháng sinh không có tác dụng). Thứ hai, dùng thuốc sai chỉ định/không đủ liều làm xáo trộn vi khuẩn có lợi đường ruột và thúc đẩy vi khuẩn kháng thuốc.',
    },
    quickCheck: {
      question: 'Microbiota và microbiome khác nhau ở điểm nào?',
      answer:
        'Microbiota chỉ cộng đồng các vi sinh vật sống trên/trong cơ thể; microbiome chỉ tập hợp toàn bộ gene của cộng đồng vi sinh vật đó.',
    },
    keyTakeaway:
      'Nuôi dưỡng hệ vi sinh không phải đi tìm một “viên lợi khuẩn thần kỳ”, mà là duy trì chế độ ăn giàu chất xơ đa dạng và sử dụng thuốc có trách nhiệm.',
  },
  {
    number: 5,
    slug: 'nao-bo-he-than-kinh',
    moduleId: 'module-2',
    title: 'Não bộ và hệ thần kinh',
    summary:
      'Cấu tạo neuron và truyền tin qua synapse, các vùng chức năng chính của não, tính mềm dẻo thần kinh và bản chất tái dựng của trí nhớ.',
    readMinutes: 7,
    learningObjectives: [
      'Mô tả cấu tạo neuron điển hình và hai cơ chế truyền tín hiệu tại synapse.',
      'Phân biệt chức năng khái quát của đại não, tiểu não, thân não và vùng dưới đồi.',
      'Hiểu đúng khái niệm neuroplasticity và cơ chế tái dựng thông tin của trí nhớ.',
    ],
    intro: [
      {
        type: 'paragraph',
        text: 'Não là trung tâm xử lý thông tin, phối hợp hành vi, vận động, cảm xúc, trí nhớ và nhiều chức năng tự động. Nhưng não không hoạt động một mình: tủy sống, dây thần kinh ngoại biên, giác quan, hormone và hệ miễn dịch đều tham gia.',
      },
    ],
    sections: [
      {
        id: 'sec-5-1',
        heading: '5.1. Neuron và synapse',
        blocks: [
          {
            type: 'paragraph',
            text: 'Neuron là tế bào có khả năng tiếp nhận và truyền tín hiệu. Một neuron điển hình có:',
          },
          {
            type: 'list',
            items: [
              { text: 'Thân tế bào.' },
              { text: 'Sợi nhánh nhận tín hiệu.' },
              { text: 'Sợi trục truyền tín hiệu.' },
              { text: 'Đầu tận cùng tạo kết nối với tế bào khác.' },
            ],
          },
          {
            type: 'paragraph',
            text: 'Tại synapse, tín hiệu có thể được truyền bằng chất dẫn truyền thần kinh hoặc cơ chế điện trực tiếp ở một số loại synapse.',
          },
        ],
      },
      {
        id: 'sec-5-2',
        heading: '5.2. Các vùng chức năng lớn',
        blocks: [
          {
            type: 'list',
            items: [
              { lead: 'Đại não', text: 'nhận thức, ngôn ngữ, trí nhớ, cảm giác và vận động có ý thức.' },
              { lead: 'Tiểu não', text: 'phối hợp vận động, học vận động và điều chỉnh thăng bằng.' },
              { lead: 'Thân não', text: 'nhiều chức năng sống thiết yếu như điều hòa hô hấp, nhịp tim và trạng thái thức tỉnh.' },
              { lead: 'Vùng dưới đồi', text: 'điều hòa nhiệt, đói, khát, nhịp sinh học và kết nối thần kinh – nội tiết.' },
            ],
          },
          {
            type: 'note',
            label: 'Lưu ý mô hình hóa',
            text: 'Không nên hiểu mỗi vùng não chỉ làm đúng một việc. Nhiều chức năng phức tạp là kết quả của mạng lưới phân tán.',
          },
        ],
      },
      {
        id: 'sec-5-3',
        heading: '5.3. Tính mềm dẻo thần kinh',
        blocks: [
          {
            type: 'paragraph',
            isBoldLead: 'Neuroplasticity',
            text: 'là khả năng hệ thần kinh thay đổi kết nối và cách hoạt động theo trải nghiệm, học tập, luyện tập hoặc sau tổn thương. Khả năng này không có nghĩa não có thể phục hồi mọi tổn thương, nhưng giải thích vì sao thực hành lặp lại và phục hồi chức năng có thể cải thiện một số kỹ năng.',
          },
        ],
      },
      {
        id: 'sec-5-4',
        heading: '5.4. Trí nhớ',
        blocks: [
          {
            type: 'paragraph',
            text: 'Có thể phân biệt khái quát:',
          },
          {
            type: 'list',
            items: [
              { lead: 'Trí nhớ làm việc', text: 'giữ và thao tác thông tin trong thời gian ngắn.' },
              { lead: 'Trí nhớ dài hạn', text: 'lưu giữ thông tin lâu hơn.' },
              { lead: 'Trí nhớ khai báo', text: 'sự kiện và kiến thức có thể diễn đạt.' },
              { lead: 'Trí nhớ kỹ năng', text: 'các kỹ năng vận động hoặc thói quen.' },
            ],
          },
          {
            type: 'paragraph',
            text: 'Trí nhớ không giống một tệp video được lưu nguyên vẹn. Khi nhớ lại, não tái dựng thông tin và có thể chịu ảnh hưởng của bối cảnh, cảm xúc và những lần nhớ trước.',
          },
        ],
      },
    ],
    trainingCase: {
      title: 'Tình huống đào tạo: Ứng dụng tính mềm dẻo thần kinh vào học tập',
      scenario:
        'Hai học viên cùng học một kỹ năng chuyên môn mới: người A đọc lướt một lần thật dài; người B chia nhỏ buổi tập, tự kiểm tra lại nhiều lần qua nhiều ngày.',
      prompt: 'Tại sao cách học của người B củng cố kết nối thần kinh tốt hơn?',
      guidance:
        'Neuroplasticity xảy ra mạnh mẽ qua việc thực hành lặp lại và truy xuất chủ động. Việc nhớ lại giúp tái cấu trúc và gia cố mạng lưới synapse thay vì chỉ nạp thông tin thụ động.',
    },
    quickCheck: {
      question: 'Vì sao trí nhớ của con người không giống một đoạn video lưu cố định trên ổ cứng?',
      answer:
        'Vì mỗi lần nhớ lại, não bộ tái dựng ký ức từ nhiều mảnh thông tin khác nhau và có thể chịu tác động bởi bối cảnh hiện tại, cảm xúc cũng như những lần gợi nhớ trước đó.',
    },
    keyTakeaway:
      'Bộ não hoạt động như mạng lưới phân tán có khả năng thích nghi suốt đời, nhưng cũng có giới hạn rõ rệt trong việc tái tạo và độ chính xác của ký ức.',
  },
  {
    number: 6,
    slug: 'cac-giac-quan-va-vung-dau-co',
    moduleId: 'module-2',
    title: 'Các giác quan và vùng đầu – cổ',
    summary:
      'Cơ chế chuyển đổi tín hiệu ở mắt, tai, mũi, lưỡi và sự phối hợp an toàn khi nhai và nuốt.',
    readMinutes: 5,
    learningObjectives: [
      'Giải thích vì sao nhìn không đơn thuần là hoạt động giống máy ảnh.',
      'Mô tả đường truyền âm thanh đến tế bào lông trong ốc tai và nguy cơ mất thính lực.',
      'Hiểu sự phối hợp giữa vị giác, khứu giác và cảm giác miệng tạo nên hương vị.',
    ],
    intro: [
      {
        type: 'paragraph',
        text: 'Các giác quan chuyển năng lượng vật lý và hóa học từ thế giới bên ngoài thành xung thần kinh để não bộ diễn giải thành trải nghiệm sống động.',
      },
    ],
    sections: [
      {
        id: 'sec-6-1',
        heading: '6.1. Thị giác',
        blocks: [
          {
            type: 'paragraph',
            text: 'Ánh sáng đi qua giác mạc và thủy tinh thể, được hội tụ lên võng mạc. Tế bào cảm thụ ánh sáng chuyển tín hiệu thành xung thần kinh, truyền qua dây thần kinh thị giác đến các vùng xử lý thị giác của não.',
          },
          {
            type: 'paragraph',
            text: 'Mắt không đơn giản là một chiếc máy ảnh. Não diễn giải tín hiệu, kết hợp với trí nhớ và sự chú ý để tạo trải nghiệm nhìn.',
          },
        ],
      },
      {
        id: 'sec-6-2',
        heading: '6.2. Thính giác',
        blocks: [
          {
            type: 'paragraph',
            text: 'Sóng âm làm rung màng nhĩ, truyền qua chuỗi xương con ở tai giữa đến ốc tai. Tế bào lông trong ốc tai chuyển rung động thành tín hiệu thần kinh. Tổn thương tế bào lông do tiếng ồn lớn có thể gây mất thính lực và thường khó hồi phục.',
          },
        ],
      },
      {
        id: 'sec-6-3',
        heading: '6.3. Khứu giác và vị giác',
        blocks: [
          {
            type: 'paragraph',
            text: 'Khứu giác nhận diện phân tử bay hơi; vị giác nhận biết các nhóm vị cơ bản. Hương vị thực phẩm là kết quả phối hợp của vị giác, khứu giác, nhiệt độ, kết cấu và cảm giác trong miệng.',
          },
        ],
      },
      {
        id: 'sec-6-4',
        heading: '6.4. Miệng, răng và họng',
        blocks: [
          {
            type: 'paragraph',
            text: 'Răng nghiền thức ăn; nước bọt làm ẩm và bắt đầu tiêu hóa một số thành phần. Lưỡi hỗ trợ nếm, tạo viên thức ăn và nuốt. Khi nuốt, các cơ chế phối hợp giúp thức ăn đi vào thực quản thay vì đường thở.',
          },
        ],
      },
    ],
    trainingCase: {
      title: 'Tình huống đào tạo: Tại sao bị nghẹt mũi lại thấy thức ăn “nhạt vị”?',
      scenario:
        'Khi bị cảm cúm kèm nghẹt mũi, nhiều người than phiền thức ăn mất hẳn vị ngon dù lưỡi vẫn không đau.',
      prompt: 'Giải thích hiện tượng này dựa trên mục 6.3.',
      guidance:
        'Phần lớn “hương vị” phong phú đến từ khứu giác nhận diện các phân tử bay hơi đi từ khoang miệng lên mũi. Khi mũi bị nghẹt, đường dẫn hơi bị cản trở nên não chỉ còn nhận tín hiệu vị cơ bản từ lưỡi.',
    },
    quickCheck: {
      question: 'Tại sao tiếp xúc thường xuyên với tiếng ồn lớn lại đặc biệt nguy hiểm cho thính giác?',
      answer:
        'Vì tiếng ồn cường độ cao có thể làm tổn thương tế bào lông trong ốc tai — những tế bào chuyển rung động thành xung thần kinh và thường rất khó hồi phục.',
    },
    keyTakeaway:
      'Giác quan thu nhận dữ liệu thô, nhưng chính não bộ mới tạo ra trải nghiệm nhìn, nghe và nếm — đồng thời bảo vệ tế bào lông tai là việc phòng ngừa không thể làm lại sau khi đã hỏng.',
  },
  {
    number: 7,
    slug: 'tim-mau-va-he-tuan-hoan',
    moduleId: 'module-2',
    title: 'Tim, máu và hệ tuần hoàn',
    summary:
      'Cấu tạo máy bơm cơ – điện học của tim, 4 bước tuần hoàn qua phổi và cơ thể, hệ mạch máu, thành phần máu và cách hiểu đúng huyết áp.',
    readMinutes: 7,
    learningObjectives: [
      'Trình bày chính xác 4 bước chu trình máu đi qua tim phải, phổi, tim trái và các mô.',
      'Phân biệt chức năng của động mạch, tiểu động mạch, mao mạch và tĩnh mạch.',
      'Hiểu ý nghĩa của các thành phần máu và nguyên tắc đo, diễn giải huyết áp.',
    ],
    intro: [
      {
        type: 'paragraph',
        text: 'Hệ tuần hoàn là mạng lưới vận chuyển khép kín cung cấp oxy, dưỡng chất, hormone đến mọi mô và mang chất thải cùng CO₂ rời đi.',
      },
    ],
    sections: [
      {
        id: 'sec-7-1',
        heading: '7.1. Tim là một máy bơm cơ học – điện học',
        blocks: [
          {
            type: 'paragraph',
            text: 'Tim có bốn buồng: hai tâm nhĩ và hai tâm thất. Van tim giúp dòng máu đi theo hướng phù hợp. Hệ dẫn truyền điện tạo và lan truyền tín hiệu để cơ tim co bóp có nhịp.',
          },
          {
            type: 'paragraph',
            text: 'Chu trình khái quát:',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              { text: 'Máu từ cơ thể trở về tim phải.' },
              { text: 'Tim phải bơm máu đến phổi để trao đổi khí.' },
              { text: 'Máu giàu oxy trở về tim trái.' },
              { text: 'Tim trái bơm máu đến các mô.' },
            ],
          },
          {
            type: 'diagram',
            diagramId: 'circulation',
            caption: 'Sơ đồ tương tác 7.1 — Mô phỏng 4 giai đoạn chu trình máu qua tim và phổi.',
          },
        ],
      },
      {
        id: 'sec-7-2',
        heading: '7.2. Mạch máu',
        blocks: [
          {
            type: 'list',
            items: [
              { lead: 'Động mạch', text: 'đưa máu rời tim.' },
              { lead: 'Tiểu động mạch', text: 'điều chỉnh sức cản và phân phối dòng máu.' },
              { lead: 'Mao mạch', text: 'nơi trao đổi khí, chất dinh dưỡng và chất thải với mô.' },
              { lead: 'Tĩnh mạch', text: 'đưa máu trở về tim; nhiều tĩnh mạch có van hỗ trợ chống chảy ngược.' },
            ],
          },
        ],
      },
      {
        id: 'sec-7-3',
        heading: '7.3. Máu gồm những gì?',
        blocks: [
          {
            type: 'list',
            items: [
              { lead: 'Hồng cầu', text: 'vận chuyển phần lớn oxy nhờ hemoglobin.' },
              { lead: 'Bạch cầu', text: 'tham gia miễn dịch.' },
              { lead: 'Tiểu cầu', text: 'tham gia cầm máu.' },
              { lead: 'Huyết tương', text: 'phần dịch mang protein, chất dinh dưỡng, hormone, điện giải và chất thải.' },
            ],
          },
        ],
      },
      {
        id: 'sec-7-4',
        heading: '7.4. Huyết áp',
        blocks: [
          {
            type: 'paragraph',
            text: 'Huyết áp phản ánh áp lực của máu lên thành động mạch. Nó thay đổi theo thời điểm, tư thế, hoạt động, stress và kỹ thuật đo. Tăng huyết áp kéo dài làm tăng nguy cơ bệnh tim mạch, đột quỵ và tổn thương thận.',
          },
          {
            type: 'note',
            label: 'Nguyên tắc đánh giá lâm sàng',
            text: 'Một lần đo cao chưa đủ để tự kết luận bệnh. Cần đo đúng kỹ thuật, lặp lại theo hướng dẫn và đánh giá trong bối cảnh lâm sàng.',
          },
        ],
      },
    ],
    trainingCase: {
      title: 'Tình huống đào tạo: Một lần đo huyết áp cao ngay sau khi leo cầu thang',
      scenario:
        'Một nhân viên vội chạy lên 3 tầng cầu thang rồi ngồi vào ghế đo huyết áp ngay, thấy chỉ số cao hơn bình thường và hoảng sợ nghĩ mình mắc bệnh tăng huyết áp.',
      prompt: 'Áp dụng mục 7.4 để giải thích và hướng dẫn bước tiếp theo hợp lý.',
      guidance:
        'Hoạt động gắng sức, tâm lý hồi hộp, tư thế ngồi hoặc kỹ thuật đo đều làm huyết áp dao động tức thời. Cần nghỉ ngơi yên tĩnh đúng kỹ thuật, đo lặp lại ở nhiều thời điểm khác nhau và tham khảo nhân viên y tế để đánh giá toàn diện.',
    },
    quickCheck: {
      question: 'Vì sao mao mạch là nơi phù hợp nhất để trao đổi khí và chất dinh dưỡng?',
      answer:
        'Vì mao mạch có thành rất mỏng, diện tích bề mặt trao đổi rất lớn và mạng lưới phân bố rộng rãi sát từng mô trong cơ thể.',
    },
    keyTakeaway:
      'Tim bơm máu đi theo vòng khép kín một chiều nhờ hệ van và xung điện; huyết áp là chỉ số động thay đổi liên tục nên luôn cần đo đúng kỹ thuật và theo dõi lặp lại.',
  },
  {
    number: 8,
    slug: 'hoa-hoc-cua-su-song',
    moduleId: 'module-2',
    title: 'Hóa học của sự sống: nước, hormone và chuyển hóa',
    summary:
      'Hai chiều dị hóa – đồng hóa của chuyển hóa, mạng lưới phản hồi hormone và vai trò xử lý hóa học trung tâm của gan.',
    readMinutes: 6,
    learningObjectives: [
      'Phân biệt dị hóa (catabolism) và đồng hóa (anabolism).',
      'Kể tên và nêu chức năng khái quát của insulin, glucagon, hormone tuyến giáp, cortisol và adrenaline.',
      'Giải thích các chức năng thiết yếu và giới hạn phục hồi của gan.',
    ],
    intro: [
      {
        type: 'paragraph',
        text: 'Bên dưới các nhịp đập cơ học là một dàn hợp xướng hóa học chính xác do nước, enzyme, mạng lưới hormone và gan điều phối.',
      },
    ],
    sections: [
      {
        id: 'sec-8-1',
        heading: '8.1. Chuyển hóa',
        blocks: [
          {
            type: 'paragraph',
            text: 'Chuyển hóa gồm toàn bộ phản ứng hóa học giúp cơ thể duy trì sự sống:',
          },
          {
            type: 'list',
            items: [
              { lead: 'Dị hóa', text: 'phân giải phân tử để giải phóng năng lượng hoặc nguyên liệu.' },
              { lead: 'Đồng hóa', text: 'sử dụng năng lượng và nguyên liệu để tổng hợp cấu trúc mới.' },
            ],
          },
          {
            type: 'paragraph',
            text: 'Năng lượng tiêu hao gồm chuyển hóa lúc nghỉ, hoạt động thể lực, hoạt động sinh nhiệt liên quan thức ăn và các hoạt động thường ngày.',
          },
        ],
      },
      {
        id: 'sec-8-2',
        heading: '8.2. Hormone và hệ nội tiết',
        blocks: [
          {
            type: 'paragraph',
            text: 'Hormone là chất truyền tin hóa học được tiết vào máu hoặc dịch mô để tác động lên tế bào đích.',
          },
          {
            type: 'paragraph',
            text: 'Ví dụ:',
          },
          {
            type: 'list',
            items: [
              { lead: 'Insulin', text: 'giúp điều hòa glucose máu.' },
              { lead: 'Glucagon', text: 'góp phần tăng glucose máu khi cần.' },
              { lead: 'Hormone tuyến giáp', text: 'ảnh hưởng đến chuyển hóa và phát triển.' },
              { lead: 'Cortisol', text: 'tham gia đáp ứng stress và điều hòa nhiều chức năng.' },
              { lead: 'Adrenaline', text: 'hỗ trợ phản ứng nhanh khi cơ thể cần huy động nguồn lực.' },
            ],
          },
          {
            type: 'note',
            label: 'Đọc chỉ số thận trọng',
            text: 'Hormone hoạt động theo mạng lưới phản hồi; một chỉ số hormone đơn lẻ không phải lúc nào cũng đủ để giải thích tình trạng sức khỏe.',
          },
        ],
      },
      {
        id: 'sec-8-3',
        heading: '8.3. Gan – trung tâm xử lý hóa học',
        blocks: [
          {
            type: 'paragraph',
            text: 'Gan tham gia chuyển hóa carbohydrate, lipid và protein; tổng hợp nhiều protein huyết tương; tạo mật; dự trữ một số vitamin và khoáng chất; biến đổi thuốc và nhiều chất khác. Gan có khả năng tái tạo đáng kể, nhưng điều đó không có nghĩa gan miễn nhiễm với tổn thương do rượu, virus, thuốc hoặc bệnh chuyển hóa.',
          },
        ],
      },
    ],
    trainingCase: {
      title: 'Tình huống đào tạo: Hiểu sai về “tốc độ chuyển hóa chậm”',
      scenario:
        'Nhiều người cho rằng chuyển hóa chỉ đơn thuần là “tập thể dục đốt bao nhiêu calo” và muốn tìm một chất uống để tăng chuyển hóa cấp tốc.',
      prompt: 'Nhắc lại đầy đủ 4 thành phần của năng lượng tiêu hao hàng ngày từ mục 8.1.',
      guidance:
        'Gồm: (1) chuyển hóa lúc nghỉ, (2) hoạt động thể lực có chủ đích, (3) sinh nhiệt liên quan thức ăn, và (4) các hoạt động thường ngày. Không nên nhìn chuyển hóa qua một công thức hoặc một mẹo đơn lẻ.',
    },
    quickCheck: {
      question: 'Vì sao không thể đánh giá sức khỏe nội tiết chỉ bằng một con số hormone đơn lẻ?',
      answer:
        'Vì hormone hoạt động theo mạng lưới phản hồi đan xen lẫn nhau, chịu ảnh hưởng bởi thời điểm lấy mẫu, giấc ngủ, stress và các trục điều hòa khác.',
    },
    keyTakeaway:
      'Gan và hệ nội tiết duy trì sự ổn định hóa học thầm lặng mỗi giây — bảo vệ gan khỏi rượu, thuốc tự ý và rối loạn chuyển hóa là ưu tiên thực tế.',
  },
  {
    number: 9,
    slug: 'bo-xuong-co-bap-va-van-dong',
    moduleId: 'module-3',
    title: 'Bộ xương, cơ bắp và vận động',
    summary:
      'Xương là mô sống liên tục tái cấu trúc, giới hạn sửa chữa của sụn khớp, cơ chế co cơ actin – myosin và nguyên tắc tập luyện an toàn.',
    readMinutes: 6,
    learningObjectives: [
      'Hiểu vì sao xương là mô sống chứ không phải giàn giáo bất biến.',
      'Giải thích cơ chế trượt actin – myosin cần ATP và tín hiệu thần kinh.',
      'Vận dụng 4 nguyên tắc an toàn khi lập kế hoạch tập luyện.',
    ],
    intro: [
      {
        type: 'paragraph',
        text: 'Hệ vận động biến tín hiệu thần kinh và năng lượng hóa học thành tư thế, sự ổn định khớp và chuyển động trong không gian.',
      },
    ],
    sections: [
      {
        id: 'sec-9-1',
        heading: '9.1. Bộ xương',
        blocks: [
          {
            type: 'paragraph',
            text: 'Bộ xương nâng đỡ cơ thể, bảo vệ cơ quan, tạo điểm bám cho cơ và tham gia điều hòa khoáng chất. Xương là mô sống, liên tục được tái cấu trúc bởi tế bào tạo xương và hủy xương.',
          },
        ],
      },
      {
        id: 'sec-9-2',
        heading: '9.2. Khớp và sụn',
        blocks: [
          {
            type: 'paragraph',
            text: 'Khớp cho phép các xương chuyển động tương đối với nhau. Sụn khớp giúp giảm ma sát và phân bố lực. Sụn có khả năng tự sửa chữa hạn chế hơn nhiều mô khác, vì vậy tổn thương có thể kéo dài.',
          },
        ],
      },
      {
        id: 'sec-9-3',
        heading: '9.3. Cơ co như thế nào?',
        blocks: [
          {
            type: 'paragraph',
            text: 'Cơ xương co nhờ tương tác giữa các sợi actin và myosin, sử dụng ATP và được điều khiển bởi tín hiệu thần kinh. Cơ không chỉ tạo chuyển động mà còn góp phần giữ tư thế, ổn định khớp và sinh nhiệt.',
          },
        ],
      },
      {
        id: 'sec-9-4',
        heading: '9.4. Tập luyện và thích nghi',
        blocks: [
          {
            type: 'paragraph',
            text: 'Tập luyện đều đặn có thể cải thiện sức mạnh, sức bền tim phổi, độ nhạy insulin, sức khỏe xương và tinh thần. Cơ thể thích nghi trong quá trình phục hồi sau kích thích luyện tập, vì vậy nghỉ ngơi và ngủ cũng là phần của chương trình tập.',
          },
          {
            type: 'paragraph',
            text: 'Nguyên tắc an toàn:',
          },
          {
            type: 'list',
            items: [
              { text: 'Tăng khối lượng và cường độ từ từ.' },
              { text: 'Kết hợp sức bền, sức mạnh và vận động linh hoạt phù hợp.' },
              { text: 'Khởi động và chú ý kỹ thuật.' },
              { text: 'Dừng lại và đánh giá khi đau bất thường, khó thở, choáng hoặc đau ngực.' },
            ],
          },
        ],
      },
    ],
    trainingCase: {
      title: 'Tình huống đào tạo: Tập luyện dày đặc nhưng không tiến bộ',
      scenario:
        'Một học viên tập cường độ rất cao mỗi ngày không nghỉ vì nghĩ “tập càng nhiều càng khỏe”, sau đó bị mỏi kéo dài và đau nhức khớp.',
      prompt: 'Dựa vào mục 9.2 và 9.4, hãy nêu điều còn thiếu trong chương trình tập.',
      guidance:
        'Cơ thể thích nghi trong lúc nghỉ ngơi và ngủ sau kích thích tập luyện. Tăng tải đột ngột không chỉ làm giảm hiệu suất mà còn đặt gánh nặng lên sụn khớp vốn có khả năng tự sửa chữa hạn chế.',
    },
    quickCheck: {
      question: 'Ngoài việc tạo ra chuyển động, cơ xương còn đảm nhiệm những chức năng nào?',
      answer:
        'Cơ xương còn giữ tư thế, ổn định các khớp xương và sinh nhiệt giúp duy trì thân nhiệt (ví dụ run cơ khi trời lạnh).',
    },
    keyTakeaway:
      'Vận động bền vững là sự cân bằng giữa kích thích tăng dần có kiểm soát, kỹ thuật chuẩn xác và thời gian phục hồi đủ đầy.',
  },
  {
    number: 10,
    slug: 'thang-bang-va-dinh-huong',
    moduleId: 'module-3',
    title: 'Thăng bằng và định hướng',
    summary:
      'Bốn trụ cột giữ tư thế gồm tiền đình, thị giác, cảm giác bản thể và tiểu não — cùng các dấu hiệu đỏ cần cấp cứu khi chóng mặt.',
    readMinutes: 4,
    learningObjectives: [
      'Liệt kê 4 thành phần phối hợp tạo nên khả năng giữ thăng bằng.',
      'Nhận diện các dấu hiệu cảnh báo đỏ kèm chóng mặt cần đánh giá cấp cứu.',
    ],
    intro: [
      {
        type: 'paragraph',
        text: 'Thăng bằng là kết quả phối hợp của:',
      },
      {
        type: 'list',
        items: [
          { text: 'Hệ tiền đình ở tai trong.' },
          { text: 'Thị giác.' },
          { text: 'Cảm giác bản thể từ cơ, gân và khớp.' },
          { text: 'Tiểu não và các mạng lưới thần kinh.' },
        ],
      },
    ],
    sections: [
      {
        id: 'sec-10-1',
        heading: '10.1. Phối hợp cảm giác và dấu hiệu cần chú ý',
        blocks: [
          {
            type: 'paragraph',
            text: 'Khi quay đầu, hệ tiền đình nhận biết gia tốc góc; khi di chuyển, não kết hợp tín hiệu từ mắt và cơ thể để giữ tư thế. Rối loạn ở bất kỳ thành phần nào có thể gây chóng mặt hoặc mất thăng bằng.',
          },
          {
            type: 'note',
            label: 'Cảnh báo y tế quan trọng',
            text: 'Chóng mặt mới xuất hiện dữ dội, kèm yếu liệt, nói khó, nhìn đôi hoặc đau đầu bất thường cần được đánh giá cấp cứu.',
          },
        ],
      },
    ],
    trainingCase: {
      title: 'Tình huống đào tạo: Phân biệt tình huống cần đi cấp cứu ngay',
      scenario:
        'Một người lớn tuổi đột ngột chóng mặt dữ dội kèm nói khó và hơi yếu một bên tay.',
      prompt: 'Xử trí đúng theo khuyến cáo an toàn là gì?',
      guidance:
        'Đây là tập hợp dấu hiệu cảnh báo nguy hiểm (có thể liên quan đột quỵ thần kinh trung ương). Không nên chờ “nghỉ một lát xem sao” hay tự uống thuốc tại nhà; cần đưa đi đánh giá cấp cứu ngay lập tức.',
    },
    quickCheck: {
      question: 'Thử nhắm mắt đứng một chân khó hơn khi mở mắt nói lên điều gì?',
      answer:
        'Nó cho thấy não bộ dựa rất nhiều vào thị giác kết hợp cùng tiền đình và cảm giác bản thể từ cơ – khớp để liên tục tinh chỉnh tư thế.',
    },
    keyTakeaway:
      'Giữ thăng bằng là công việc âm thầm của bốn hệ thống phối hợp; mọi cơn chóng mặt đột ngột kèm dấu hiệu thần kinh khu trú đều phải được coi là tình huống khẩn cấp.',
  },
];
