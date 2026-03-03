# PRD — Website Quản Lý Thuê Quần Áo + Trang Showroom Chọn Đồ (Next.js + Supabase)

> **Phiên bản:** v1.1 (bổ sung Multi-language)  
> **Mặc định ngôn ngữ:** Tiếng Việt (vi)  
> **Hỗ trợ:** Tiếng Việt (vi), Tiếng Anh (en)
>
> **Làm rõ thuật ngữ:** Trong tài liệu này,
> - `trang showroom` = trang khách xem/chọn sản phẩm (quần áo) trước khi đến shop thử đồ
> - `shop/branch/chi nhánh` = cửa hàng/showroom vật lý vận hành cho thuê

---

## 1) Mục tiêu sản phẩm

### 1.1 Mục tiêu
- Quản lý **tồn kho trang phục** theo trạng thái (sẵn sàng/đang thuê/đang giặt/đang sửa/hỏng/mất).
- Quản lý **đơn thuê** (booking/rental order) theo timeline (đặt → nhận đồ → trả → hoàn tất).
- Tính toán **giá thuê**, **cọc**, **phụ phí** (trễ hạn, hư hỏng, mất).
- Quản lý **khách hàng**, lịch sử thuê, ghi chú, blacklist (nếu cần).
- Quản lý **lịch shop/chi nhánh** (nhận/trả/hẹn thử), nhắc việc.
- Có **trang showroom cho khách** để xem/chọn đồ trước khi lên shop thử.
- Báo cáo doanh thu/lợi nhuận cơ bản theo ngày/tháng, top sản phẩm thuê nhiều.

### 1.2 Phạm vi (Scope)
**In-scope**
- Admin web quản trị (nhân viên/manager).
- Trang showroom cho khách (catalog hiển thị sản phẩm + chọn trước danh sách đồ muốn thử).
- Các module: Sản phẩm – Tồn kho – Đơn thuê – Khách hàng – Thanh toán – Giặt/Sửa – Báo cáo – Thiết lập.
- Đa chi nhánh (tuỳ chọn, thiết kế sẵn để mở rộng).

**Out-of-scope (giai đoạn 1)**
- Khách tự checkout/đặt thuê hoàn tất online (phase 2).
- Tích hợp vận chuyển (phase 2).
- Tích hợp POS/hóa đơn điện tử (phase 2).

---

## 2) Đối tượng sử dụng & phân quyền

### 2.1 Vai trò
- **Owner/Admin**: toàn quyền, cấu hình hệ thống, xem báo cáo.
- **Manager**: quản lý đơn/tồn kho/khách hàng, xem báo cáo chi nhánh.
- **Staff**: tạo đơn, check-in/out, cập nhật trạng thái giặt/sửa, thu tiền.
- **Accountant** (tuỳ chọn): xem/đối soát thanh toán, export.

### 2.2 Nguyên tắc phân quyền
- Áp dụng **RBAC** (role-based access control).
- Data isolation theo **shop/branch** (nếu có nhiều chi nhánh).
- Audit log cho hành động quan trọng: sửa giá, huỷ đơn, hoàn cọc, đánh dấu mất/hỏng.

---

## 3) Luồng nghiệp vụ cốt lõi (Core flows)

### 3.1 Flow xem showroom online trước khi đến shop (pre-selection)
1. Khách vào **trang showroom** để xem sản phẩm (ảnh, mô tả, size/màu, giá tham khảo).
2. Lọc theo nhu cầu (loại đồ, màu, size, style, mức giá...).
3. Chọn trước các mẫu muốn thử (shortlist/pre-selection list).
4. (Tuỳ MVP) lưu danh sách cục bộ hoặc gửi yêu cầu thử đồ/ghi chú cho shop.
5. Nhân viên dùng danh sách này để tư vấn/chuẩn bị khi khách đến shop.

**Nguyên tắc MVP**
- Không tạo lock item/date-range chỉ vì khách thêm vào shortlist.
- Không phát sinh payment trên trang showroom khách.
- Availability hiển thị ở mức tham khảo (nếu có), nguồn khóa thực tế vẫn là order/reservation flow nội bộ.

