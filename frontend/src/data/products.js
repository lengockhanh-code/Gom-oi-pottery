/* ==========================================================================
   Gốm Lạc Việt — Categories & Product Catalog (window.GOM_CATEGORIES, window.GOM_PRODUCTS)
   Classic script (compatible with both http:// and file://)
   ========================================================================== */

(function (global) {
  'use strict';

  global.GOM_CATEGORIES = [
    {
      id: 'binh-hoa',
      name: 'Bình hoa nghệ thuật',
      shortDesc: 'Bình gốm vuốt tay, men ngọc & men lam cổ'
    },
    {
      id: 'am-tra',
      name: 'Bộ ấm trà đạo',
      shortDesc: 'Ấm tử sa, men tro giữ nhiệt & hương trà'
    },
    {
      id: 'bat-dia',
      name: 'Bát đĩa bàn ăn',
      shortDesc: 'Sứ sạch không chì, an toàn máy rửa bát'
    },
    {
      id: 'chau-cay',
      name: 'Chậu cây trang trí',
      shortDesc: 'Đất nung thoáng khí & chậu gốm nội thất'
    },
    {
      id: 'qua-tang',
      name: 'Quà tặng gốm cao cấp',
      shortDesc: 'Hộp quà thủ công tinh tế cho đối tác & người thân'
    }
  ];

  global.GOM_PRODUCTS = [
  {
    "id": "com-001",
    "name": "Cốc sứ trơn (250ml)",
    "category": "bat-dia",
    "categoryLabel": "Bát đĩa bàn ăn",
    "price": 45000,
    "rating": 4.9,
    "reviewCount": 38,
    "shortDesc": "Cốc gốm sứ dáng tối giản, phủ men trơn thanh lịch, giữ nhiệt tốt, phù hợp sử dụng hàng ngày tại nhà hoặc văn phòng.",
    "description": "Cốc gốm sứ dáng tối giản, phủ men trơn thanh lịch, giữ nhiệt tốt, phù hợp sử dụng hàng ngày tại nhà hoặc văn phòng.",
    "images": [
      "public/assets/images/com-01.jpg"
    ],
    "specs": {
      "material": "Gốm sứ cao cấp",
      "glaze": "Men trơn bóng tự nhiên",
      "firingTemp": "1.250°C",
      "dimensions": "Dung tích 250ml",
      "origin": "Việt Nam"
    },
    "inStock": true,
    "preOrder": false,
    "featured": true,
    "bestSeller": true,
    "reviews": []
  },
  {
    "id": "com-002",
    "name": "Cốc quai thủ công có hoạ tiết",
    "category": "bat-dia",
    "categoryLabel": "Bát đĩa bàn ăn",
    "price": 65000,
    "rating": 4.9,
    "reviewCount": 27,
    "shortDesc": "Cốc gốm chế tác thủ công, thiết kế quai cầm chắc chắn kết hợp họa tiết vẽ tay độc bản, mang đậm nét mộc mạc, tinh tế.",
    "description": "Cốc gốm chế tác thủ công, thiết kế quai cầm chắc chắn kết hợp họa tiết vẽ tay độc bản, mang đậm nét mộc mạc, tinh tế.",
    "images": [
      "public/assets/images/com-02.jpg"
    ],
    "specs": {
      "material": "Gốm thủ công",
      "glaze": "Men vẽ tay dưới men",
      "firingTemp": "1.250°C",
      "dimensions": "Dung tích 280ml",
      "origin": "Việt Nam"
    },
    "inStock": true,
    "preOrder": false,
    "featured": true,
    "bestSeller": true,
    "reviews": []
  },
  {
    "id": "com-003",
    "name": "Bát ăn cơm",
    "category": "bat-dia",
    "categoryLabel": "Bát đĩa bàn ăn",
    "price": 45000,
    "rating": 4.8,
    "reviewCount": 45,
    "shortDesc": "Bát gốm kích thước tiêu chuẩn cho bữa cơm gia đình, chất men bền đẹp, an toàn cho sức khỏe và dễ vệ sinh.",
    "description": "Bát gốm kích thước tiêu chuẩn cho bữa cơm gia đình, chất men bền đẹp, an toàn cho sức khỏe và dễ vệ sinh.",
    "images": [
      "public/assets/images/com-03.jpg"
    ],
    "specs": {
      "material": "Gốm sứ sạch không chì",
      "glaze": "Men bền đẹp, an toàn thực phẩm",
      "firingTemp": "1.250°C",
      "dimensions": "Đường kính 11.5 cm × Cao 6 cm",
      "origin": "Việt Nam"
    },
    "inStock": true,
    "preOrder": false,
    "featured": true,
    "bestSeller": true,
    "reviews": []
  },
  {
    "id": "com-004",
    "name": "Đĩa (Size 18)",
    "category": "bat-dia",
    "categoryLabel": "Bát đĩa bàn ăn",
    "price": 75000,
    "rating": 4.9,
    "reviewCount": 31,
    "shortDesc": "Đĩa tròn đường kính 18cm, bề mặt men láng mịn, thích hợp bày trí món ăn nhẹ, bánh ngọt hoặc decor bàn ăn.",
    "description": "Đĩa tròn đường kính 18cm, bề mặt men láng mịn, thích hợp bày trí món ăn nhẹ, bánh ngọt hoặc decor bàn ăn.",
    "images": [
      "public/assets/images/dinner-plate-glazed-18-v5.png"
    ],
    "specs": {
      "material": "Gốm sứ cao cấp",
      "glaze": "Men láng mịn",
      "firingTemp": "1.250°C",
      "dimensions": "Đường kính 18 cm",
      "origin": "Việt Nam"
    },
    "inStock": true,
    "preOrder": false,
    "featured": true,
    "bestSeller": false,
    "reviews": []
  },
  {
    "id": "com-005",
    "name": "Bình hoa nghệ thuật",
    "category": "binh-hoa",
    "categoryLabel": "Bình hoa nghệ thuật",
    "price": 350000,
    "rating": 5,
    "reviewCount": 19,
    "shortDesc": "Bình gốm tạo hình độc đáo với hiệu ứng men hỏa biến/men mộc tự nhiên, tạo điểm nhấn nghệ thuật cho không gian sống.",
    "description": "Bình gốm tạo hình độc đáo với hiệu ứng men hỏa biến/men mộc tự nhiên, tạo điểm nhấn nghệ thuật cho không gian sống.",
    "images": [
      "public/assets/images/com-05.jpg"
    ],
    "specs": {
      "material": "Đất sét tinh luyện",
      "glaze": "Men hỏa biến / men mộc tự nhiên",
      "firingTemp": "1.260°C",
      "dimensions": "Cao 24 cm",
      "origin": "Việt Nam"
    },
    "inStock": true,
    "preOrder": false,
    "featured": true,
    "bestSeller": true,
    "reviews": []
  },
  {
    "id": "com-006",
    "name": "Chậu cây để bàn",
    "category": "chau-cay",
    "categoryLabel": "Chậu cây trang trí",
    "price": 35000,
    "rating": 4.8,
    "reviewCount": 52,
    "shortDesc": "Chậu gốm mini xinh xắn có lỗ thoát nước, thích hợp trồng sen đá, xương rồng hoặc cây cảnh nhỏ trang trí bàn làm việc.",
    "description": "Chậu gốm mini xinh xắn có lỗ thoát nước, thích hợp trồng sen đá, xương rồng hoặc cây cảnh nhỏ trang trí bàn làm việc.",
    "images": [
      "public/assets/images/desktop-white-ceramic-planter-v2.jpg"
    ],
    "specs": {
      "material": "Gốm đất nung / gốm men",
      "glaze": "Men mộc thoáng khí",
      "firingTemp": "1.150°C",
      "dimensions": "Đường kính 9 cm × Cao 8 cm",
      "origin": "Việt Nam"
    },
    "inStock": true,
    "preOrder": false,
    "featured": true,
    "bestSeller": true,
    "reviews": []
  },
  {
    "id": "com-007",
    "name": "Chậu gốm tráng men",
    "category": "chau-cay",
    "categoryLabel": "Chậu cây trang trí",
    "price": 135000,
    "rating": 4.9,
    "reviewCount": 24,
    "shortDesc": "Chậu gốm men xanh ngọc nhạt, dáng trụ bo mềm và bề mặt trơn tối giản, thanh lịch cho góc bàn hoặc phòng khách.",
    "description": "Chậu gốm tráng men xanh ngọc nhạt với dáng trụ bo đáy, miệng tròn và bề mặt men trơn. Không trang trí hoa văn cầu kỳ, sắc men dịu giúp tôn màu xanh của cây và dễ kết hợp với nội thất gỗ, đá hoặc tông trung tính. Giá tính cho một chậu.",
    "images": [
      "public/assets/images/minimal-celadon-planter-v3.webp"
    ],
    "specs": {
      "material": "Gốm sứ bền màu",
      "glaze": "Men xanh ngọc nhạt, bề mặt trơn",
      "firingTemp": "1.220°C",
      "dimensions": "Đường kính 14,5 cm × Cao 14,2 cm",
      "origin": "Việt Nam"
    },
    "inStock": true,
    "preOrder": false,
    "featured": true,
    "bestSeller": false,
    "reviews": []
  },
  {
    "id": "com-008",
    "name": "Bộ quà tặng: 6 chén + 1 ấm trà",
    "category": "qua-tang",
    "categoryLabel": "Quà tặng gốm cao cấp",
    "price": 550000,
    "rating": 5,
    "reviewCount": 33,
    "shortDesc": "Bộ trà gồm 1 ấm và 6 chén men trắng trơn, kèm đĩa lót đồng bộ. Dáng thanh thoát, ít chi tiết, phù hợp tiếp khách và làm quà tặng.",
    "description": "Bộ trà sứ men trắng trơn gồm một ấm có nắp, sáu chén có quai và đĩa lót đồng bộ. Thân ấm cân đối, vòi rót cong và quai cầm mềm mại tạo vẻ thanh lịch. Bề mặt không hoa văn, không viền vàng, phù hợp với không gian tiếp khách và bàn trà tông trung tính.",
    "images": [
      "public/assets/images/minimal-white-tea-set-v4.jpg"
    ],
    "specs": {
      "material": "Gốm sứ cao cấp",
      "glaze": "Men trắng trơn đồng bộ",
      "firingTemp": "1.250°C",
      "dimensions": "1 ấm trà + 6 chén + 7 đĩa lót đồng bộ",
      "origin": "Việt Nam"
    },
    "inStock": true,
    "preOrder": false,
    "featured": true,
    "bestSeller": true,
    "reviews": []
  },
  {
    "id": "glv-001",
    "name": "Bình Hoa Men Ngọc Lục Bảo Dáng Trụ",
    "category": "binh-hoa",
    "categoryLabel": "Bình hoa nghệ thuật",
    "price": 270000,
    "originalPrice": null,
    "badge": "Đặt trước",
    "rating": 4.9,
    "reviewCount": 42,
    "shortDesc": "Bình hoa vuốt tay thủ công phủ men ngọc rạn nhẹ, phù hợp cắm hoa sen, đào hoặc cành lá nghệ thuật.",
    "description": "Tác phẩm được nghệ nhân Bát Tràng vuốt tay từ nguồn đất sét trắng chọn lọc, sau đó tráng lớp men ngọc lục bảo pha chế từ khoáng thạch tự nhiên. Khi nung ở 1.250°C, bề mặt men hình thành độ bóng sâu dịu mắt cùng những đường vân rạn tự nhiên độc đáo ở mỗi chiếc bình.",
    "images": ["public/assets/images/catalog-glv-001-v3.jpg"],
    "specs": {
      "material": "Đất sét trắng Bát Tràng tinh luyện",
      "glaze": "Men ngọc khoáng tự nhiên không chì",
      "firingTemp": "1.250°C trong 22 giờ",
      "dimensions": "Cao 28 cm × Đường kính miệng 11 cm",
      "origin": "Làng gốm Bát Tràng, Gia Lâm, Hà Nội"
    },
    "variants": [
      {
        "name": "Men Ngọc Lục Bảo",
        "colorHex": "#5E7860",
        "priceDelta": 0
      },
      {
        "name": "Men Trắng Sữa Mộc",
        "colorHex": "#EAE3D5",
        "priceDelta": 0
      },
      {
        "name": "Men Nâu Đất Nung",
        "colorHex": "#8C4A27",
        "priceDelta": 60000
      }
    ],
    "inStock": true,
    "featured": false,
    "bestSeller": true,
    "reviews": [
      {
        "author": "Chị Minh Anh (Hà Nội)",
        "date": "14/11/2026",
        "rating": 5,
        "comment": "Màu men bên ngoài rất sang, cắm hoa ly hay cành khô đều nổi bật. Đóng gói 3 lớp xốp cực kỳ cẩn thận."
      },
      {
        "author": "Anh Quốc Bảo (TP.HCM)",
        "date": "02/11/2026",
        "rating": 5,
        "comment": "Gốm dày dặn, cầm rất chắc tay. Đặt ở phòng khách nhìn ấm hẳn không gian."
      },
      {
        "author": "Chị Lan Phương (Đà Nẵng)",
        "date": "21/10/2026",
        "rating": 5,
        "comment": "Đã mua thêm chiếc thứ hai làm quà tân gia, bạn mình rất thích."
      }
    ],
    "preOrder": true
  },
  {
    "id": "glv-002",
    "name": "Bình Gốm Hoa Chu Đậu Men Lam Cổ",
    "category": "binh-hoa",
    "categoryLabel": "Bình hoa nghệ thuật",
    "price": 650000,
    "originalPrice": null,
    "badge": "Đặt trước",
    "rating": 5,
    "reviewCount": 28,
    "shortDesc": "Dáng bình tỳ bà vẽ họa tiết hoa văn lam cổ dưới men, tôn vinh nét thanh lịch Á Đông.",
    "description": "Lấy cảm hứng từ dòng gốm Chu Đậu thế kỷ XV, bình được vẽ tay hoàn toàn bằng bút lông với sắc chàm lam trầm ấm trên nền men ngà. Lớp men phủ trong suốt bảo vệ nét vẽ bền màu theo thời gian, thích hợp trưng bày tủ kệ hoặc cắm hoa dáng cao.",
    "images": ["public/assets/images/catalog-glv-002-v2.jpg"],
    "specs": {
      "material": "Cao lanh mịn Chu Đậu",
      "glaze": "Men tro trấu vẽ lam dưới men",
      "firingTemp": "1.280°C",
      "dimensions": "Cao 34 cm × Đường kính thân 17 cm",
      "origin": "Chu Đậu, Hải Dương"
    },
    "variants": [
      {
        "name": "Men Lam Cổ Điển",
        "colorHex": "#2F4F6F",
        "priceDelta": 0
      },
      {
        "name": "Men Lam Họa Tiết Sen",
        "colorHex": "#436B8E",
        "priceDelta": 120000
      }
    ],
    "inStock": true,
    "featured": false,
    "bestSeller": true,
    "reviews": [
      {
        "author": "Ông Hoàng Nam (Hà Nội)",
        "date": "18/11/2026",
        "rating": 5,
        "comment": "Nét vẽ tay mềm mại, có hồn, nhìn rất khác hàng công nghiệp in decal."
      },
      {
        "author": "Chị Thanh Trúc (Cần Thơ)",
        "date": "05/11/2026",
        "rating": 5,
        "comment": "Giao hàng nguyên vẹn, hộp gỗ lót lụa đi kèm rất chỉnh chu."
      }
    ],
    "preOrder": true
  },
  {
    "id": "glv-003",
    "name": "Lọ Hoa Thô Mộc Đắp Nổi Tối Giản",
    "category": "binh-hoa",
    "categoryLabel": "Bình hoa nghệ thuật",
    "price": 350000,
    "originalPrice": null,
    "badge": "Đặt trước",
    "rating": 4.8,
    "reviewCount": 19,
    "shortDesc": "Thiết kế wabi-sabi giữ nguyên kết cấu sần tự nhiên của đất nung và men lì trắng ngà.",
    "description": "Chiếc lọ mang phong cách tối giản mộc mạc, giữ lại những đường vân xoay nhẹ của bàn tay nghệ nhân và bề mặt men mờ không chói. Tuyệt vời để cắm các loại hoa đồng nội, lau khô hoặc trưng bày độc lập trên bàn làm việc.",
    "images": ["public/assets/images/catalog-glv-003-v2.jpg"],
    "specs": {
      "material": "Đất sa thạch phối cát mịn",
      "glaze": "Men lì trắng ngà bên trong tráng chống thấm",
      "firingTemp": "1.220°C",
      "dimensions": "Cao 22 cm × Đường kính miệng 8 cm",
      "origin": "Xưởng Gốm Lạc Việt, Bát Tràng"
    },
    "variants": [
      {
        "name": "Trắng Ngà Mộc",
        "colorHex": "#EDE6DA",
        "priceDelta": 0
      },
      {
        "name": "Xám Đá Cuội",
        "colorHex": "#9C948A",
        "priceDelta": 30000
      }
    ],
    "inStock": true,
    "featured": false,
    "bestSeller": false,
    "reviews": [
      {
        "author": "Bạn Thảo Vy (TP.HCM)",
        "date": "19/11/2026",
        "rating": 5,
        "comment": "Rất hợp phong cách nội thất gỗ tối giản nhà mình, men lì nhìn tinh tế."
      }
    ],
    "preOrder": true
  },
  {
    "id": "glv-004",
    "name": "Bộ Ấm Trà Tử Sa Bát Tràng 6 Chén",
    "category": "am-tra",
    "categoryLabel": "Bộ ấm trà đạo",
    "price": 400000,
    "originalPrice": null,
    "badge": "Đặt trước",
    "rating": 4.9,
    "reviewCount": 54,
    "shortDesc": "Bộ ấm dáng quả hồng kèm 6 chén và đĩa lót, chất đất tử sa giữ nhiệt lâu và dậy hương trà.",
    "description": "Chất đất tử sa giàu khoáng sắt giúp thành ấm có độ xốp vi mô, lưu giữ hương thơm đặc trưng của trà sen, trà ô long hay trà shan tuyết sau mỗi lần pha. Vòi ấm thiết kế ngắt nước gọn, quai cầm vừa vặn không nóng tay.",
    "images": ["public/assets/images/catalog-glv-004-v2.jpg"],
    "specs": {
      "material": "Đất tử sa nâu tím Bát Tràng",
      "glaze": "Không tráng men ngoài (đánh bóng mộc tự nhiên)",
      "firingTemp": "1.240°C",
      "dimensions": "Ấm 420 ml + 6 chén 55 ml + 7 đĩa kê",
      "origin": "Làng gốm Bát Tràng, Hà Nội"
    },
    "variants": [
      {
        "name": "Đất Tử Sa Đen Ánh Nâu",
        "colorHex": "#3B2F2B",
        "priceDelta": 0
      },
      {
        "name": "Đất Chu Nê Đỏ Ấm",
        "colorHex": "#8C4A27",
        "priceDelta": 70000
      }
    ],
    "inStock": true,
    "featured": false,
    "bestSeller": true,
    "reviews": [
      {
        "author": "Chú Đức Thịnh (Hải Phòng)",
        "date": "22/11/2026",
        "rating": 5,
        "comment": "Vòi rót ngắt nước chuẩn, nắp khít không rò. Pha trà nóng rất thơm và giữ ấm lâu."
      },
      {
        "author": "Anh Minh Tuấn (Hà Nội)",
        "date": "10/11/2026",
        "rating": 5,
        "comment": "Mua biếu bố vợ dịp cuối tuần, cụ rất ưng chất đất mộc và dáng ấm cổ điển."
      }
    ],
    "preOrder": true
  },
  {
    "id": "glv-005",
    "name": "Ấm Trà Men Tro Trắng Dáng Thiền",
    "category": "am-tra",
    "categoryLabel": "Bộ ấm trà đạo",
    "price": 300000,
    "originalPrice": null,
    "badge": "Đặt trước",
    "rating": 4.8,
    "reviewCount": 31,
    "shortDesc": "Bộ ấm kèm 2 chén thưởng trà cá nhân phủ men tro trắng chấm hạt mè tinh khiết.",
    "description": "Được tạo hình dành riêng cho những buổi trà chiều yên tĩnh, bộ ấm dáng thiền sở hữu lớp men tro trắng mịn có những chấm khoáng nhỏ li ti tự nhiên. Bên trong vòi tích hợp lưới lọc gốm nhiều lỗ giúp giữ bã trà sạch sẽ.",
    "images": ["public/assets/images/catalog-glv-005-v2.jpg"],
    "specs": {
      "material": "Đất sứ trắng tinh khiết",
      "glaze": "Men tro trấu trắng chấm khoáng",
      "firingTemp": "1.260°C",
      "dimensions": "Ấm 300 ml + 2 chén 70 ml",
      "origin": "Xưởng Gốm Lạc Việt, Bát Tràng"
    },
    "variants": [
      {
        "name": "Men Tro Trắng",
        "colorHex": "#F2ECE1",
        "priceDelta": 0
      },
      {
        "name": "Men Ngọc Nhạt",
        "colorHex": "#A7B9A8",
        "priceDelta": 40000
      }
    ],
    "inStock": true,
    "featured": false,
    "bestSeller": true,
    "reviews": [
      {
        "author": "Chị Ngọc Hân (Đà Lạt)",
        "date": "15/11/2026",
        "rating": 5,
        "comment": "Nhỏ gọn xinh xắn, buổi sáng ngồi uống trà ngắm sương rất hợp không khí."
      }
    ],
    "preOrder": true
  },
  {
    "id": "glv-006",
    "name": "Bộ Ấm Chén Men Hỏa Biến Hoàng Hôn",
    "category": "am-tra",
    "categoryLabel": "Bộ ấm trà đạo",
    "price": 550000,
    "originalPrice": null,
    "badge": "Đặt trước",
    "rating": 4.9,
    "reviewCount": 24,
    "shortDesc": "Hiệu ứng men hỏa biến chuyển sắc từ nâu đồng sang xanh ngọc huyền ảo nhờ biến thiên nhiệt độ lò.",
    "description": "Men hỏa biến là đỉnh cao của nghệ thuật điều khiển ngọn lửa trong lò nung. Không có hai bộ ấm nào giống hệt nhau bởi từng vệt loang màu đều được tạo nên hoàn toàn ngẫu nhiên ở ngưỡng 1.280°C.",
    "images": ["public/assets/images/catalog-glv-006-v2.webp"],
    "specs": {
      "material": "Gốm đá cao cấp",
      "glaze": "Men hỏa biến khoáng oxit tự nhiên",
      "firingTemp": "1.280°C",
      "dimensions": "Ấm 450 ml + 6 chén + khay tròn",
      "origin": "Làng gốm Bát Tràng, Hà Nội"
    },
    "variants": [
      {
        "name": "Hỏa Biến Nâu Hổ Phách",
        "colorHex": "#9C5B33",
        "priceDelta": 0
      },
      {
        "name": "Hỏa Biến Xanh Lam Chàm",
        "colorHex": "#35586C",
        "priceDelta": 80000
      }
    ],
    "inStock": true,
    "featured": false,
    "bestSeller": true,
    "reviews": [
      {
        "author": "Anh Thành Đạt (TP.HCM)",
        "date": "12/11/2026",
        "rating": 5,
        "comment": "Ánh men dưới đèn vàng phòng khách đẹp xuất sắc, khách tới nhà ai cũng hỏi mua ở đâu."
      }
    ],
    "preOrder": true
  },
  {
    "id": "glv-007",
    "name": "Bộ Bát Đĩa Men Rạn Cổ 6 Món Gia Đình",
    "category": "bat-dia",
    "categoryLabel": "Bát đĩa bàn ăn",
    "price": 320000,
    "originalPrice": null,
    "badge": "Đặt trước",
    "rating": 4.9,
    "reviewCount": 63,
    "shortDesc": "Bộ đồ ăn gồm bát tô, bát cơm, đĩa cạn và đĩa sâu lòng phủ men kem sáng ấm, không chứa chì.",
    "description": "Bộ bát đĩa thiết kế riêng cho mâm cơm gia đình Việt hiện đại. Xương gốm nung nhiệt độ cao bền chắc, ít sứt mẻ, dùng an toàn trong lò vi sóng và máy rửa chén mà vẫn giữ nét thủ công qua đường viền cọ tay mộc.",
    "images": ["public/assets/images/catalog-glv-007-v2.jpg"],
    "specs": {
      "material": "Sứ sạch tinh chế không chì & cadmium",
      "glaze": "Men kem sáng viền nâu gốm",
      "firingTemp": "1.260°C",
      "dimensions": "4 bát cơm, 1 bát tô 20cm, 1 đĩa 24cm",
      "origin": "Bát Tràng, Gia Lâm, Hà Nội"
    },
    "variants": [
      {
        "name": "Men Kem Viền Nâu",
        "colorHex": "#EAE0D0",
        "priceDelta": 0
      },
      {
        "name": "Men Trắng Sứ Mộc",
        "colorHex": "#F7F5F0",
        "priceDelta": 0
      },
      {
        "name": "Bộ Mở Rộng 10 Món",
        "colorHex": "#D5C7B3",
        "priceDelta": 200000
      }
    ],
    "inStock": true,
    "featured": false,
    "bestSeller": true,
    "reviews": [
      {
        "author": "Chị Phương Thảo (Hà Nội)",
        "date": "20/11/2026",
        "rating": 5,
        "comment": "Cho vào máy rửa bát mỗi ngày vẫn bóng đẹp, màu kem làm đồ ăn trông rất ngon mắt."
      },
      {
        "author": "Chị Thu Trang (Hải Dương)",
        "date": "08/11/2026",
        "rating": 5,
        "comment": "Bát cơm cầm vừa tay, không bị nóng khi bưng canh."
      }
    ],
    "preOrder": true
  },
  {
    "id": "glv-008",
    "name": "Đĩa Tròn Men Ngọc Cốm Viền Gốm Mộc",
    "category": "bat-dia",
    "categoryLabel": "Bát đĩa bàn ăn",
    "price": 85000,
    "originalPrice": null,
    "badge": "Đặt trước",
    "rating": 4.7,
    "reviewCount": 22,
    "shortDesc": "Đĩa tròn đường kính 23cm lòng nông thanh lịch, hợp bày món chính, salad hoặc bánh ngọt.",
    "description": "Sự kết hợp hài hòa giữa lòng đĩa tráng men bóng nhẹ dễ vệ sinh và phần vành đĩa để gốm mộc chống trơn trượt. Thiết kế xếp chồng gọn gàng, tiết kiệm diện tích tủ bếp.",
    "images": ["public/assets/images/catalog-glv-008-v2.jpg"],
    "specs": {
      "material": "Đất sứ cao lanh",
      "glaze": "Men ngọc cốm / men sứ trắng",
      "firingTemp": "1.250°C",
      "dimensions": "Đường kính 23 cm × Cao 2,5 cm",
      "origin": "Xưởng Gốm Lạc Việt"
    },
    "variants": [
      {
        "name": "Men Trắng Viền Mộc",
        "colorHex": "#EFEAE1",
        "priceDelta": 0
      },
      {
        "name": "Men Ngọc Cốm",
        "colorHex": "#849B85",
        "priceDelta": 20000
      }
    ],
    "inStock": true,
    "featured": false,
    "bestSeller": false,
    "reviews": [
      {
        "author": "Anh Hoàng Việt (TP.HCM)",
        "date": "09/11/2026",
        "rating": 5,
        "comment": "Mua 4 chiếc về bày món Âu hay món Việt đều đẹp."
      }
    ],
    "preOrder": true
  },
  {
    "id": "glv-009",
    "name": "Bát Sâu Lòng Men Rêu & Sa Thạch",
    "category": "bat-dia",
    "categoryLabel": "Bát đĩa bàn ăn",
    "price": 75000,
    "originalPrice": null,
    "badge": "Đặt trước",
    "rating": 4.8,
    "reviewCount": 17,
    "shortDesc": "Bát sâu lòng đựng phở, bún hoặc canh nóng, giữ nhiệt tốt và tôn sắc màu món ăn.",
    "description": "Mỗi chiếc bát có độ lượn tự nhiên của sản phẩm vuốt tay, lòng sâu rộng rãi giúp thưởng thức các món nước truyền thống Việt Nam trọn vẹn hơn. Bề mặt men rêu và sa thạch chống bám dầu mỡ hiệu quả.",
    "images": ["public/assets/images/img-30.webp"],
    "specs": {
      "material": "Đất gốm sa thạch bền nhiệt",
      "glaze": "Men rêu xanh ngọc & men đá đen",
      "firingTemp": "1.240°C",
      "dimensions": "Đường kính 16 cm × Cao 8 cm",
      "origin": "Làng gốm Bát Tràng"
    },
    "variants": [
      {
        "name": "Men Rêu Ngọc",
        "colorHex": "#8FA98F",
        "priceDelta": 0
      },
      {
        "name": "Men Sa Thạch Đen",
        "colorHex": "#3B3633",
        "priceDelta": 20000
      }
    ],
    "inStock": true,
    "featured": false,
    "bestSeller": true,
    "reviews": [
      {
        "author": "Chị Bảo Ngọc (Hà Nội)",
        "date": "16/11/2026",
        "rating": 5,
        "comment": "Màu xanh ngọc dịu nhẹ đẹp như hình, đựng salad hay phở đều hợp."
      }
    ],
    "preOrder": true
  },
  {
    "id": "glv-010",
    "name": "Chậu Đất Nung Thở Tự Nhiên Bát Tràng",
    "category": "chau-cay",
    "categoryLabel": "Chậu cây trang trí",
    "price": 95000,
    "originalPrice": null,
    "badge": "Đặt trước",
    "rating": 4.9,
    "reviewCount": 47,
    "shortDesc": "Chậu đất nung đỏ mộc có lỗ thoát nước và đĩa hứng đi kèm, giúp rễ cây thoáng khí chống úng.",
    "description": "Đất sét nung ở nhiệt độ vừa phải giữ được hệ mao quản li ti giúp đất trồng trao đổi oxy tự nhiên, cực kỳ lý tưởng cho sen đá, xương rồng, trầu bà hay cây phong thủy trong nhà và ban công.",
    "images": ["public/assets/images/catalog-glv-010-v2.jpg"],
    "specs": {
      "material": "Đất sét đỏ phù sa tự nhiên",
      "glaze": "Mộc không tráng men",
      "firingTemp": "1.050°C",
      "dimensions": "Đường kính 18 cm × Cao 16 cm (kèm đĩa hứng)",
      "origin": "Bát Tràng, Hà Nội"
    },
    "variants": [
      {
        "name": "Cỡ Trung 18cm",
        "colorHex": "#B6633E",
        "priceDelta": 0
      },
      {
        "name": "Cỡ Lớn 24cm",
        "colorHex": "#9E5130",
        "priceDelta": 90000
      }
    ],
    "inStock": true,
    "featured": false,
    "bestSeller": true,
    "reviews": [
      {
        "author": "Bạn Minh Khôi (TP.HCM)",
        "date": "17/11/2026",
        "rating": 5,
        "comment": "Đất nung thoát ẩm rất tốt, cây nhà mình chuyển sang chậu này ra rễ khỏe hẳn."
      }
    ],
    "preOrder": true
  },
  {
    "id": "glv-011",
    "name": "Bộ Đôi Chậu Gốm Trang Trí Nội Thất",
    "category": "chau-cay",
    "categoryLabel": "Chậu cây trang trí",
    "price": 140000,
    "originalPrice": null,
    "badge": "Đặt trước",
    "rating": 4.7,
    "reviewCount": 15,
    "shortDesc": "Cặp chậu nhỏ dáng tròn mộc mạc cho bàn làm việc, kệ sách hoặc bậu cửa sổ nhiều nắng.",
    "description": "Thiết kế nhỏ gọn với bề mặt đất nung khắc họa tiết thủ công vui mắt, tạo điểm nhấn gần gũi thiên nhiên cho góc học tập và văn phòng. Có sẵn lỗ thoát nước dưới đáy.",
    "images": ["public/assets/images/catalog-glv-011-v2.jpg"],
    "specs": {
      "material": "Đất nung mịn",
      "glaze": "Đất mộc xử lý chống rêu",
      "firingTemp": "1.080°C",
      "dimensions": "Mỗi chậu Ø11 cm × Cao 10 cm",
      "origin": "Xưởng Gốm Lạc Việt"
    },
    "variants": [
      {
        "name": "Bộ 2 Chậu Đất Mộc",
        "colorHex": "#C47752",
        "priceDelta": 0
      },
      {
        "name": "Bộ 2 Chậu Phủ Sáp Kem",
        "colorHex": "#DFD2BE",
        "priceDelta": 30000
      }
    ],
    "inStock": true,
    "featured": false,
    "bestSeller": false,
    "reviews": [
      {
        "author": "Chị Mai Linh (Bình Dương)",
        "date": "06/11/2026",
        "rating": 5,
        "comment": "Đặt lên bàn làm việc nhìn cưng lắm, chất gốm dày dặn."
      }
    ],
    "preOrder": true
  },
  {
    "id": "glv-012",
    "name": "Chậu Gốm Sành Chạm Khắc Dáng Thấp",
    "category": "chau-cay",
    "categoryLabel": "Chậu cây trang trí",
    "price": 250000,
    "originalPrice": null,
    "badge": "Đặt trước",
    "rating": 4.8,
    "reviewCount": 14,
    "shortDesc": "Chậu dáng thấp chuyên dụng cho bonsai mini, tùng la hán hoặc tiểu cảnh bàn trà.",
    "description": "Chế tác từ đất sành già lửa nên chịu nắng mưa ngoài trời hoàn toàn bền bỉ. Thành chậu chạm khắc thủ công tạo nét cổ kính, tôn dáng rễ và tán lá cây cảnh.",
    "images": ["public/assets/images/catalog-glv-012-v2.jpg"],
    "specs": {
      "material": "Đất sành nâu già lửa",
      "glaze": "Men da lươn mỏng",
      "firingTemp": "1.230°C",
      "dimensions": "Đường kính 26 cm × Cao 11 cm",
      "origin": "Bát Tràng, Hà Nội"
    },
    "variants": [
      {
        "name": "Nâu Da Lươn Cổ",
        "colorHex": "#6F4228",
        "priceDelta": 0
      },
      {
        "name": "Xám Tro Trầm",
        "colorHex": "#6B6661",
        "priceDelta": 40000
      }
    ],
    "inStock": true,
    "featured": false,
    "bestSeller": false,
    "reviews": [
      {
        "author": "Chú Quang Huy (Nam Định)",
        "date": "01/11/2026",
        "rating": 5,
        "comment": "Lỗ thoát nước rộng, thành chậu vững chãi, rất hợp trồng si mini."
      }
    ],
    "preOrder": true
  },
  {
    "id": "glv-013",
    "name": "Hộp Quà Song Tách Cà Phê Men Cát",
    "category": "qua-tang",
    "categoryLabel": "Quà tặng gốm cao cấp",
    "price": 250000,
    "originalPrice": null,
    "badge": "Đặt trước",
    "rating": 4.9,
    "reviewCount": 36,
    "shortDesc": "Cặp ly gốm 280ml kèm đĩa lót trong hộp giấy mỹ thuật thắt nơ lụa — món quà tinh tế mọi dịp.",
    "description": "Bộ song tách cà phê phủ men cát lấm tấm mang vẻ đẹp ấm áp và thân thiện. Thành ly dày giữ nhiệt tốt cho cà phê phin, latte hoặc trà sữa nóng; đi kèm hộp quà cứng sang trọng và thiệp viết tay miễn phí.",
    "images": ["public/assets/images/catalog-glv-013-v2.jpg"],
    "specs": {
      "material": "Đất gốm đá chịu nhiệt",
      "glaze": "Men cát kem & men nâu muối tiêu",
      "firingTemp": "1.250°C",
      "dimensions": "2 tách 280 ml + hộp quà 24 × 16 × 11 cm",
      "origin": "Xưởng Gốm Lạc Việt"
    },
    "variants": [
      {
        "name": "Cặp Kem Cát & Nâu",
        "colorHex": "#D8C7B2",
        "priceDelta": 0
      },
      {
        "name": "Cặp Xanh Ngọc & Kem",
        "colorHex": "#5E7860",
        "priceDelta": 30000
      }
    ],
    "inStock": true,
    "featured": false,
    "bestSeller": true,
    "reviews": [
      {
        "author": "Chị Khánh Linh (Hà Nội)",
        "date": "21/11/2026",
        "rating": 5,
        "comment": "Hộp quà đẹp chỉnh chu, mình đặt 5 bộ tặng đồng nghiệp dịp cuối năm ai cũng khen."
      },
      {
        "author": "Anh Đức Anh (Đà Nẵng)",
        "date": "11/11/2026",
        "rating": 5,
        "comment": "Quai cầm chắc chắn, men sờ rất thích tay."
      }
    ],
    "preOrder": true
  },
  {
    "id": "glv-014",
    "name": "Bộ Quà Doanh Nghiệp Bình & Trà Lạc Việt",
    "category": "qua-tang",
    "categoryLabel": "Quà tặng gốm cao cấp",
    "price": 990000,
    "originalPrice": null,
    "badge": "Đặt trước",
    "rating": 5,
    "reviewCount": 21,
    "shortDesc": "Set quà thượng hạng gồm bình hoa gốm, bộ trà cá nhân và khay gỗ óc chó, hỗ trợ khắc logo riêng.",
    "description": "Giải pháp quà tặng đối tác, tân gia và tri ân khách hàng VIP mang dấu ấn văn hóa Việt. Mỗi bộ sản phẩm được đặt trong hộp âm dương lót mút định hình chắc chắn kèm chứng nhận sản phẩm thủ công Bát Tràng.",
    "images": ["public/assets/images/catalog-glv-014-v2.jpg"],
    "specs": {
      "material": "Sứ Bát Tràng cao cấp + khay gỗ",
      "glaze": "Men ngọc rạn cổ / men trắng ngà",
      "firingTemp": "1.260°C",
      "dimensions": "Hộp quà 36 × 28 × 14 cm",
      "origin": "Xưởng Gốm Lạc Việt, Hà Nội"
    },
    "variants": [
      {
        "name": "Phiên Bản Tiêu Chuẩn",
        "colorHex": "#EAE2D3",
        "priceDelta": 0
      },
      {
        "name": "Kèm Khắc Logo Doanh Nghiệp",
        "colorHex": "#8C4A27",
        "priceDelta": 150000
      }
    ],
    "inStock": true,
    "featured": false,
    "bestSeller": false,
    "reviews": [
      {
        "author": "Công ty Kiến Trúc An Gia",
        "date": "19/11/2026",
        "rating": 5,
        "comment": "Đặt 30 bộ tặng khách hàng ký hợp đồng, giao đúng hẹn và khắc logo dưới đáy rất tinh tế."
      }
    ],
    "preOrder": true
  }
];

})(window);
