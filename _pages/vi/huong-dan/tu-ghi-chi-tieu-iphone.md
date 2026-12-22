---
layout: page
lang: vi
alt: /guides/iphone-auto-capture-shortcuts/
title: Cách tự động ghi chi tiêu trên iPhone bằng Phím tắt
seo_title: "Cách tự động ghi chi tiêu trên iPhone bằng Phím tắt"
eyebrow: Hướng dẫn · iPhone
description: >-
  Tạo một lệnh tự động trong Phím tắt để mọi thông báo thanh toán ngân hàng trên
  iPhone được ghi vào myMoney. iOS 27 trở lên, khoảng 2 phút.
lede: >-
  Trên iPhone, myMoney tự ghi chi tiêu nhờ một lệnh tự động trong Phím tắt: khi
  app ngân hàng gửi thông báo, Phím tắt chuyển thông báo đó tới tác vụ Capture
  Notification của myMoney và khoản chi trở thành giao dịch. Cần iOS 27 trở lên,
  cài đặt mất khoảng hai phút.
schema: howto
tool: myMoney cho iPhone
last_modified: 2026-11-16
breadcrumb:
  - [Hướng dẫn, /vi/huong-dan/]
steps:
  - ["Cài myMoney và bật Tự ghi", "Cài myMoney từ App Store và mở phần Tự ghi trong ứng dụng. Ứng dụng có hướng dẫn các bước này kèm ảnh."]
  - ["Tạo lệnh tự động theo thông báo", "Mở app Phím tắt, vào Tự động hóa, tạo lệnh tự động mới và chọn Thông báo: Khi tôi nhận được thông báo từ app ngân hàng."]
  - ["Chọn app ngân hàng và ví điện tử", "Thêm mọi app ngân hàng và ví điện tử bạn dùng để thanh toán. Đặt lệnh tự động chạy ngay, không cần hỏi."]
  - ["Thêm tác vụ Capture Notification", "Thêm tác vụ Capture Notification của myMoney và chọn đầu vào là Thông báo từ trình kích hoạt."]
  - ["Thanh toán và kiểm tra mục Cần xem lại", "Thanh toán như bình thường. Khoản chi xuất hiện trong mục Cần xem lại của myMoney, chờ bạn xác nhận."]
related:
  - [/vi/huong-dan/tu-ghi-chi-tieu-android/, Cài đặt Tự ghi trên Android]
  - [/vi/tu-ghi-giao-dich/, Tự ghi giao dịch hoạt động thế nào]
  - [/vi/quyen-rieng-tu/, myMoney đọc gì và không bao giờ đụng tới gì]
faq:
  - q: Cần iOS phiên bản nào?
    a: iOS 27 trở lên. Với phiên bản cũ hơn, bạn vẫn ghi tay được trong hai chạm.
  - q: Có phải mở myMoney thì mới ghi được không?
    a: >-
      Không. Khi lệnh tự động được đặt chạy ngay, nó chạy ngầm mỗi khi app ngân
      hàng gửi thông báo.
  - q: myMoney có đọc tin nhắn hay thông báo khác không?
    a: >-
      Chỉ khi bạn thêm những app đó vào lệnh tự động. myMoney chỉ thấy các
      thông báo mà lệnh tự động chuyển tới.
  - q: Làm sao để tắt?
    a: Xóa hoặc tắt lệnh tự động trong app Phím tắt. Sẽ không có gì được gửi tới myMoney nữa.
---

## Cần chuẩn bị

- iPhone chạy **iOS 27 trở lên**
- **myMoney** từ App Store
- App ngân hàng hoặc ví điện tử đã **bật thông báo giao dịch** (xem trong cài đặt thông báo của app đó)

## Từng bước

1. **Cài myMoney và bật Tự ghi.** Trong ứng dụng, mở phần Tự ghi. Ứng dụng hướng dẫn đúng các bước dưới đây kèm ảnh, bạn có thể làm theo ngay ở đó.
2. **Tạo lệnh tự động theo thông báo.** Mở **Phím tắt**, chọn **Tự động hóa**, tạo lệnh tự động mới và chọn **Thông báo**. Trình kích hoạt có dạng *Khi tôi nhận được thông báo từ…*

   ![Trình kích hoạt trong Phím tắt: Khi nhận được thông báo từ một app](/assets/guide/step_5.webp){: width="804" height="328"}

3. **Chọn app ngân hàng và ví điện tử.** Chạm vào tên app bên cạnh *từ* và thêm từng app ngân hàng, ví điện tử bạn dùng. Đặt lệnh tự động **chạy ngay** để không phải xác nhận mỗi lần.
4. **Thêm tác vụ Capture Notification.** Tìm **myMoney** trong danh sách tác vụ, thêm **Capture Notification** và chọn đầu vào là **Thông báo** đã kích hoạt lệnh.

   ![Tác vụ Capture Notification của myMoney, đầu vào là Thông báo](/assets/guide/step_7.webp){: width="804" height="270"}

5. **Thanh toán và kiểm tra mục Cần xem lại.** Thanh toán như mọi khi. Khoản chi hiện trong **Cần xem lại** với số tiền, nơi chi, danh mục và ví đã điền sẵn. Xác nhận bằng một chạm, hoặc tắt chế độ duyệt để ứng dụng tự lưu.

## Mẹo

- **Một lệnh tự động, nhiều ngân hàng.** Bạn có thể thêm app vào cùng lệnh tự động sau này.
- **Số cuối thẻ chọn đúng ví.** Thêm 3–4 số cuối của từng thẻ vào ví tương ứng trong myMoney.
- **3 lần tự ghi đầu tiên miễn phí.** Sau đó, [Bánh Xèo](/vi/bang-gia/) đọc mọi giao dịch. Thông báo đến trước khi mua vẫn chờ trong mục Cần xem lại.