### 3.2 Flow thuê trực tiếp tại shop (showroom vật lý)
1. Nhân viên tạo **đơn thuê** → chọn khách (tạo mới nếu chưa có).
2. Chọn **items** (trang phục/size/màu/định danh) → hệ thống kiểm tra **availability** theo ngày.
3. Nhập **thời gian thuê** (ngày nhận – ngày trả dự kiến).
4. Hệ thống tính: **tiền thuê + cọc + phụ phí dự kiến** (nếu có).
5. Thu tiền (cọc/thuê) → ghi nhận **payment**.
6. Khi giao đồ: chuyển trạng thái items → **ON_RENT**; đơn → **PICKED_UP**.
7. Khi trả đồ: nhân viên check tình trạng:
   - Bình thường → items → **LAUNDRY/READY** (tuỳ quy trình) → hoàn tất.
   - Hư/mất → tạo **incident** + phụ phí; trừ cọc/thu thêm.
8. Hoàn cọc (full/partial) → đơn → **COMPLETED**.

### 3.3 Flow đặt trước (booking)
1. Tạo booking với trạng thái **RESERVED**.
2. Giữ hàng theo rule:
   - Giữ theo **date range** (ngày nhận/trả).
   - Có thể yêu cầu **đặt cọc trước** để lock.
3. Đến ngày nhận → chuyển sang **PICKED_UP**.

### 3.4 Flow giặt/sửa (laundry/maintenance)
- Item sau trả → trạng thái **LAUNDRY**.
- Nếu phát hiện lỗi → chuyển **MAINTENANCE** + tạo task.
- Hoàn tất → **READY**.

---

## 4) Modules & yêu cầu chức năng (Functional Requirements)

### 4.1 Authentication / User management
- Login bằng Supabase Auth (email/password; magic link optional).
- Quản lý user nội bộ:
  - Tạo user, gán role, gán chi nhánh.
  - Vô hiệu hoá user.
- Reset password / change password.

**Acceptance criteria**
- User chỉ thấy data thuộc branch được phép.
- Owner xem được tất cả.

---

### 4.2 Sản phẩm (Catalog)
#### 4.2.1 Thực thể
- **Product**: mẫu trang phục (VD: “Áo dài đỏ mẫu A”).
- **Variant / SKU**: size/màu/đặc tính.
- **Item**: đơn vị cho thuê cụ thể (có mã/QR, tình trạng, lịch sử).

#### 4.2.2 Chức năng
- CRUD Product / Variant / Item.
- Upload ảnh (Supabase Storage), set ảnh cover.
- Thuộc tính: loại (váy/áo dài/vest…), giới tính, size chart, chất liệu…
- Thiết lập giá:
  - Giá thuê theo **gói** (1 ngày, 3 ngày, 7 ngày) hoặc theo **ngày**.
  - Giá cọc mặc định (có thể override trong đơn).

**Acceptance criteria**
- Tìm kiếm theo tên/mã/tags.
- Filter theo trạng thái (READY/ON_RENT/LAUNDRY…).

#### 4.2.3 Trang showroom cho khách (pre-selection)
- Public/customer-facing page hiển thị product catalog (không phải trang admin).
- Hiển thị ảnh cover, tên mẫu, thuộc tính chính, giá tham khảo, size/màu (theo dữ liệu catalog).
- Filter/search cơ bản (loại, tag, giới tính, size/màu, text search).
- Cho phép khách chọn trước danh sách mẫu muốn thử (`shortlist`).
- `shortlist` không khóa tồn kho, không tạo order/payment.
- (Tuỳ MVP) hỗ trợ lưu local/session hoặc tạo link chia sẻ danh sách cho nhân viên.
- Nội dung hiển thị trên trang showroom được cấu hình từ admin (xem mục Settings), không hard-code toàn bộ.
- Hỗ trợ cơ chế chọn `template` cho product home page:
  - **MVP** chỉ triển khai `1 template` (v1)
  - nhưng DB/schema chuẩn bị sẵn để sau này thêm nhiều template và chọn template theo branch/locale

