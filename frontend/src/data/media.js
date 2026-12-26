/* ==========================================================================
   Gốm Ơi — Verified Media Assets (window.GOM_MEDIA)
   Classic script (compatible with both http:// and file://)
   ========================================================================== */

(function (global) {
  'use strict';

  global.GOM_MEDIA = {
    hero: {
      url: 'public/assets/images/img-01.webp',
      alt: 'Không gian xưởng gốm thủ công Gốm Ơi với những bình gốm men trắng tinh xảo'
    },
    craftBanner: {
      url: 'public/assets/images/img-02.webp',
      alt: 'Đôi tay nghệ nhân vuốt đất sét tạo hình bình gốm trên bàn xoay truyền thống'
    },
    aboutHero: {
      url: 'public/assets/images/img-02.webp',
      alt: 'Đôi tay tạo hình chiếc cốc đất sét trên bàn xoay thủ công'
    },
    workshop: {
      url: 'public/assets/images/workshop-guided-pottery-v2.jpg',
      alt: 'Hai người cùng tạo hình sản phẩm trên bàn làm gốm',
      slides: [
        { url: 'public/assets/images/workshop-guided-pottery-v2.jpg', alt: 'Hai người cùng tạo hình sản phẩm trên bàn làm gốm', caption: 'Cùng nhau tạo nên một dáng gốm.' },
        { url: 'public/assets/images/ws-wheel.jpg', alt: 'Đôi tay nâng thành cốc đất sét trên bàn xoay', caption: 'Chạm đất, cảm nhận từng vòng xoay.' },
        { url: 'public/assets/images/ws-detail.jpg', alt: 'Tự tay nặn và chỉnh dáng một chiếc cốc gốm', caption: 'Tạo nên một dáng hình của riêng bạn.' },
        { url: 'public/assets/images/ws-painting.jpg', alt: 'Dùng cọ vẽ họa tiết trang trí lên cốc gốm thủ công', caption: 'Gửi một chút cá tính vào từng nét cọ.' }
      ]
    },
    processSteps: [
      {
        step: 'Bước 01',
        title: 'Chọn & Luyện Đất Sét',
        desc: 'Đất sét trắng và đất phù sa sông Hồng được lọc tạp chất, ủ ẩm và nhào luyện kỹ lưỡng để đạt độ dẻo mịn hoàn hảo trước khi lên khuôn.',
        url: 'public/assets/images/img-05.webp',
        alt: 'Nghệ nhân nhào trộn và luyện đất sét làm gốm'
      },
      {
        step: 'Bước 02',
        title: 'Vuốt Tay Trên Bàn Xoay',
        desc: 'Đôi tay nghệ nhân cảm nhận từng vòng quay để tạo nên dáng bình thanh thoát, thành gốm cân đối nhưng vẫn giữ nét mộc mạc riêng biệt.',
        url: 'public/assets/images/img-06.webp',
        alt: 'Đôi tay nghệ nhân vuốt tạo dáng sản phẩm trên bàn xoay gốm'
      },
      {
        step: 'Bước 03',
        title: 'Chạm Khắc & Tráng Men Khoáng',
        desc: 'Họa tiết hoa sen, sóng nước được chạm khắc tỉ mỉ rồi phủ men tro, men ngọc hoặc men rạn pha chế từ khoáng chất tự nhiên không chì.',
        url: 'public/assets/images/img-07.webp',
        alt: 'Tráng men khoáng thủ công cho sản phẩm gốm trước khi nung'
      },
      {
        step: 'Bước 04',
        title: 'Nung Lò Ở 1.250°C',
        desc: 'Sản phẩm được nung liên tục hơn 20 giờ ở nhiệt độ 1.250°C giúp xương gốm kết khối đanh chắc, tiếng gõ thanh vang và màu men bền vĩnh cửu.',
        url: 'public/assets/images/ws-kiln.jpg',
        alt: 'Nghệ nhân xếp sản phẩm gốm vào lò nung chuyên dụng'
      }
    ],
    artisans: [
      {
            "name": "Nghệ nhân Phạm Anh Đạo",
            "role": "Bát Tràng · Vuốt gốm thủ công",
            "bio": "Từ đôi bàn tay tài hoa và tình yêu dành cho đất, nghệ nhân Phạm Anh Đạo đã bền bỉ theo đuổi nghệ thuật vuốt gốm thủ công. Mỗi vòng xoay của bàn xoay là một lần đất sét được đánh thức, tạo nên những dáng hình mang vẻ đẹp mộc mạc và dấu ấn riêng của người thợ.",
            "url": "public/assets/images/pham-anh-dao-v2.avif",
            "alt": "Nghệ nhân Phạm Anh Đạo làm gốm tại xưởng",
            "sourceUrl": "https://www.vietnamplus.vn/bai-2-pham-anh-dao-nghe-nhan-gan-do-di-nguoc-chieu-gio-post693357.vnp",
            "sourceLabel": "VietnamPlus · Xuân Mai / Mỹ Trinh"
      },
      {
            "name": "Nghệ nhân Nhân dân Trần Văn Độ",
            "role": "Bát Tràng · Phục dựng men gốm cổ",
            "bio": "Dành nhiều năm nghiên cứu và phục dựng những dòng men cổ, nghệ nhân Trần Văn Độ góp phần khơi lại vẻ đẹp của gốm Việt qua từng sắc men truyền thống. Với ông, mỗi lớp men không chỉ tạo nên vẻ đẹp cho sản phẩm mà còn lưu giữ những dấu ấn văn hóa của bao thế hệ.",
            "url": "public/assets/images/tran-do-v2.png",
            "alt": "Chân dung Nghệ nhân Nhân dân Trần Văn Độ tại không gian trưng bày gốm",
            "sourceUrl": "https://vov.vn/van-hoa-giai-tri/nghe-nhan-nhan-dan-tran-van-do-nguoi-giu-hon-gom-co-bat-trang-558018.vov",
            "sourceLabel": "VOV · Thông tin nghệ nhân"
      },
      {
            "name": "Nghệ nhân Ưu tú Hạ Bá Định",
            "role": "Chu Đậu · Tinh hoa men và hoa văn",
            "bio": "Gắn bó gần trọn cuộc đời với nghề gốm Chu Đậu, nghệ nhân Hạ Bá Định đã dành nhiều tâm huyết tìm hiểu những sắc men và họa tiết truyền thống. Qua những chia sẻ và kinh nghiệm của mình, ông đã góp phần gìn giữ nét đẹp riêng của dòng gốm cổ, nơi mỗi hoa văn đều mang theo hơi thở văn hóa Việt.",
            "url": "public/assets/images/ha-ba-dinh-v3.jpg",
            "alt": "Nghệ nhân Hạ Bá Định miệt mài sáng tác tại không gian gốm Chu Đậu",
            "sourceUrl": "https://baohaiphong.vn/nguoi-gop-phan-khoi-lai-hon-gom-chu-dau-da-di-xa-415263.html",
            "sourceLabel": "Báo Hải Phòng"
      }
],
    categories: {
      'binh-hoa': 'public/assets/images/catalog-glv-001-v3.jpg',
      'am-tra': 'public/assets/images/catalog-glv-004-v2.jpg',
      'bat-dia': 'public/assets/images/catalog-glv-007-v2.jpg',
      'chau-cay': 'public/assets/images/catalog-glv-010-v2.jpg',
      'qua-tang': 'public/assets/images/catalog-glv-013-v2.jpg'
    },
    collections: [
      {
        id: 'phong-khach',
        title: 'Phòng Khách Tinh Tế',
        subtitle: 'Bình hoa gốm men ngọc & dáng lọ trang trí tôn vinh không gian tiếp khách ấm cúng.',
        category: 'binh-hoa',
        url: 'public/assets/images/img-17.webp'
      },
      {
        id: 'ban-tra-thien',
        title: 'Bàn Trà An Nhiên',
        subtitle: 'Bộ ấm chén tử sa, men tro mộc giữ trọn hương vị trà Việt trong từng buổi sớm.',
        category: 'am-tra',
        url: 'public/assets/images/img-18.webp'
      },
      {
        id: 'goc-bep-xanh',
        title: 'Bếp Ấm & Góc Xanh',
        subtitle: 'Bát đĩa men rạn an toàn cùng chậu đất nung thở tự nhiên cho ban công đầy nắng.',
        category: 'bat-dia',
        url: 'public/assets/images/img-19.webp'
      }
    ],
    fallbackImage: 'public/assets/images/img-20.webp'
  };
})(window);
