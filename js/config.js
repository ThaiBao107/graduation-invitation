/* ===== CHỈ CẦN SỬA FILE NÀY ĐỂ ĐỔI NỘI DUNG THIỆP =====
   Ảnh: bỏ vào assets/images/ rồi ghi tên file bên dưới. Chưa có ảnh thì trang tự hiện khung nền. */
window.INVITE = {
  cover: "Thiệp mời lễ tốt nghiệp",
  school: "Trường Đại Học Mở Thành Phố Hồ Chí Minh",
  classLine: "Khoa Học Máy tính · 2026",
  ceremony: "Lễ tốt nghiệp",
  name: "Nguyễn Thái Bảo",
  fullName: "Nguyễn Thái Bảo",
  initials: "TB",
  tagline: "Bốn năm đèn sách khép lại trong một cuộn bằng, mình muốn mở nó cùng bạn.",
  photo: "assets/images/main.jpg",
  music: "assets/music/thanh_xuan.mp3",   // nhạc nền; để "" nếu không dùng
  gallery: ["assets/images/g1.jpg","assets/images/g2.jpg","assets/images/g3.jpg","assets/images/g4.jpg","assets/images/g5.jpg","assets/images/g6.jpg","assets/images/g7.jpg","assets/images/g8.jpg"],
  info: [["Trường","Đại Học Mở Thành Phố Hồ Chí Minh"],["Ngành","Khoa học Máy tính"],["Niên khóa","2022 - 2026"]],
  guest: { name: "Bạn thân mến", note: "Một vị trí đẹp nhất đã sẵn sàng." }, // đổi nhanh bằng ?to=Tên
  letter: [
    "Ngày đầu tiên bước vào giảng đường, mình mang theo một cuốn vở trắng và rất nhiều bỡ ngỡ. Bốn năm sau, cuốn vở ấy đã kín chữ, và những gương mặt đi cùng mình suốt chặng đường đó là điều mình quý nhất.",
    "Ngày mình nhận tấm bằng đầu tiên, mình mong được ngẩng lên và thấy bạn ở đó. Kính mời bạn đến chung vui cùng mình."
  ],
  quote: { lines: ["Học để tìm ra giá trị của chính mình", "Cuộc đời dạy mình cách biến điều đó thành giá trị."] },
  event: {
    iso: "2027-01-16T13:00:00+07:00",
    venue: "Hội trường (Triệt) Trường Đại học Mở Thành Phố Hồ Chí Minh",
    address: "Số 97 Võ Văn Tần, P. Xuân Hòa, TP.HCM"
  },
  program: [
    ["Khai mạc buổi lễ","14:00"], ["Diễn văn của nhà trường","14:15"],
    ["Trao bằng tốt nghiệp","15:00"], ["Chụp ảnh lưu niệm cùng gia đình","16:00"]
  ],
  // rsvp: { deadline: "20/12", endpoint: "" },  // endpoint: dán URL Google Apps Script / form backend để nhận dữ liệu thật
  faq: [
    ["Khách mời nên mặc gì cho hợp?","Trang phục lịch sự, tông trầm hoặc trung tính. Hội trường (Triệt) ngoài trời nên bạn có thể mang thêm áo khoác mỏng và quạt Mini."],
    ["Mình nên đến lúc mấy giờ?","Mình đón khách từ 12:00, hoặc bạn có thể đến lúc 15:00 để có thể kịp chụp hình."],
    // ["Gửi xe ở đâu?","Bãi xe nằm ngay cổng chính của trường, nhân viên sẽ hướng dẫn bạn."]
  ],
  thanks: ["Cảm ơn bạn đã đồng hành cùng mình suốt bốn năm, từ trang vở trắng đầu tiên tới tấm bằng hôm nay.","Mong được gặp bạn trong ngày trọng đại này."],
  //link deloyments, tạo mới thi dán vào
  rsvp: { deadline: "10/01", endpoint: "https://script.google.com/macros/s/AKfycbwc8MCATbx2PxkZf0a9J-6LUEwLu5X7GtPaDwxa6pZLr76yxAHx0LGN_Ee7pGHKXon1aA/exec" },
    
  //Bãi giữ xe
  parking: [
  {  name: "Bãi giữ xe 1",
  note: "Bãi xe nằm ngay cổng chính, nhân viên sẽ hướng dẫn bạn.",
  map: "97 Võ Văn Tần, P. Xuân Hòa, TP.HCM"   },
  { name: "Bãi xe số 2", note: "Bãi giữ xe Công Viên Tao Đàn.", map: "Bãi gửi xe công viên Tao Đàn" }
  // hoặc tọa độ "vĩ độ,kinh độ"
  ],

};