**Acceptance criteria**
- Khách (không login) vẫn xem được catalog showroom.
- Chỉ hiển thị sản phẩm được phép public/showroom (theo policy MVP).
- Không lộ dữ liệu nội bộ (ghi chú nội bộ, cost, audit, item-level nhạy cảm).
- Khi admin đổi config hiển thị showroom page, trang khách phản ánh đúng theo config đã publish.

---

### 4.3 Tồn kho & trạng thái Item

#### 4.3.1 Trạng thái item (đề xuất)
- `READY` — sẵn sàng cho thuê
- `RESERVED` — giữ cho booking
- `ON_RENT` — đang thuê
- `LAUNDRY` — đang giặt
- `MAINTENANCE` — đang sửa
- `DAMAGED` — hỏng (chờ xử lý)
- `LOST` — mất
- `RETIRED` — ngừng cho thuê

#### 4.3.2 Chức năng
- Xem danh sách item theo trạng thái, theo chi nhánh.
- Chuyển trạng thái có rule:
  - READY → RESERVED → ON_RENT → LAUNDRY → READY
  - ON_RENT → LOST/DAMAGED (khi có sự cố)
- Lịch sử trạng thái + ai thao tác + thời điểm.
- Quét QR để mở nhanh item và thao tác “check-in/out”.

**Acceptance criteria**
- Không cho phép chọn item `ON_RENT` trong đơn mới trùng date range.

---

### 4.4 Đơn thuê (Rental Orders)

#### 4.4.1 Trạng thái order
- `DRAFT` — tạo nháp
- `RESERVED` — booking/đặt trước
- `CONFIRMED` — đã xác nhận (có/không cọc)
- `PICKED_UP` — đã nhận đồ
- `RETURNED` — đã trả đồ (chờ hoàn cọc/đối soát)
- `COMPLETED` — hoàn tất
- `CANCELLED` — huỷ

#### 4.4.2 Chức năng
- Tạo đơn:
  - Khách hàng
  - Ngày nhận/trả dự kiến
  - Chọn items + giá thuê từng item
  - Cọc, discount, note
- Sửa đơn theo quyền:
  - Staff sửa khi DRAFT/RESERVED
  - Manager/Admin sửa khi CONFIRMED (audit log)
- Nhận đồ (Pick up):
  - Đổi trạng thái order + items
- Trả đồ (Return):
  - Checklist tình trạng item
  - Ghi incident (hư/mất/bẩn nặng)
  - Tạo phụ phí, tính trừ cọc
- Hoàn cọc (refund):
  - Refund full/partial
  - Ghi payment/refund transaction
- In phiếu / xuất PDF (phase 1 optional, phase 2 nếu cần chuẩn form)

**Acceptance criteria**
- Tổng tiền = sum(item rent) - discount + fees.
- Cọc tracking rõ: thu cọc → giữ → hoàn/trừ.

---

### 4.5 Khách hàng (CRM lite)
- CRUD khách: tên, sđt, social, địa chỉ, note.
- Xem lịch sử thuê, tổng chi tiêu, số lần trễ hạn, incident count.
- Tag khách: VIP / Blacklist (rule chỉ cảnh báo, không block cứng ở phase 1).

---

### 4.6 Thanh toán & đối soát
#### 4.6.1 Loại giao dịch
- Thu tiền thuê
- Thu cọc
- Thu phụ phí
- Hoàn cọc
- Hoàn tiền thuê (nếu huỷ)

#### 4.6.2 Chức năng
- Ghi nhận payment theo:
  - Cash / bank transfer / momo (nhập tay phase 1)
- MVP/phase 1: **không tích hợp payment gateway/webhook callback**; xử lý payment là thủ công.
- **Admin** cập nhật/chuyển trạng thái payment thủ công (khuyến nghị MVP: `POSTED` / `VOIDED`) và có audit log.
- Sổ thu chi đơn giản theo ngày
- Export CSV/Excel

---

