/**
 * MY FARM - Dữ liệu giống cây trồng, gói canh tác & thông tin dự án từ tài liệu SV_STARTUP IX
 */
window.MYFARM_DATA = {
  project: {
    brand: "MY FARM",
    coverTitle: "MYFRAM",
    slogan: "Gieo Trồng Qua Games - Thu Hoạch Tận Tay",
    competition: "Cuộc thi Học sinh, Sinh viên với Ý tưởng Khởi nghiệp Lần thứ IX (SV_STARTUP - Lần thứ IX)",
    school: "Trường Cao đẳng Công Thương TP. Hồ Chí Minh (HITU)",
    teamName: "Dream Hope",
    field: "Nông nghiệp, môi trường, năng lượng",
    location: "Khu đô thị Đại học Quốc gia TP.HCM (TP. Thủ Đức) — Lô thí điểm 500 m² (50 ô vườn)",
    date: "Tháng 11/2026",
    leader: {
      name: "Nguyễn Thanh Huấn",
      class: "CCQ2531C",
      major: "Quản trị Kinh doanh - Thương mại điện tử",
      phone: "0943.444.958",
      email: "th.huan.key@gmail.com",
      role: "Trưởng nhóm - Lên ý tưởng chính & Kiến trúc hệ thống (WebApp, Game, IoT, AI Agent)"
    },
    mentor: {
      name: "Nguyễn Phương Loan",
      role: "Cố vấn dự án",
      faculty: "Khoa Quản trị Kinh doanh",
      specialty: "Thương mại",
      phone: "0919.920.118",
      email: "nguyenphuongloan@hitu.edu.vn"
    },
    members: [
      { stt: 1, name: "Nguyễn Thanh Huấn", faculty: "QTKD", role: "Trưởng nhóm", task: "Lên ý tưởng chính, kiến trúc công nghệ & AI Agent" },
      { stt: 2, name: "Quách Thị Kim Chi", faculty: "QTKD", role: "Thành viên", task: "Nghiên cứu & phát triển (Truyền thông / Vận hành)" },
      { stt: 3, name: "Trần Khánh Hưng", faculty: "QTKD", role: "Thành viên", task: "Nghiên cứu & phát triển (Truyền thông / Thị trường)" },
      { stt: 4, name: "Nguyễn Thị Trinh", faculty: "QTKD", role: "Thành viên", task: "Nghiên cứu & phát triển (Vận hành / CSKH)" },
      { stt: 5, name: "Nguyễn Thúy Nhiên", faculty: "QTKD", role: "Thành viên", task: "Nghiên cứu & phát triển (Vận hành / Cộng đồng)" }
    ],
    innovations: [
      {
        title: "Từ 'Mua đứt bán đoạn' sang 'Sở hữu quá trình'",
        desc: "Khách hàng sở hữu quyền làm chủ mảnh vườn thực tế 5m²–10m² và trải nghiệm trọn vẹn hành trình tạo ra thực phẩm sạch."
      },
      {
        title: "Game hóa gắn với giá trị thật",
        desc: "Mọi thao tác chăm sóc trên giao diện Game 2D đều đồng bộ thành lệnh vận hành thực tế gửi về điện thoại nông dân và hệ thống tưới IoT."
      },
      {
        title: "Minh bạch hóa bằng dữ liệu sống",
        desc: "8 mắt Camera IP góc rộng/PTZ phủ sóng 100% 50 ô vườn kết hợp cảm biến IoT, mã QR định danh và lịch sử bón phân sinh học."
      },
      {
        title: "Trợ lý AI Agent cá nhân hóa",
        desc: "Tự động nhắc lịch chăm sóc theo chu kỳ từng giống cây, giải đáp sâu bệnh tức thì và gợi ý thực đơn từ rau sắp thu hoạch."
      }
    ],
    impacts: [
      { label: "Hóa chất độc hại", value: "Giảm 100%", note: "Phân bón hữu cơ & chế phẩm sinh học chuẩn VietGAP/Organic" },
      { label: "Lượng nước tưới", value: "Tiết kiệm 40% - 50%", note: "Nhờ cảm biến độ ẩm IoT & tưới nhỏ giọt chính xác từng luống" },
      { label: "Bao bì thân thiện", value: "100% Giấy & Sinh học", note: "Thu hoạch đúng nhu cầu đặt trước, giảm rác thải nhựa dùng một lần" },
      { label: "Hòa vốn vận hành", value: "~38,5 khách hàng", note: "Thử nghiệm 50 ô tại Làng ĐH, nhân rộng 200 khách Năm 1 -> 2.500 khách Năm 3" }
    ],
    roadmap: [
      { phase: "Giai đoạn 1", time: "Tháng 1", title: "Xây dựng Hạ tầng & MVP", kpi: "100% hạ tầng 50 ô vườn (500 m²), WebApp & Camera >99%, 15 khách đặt cọc sớm." },
      { phase: "Giai đoạn 2", time: "Tháng 2 - 4", title: "Vận hành Thí điểm & Tối ưu", kpi: "Đạt >39 khách hàng (chạm điểm hòa vốn ở Tháng 4), hài lòng rau >90%." },
      { phase: "Giai đoạn 3", time: "Tháng 5 - 6", title: "Lấp đầy Công suất & Đóng gói", kpi: "50/50 khách hoạt động, 4 tour trải nghiệm cuối tuần, gia hạn sau 3 tháng >75%." },
      { phase: "Giai đoạn 4", time: "Tháng 7 - 12", title: "Nhân rộng Mô hình Vệ tinh", kpi: "Liên kết 2 farm vệ tinh Củ Chi/Bình Dương (3.000 m²), 200 khách & 3 hợp đồng B2B." }
    ]
  },

  packages: [
    {
      id: "basic",
      name: "Gói Trải Nghiệm (Basic)",
      area: "5 m²",
      plots: 4,
      price: 499000,
      priceText: "499.000 VNĐ/tháng",
      yieldCommit: "8 - 10 kg/tháng",
      harvestFreq: "2 lần thu hoạch & giao/tháng",
      shipFee: "25.000 VNĐ/chuyến",
      cameraFeature: "Camera chung phân khu + Nhật ký IoT",
      aiFeature: "Nhắc lịch chăm sóc cơ bản"
    },
    {
      id: "standard",
      name: "Gói Gia Đình (Standard)",
      area: "7 m²",
      plots: 4,
      price: 799000,
      priceText: "799.000 VNĐ/tháng",
      yieldCommit: "12 - 15 kg/tháng",
      harvestFreq: "4 lần thu hoạch & giao/tháng",
      shipFee: "15.000 VNĐ/chuyến",
      cameraFeature: "Camera góc rộng HD theo dõi luống",
      aiFeature: "AI nhắc lịch & hỏi đáp sâu bệnh"
    },
    {
      id: "premier",
      name: "Gói Chuyên Biệt (Premier)",
      area: "10 m²",
      plots: 4,
      price: 1199000,
      priceText: "1.199.000 VNĐ/tháng",
      yieldCommit: "18 - 22 kg/tháng",
      harvestFreq: "4 lần thu hoạch/tháng",
      shipFee: "Miễn phí giao hàng tận nhà",
      cameraFeature: "Ưu tiên góc quay Camera PTZ riêng",
      aiFeature: "Thực đơn AI cá nhân hóa chuyên sâu"
    }
  ],

  crops: [
    {
      id: "cai-ngot",
      name: "Cải Ngọt Hữu Cơ",
      latin: "Brassica integrifolia",
      category: "Rau ăn lá",
      tier: "Phổ thông",
      cycleDays: 30,
      yieldPerPlotKg: 2.8,
      idealMoisture: [65, 78],
      idealTemp: [22, 30],
      waterSavingsPct: 44,
      maxHeightCm: 28,
      color: "#22c55e",
      accentColor: "#15803d",
      svgType: "leafy-brassica",
      nutrition: "Giàu Vitamin A, C, K, chất xơ và canxi giúp tăng sức đề kháng cho trẻ nhỏ.",
      careSummary: "Ưa ẩm đều, tưới nhỏ giọt 2 lần/ngày (sáng sớm & chiều mát). Bón phân trùn quế hữu cơ ở ngày 8 và ngày 18.",
      pestNotes: "Dễ gặp bọ nhảy nếu trồng ngoài trời — tại MY FARM được bảo vệ 100% trong nhà lưới chống côn trùng và phun dịch tỏi ớt sinh học định kỳ.",
      recipes: [
        "Canh cải ngọt nấu thịt bằm gừng ấm",
        "Cải ngọt xào nấm đông cô dầu hào chay",
        "Cải ngọt luộc chấm trứng dầm nước mắm"
      ],
      stages: [
        { dayStart: 0, dayEnd: 3, name: "Gieo hạt & Ủ ẩm", stageKey: "seed", desc: "Hạt giống chuẩn VietGAP được gieo theo hàng trên luống đất tơi xốp phủ trấu hun." },
        { dayStart: 4, dayEnd: 8, name: "Nảy mầm lá mầm", stageKey: "sprout", desc: "Hai lá mầm xanh non vươn lên. Hệ thống phun sương IoT giữ ẩm đất ổn định ~72%." },
        { dayStart: 9, dayEnd: 16, name: "Cây con bén rễ", stageKey: "seedling", desc: "Xuất hiện 3–4 lá thật. Tiến hành tỉa thưa và bổ sung phân trùn quế sinh học đợt 1." },
        { dayStart: 17, dayEnd: 25, name: "Phát triển thân lá", stageKey: "vegetative", desc: "Tán lá mở rộng nhanh, thân mập và xanh mướt. Cảm biến IoT tối ưu lượng nước tiết kiệm 44%." },
        { dayStart: 26, dayEnd: 30, name: "Sẵn sàng thu hoạch", stageKey: "harvest", desc: "Cây đạt độ giòn ngọt cao nhất (25–28 cm), không dư lượng nitrat, sẵn sàng cắt và đóng gói QR." }
      ]
    },
    {
      id: "xa-lach-thuy-tinh",
      name: "Xà Lách Thủy Tinh",
      latin: "Lactuca sativa",
      category: "Rau ăn lá",
      tier: "Đặc sản hữu cơ",
      cycleDays: 35,
      yieldPerPlotKg: 2.5,
      idealMoisture: [68, 82],
      idealTemp: [18, 27],
      waterSavingsPct: 48,
      maxHeightCm: 24,
      color: "#84cc16",
      accentColor: "#4d7c0f",
      svgType: "lettuce-crisp",
      nutrition: "Chứa nhiều folate, beta-carotene, chất chống oxy hóa; lá giòn mọng nước, ít calo cho người ăn eat-clean.",
      careSummary: "Cần giữ mát vùng rễ bằng tưới nhỏ giọt kết hợp phun sương làm mát nhà màng vào buổi trưa nắng TP.HCM.",
      pestNotes: "Nhạy cảm với nấm thối nhũn nếu úng nước; cảm biến độ ẩm tự động ngắt van điện từ khi độ ẩm vượt 82%.",
      recipes: [
        "Salad xà lách thủy tinh ức gà áp chảo sốt mè rang",
        "Bánh mì kẹp xà lách giòn & trứng ốp la",
        "Cuốn diếp thanh mát chuẩn vị gia đình"
      ],
      stages: [
        { dayStart: 0, dayEnd: 4, name: "Gieo hạt bọc viên", stageKey: "seed", desc: "Hạt giống xà lách thủy tinh được đặt nhẹ trên giá thể hữu cơ giàu mùn." },
        { dayStart: 5, dayEnd: 10, name: "Nảy mầm xanh non", stageKey: "sprout", desc: "Mầm lá tròn màu xanh ngọc nhú lên, cần che lưới giảm 30% cường độ nắng gắt." },
        { dayStart: 11, dayEnd: 20, name: "Xòe tán hoa hồng", stageKey: "seedling", desc: "Các lớp lá xoăn nhẹ xếp vòng tròn, bổ sung dịch đạm cá sinh học loãng." },
        { dayStart: 21, dayEnd: 29, name: "Cuốn búp giòn ngọt", stageKey: "vegetative", desc: "Lá dày, gân lá mọng nước tạo dáng hoa hồng đặc trưng, giữ ẩm ổn định 75%." },
        { dayStart: 30, dayEnd: 35, name: "Đạt chuẩn thu hoạch", stageKey: "harvest", desc: "Búp xà lách căng giòn, vị ngọt thanh không đắng, cắt gốc vào sáng sớm để giữ độ tươi." }
      ]
    },
    {
      id: "rau-muong-huu-co",
      name: "Rau Muống Hạt Xanh",
      latin: "Ipomoea aquatica",
      category: "Rau ăn lá",
      tier: "Phổ thông",
      cycleDays: 24,
      yieldPerPlotKg: 3.4,
      idealMoisture: [72, 86],
      idealTemp: [24, 34],
      waterSavingsPct: 41,
      maxHeightCm: 34,
      color: "#16a34a",
      accentColor: "#14532d",
      svgType: "water-spinach",
      nutrition: "Dồi dào sắt, chất xơ và vitamin C; cực kỳ dễ trồng và cho năng suất thu hoạch nhanh nhất vườn.",
      careSummary: "Phát triển rất mạnh trong khí hậu nhiệt đới TP.HCM, ưa ẩm cao và ánh sáng đầy đủ.",
      pestNotes: "Ít sâu bệnh trong nhà lưới; có thể thu hoạch cắt chừa gốc để tái sinh thêm lứa phụ.",
      recipes: [
        "Rau muống xào tỏi giòn xanh",
        "Rau muống luộc dầm sấu / chanh tỏi ớt",
        "Nộm rau muống bò bóp thấu"
      ],
      stages: [
        { dayStart: 0, dayEnd: 2, name: "Ngâm ủ & Gieo sạ", stageKey: "seed", desc: "Hạt giống rau muống được ngâm ấm 6 giờ trước khi gieo đều theo rạch." },
        { dayStart: 3, dayEnd: 6, name: "Vươn mầm lá chẻ", stageKey: "sprout", desc: "Lá mầm chữ V đặc trưng bật lên đồng loạt sau 3 ngày giữ ẩm." },
        { dayStart: 7, dayEnd: 13, name: "Phát triển đốt thân", stageKey: "seedling", desc: "Thân vươn cao 12–15 cm, lá thon dài xanh bóng, bổ sung phân hữu cơ vi sinh." },
        { dayStart: 14, dayEnd: 20, name: "Khép tán dày đặc", stageKey: "vegetative", desc: "Ngọn mập non, độ ẩm đất được duy trì đều ở ngưỡng 78% nhờ ống nhỏ giọt." },
        { dayStart: 21, dayEnd: 24, name: "Thu hoạch non giòn", stageKey: "harvest", desc: "Chiều cao đạt 30–34 cm, ngọn non mềm không xơ, đóng gói giấy định danh giao ngay." }
      ]
    },
    {
      id: "ca-chua-bi-nova",
      name: "Cà Chua Bi Nova",
      latin: "Solanum lycopersicum",
      category: "Rau ăn quả",
      tier: "Đặc sản hữu cơ",
      cycleDays: 55,
      yieldPerPlotKg: 4.2,
      idealMoisture: [60, 74],
      idealTemp: [21, 29],
      waterSavingsPct: 50,
      maxHeightCm: 85,
      color: "#ef4444",
      accentColor: "#b91c1c",
      svgType: "cherry-tomato",
      nutrition: "Giàu Lycopene, Vitamin C và Kali; vị ngọt thanh tự nhiên, trẻ nhỏ rất thích ăn tươi tại bàn.",
      careSummary: "Cần làm giàn leo chữ A, tỉa chồi nách ở ngày 22 và tăng cường kali sinh học khi cây bắt đầu ra hoa.",
      pestNotes: "Kiểm soát bọ phấn trắng qua bẫy dính vàng sinh học và kiểm tra mặt dưới lá định kỳ.",
      recipes: [
        "Salad cà chua bi phô mai mozzarella sốt pesto",
        "Trứng sốt cà chua bi ăn kèm cơm nóng",
        "Nước ép cà chua bi mật ong đẹp da"
      ],
      stages: [
        { dayStart: 0, dayEnd: 6, name: "Gieo ươm khay mầm", stageKey: "seed", desc: "Hạt giống cà chua bi F1 hữu cơ ươm trong viên nén xơ dừa giữ ấm." },
        { dayStart: 7, dayEnd: 15, name: "Ra lá thật & Hạ thổ", stageKey: "sprout", desc: "Cây con cao 8–10 cm được chuyển ra luống chính và gắn đầu nhỏ giọt riêng." },
        { dayStart: 16, dayEnd: 28, name: "Leo giàn & Tỉa nhánh", stageKey: "seedling", desc: "Nông dân buộc dây dẫn thân leo giàn, tỉa chồi nách để tập trung dinh dưỡng." },
        { dayStart: 29, dayEnd: 44, name: "Ra hoa & Đậu chùm quả", stageKey: "vegetative", desc: "Hoa vàng nở rộ thành chùm, quả non xanh hình thành, bổ sung kali hữu cơ." },
        { dayStart: 45, dayEnd: 55, name: "Quả chín đỏ mọng", stageKey: "harvest", desc: "Chùm quả chuyển đỏ cam bóng đẹp, độ ngọt Brix >7.5, sẵn sàng thu hái từng đợt." }
      ]
    },
    {
      id: "dua-leo-baby",
      name: "Dưa Leo Baby Nhật",
      latin: "Cucumis sativus",
      category: "Rau ăn quả",
      tier: "Đặc sản hữu cơ",
      cycleDays: 45,
      yieldPerPlotKg: 4.6,
      idealMoisture: [65, 78],
      idealTemp: [23, 32],
      waterSavingsPct: 46,
      maxHeightCm: 110,
      color: "#10b981",
      accentColor: "#047857",
      svgType: "baby-cucumber",
      nutrition: "95% là nước tinh khiết cùng vitamin K và khoáng chất; vỏ mỏng ít hạt, ăn sống cực giòn ngọt.",
      careSummary: "Tưới nhỏ giọt đều mỗi ngày để quả không bị đắng; buộc ngọn leo giàn lưới khi cây đạt 25 cm.",
      pestNotes: "Phòng ngừa sương mai bằng chế phẩm nấm đối kháng Trichoderma trong đất.",
      recipes: [
        "Dưa leo baby trộn mè rang kiểu Nhật",
        "Gỏi dưa leo tôm thịt thanh mát",
        "Nước detox dưa leo bạc hà cho dân văn phòng"
      ],
      stages: [
        { dayStart: 0, dayEnd: 4, name: "Gieo hạt trực tiếp", stageKey: "seed", desc: "Hạt dưa leo baby gieo sâu 1,5 cm trên luống đất phủ màng hữu cơ." },
        { dayStart: 5, dayEnd: 11, name: "Nảy mầm lá nhám", stageKey: "sprout", desc: "Cây mở 2 lá mầm to khỏe và bắt đầu nhú lá thật có lông tơ mịn." },
        { dayStart: 12, dayEnd: 22, name: "Bám tua cuốn leo giàn", stageKey: "seedling", desc: "Tua cuốn bám vào lưới giàn thẳng đứng, thân vươn nhanh 3–4 cm/ngày." },
        { dayStart: 23, dayEnd: 35, name: "Ra hoa cái & Nuôi trái", stageKey: "vegetative", desc: "Hoa vàng nở dọc nách lá, trái non thuôn dài hình thành rất nhanh." },
        { dayStart: 36, dayEnd: 45, name: "Thu hoạch trái giòn ngọt", stageKey: "harvest", desc: "Trái dài 10–12 cm xanh bóng, giòn tan không chát, hái liên tục nhiều ngày." }
      ]
    },
    {
      id: "cai-bo-xoi",
      name: "Cải Bó Xôi (Spinach)",
      latin: "Spinacia oleracea",
      category: "Rau ăn lá",
      tier: "Đặc sản hữu cơ",
      cycleDays: 38,
      yieldPerPlotKg: 2.3,
      idealMoisture: [64, 76],
      idealTemp: [18, 26],
      waterSavingsPct: 47,
      maxHeightCm: 22,
      color: "#059669",
      accentColor: "#064e3b",
      svgType: "spinach",
      nutrition: "Siêu thực phẩm giàu sắt, magie, vitamin K và lutein; lựa chọn hàng đầu cho thực đơn ăn dặm của bé.",
      careSummary: "Ưa khí hậu mát nhẹ dưới lưới cắt nắng 40%, đất giàu mùn hữu cơ tơi xốp thoát nước tốt.",
      pestNotes: "Không để nước đọng trên tán lá vào ban đêm để tránh đốm lá.",
      recipes: [
        "Cháo cải bó xôi cá hồi cho bé",
        "Smoothie xanh cải bó xôi chuối yến mạch",
        "Trứng cuộn cải bó xôi phô mai"
      ],
      stages: [
        { dayStart: 0, dayEnd: 5, name: "Ủ lạnh & Gieo hạt", stageKey: "seed", desc: "Hạt cải bó xôi được xử lý nhiệt mát giúp tăng tỷ lệ nảy mầm trên 92%." },
        { dayStart: 6, dayEnd: 12, name: "Mầm lá thon dài", stageKey: "sprout", desc: "Hai lá mầm mảnh vươn lên, bắt đầu hình thành lá thật bầu dục." },
        { dayStart: 13, dayEnd: 22, name: "Phát triển cụm lá gốc", stageKey: "seedling", desc: "Cụm lá xanh đậm dày dặn hình thành gần mặt luống." },
        { dayStart: 23, dayEnd: 32, name: "Lá xanh đậm giàu sắt", stageKey: "vegetative", desc: "Bản lá rộng dày mọng, tích lũy hàm lượng dinh dưỡng tối đa." },
        { dayStart: 33, dayEnd: 38, name: "Thu hoạch nguyên bụi", stageKey: "harvest", desc: "Bụi cải bó xôi đạt 20–22 cm, lá xanh thẫm mềm ngọt, an toàn tuyệt đối cho trẻ nhỏ." }
      ]
    },
    {
      id: "rau-den-do",
      name: "Rau Dền Đỏ Hữu Cơ",
      latin: "Amaranthus tricolor",
      category: "Rau ăn lá",
      tier: "Phổ thông",
      cycleDays: 26,
      yieldPerPlotKg: 3.1,
      idealMoisture: [62, 76],
      idealTemp: [24, 35],
      waterSavingsPct: 45,
      maxHeightCm: 30,
      color: "#db2777",
      accentColor: "#831843",
      svgType: "red-amaranth",
      nutrition: "Giàu sắc tố Anthocyanin chống oxy hóa, canxi và sắt giúp thanh nhiệt và bổ máu.",
      careSummary: "Chịu nắng tốt, phát triển khỏe mạnh ở TP.HCM, ít tốn công chăm sóc và tiết kiệm nước.",
      pestNotes: "Rất khỏe, hầu như ít sâu bệnh nhờ lá có sắc tố tự nhiên và được che lưới chắn côn trùng.",
      recipes: [
        "Canh rau dền đỏ nấu tôm tươi ngọt nước",
        "Rau dền đỏ luộc chấm kho quẹt",
        "Canh rau dền mồng tơi thịt bằm"
      ],
      stages: [
        { dayStart: 0, dayEnd: 3, name: "Gieo hạt trộn tro trấu", stageKey: "seed", desc: "Hạt dền đỏ siêu nhỏ được trộn tro trấu rải đều trên mặt luống phẳng." },
        { dayStart: 4, dayEnd: 7, name: "Nảy mầm tím hồng", stageKey: "sprout", desc: "Thảm mầm non ánh sắc đỏ tía phủ xanh luống vườn." },
        { dayStart: 8, dayEnd: 14, name: "Vươn thân & Tỉa thưa", stageKey: "seedling", desc: "Cây con cao 10 cm, tỉa thưa để từng cây có không gian bung tán." },
        { dayStart: 15, dayEnd: 21, name: "Lá đỏ rực rỡ", stageKey: "vegetative", desc: "Thân mềm mập, lá tim đỏ tím nổi bật dưới ánh nắng nhà màng." },
        { dayStart: 22, dayEnd: 26, name: "Thu hoạch non mềm", stageKey: "harvest", desc: "Đạt chiều cao 28–30 cm, thân non ngọt, giàu dưỡng chất sẵn sàng lên mâm cơm." }
      ]
    },
    {
      id: "hung-que-hanh-la",
      name: "Combo Húng Quế & Hành Lá",
      latin: "Ocimum basilicum & Allium fistulosum",
      category: "Rau gia vị",
      tier: "Phổ thông",
      cycleDays: 28,
      yieldPerPlotKg: 1.8,
      idealMoisture: [60, 74],
      idealTemp: [22, 33],
      waterSavingsPct: 43,
      maxHeightCm: 32,
      color: "#14b8a6",
      accentColor: "#0f766e",
      svgType: "herbs-combo",
      nutrition: "Tinh dầu tự nhiên kháng khuẩn, kích thích tiêu hóa và làm dậy hương vị mọi bữa cơm gia đình.",
      careSummary: "Cắt ngọn húng quế ở ngày 18 giúp cây đẻ nhánh gấp đôi; hành lá ưa đất tơi thoát nước tốt.",
      pestNotes: "Hương tinh dầu tự nhiên của húng quế còn giúp xua đuổi côn trùng cho các ô luống lân cận.",
      recipes: [
        "Phở bò / Hủ tiếu nóng ăn kèm húng quế tươi",
        "Trứng chiên hành lá thơm lừng",
        "Mỡ hành ăn cơm tấm / cà tím nướng"
      ],
      stages: [
        { dayStart: 0, dayEnd: 3, name: "Gieo hạt & Cắm gốc hành", stageKey: "seed", desc: "Kết hợp gieo hạt húng quế hữu cơ và xuống giống hành hương tuyển chọn." },
        { dayStart: 4, dayEnd: 9, name: "Bật chồi xanh thơm", stageKey: "sprout", desc: "Ống hành vươn lá mới, mầm húng quế tỏa hương thơm dịu nhẹ." },
        { dayStart: 10, dayEnd: 17, name: "Đẻ nhánh sum suê", stageKey: "seedling", desc: "Bụi hành đẻ nhánh, ngọn húng quế vươn cao chuẩn bị bấm đọt." },
        { dayStart: 18, dayEnd: 23, name: "Bung tán tinh dầu", stageKey: "vegetative", desc: "Lá húng quế dày bóng giàu tinh dầu, hành lá thẳng đứng xanh mướt." },
        { dayStart: 24, dayEnd: 28, name: "Thu hoạch hái tỉa", stageKey: "harvest", desc: "Thu hoạch combo gia vị tươi thơm giao kèm mỗi chuyến rau sạch hàng tuần." }
      ]
    }
  ]
};
