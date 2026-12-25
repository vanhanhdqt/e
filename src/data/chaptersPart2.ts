import { Chapter } from '../types/book';

export const CHAPTERS_PART_2: Chapter[] = [
  {
    number: 11,
    slug: 'he-mien-dich',
    moduleId: 'module-3',
    title: 'Hệ miễn dịch',
    summary:
      'Miễn dịch bẩm sinh và miễn dịch thích ứng, nguyên lý vaccine, cùng bản chất hai mặt của phản ứng viêm.',
    readMinutes: 6,
    learningObjectives: [
      'Phân biệt tuyến phản ứng nhanh (bẩm sinh) và phản ứng đặc hiệu có trí nhớ (thích ứng).',
      'Giải thích cơ chế huấn luyện miễn dịch của vaccine.',
      'Hiểu vì sao viêm vừa cần thiết để bảo vệ nhưng có thể gây hại khi kéo dài.',
    ],
    intro: [
      {
        type: 'paragraph',
        text: 'Hệ miễn dịch bảo vệ cơ thể trước tác nhân gây bệnh và tham gia giám sát tế bào bất thường.',
      },
    ],
    sections: [
      {
        id: 'sec-11-1',
        heading: '11.1. Miễn dịch bẩm sinh',
        blocks: [
          {
            type: 'paragraph',
            text: 'Đây là tuyến phản ứng nhanh, gồm hàng rào da – niêm mạc, tế bào thực bào, tế bào tiêu diệt tự nhiên, protein bổ thể và các tín hiệu viêm.',
          },
        ],
      },
      {
        id: 'sec-11-2',
        heading: '11.2. Miễn dịch thích ứng',
        blocks: [
          {
            type: 'list',
            items: [
              { lead: 'Tế bào B', text: 'có thể tạo kháng thể.' },
              { lead: 'Tế bào T', text: 'tham gia điều phối miễn dịch và tiêu diệt tế bào nhiễm bệnh hoặc bất thường.' },
              { lead: 'Trí nhớ miễn dịch', text: 'giúp phản ứng nhanh hơn khi gặp lại một kháng nguyên đã nhận diện.' },
            ],
          },
          {
            type: 'paragraph',
            text: 'Vaccine huấn luyện hệ miễn dịch nhận biết tác nhân hoặc thành phần của tác nhân mà không cần trải qua bệnh tự nhiên tương ứng.',
          },
          {
            type: 'diagram',
            diagramId: 'immunity',
            caption: 'Sơ đồ tương tác 11.1 — So sánh hai tuyến miễn dịch bẩm sinh và thích ứng.',
          },
        ],
      },
      {
        id: 'sec-11-3',
        heading: '11.3. Viêm: cần thiết nhưng có thể gây hại',
        blocks: [
          {
            type: 'paragraph',
            text: 'Viêm cấp tính là phản ứng bảo vệ trong nhiều tình huống. Tuy nhiên, viêm kéo dài hoặc mất điều hòa có thể góp phần gây tổn thương mô. Không nên đồng nhất mọi biểu hiện viêm với nhiễm khuẩn; cũng không nên tự dùng thuốc kháng viêm kéo dài mà không được tư vấn.',
          },
        ],
      },
    ],
    trainingCase: {
      title: 'Tình huống đào tạo: Phân biệt “viêm” và “nhiễm khuẩn”',
      scenario:
        'Một người bị bong gân cổ chân có dấu hiệu sưng, nóng, đỏ, đau nên muốn tự uống kháng sinh để “hết viêm”.',
      prompt: 'Hãy giải thích vì sao cách nghĩ đó sai về mặt miễn dịch học.',
      guidance:
        'Viêm là phản ứng sinh học bảo vệ của mô khi bị tổn thương cơ học, dị ứng hoặc nhiễm trùng. Sưng đau do bong gân không phải do vi khuẩn gây ra nên kháng sinh hoàn toàn không phù hợp.',
    },
    quickCheck: {
      question: 'Vaccine khác gì với việc mắc bệnh tự nhiên để có miễn dịch?',
      answer:
        'Vaccine huấn luyện hệ miễn dịch tạo kháng thể và trí nhớ miễn dịch nhận diện mầm bệnh mà không buộc cơ thể phải chịu rủi ro tổn thương nặng từ bệnh tự nhiên.',
    },
    keyTakeaway:
      'Miễn dịch hoạt động nhờ cân bằng tinh tế giữa phản ứng đủ mạnh để dọn sạch mối nguy và sự kiềm chế để không tự làm tổn thương chính mô cơ thể.',
  },
  {
    number: 12,
    slug: 'phoi-va-ho-hap',
    moduleId: 'module-3',
    title: 'Phổi và hô hấp',
    summary:
      'Đường đi của không khí đến phế nang, cơ chế khuếch tán oxy và CO₂, vận chuyển hemoglobin và phòng ngừa phơi nhiễm đường thở.',
    readMinutes: 5,
    learningObjectives: [
      'Gọi đúng trình tự đường dẫn khí từ mũi/miệng đến phế nang.',
      'Giải thích sự khuếch tán O₂ và CO₂ qua màng phế nang – mao mạch.',
      'Nắm được 4 khâu của quá trình hô hấp toàn diện.',
    ],
    intro: [
      {
        type: 'paragraph',
        text: 'Mỗi hơi thở đưa không khí qua một cây phân nhánh tinh vi để tiếp xúc với hàng trăm triệu túi khí mỏng như giấy, nơi sự sống thực sự trao đổi từng giây.',
      },
    ],
    sections: [
      {
        id: 'sec-12-1',
        heading: '12.1. Đường đi của không khí',
        blocks: [
          {
            type: 'paragraph',
            text: 'Không khí đi qua mũi hoặc miệng, hầu, thanh quản, khí quản, phế quản và tiểu phế quản, cuối cùng đến các phế nang.',
          },
        ],
      },
      {
        id: 'sec-12-2',
        heading: '12.2. Trao đổi khí',
        blocks: [
          {
            type: 'paragraph',
            text: 'Phế nang có thành rất mỏng và tiếp xúc với mạng mao mạch dày đặc. Oxy khuếch tán từ phế nang vào máu; carbon dioxide khuếch tán theo chiều ngược lại để được thở ra.',
          },
          {
            type: 'paragraph',
            text: 'Hemoglobin trong hồng cầu vận chuyển phần lớn oxy. Carbon dioxide được vận chuyển dưới nhiều dạng, trong đó phần lớn dưới dạng bicarbonate.',
          },
        ],
      },
      {
        id: 'sec-12-3',
        heading: '12.3. Hô hấp không chỉ là “hít oxy”',
        blocks: [
          {
            type: 'paragraph',
            text: 'Hô hấp gồm thông khí, trao đổi khí ở phổi, vận chuyển khí trong máu và trao đổi khí ở mô. Hệ hô hấp phối hợp chặt chẽ với tim mạch và hệ thần kinh.',
          },
          {
            type: 'paragraph',
            text: 'Khói thuốc, bụi nghề nghiệp, ô nhiễm không khí và một số hóa chất có thể làm tổn thương đường thở hoặc mô phổi. Tránh hút thuốc và giảm phơi nhiễm có hại là biện pháp phòng ngừa quan trọng.',
          },
        ],
      },
    ],
    trainingCase: {
      title: 'Tình huống đào tạo: Bảo vệ hô hấp trong môi trường lao động',
      scenario:
        'Một xưởng sản xuất có nhiều bụi mịn và hơi hóa chất nhẹ, công nhân chủ quan không đeo thiết bị bảo hộ vì “không thấy khó thở ngay”.',
      prompt: 'Phân tích vì sao tổn thương đường thở vẫn có thể tích lũy thầm lặng.',
      guidance:
        'Các hạt bụi mịn và khói hóa chất tác động lâu dài lên niêm mạc đường thở và thành phế nang mỏng manh, gây viêm mạn tính và suy giảm dần diện tích trao đổi khí trước khi người bệnh cảm thấy khó thở rõ ràng.',
    },
    quickCheck: {
      question: 'Phần lớn carbon dioxide (CO₂) được vận chuyển trong máu dưới dạng nào?',
      answer:
        'Carbon dioxide được vận chuyển dưới nhiều dạng, trong đó phần lớn tồn tại dưới dạng bicarbonate trong máu.',
    },
    keyTakeaway:
      'Hô hấp là chuỗi phối hợp liên tục gồm thông khí phổi, trao đổi khí, vận chuyển qua máu và cung cấp cho mô — bảo vệ không khí ta hít là bảo vệ toàn chuỗi đó.',
  },
  {
    number: 13,
    slug: 'dinh-duong-va-tieu-hoa',
    moduleId: 'module-3',
    title: 'Dinh dưỡng và tiêu hóa',
    summary:
      'Hành trình 6 chặng của thức ăn, 6 nhóm dưỡng chất thiết yếu, vai trò hấp thu chủ yếu của ruột non và tư duy dinh dưỡng tổng thể.',
    readMinutes: 7,
    learningObjectives: [
      'Mô tả đúng chức năng của 6 chặng từ miệng đến trực tràng và hậu môn.',
      'Giải thích vì sao ruột non mới là nơi hấp thu phần lớn chất dinh dưỡng.',
      'Phân biệt các nhóm chất dinh dưỡng và đánh giá khẩu phần theo tổng thể.',
    ],
    intro: [
      {
        type: 'paragraph',
        text: 'Hệ tiêu hóa là một dây chuyền chế biến sinh học dài, biến thức ăn phức tạp thành những phân tử nhỏ mà tế bào có thể hấp thu và sử dụng.',
      },
    ],
    sections: [
      {
        id: 'sec-13-1',
        heading: '13.1. Hành trình của thức ăn',
        blocks: [
          {
            type: 'list',
            ordered: true,
            items: [
              { lead: 'Miệng', text: 'nhai, làm ẩm và bắt đầu tiêu hóa.' },
              { lead: 'Thực quản', text: 'vận chuyển thức ăn bằng nhu động.' },
              { lead: 'Dạ dày', text: 'nhào trộn thức ăn, acid và enzyme hỗ trợ tiêu hóa.' },
              { lead: 'Ruột non', text: 'nơi tiêu hóa và hấp thu phần lớn chất dinh dưỡng.' },
              { lead: 'Ruột già', text: 'hấp thu nước, điện giải và tương tác với hệ vi sinh.' },
              { lead: 'Trực tràng và hậu môn', text: 'lưu trữ và thải phân.' },
            ],
          },
          {
            type: 'diagram',
            diagramId: 'digestion',
            caption: 'Sơ đồ tương tác 13.1 — Khám phá 6 chặng trong hành trình tiêu hóa và hấp thu.',
          },
        ],
      },
      {
        id: 'sec-13-2',
        heading: '13.2. Các nhóm chất dinh dưỡng',
        blocks: [
          {
            type: 'list',
            items: [
              { lead: 'Carbohydrate', text: 'nguồn năng lượng quan trọng.' },
              { lead: 'Protein', text: 'cung cấp amino acid để xây dựng và sửa chữa mô.' },
              { lead: 'Chất béo', text: 'cung cấp năng lượng, acid béo thiết yếu và hỗ trợ hấp thu vitamin tan trong dầu.' },
              { lead: 'Vitamin và khoáng chất', text: 'tham gia enzyme, cấu trúc xương, dẫn truyền thần kinh và nhiều quá trình khác.' },
              { lead: 'Chất xơ', text: 'hỗ trợ hoạt động ruột và cung cấp cơ chất cho một số vi sinh vật đường ruột.' },
              { lead: 'Nước', text: 'cần thiết cho vận chuyển, phản ứng hóa học và điều hòa nhiệt.' },
            ],
          },
        ],
      },
      {
        id: 'sec-13-3',
        heading: '13.3. Dạ dày không hấp thu phần lớn chất dinh dưỡng',
        blocks: [
          {
            type: 'paragraph',
            text: 'Dạ dày chủ yếu dự trữ, nhào trộn và xử lý thức ăn. Ruột non mới là nơi hấp thu phần lớn chất dinh dưỡng nhờ diện tích bề mặt lớn với các nếp gấp, nhung mao và vi nhung mao.',
          },
        ],
      },
      {
        id: 'sec-13-4',
        heading: '13.4. Ăn uống là vấn đề của tổng thể',
        blocks: [
          {
            type: 'paragraph',
            text: 'Không có một thực phẩm đơn lẻ nào “thải độc”, chữa mọi bệnh hoặc thay thế chế độ ăn cân đối. Chất lượng khẩu phần nên được đánh giá qua tổng thể: đa dạng thực phẩm, rau quả, nguồn protein phù hợp, chất béo lành mạnh, chất xơ, lượng muối và đường tự do hợp lý, cùng nhu cầu cá nhân.',
          },
        ],
      },
    ],
    trainingCase: {
      title: 'Tình huống đào tạo: Phản biện trào lưu “siêu thực phẩm thải độc”',
      scenario:
        'Một học viên chia sẻ quảng cáo một loại nước ép đơn lẻ cam kết “thải độc ruột và chữa lành mọi bệnh tật trong 3 ngày”.',
      prompt: 'Hãy áp dụng mục 13.4 để hướng dẫn cách đánh giá dinh dưỡng khoa học.',
      guidance:
        'Không thực phẩm đơn lẻ nào thay thế được chức năng tổng thể của cơ thể hay khẩu phần cân đối. Chế độ ăn lành mạnh được đo bằng sự đa dạng, đầy đủ các nhóm chất, đủ chất xơ, kiểm soát muối/đường và phù hợp với thể trạng từng cá nhân.',
    },
    quickCheck: {
      question: 'Cấu trúc nào giúp ruột non trở thành nơi hấp thu chất dinh dưỡng chủ yếu?',
      answer:
        'Các nếp gấp, nhung mao và vi nhung mao tạo nên diện tích bề mặt tiếp xúc rất lớn cùng hệ vận chuyển chuyên hóa.',
    },
    keyTakeaway:
      'Dạ dày xử lý, ruột non hấp thu, ruột già cân bằng nước và nuôi dưỡng vi sinh — hãy đánh giá dinh dưỡng qua bức tranh bữa ăn hàng ngày thay vì một món lẻ.',
  },
  {
    number: 14,
    slug: 'than-gan-va-he-bai-tiet',
    moduleId: 'module-3',
    title: 'Thận, gan và hệ bài tiết',
    summary:
      'Cấu trúc và ba quá trình của nephron, ý nghĩa của nước tiểu như gương phản chiếu nội môi và sự phối hợp gan – thận.',
    readMinutes: 5,
    learningObjectives: [
      'Nêu 3 quá trình chính tại nephron: lọc, tái hấp thu và bài tiết.',
      'Diễn giải đúng những biến đổi thông thường và dấu hiệu bất thường của nước tiểu.',
      'Phân biệt vai trò bổ trợ giữa gan và thận trong cân bằng hóa học.',
    ],
    intro: [
      {
        type: 'paragraph',
        text: 'Duy trì môi trường trong sạch bên trong cơ thể đòi hỏi sự phân công chặt chẽ giữa trung tâm chuyển hóa (gan) và hệ thống lọc chính xác (thận).',
      },
    ],
    sections: [
      {
        id: 'sec-14-1',
        heading: '14.1. Thận',
        blocks: [
          {
            type: 'paragraph',
            text: 'Thận lọc huyết tương, điều chỉnh nước và điện giải, tham gia kiểm soát pH, huyết áp và tạo hormone liên quan đến hồng cầu và chuyển hóa vitamin D.',
          },
          {
            type: 'paragraph',
            text: 'Đơn vị chức năng của thận là nephron. Mỗi nephron lọc dịch, tái hấp thu những chất cơ thể cần và bài tiết thêm một số chất vào dịch ống thận để tạo nước tiểu.',
          },
        ],
      },
      {
        id: 'sec-14-2',
        heading: '14.2. Nước tiểu không đơn thuần là “nước bẩn”',
        blocks: [
          {
            type: 'paragraph',
            text: 'Nước tiểu phản ánh quá trình điều chỉnh nội môi. Màu sắc và lượng nước tiểu chịu ảnh hưởng của lượng nước uống, thức ăn, thuốc và tình trạng sức khỏe. Thay đổi kéo dài hoặc kèm đau, sốt, tiểu máu, phù hay khó thở cần được đánh giá y tế.',
          },
        ],
      },
      {
        id: 'sec-14-3',
        heading: '14.3. Gan và thận phối hợp',
        blocks: [
          {
            type: 'paragraph',
            text: 'Gan biến đổi nhiều chất; thận lọc và bài tiết nhiều sản phẩm hòa tan trong nước. Hai cơ quan có vai trò khác nhau nhưng phối hợp để duy trì cân bằng hóa học.',
          },
        ],
      },
    ],
    trainingCase: {
      title: 'Tình huống đào tạo: Hiểu đúng màu sắc nước tiểu hàng ngày',
      scenario:
        'Sau một buổi làm việc ngoài trời ít uống nước, một người thấy nước tiểu sẫm màu hơn bình thường.',
      prompt: 'Điều này nói lên khả năng điều chỉnh gì của thận và khi nào cần đi khám?',
      guidance:
        'Khi cơ thể thiếu nước, thận chủ động tăng tái hấp thu nước để giữ thể tích dịch và huyết áp nên nước tiểu cô đặc hơn. Tuy nhiên, nếu thay đổi kéo dài dù đã bù đủ nước hoặc kèm đau, sốt, tiểu máu, phù hay khó thở thì cần đi khám y tế.',
    },
    quickCheck: {
      question: 'Ngoài việc tạo nước tiểu, thận còn tham gia điều hòa những chức năng nào khác?',
      answer:
        'Thận điều chỉnh pH, huyết áp, điện giải và tạo hormone liên quan đến sản xuất hồng cầu cũng như chuyển hóa vitamin D.',
    },
    keyTakeaway:
      'Nephron không chỉ “xả chất thừa” mà liên tục chọn lọc giữ lại thứ cơ thể cần; phối hợp với gan, thận giữ sự ổn định nội môi tinh vi.',
  },
  {
    number: 15,
    slug: 'giac-ngu-va-dong-ho-sinh-hoc',
    moduleId: 'module-4',
    title: 'Giấc ngủ và đồng hồ sinh học',
    summary:
      'Chu kỳ NREM/REM chủ động của giấc ngủ, cơ chế đồng bộ ánh sáng của nhịp sinh học và 5 thói quen thực tế bảo vệ giấc ngủ.',
    readMinutes: 6,
    learningObjectives: [
      'Hiểu bản chất chủ động của hai nhóm giai đoạn NREM và REM.',
      'Giải thích tác động của ánh sáng lên đồng hồ sinh học.',
      'Thực hành 5 thói quen nền tảng hỗ trợ giấc ngủ khỏe mạnh.',
    ],
    intro: [
      {
        type: 'paragraph',
        text: 'Giấc ngủ là trạng thái sinh học chủ động, không phải cơ thể đơn giản “tắt máy”.',
      },
    ],
    sections: [
      {
        id: 'sec-15-1',
        heading: '15.1. Các giai đoạn ngủ',
        blocks: [
          {
            type: 'paragraph',
            text: 'Giấc ngủ gồm các giai đoạn NREM và REM, luân phiên theo chu kỳ trong đêm. Các giai đoạn có vai trò khác nhau trong phục hồi, điều hòa cảm xúc, trí nhớ và hoạt động não.',
          },
          {
            type: 'diagram',
            diagramId: 'sleep',
            caption: 'Sơ đồ tương tác 15.1 — Chu kỳ luân phiên NREM và REM trong một đêm ngủ điển hình.',
          },
        ],
      },
      {
        id: 'sec-15-2',
        heading: '15.2. Nhịp sinh học',
        blocks: [
          {
            type: 'paragraph',
            text: 'Đồng hồ sinh học điều phối chu kỳ ngủ – thức, thân nhiệt, hormone và nhiều chức năng khác. Ánh sáng, đặc biệt ánh sáng vào thời điểm sinh học không phù hợp, có thể làm thay đổi nhịp này.',
          },
        ],
      },
      {
        id: 'sec-15-3',
        heading: '15.3. Thiếu ngủ ảnh hưởng ra sao?',
        blocks: [
          {
            type: 'paragraph',
            text: 'Thiếu ngủ có thể làm giảm chú ý, trí nhớ làm việc, khả năng điều hòa cảm xúc và hiệu suất vận động. Kéo dài còn liên quan đến nhiều nguy cơ chuyển hóa và tim mạch.',
          },
          {
            type: 'paragraph',
            text: 'Thói quen hỗ trợ giấc ngủ:',
          },
          {
            type: 'list',
            items: [
              { text: 'Duy trì giờ ngủ và thức tương đối ổn định.' },
              { text: 'Tạo môi trường ngủ tối, yên tĩnh, dễ chịu.' },
              { text: 'Hạn chế caffeine vào thời điểm gần giờ ngủ.' },
              { text: 'Tránh dùng rượu như thuốc ngủ.' },
              { text: 'Trao đổi với nhân viên y tế nếu ngáy to, ngưng thở khi ngủ hoặc buồn ngủ ban ngày quá mức.' },
            ],
          },
        ],
      },
    ],
    trainingCase: {
      title: 'Tình huống đào tạo: Dùng rượu để “dễ ngủ hơn”',
      scenario:
        'Một người làm ca kíp thường xuyên uống một ly rượu trước khi ngủ vì thấy nhanh buồn ngủ hơn, nhưng sáng dậy luôn mệt mỏi và kém tập trung.',
      prompt: 'Đánh giá thói quen này dựa trên mục 15.3.',
      guidance:
        'Không nên dùng rượu như thuốc ngủ. Dù có thể gây cảm giác buồn ngủ nhanh lúc đầu, rượu làm gián đoạn cấu trúc các chu kỳ NREM/REM trong đêm, giảm chất lượng phục hồi và cần rà soát thêm các nguyên nhân như ngưng thở khi ngủ.',
    },
    quickCheck: {
      question: 'Yếu tố môi trường nào tác động mạnh nhất đến việc điều chỉnh đồng hồ sinh học gần 24 giờ?',
      answer:
        'Ánh sáng — đặc biệt việc tiếp xúc ánh sáng vào thời điểm sinh học không phù hợp có thể làm lệch nhịp ngủ – thức.',
    },
    keyTakeaway:
      'Ngủ đủ và đều là một trụ cột sinh học ngang hàng với dinh dưỡng và vận động, giúp não bộ xử lý trí nhớ và giữ cân bằng chuyển hóa dài hạn.',
  },
  {
    number: 16,
    slug: 'sinh-san-thu-thai-va-phat-trien',
    moduleId: 'module-4',
    title: 'Sinh sản, thụ thai và phát triển',
    summary:
      'Từ thụ tinh hình thành hợp tử đến phát triển tiền sản và hành trình biến đổi sinh học liên tục suốt đời người.',
    readMinutes: 4,
    learningObjectives: [
      'Mô tả tiến trình từ giao tử → hợp tử → phôi → thai.',
      'Nhận diện các yếu tố ảnh hưởng đến sự phát triển trước sinh và sau sinh.',
    ],
    intro: [
      {
        type: 'paragraph',
        text: 'Hệ sinh sản tạo giao tử và hỗ trợ quá trình sinh sản. Quá trình thụ tinh kết hợp vật liệu di truyền từ tinh trùng và noãn để hình thành hợp tử. Hợp tử phân chia, phát triển thành phôi và sau đó là thai.',
      },
    ],
    sections: [
      {
        id: 'sec-16-1',
        heading: '16.1. Phát triển trước sinh và suốt vòng đời',
        blocks: [
          {
            type: 'paragraph',
            text: 'Sự phát triển trước sinh phụ thuộc vào di truyền, môi trường tử cung, sức khỏe người mang thai, dinh dưỡng, thuốc và các yếu tố phơi nhiễm. Chăm sóc tiền sản và tư vấn y tế giúp giảm một số nguy cơ có thể phòng tránh.',
          },
          {
            type: 'paragraph',
            text: 'Cơ thể con người phát triển liên tục sau sinh: tăng trưởng, trưởng thành sinh dục, thay đổi thành phần cơ thể, lão hóa và suy giảm dần một số chức năng theo thời gian. Tốc độ thay đổi khác nhau đáng kể giữa các cá nhân.',
          },
        ],
      },
    ],
    trainingCase: {
      title: 'Tình huống đào tạo: Góc nhìn đúng về sự thay đổi theo tuổi',
      scenario:
        'Hai người cùng 50 tuổi nhưng có sức bền, khối lượng cơ và tốc độ hồi phục khác biệt rõ rệt.',
      prompt: 'Nhắc lại lý do vì sao tuổi theo lịch không phản ánh đồng nhất ở mọi người.',
      guidance:
        'Sự phát triển và lão hóa chịu ảnh hưởng đồng thời của di truyền, dinh dưỡng, môi trường, bệnh nền và thói quen chăm sóc dài hạn nên tốc độ thay đổi khác nhau đáng kể giữa từng cá nhân.',
    },
    quickCheck: {
      question: 'Tại sao chăm sóc tiền sản lại đóng vai trò đặc biệt quan trọng?',
      answer:
        'Vì sự phát triển của phôi và thai phụ thuộc chặt chẽ vào sức khỏe người mang thai, dinh dưỡng, thuốc và các yếu tố phơi nhiễm; tư vấn sớm giúp giảm những nguy cơ có thể phòng tránh.',
    },
    keyTakeaway:
      'Cơ thể không phải sản phẩm hoàn thiện một lần rồi đứng yên; nó là quá trình phát triển và biến đổi liên tục từ giai đoạn hợp tử cho tới tuổi già.',
  },
  {
    number: 17,
    slug: 'dau-stress-va-phan-ung-than-kinh',
    moduleId: 'module-4',
    title: 'Đau, stress và phản ứng thần kinh',
    summary:
      'Bản chất đa chiều của cảm giác đau, cơ chế điều biến ở não và ranh giới giữa stress cấp tính có ích với stress kéo dài.',
    readMinutes: 5,
    learningObjectives: [
      'Giải thích vì sao cường độ đau không luôn tỷ lệ thuận với mức độ tổn thương mô nhìn thấy được.',
      'Phân biệt tác động của stress cấp tính và stress kéo dài.',
    ],
    intro: [
      {
        type: 'paragraph',
        text: 'Đau và stress là những tín hiệu cảnh báo giúp con người sinh tồn, nhưng khi kéo dài hoặc mất cân bằng chúng lại trở thành gánh nặng sinh học và tinh thần.',
      },
    ],
    sections: [
      {
        id: 'sec-17-1',
        heading: '17.1. Đau là trải nghiệm sinh học và tâm lý',
        blocks: [
          {
            type: 'paragraph',
            text: 'Đau là trải nghiệm cảm giác và cảm xúc liên quan hoặc giống với trải nghiệm liên quan đến tổn thương mô. Cường độ đau không luôn tỷ lệ trực tiếp với mức độ tổn thương nhìn thấy được.',
          },
          {
            type: 'paragraph',
            text: 'Thụ thể đau phát hiện kích thích có nguy cơ gây hại; tín hiệu được truyền qua tủy sống và xử lý ở não. Não có thể điều chỉnh tín hiệu đau thông qua các cơ chế ức chế và tăng cường.',
          },
        ],
      },
      {
        id: 'sec-17-2',
        heading: '17.2. Stress cấp tính và kéo dài',
        blocks: [
          {
            type: 'paragraph',
            text: 'Stress cấp tính có thể huy động năng lượng và tăng sự cảnh giác. Stress kéo dài có thể ảnh hưởng đến giấc ngủ, miễn dịch, chuyển hóa, huyết áp và sức khỏe tinh thần.',
          },
          {
            type: 'paragraph',
            text: 'Các biện pháp hỗ trợ gồm vận động phù hợp, ngủ đủ, kỹ thuật thư giãn, duy trì kết nối xã hội và tìm trợ giúp chuyên môn khi cần. Không nên xem stress là nguyên nhân duy nhất của mọi triệu chứng.',
          },
        ],
      },
    ],
    trainingCase: {
      title: 'Tình huống đào tạo: Không đổ mọi triệu chứng cho stress',
      scenario:
        'Một người bị đau ngực tái diễn kèm khó ngủ nhưng tự trấn an rằng “chắc chỉ do công việc căng thẳng” nên trì hoãn đi khám.',
      prompt: 'Nhắc lại lưu ý quan trọng ở cuối mục 17.2.',
      guidance:
        'Không nên xem stress là nguyên nhân duy nhất của mọi triệu chứng. Những dấu hiệu như đau ngực cần được đánh giá y tế cẩn thận để loại trừ nguyên nhân thực thể nguy hiểm.',
    },
    quickCheck: {
      question: 'Tại sao hai người có vết thương gần giống nhau nhưng mức độ đau cảm nhận lại khác nhau?',
      answer:
        'Vì trải nghiệm đau gồm cả cảm giác lẫn cảm xúc, và não bộ có cơ chế điều biến (ức chế hoặc tăng cường) tín hiệu truyền lên từ thụ thể đau.',
    },
    keyTakeaway:
      'Đau không chỉ là cảm biến cơ học đơn thuần; stress ngắn hạn giúp huy động nguồn lực nhưng cần quản lý stress mạn tính và không bao giờ bỏ qua triệu chứng thực thể.',
  },
  {
    number: 18,
    slug: 'benh-tat-ung-thu-va-lao-hoa',
    moduleId: 'module-4',
    title: 'Bệnh tật, ung thư và lão hóa',
    summary:
      'Nguồn gốc đa tầng của bệnh tật, bản chất phát triển mất kiểm soát của tế bào ung thư và quá trình lão hóa đa chiều.',
    readMinutes: 6,
    learningObjectives: [
      'Hiểu vì sao nhiều bệnh là kết quả tương tác đa yếu tố.',
      'Giải thích bản chất ung thư ở mức độ tế bào và ý nghĩa đúng của “yếu tố nguy cơ”.',
      'Nhận diện tính chất đa chiều của lão hóa và các biện pháp hỗ trợ sức khỏe.',
    ],
    intro: [
      {
        type: 'paragraph',
        text: 'Hiểu đúng về bệnh tật giúp ta bớt hoang mang trước những khẩu hiệu đơn giản hóa và chủ động hơn với việc dự phòng có cơ sở.',
      },
    ],
    sections: [
      {
        id: 'sec-18-1',
        heading: '18.1. Bệnh có thể phát sinh từ nhiều tầng',
        blocks: [
          {
            type: 'paragraph',
            text: 'Nguyên nhân bệnh có thể liên quan đến gene, nhiễm trùng, môi trường, dinh dưỡng, miễn dịch, chuyển hóa, chấn thương và quá trình lão hóa. Nhiều bệnh là kết quả tương tác của nhiều yếu tố chứ không có một nguyên nhân đơn giản.',
          },
        ],
      },
      {
        id: 'sec-18-2',
        heading: '18.2. Ung thư là gì?',
        blocks: [
          {
            type: 'paragraph',
            text: 'Ung thư là nhóm bệnh trong đó một số tế bào tích lũy biến đổi và phát triển mất kiểm soát, có thể xâm lấn mô lân cận hoặc di căn. Ung thư không phải một bệnh duy nhất; mỗi loại có sinh học, nguy cơ và phương pháp điều trị khác nhau.',
          },
          {
            type: 'note',
            label: 'Hiểu đúng về yếu tố nguy cơ',
            text: 'Các yếu tố nguy cơ có thể gồm thuốc lá, một số nhiễm trùng, tia cực tím, rượu, một số phơi nhiễm nghề nghiệp, tuổi và yếu tố di truyền. Có yếu tố nguy cơ không đồng nghĩa chắc chắn mắc bệnh; không có yếu tố nguy cơ rõ ràng cũng không loại trừ bệnh.',
          },
        ],
      },
      {
        id: 'sec-18-3',
        heading: '18.3. Lão hóa',
        blocks: [
          {
            type: 'paragraph',
            text: 'Lão hóa là quá trình nhiều chiều, liên quan đến tích lũy tổn thương phân tử, thay đổi chức năng tế bào, suy giảm khả năng sửa chữa và biến đổi hệ miễn dịch – nội tiết. Không có một “công tắc lão hóa” duy nhất.',
          },
          {
            type: 'paragraph',
            text: 'Vận động, dinh dưỡng hợp lý, ngủ, không hút thuốc, hạn chế rượu, tiêm chủng và chăm sóc dự phòng có thể hỗ trợ sức khỏe khi tuổi tăng, nhưng không thể ngăn hoàn toàn lão hóa.',
          },
        ],
      },
    ],
    trainingCase: {
      title: 'Tình huống đào tạo: Phân tích câu nói “Không hút thuốc vẫn mắc bệnh nên phòng tránh vô ích”',
      scenario:
        'Một học viên nêu thắc mắc trên khi nghe thống kê về các ca bệnh xảy ra ở người sống lành mạnh.',
      prompt: 'Hãy giải thích logic xác suất của yếu tố nguy cơ.',
      guidance:
        'Yếu tố nguy cơ làm tăng hoặc giảm xác suất chứ không mang tính tuyệt đối 0% hay 100%. Phòng ngừa giúp giảm đáng kể gánh nặng bệnh tật có thể tránh được, đồng thời khám sàng lọc hợp lý giúp phát hiện sớm.',
    },
    quickCheck: {
      question: 'Tại sao không tồn tại một “thuốc chữa ung thư duy nhất” cho tất cả mọi người?',
      answer:
        'Vì ung thư không phải một bệnh đơn lẻ mà là nhóm rất nhiều bệnh khác nhau; mỗi loại mang đặc điểm sinh học, đột biến, nguy cơ và đáp ứng điều trị khác biệt.',
    },
    keyTakeaway:
      'Không có một nguyên nhân đơn giản cho mọi bệnh và cũng không có “công tắc lão hóa” duy nhất — phòng ngừa bền vững đến từ giảm thiểu rủi ro tích lũy.',
  },
  {
    number: 19,
    slug: 'y-hoc-hien-dai-suc-manh-va-gioi-han',
    moduleId: 'module-4',
    title: 'Y học hiện đại: sức mạnh và giới hạn',
    summary:
      'Cách bác sĩ tổng hợp chẩn đoán, giới hạn của xét nghiệm, 4 cặp phân biệt khi đọc bằng chứng lâm sàng và nguyên tắc dùng thuốc an toàn.',
    readMinutes: 6,
    learningObjectives: [
      'Liệt kê 6 thành tố bác sĩ kết hợp khi chẩn đoán.',
      'Phân biệt đúng tương quan – nhân quả, động vật – người, lợi ích tương đối – tuyệt đối.',
      'Nêu nguyên tắc sử dụng thuốc có chỉ định và giám sát chuyên môn.',
    ],
    intro: [
      {
        type: 'paragraph',
        text: 'Y học hiện đại kết hợp quan sát lâm sàng, sinh học, thống kê, công nghệ chẩn đoán và thử nghiệm điều trị.',
      },
    ],
    sections: [
      {
        id: 'sec-19-1',
        heading: '19.1. Chẩn đoán không phải một con số đơn lẻ',
        blocks: [
          {
            type: 'paragraph',
            text: 'Bác sĩ thường kết hợp:',
          },
          {
            type: 'list',
            items: [
              { text: 'Bệnh sử và triệu chứng.' },
              { text: 'Khám lâm sàng.' },
              { text: 'Xét nghiệm.' },
              { text: 'Chẩn đoán hình ảnh.' },
              { text: 'Tiền sử gia đình và yếu tố nguy cơ.' },
              { text: 'Diễn biến theo thời gian.' },
            ],
          },
          {
            type: 'paragraph',
            text: 'Một xét nghiệm có thể có dương tính giả hoặc âm tính giả. Kết quả cần được diễn giải theo xác suất trước xét nghiệm, ngưỡng tham chiếu và hoàn cảnh cụ thể.',
          },
        ],
      },
      {
        id: 'sec-19-2',
        heading: '19.2. Thử nghiệm lâm sàng và bằng chứng',
        blocks: [
          {
            type: 'paragraph',
            text: 'Một phương pháp điều trị nên được đánh giá qua chất lượng nghiên cứu, nhóm đối chứng, cỡ mẫu, lợi ích tuyệt đối, tác dụng phụ và khả năng áp dụng cho người bệnh cụ thể.',
          },
          {
            type: 'paragraph',
            text: 'Cần phân biệt:',
          },
          {
            type: 'list',
            items: [
              { text: 'Tương quan và quan hệ nhân quả.' },
              { text: 'Kết quả trên động vật và hiệu quả ở người.' },
              { text: 'Kết quả ban đầu và bằng chứng đã được lặp lại.' },
              { text: 'Lợi ích tương đối và lợi ích tuyệt đối.' },
            ],
          },
        ],
      },
      {
        id: 'sec-19-3',
        heading: '19.3. Thuốc không phải lúc nào cũng vô hại',
        blocks: [
          {
            type: 'paragraph',
            text: 'Thuốc có chỉ định, liều dùng, chống chỉ định và tương tác. Không tự ý phối hợp thuốc, dùng thuốc kê đơn của người khác hoặc thay đổi phác đồ điều trị mà không hỏi người có chuyên môn.',
          },
        ],
      },
    ],
    trainingCase: {
      title: 'Tình huống đào tạo: Đọc tiêu đề báo “Chất X giúp giảm 50% nguy cơ bệnh”',
      scenario:
        'Một bài viết dẫn nghiên cứu trên chuột cho thấy tỷ lệ mắc giảm từ 2% xuống 1%, rồi đặt tít “giảm 50% nguy cơ”.',
      prompt: 'Chỉ ra ít nhất 2 điểm cần thận trọng theo mục 19.2.',
      guidance:
        'Thứ nhất, kết quả trên động vật chưa chứng minh được hiệu quả tương tự trên người. Thứ hai, “giảm 50%” là lợi ích tương đối, trong khi lợi ích tuyệt đối chỉ là giảm 1 điểm phần trăm (từ 2% xuống 1%).',
    },
    quickCheck: {
      question: 'Vì sao không thể kết luận chắc chắn bệnh chỉ dựa trên một kết quả xét nghiệm?',
      answer:
        'Vì mọi xét nghiệm đều có khả năng dương tính giả hoặc âm tính giả; con số phải được đặt cùng bệnh sử, khám lâm sàng, xác suất trước xét nghiệm và diễn biến theo thời gian.',
    },
    keyTakeaway:
      'Tư duy khoa học trong y học là biết nhìn bằng chứng lặp lại, phân biệt lợi ích tuyệt đối và luôn diễn giải xét nghiệm trong bối cảnh lâm sàng.',
  },
  {
    number: 20,
    slug: 'nguyen-tac-thuc-te-cham-soc-co-the',
    moduleId: 'module-4',
    title: 'Những nguyên tắc thực tế để chăm sóc cơ thể',
    summary:
      'Mười nguyên tắc sức khỏe cộng đồng có nền tảng vững chắc nhất và lưu ý an toàn cấp cứu bắt buộc.',
    readMinutes: 5,
    learningObjectives: [
      'Ghi nhớ và điều chỉnh 10 nguyên tắc chăm sóc sức khỏe theo tuổi, bệnh nền và hoàn cảnh.',
      'Nhận diện các tình huống cấp cứu khẩn cấp không được trì hoãn.',
    ],
    intro: [
      {
        type: 'paragraph',
        text: 'Đây là các nguyên tắc sức khỏe cộng đồng có nền tảng tương đối vững; cách áp dụng cần điều chỉnh theo tuổi, bệnh nền, thể trạng, công việc và hoàn cảnh.',
      },
    ],
    sections: [
      {
        id: 'sec-20-1',
        heading: '20.1. Mười nguyên tắc nền tảng',
        blocks: [
          {
            type: 'list',
            ordered: true,
            items: [
              { lead: 'Không hút thuốc', text: 'tránh thuốc lá và khói thuốc thụ động.' },
              { lead: 'Vận động thường xuyên', text: 'kết hợp hoạt động aerobic và tăng cường cơ theo khả năng.' },
              { lead: 'Ăn đa dạng', text: 'ưu tiên thực phẩm ít chế biến, rau quả, đậu, ngũ cốc nguyên hạt và nguồn protein phù hợp.' },
              { lead: 'Ngủ đủ và đều', text: 'coi giấc ngủ là một phần của chăm sóc sức khỏe.' },
              { lead: 'Uống nước phù hợp', text: 'nhu cầu thay đổi theo thời tiết, vận động, chế độ ăn và bệnh lý.' },
              { lead: 'Tiêm chủng', text: 'theo khuyến cáo phù hợp với tuổi và nguy cơ.' },
              { lead: 'Khám dự phòng', text: 'lựa chọn sàng lọc dựa trên tuổi, giới tính sinh học, tiền sử và hướng dẫn y tế.' },
              { lead: 'Bảo vệ da và thính giác', text: 'chống nắng, tránh tiếng ồn lớn và dùng bảo hộ khi cần.' },
              { lead: 'Sử dụng thuốc có trách nhiệm', text: 'không tự lạm dụng kháng sinh, thuốc giảm đau hoặc thực phẩm bổ sung.' },
              { lead: 'Quan tâm sức khỏe tinh thần', text: 'tìm hỗ trợ chuyên môn khi triệu chứng kéo dài hoặc ảnh hưởng sinh hoạt.' },
            ],
          },
          {
            type: 'note',
            label: 'Lưu ý an toàn bắt buộc',
            text: 'Đây là tài liệu giáo dục, không thay thế khám, chẩn đoán hoặc điều trị. Đau ngực, khó thở nặng, dấu hiệu đột quỵ, mất ý thức, chảy máu nghiêm trọng hoặc phản ứng dị ứng nặng cần được cấp cứu.',
          },
        ],
      },
    ],
    trainingCase: {
      title: 'Tình huống đào tạo: Lập kế hoạch chăm sóc cá nhân trong 30 ngày',
      scenario:
        'Một học viên muốn áp dụng ngay cả 10 nguyên tắc cùng lúc từ ngày mai nhưng lo lắng dễ bỏ cuộc.',
      prompt: 'Cách tiếp cận nào bền vững và sát với tinh thần chương 20?',
      guidance:
        'Điều chỉnh linh hoạt theo thể trạng, công việc và hoàn cảnh cá nhân. Bắt đầu từ 2–3 thay đổi nền tảng khả thi nhất (như giờ ngủ cố định, vận động đều đặn và ăn đa dạng hơn) rồi duy trì thành thói quen dài hạn.',
    },
    quickCheck: {
      question: 'Những triệu chứng khẩn cấp nào cần đưa đi cấp cứu ngay lập tức?',
      answer:
        'Đau ngực, khó thở nặng, dấu hiệu đột quỵ, mất ý thức, chảy máu nghiêm trọng hoặc phản ứng dị ứng nặng.',
    },
    keyTakeaway:
      'Chăm sóc cơ thể hiệu quả nhất hiếm khi nằm ở những mẹo phức tạp; nó đến từ sự kiên trì với 10 nguyên tắc giản dị và biết tìm hỗ trợ chuyên môn đúng lúc.',
  },
];