### 4.7 Lịch & nhắc việc
- View lịch theo ngày/tuần:
  - Đơn đến hạn trả hôm nay
  - Đơn sắp đến hạn trả
  - Booking sắp nhận
- Nhắc việc (in-app):
  - overdue
  - items stuck in laundry/maintenance quá lâu

---

### 4.8 Báo cáo
- Doanh thu theo ngày/tháng
- Top products/items thuê nhiều
- Tỷ lệ utilization: ON_RENT / total
- Incident report: hư/mất/trễ

**Acceptance criteria**
- Filter theo branch/time range.
- Export.

---

### 4.9 Thiết lập hệ thống
- Cấu hình giá cọc mặc định theo loại sản phẩm
- Cấu hình phí trễ hạn (theo ngày hoặc %)
- Cấu hình chi nhánh, giờ mở cửa
- Quản lý tags/categories
- Cấu hình trang showroom khách (product home page):
  - nội dung hiển thị (hero/banner/section/filter options/thứ tự section...)
  - chọn template page cho product home page
  - admin page quản lý config theo branch/locale, chỉnh draft và publish config hiển thị
  - publish/unpublish config
- Template strategy:
  - MVP chỉ có `1` template product page
  - seed/default template ban đầu: `PRODUCT_HOME_V1`
  - DB và admin setting chuẩn bị sẵn cho nhiều template trong tương lai
- Hỗ trợ nhập liệu bằng giọng nói cho admin forms (MVP theo field, không bắt buộc mọi field):
  - áp dụng trước cho các field text/note dài (mô tả sản phẩm, ghi chú khách hàng, ghi chú đơn hàng, lý do huỷ/void/payment note, text block showroom page)
  - field số/ngày giờ vẫn ưu tiên nhập tay hoặc cần bước xác nhận/chỉnh sửa trước khi lưu
  - chỉ là hỗ trợ nhập liệu (dictation), không tự submit form / không tự trigger action phá huỷ
  - fallback nhập tay đầy đủ khi browser không hỗ trợ microphone/speech recognition

**Acceptance criteria**
- Admin có thể bật/tắt ghi âm nhập liệu trên các form được hỗ trợ.
- Nếu browser không hỗ trợ hoặc user từ chối microphone permission, form vẫn dùng bình thường.
- Kết quả dictation chỉ cập nhật field đang focus/chọn; không ghi đè field khác.
- Không tự submit hoặc tự confirm action chỉ vì có voice input.

---

## 5) Multi-language (Tiếng Việt + Tiếng Anh)

### 5.1 Phạm vi i18n
- **UI text**: menu, label, button, toast, modal, validation message, empty state.
- **Hệ thống trạng thái**: hiển thị label theo ngôn ngữ (READY → “Sẵn sàng” / “Ready”).
- **Template in/print/export**: phiếu thuê, hoá đơn (nếu có) hỗ trợ song ngữ (phase 2), hoặc chọn 1 ngôn ngữ.
- **Dữ liệu nghiệp vụ**: mặc định **không dịch** (tên sản phẩm, ghi chú nội bộ) trừ khi có nhu cầu.

### 5.2 Quy tắc & hành vi
- Ngôn ngữ mặc định: **vi**.
- User có thể đổi ngôn ngữ:
  - Toggle trong header (VI / EN).
  - Lưu preference theo thứ tự ưu tiên:
    1) `profiles.locale` (DB) nếu user đăng nhập
    2) cookie `locale`
    3) fallback `vi`
- Đổi ngôn ngữ **không reload mất state form** (ưu tiên client-side switch với routing locale).
- Mọi thông báo lỗi/validation phải theo locale hiện tại.

### 5.3 Yêu cầu kỹ thuật (Next.js)
- Áp dụng i18n theo **routing locale**: `/vi/...` và `/en/...` (khuyến nghị).
- Thư mục messages:
  - `messages/vi.json`
  - `messages/en.json`
- Chuẩn key:
  - `nav.orders`, `nav.products`
  - `common.save`, `common.cancel`
  - `orders.status.draft`, `items.status.ready`
- Không hard-code string trong component (trừ prototype).

### 5.4 Danh mục string tối thiểu (MVP)
- Navigation & layout: Dashboard, Products, Inventory, Orders, Customers, Payments, Calendar, Reports, Settings, Logout
- Common: Save, Cancel, Create, Edit, Delete, Search, Filter, Export, Confirm, Back, Next
- Orders: Create order, Pick up, Return, Complete, Cancel order, Deposit, Discount, Fees, Total
- Inventory: Scan QR, Change status, Ready, On rent, Laundry, Maintenance, Damaged, Lost
- Validation: Required field, Invalid phone number, Date range invalid, Item not available
- Toast: Created successfully, Updated successfully, Payment recorded, Refund processed

### 5.5 Mapping trạng thái (ví dụ)
- Item status:
  - `READY`: vi = “Sẵn sàng”, en = “Ready”
  - `ON_RENT`: vi = “Đang thuê”, en = “On rent”
  - `LAUNDRY`: vi = “Đang giặt”, en = “Laundry”
- Order status:
  - `DRAFT`: vi = “Nháp”, en = “Draft”
  - `RESERVED`: vi = “Đặt trước”, en = “Reserved”
  - `PICKED_UP`: vi = “Đã nhận đồ”, en = “Picked up”

### 5.6 Acceptance criteria i18n
- Tất cả màn hình MVP chuyển đổi VI/EN đầy đủ.
- Không có string “lọt” (fallback key hiển thị) ở UI production.
- Locale được nhớ đúng theo `profiles.locale` khi đăng nhập lại.

---

## 6) Yêu cầu phi chức năng (Non-functional)
- **Performance**: list pages có pagination, search debounced.
- **Auditability**: log thay đổi trạng thái/giá/huỷ/hoàn cọc.
- **Security**:
  - Supabase RLS theo branch + role.
  - Không lộ public URLs nhạy cảm.
  - Voice input trên admin forms yêu cầu user chủ động cấp microphone permission; không tự khởi động ghi âm.
- **Privacy/UX (voice input)**:
  - Hiển thị trạng thái rõ ràng: listening / processing / error / unsupported.
  - Cho phép stop/cancel để tránh ghi nhầm.
  - Không làm gián đoạn flow nhập tay khi voice feature lỗi hoặc bị chặn.
- **Reliability**: tránh double booking (transaction/constraint).
- **Observability**: basic logs cho edge functions.

---

## 7) Data model đề xuất (Supabase/Postgres)

### 7.1 Bảng chính
- `profiles` (map auth.users → profile) — thêm `locale` (vi/en)
- `branches`
- `customers`
- `products`
- `product_variants`
- `items`
- `rental_orders`
- `rental_order_items`
- `payments`
- `item_status_logs`
- `incidents` (hư/mất/phụ phí)
- `showroom_page_templates` (registry template cho customer showroom product home page)
- `showroom_page_configs` (config hiển thị + template selection cho showroom page theo branch/locale)

### 7.2 Key fields (tóm tắt)
- `profiles`: `id`, `full_name`, `role`, `branch_id`, `locale`
- `items`: `id`, `branch_id`, `variant_id`, `code`, `status`
- `rental_orders`: `id`, `branch_id`, `customer_id`, `status`, `start_date`, `end_date`, `deposit_amount`, `discount_amount`, `total_amount`
- `rental_order_items`: `order_id`, `item_id`, `rent_price`, `deposit_override`
- `payments`: `order_id`, `type`, `method`, `amount`, `status`, `created_by` (tuỳ cần thêm `updated_by`, `void_reason`)
- `item_status_logs`: `item_id`, `from`, `to`, `by`, `at`
- `showroom_page_templates`: `code`, `page_key`, `name`, `template_version`, `is_default`
- `showroom_page_configs`: `branch_id`, `locale`, `page_key`, `template_id`, `sections_config_json`, `display_config_json`, `is_published`

### 7.3 Ràng buộc chống trùng lịch thuê (gợi ý)
- Khi order chuyển sang `CONFIRMED/RESERVED/PICKED_UP`, tạo record “reservation window” cho từng `item_id` với `daterange(start_date, end_date)`.
- Dùng `EXCLUDE constraint` trên `(item_id WITH =, date_range WITH &&)` để cấm overlap.
  - Thường cần extension `btree_gist`.
- Với Supabase: implement bằng SQL migration.

---

## 8) API/Architecture đề xuất (Next.js App Router)

### 8.1 Kiến trúc
- **Next.js App Router**
  - `app/[locale]/(auth)` login
  - `app/[locale]/(dashboard)` layout admin
- Data access:
  - Supabase server client (RSC + route handlers)
  - Supabase browser client (mutations + realtime updates)
- State:
  - TanStack Query (optional) + optimistic update cho đơn.

### 8.2 Các route/modules
- `/[locale]/showroom`, `/[locale]/showroom/[id]` (trang showroom cho khách)
- `/[locale]/dashboard` (overview)
- `/[locale]/products`, `/[locale]/products/[id]`
- `/[locale]/inventory` (items)
- `/[locale]/orders`, `/[locale]/orders/[id]`
- `/[locale]/customers`, `/[locale]/customers/[id]`
- `/[locale]/payments`
- `/[locale]/calendar`
- `/[locale]/reports`
- `/[locale]/settings`

---

## 9) UI/UX yêu cầu (mức BA + dev-friendly)

### 9.1 Dashboard
- Card: doanh thu hôm nay, đơn đang thuê, đơn sắp trả, items đang giặt.
- Bảng: danh sách “đến hạn trả hôm nay” + CTA “Return”.

### 9.2 Orders list
- Filter: status, date range, customer, staff.
- Quick actions: Confirm / Pick up / Return / Cancel.

### 9.3 Order detail
- Header: status, timeline
- Items table: item code, variant, price, status
- Payments: list + add payment
- Incidents: add fee, attach photos (phase 2 nếu cần)
- Actions: change status + print/export

---

## 10) Quy tắc tính tiền (Pricing rules)
- `rent_amount` = Σ (rent_price của từng item theo gói/ngày)
- `fees_amount` = late_fee + damage_fee + cleaning_fee + lost_fee
- `discount_amount` nhập tay (phase 1)
- `total_amount` = rent_amount - discount + fees_amount
- Cọc:
  - `deposit_amount` có thể theo item hoặc cả đơn
  - Khi hoàn: `refund = deposit - fees_applied_to_deposit`

---

## 11) Acceptance Criteria tổng quát (Definition of Done)
- Tạo đơn, giữ item không overlap
- Pick up → item ON_RENT
- Return → item LAUNDRY/MAINTENANCE + xử lý incident
- Thanh toán/hoàn cọc rõ ràng, báo cáo doanh thu chuẩn theo payments
- RLS bảo vệ dữ liệu theo branch/role
- UI hỗ trợ VI/EN, mặc định VI, lưu preference theo profiles/cookie

---

## 12) Backlog đề xuất theo Phase

### Phase 1 (MVP quản trị)
- Auth + RBAC + branch
- Multi-language VI/EN (default VI)
- Trang showroom khách (catalog + chọn trước danh sách đồ muốn thử; không checkout online)
- Product/Variant/Item + ảnh
- Orders + payments + basic reports
- Availability check + chống overlap

### Phase 2
- Khách đặt thuê/checkout online hoàn chỉnh
- Tích hợp thanh toán online
- In phiếu PDF chuẩn form (song ngữ/tuỳ chọn)
- Tích hợp vận chuyển
- CRM nâng cao + automation reminders (Zalo/Email)

---

## 13) Risks & assumptions
- Assumption: quy trình giặt/sửa có thể khác nhau theo shop → nên cấu hình trạng thái linh hoạt (nhưng MVP dùng fixed states).
- Risk: chống trùng lịch thuê nếu làm “kiểm tra app-level” dễ race condition → nên dùng constraint DB.
- Risk: nhập tiền mặt/chuyển khoản thủ công dễ sai → cần audit log + permission.
- Risk i18n: hard-code string trong UI sẽ làm rò rỉ ngôn ngữ → enforce lint/checklist PR.
