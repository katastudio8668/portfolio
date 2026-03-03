# Tài Liệu Kỹ Thuật Hệ Thống (MVP)

## 1) Mục tiêu tài liệu
- Cung cấp một tài liệu kỹ thuật tiếng Việt đầy đủ để giới thiệu hệ thống cho dev mới, QA, PM, hoặc đối tác kỹ thuật.
- Mô tả rõ công nghệ đang dùng, kiến trúc bắt buộc, luồng dữ liệu, cách vận hành và các chuẩn kỹ thuật hiện tại.
- Là điểm vào chính cho technical onboarding.

## 2) Phạm vi
- Monorepo hiện tại:
  - `apps/web`: ứng dụng web quản lý vận hành showroom/thuê đồ.
  - `apps/mobile`: ứng dụng mobile (Expo/React Native) ở trạng thái base/scaffold cho cùng hệ sinh thái.
- Tài liệu này bám theo source hiện hành và các quy ước kỹ thuật trong `.mcp.full.md`.

## 3) Tổng quan hệ thống
- Hệ thống theo kiến trúc client-server với Supabase làm nền tảng backend (Postgres + Auth + Realtime + Storage).
- Web app là trung tâm vận hành nghiệp vụ (dashboard, products, inventory, orders, payments, reports, settings, sales desk, showroom public).
- Mobile app dùng chung nhiều thư viện lõi (supabase, i18n, theme, voice utilities) và sẵn sàng mở rộng domain theo cùng nguyên tắc kiến trúc.

### 3.1 Sơ đồ kiến trúc tổng quan
```mermaid
flowchart LR
  U[Người dùng] --> W[Web App - Next.js]
  U --> M[Mobile App - Expo]

  W --> API[Next.js API Routes]
  API --> SV[Server Services]
  SV --> DA[Data Access Layer]
  DA --> SB[(Supabase Postgres/Auth/Storage)]

  W --> RQ[TanStack Query]
  RQ --> ST[MobX Store]
  ST --> UI[UI Render]

  M --> MS[Mobile service/util layer]
  MS --> SB
```

## 4) Công nghệ sử dụng

### 4.1 Web (`apps/web`)
- Framework: `Next.js 16` (App Router).
- UI: `React 19`, `TypeScript`, `Tailwind CSS`, `Radix UI`, `Lucide`.
- State & data:
  - `MobX` cho UI-visible state.
  - `TanStack React Query` cho server request lifecycle.
- Backend integration: `@supabase/supabase-js`, `@supabase/ssr`.
- Form/validation: `react-hook-form`, `zod`.
- Charts/UX: `recharts`, `sonner`, `embla`, `vaul`.
- PWA/offline nền tảng: service worker + trang `/offline`.
- Voice (web): Web Speech API wrapper qua `VoiceDictationField` và `useVoiceDictationPrimitive`.

### 4.2 Mobile (`apps/mobile`)
- Framework: `Expo 53`, `React Native 0.79`, `React 19`, `TypeScript`.
- Điều hướng: `expo-router`.
- Data/state: `@tanstack/react-query`, `mobx`.
- Backend integration: `@supabase/supabase-js`.
- Voice stack: `expo-speech-recognition` (chuẩn kỹ thuật hiện tại), kèm các tiện ích voice parser/recorder.
- Build/release: `eas build` profiles.

### 4.3 Backend & Database
- Backend runtime (web): Next.js API handlers + server services.
- CSDL: Supabase Postgres với RLS.
- Realtime: Supabase Realtime (notifications/settings sync tùy module).
- Migrations SQL: quản lý tại `apps/web/sql/*.sql` theo runbook.

## 5) Kiến trúc chuẩn bắt buộc (Architecture Contract)

### 5.1 Layering cứng
```text
Component -> Hook -> Query -> Service -> API/Supabase
```

### 5.2 Luật phụ thuộc
- Chỉ phụ thuộc theo chiều xuống dưới.
- Không import chéo làm rò rỉ tầng.
- Client code không import trực tiếp server-only modules.

### 5.3 Trách nhiệm từng tầng
- Component:
  - Chỉ render UI.
  - Không gọi service trực tiếp.
  - Không chứa business logic nặng.
- Hook:
  - Điều phối business flow theo từng use-case.
  - Mỗi hook một trách nhiệm.
- Query:
  - Quản lý fetch/cache/retry/invalidate.
  - Service chỉ được gọi từ query/mutation.
- Store (MobX):
  - Nguồn state hiển thị cho UI.
  - Quản lý local persistence.
- Service:
  - Đóng gói gọi API/logic server.
- Data-access (server):
  - Điểm duy nhất truy cập Supabase DB.

### 5.4 Store-first hydration (bắt buộc)
1. React Query lấy dữ liệu từ server.
2. Kết quả merge vào MobX store.
3. UI đọc từ store, không đọc trực tiếp query result để render chính.

## 6) Cấu trúc mã nguồn chính

### 6.1 Monorepo
```text
apps/
  web/
  mobile/
docs/
  tasks/
  release/
  test-case/
  technical/
progress/
```

### 6.2 Web app structure (rút gọn)
```text
apps/web/src/
  app/                 # Next.js routes + API routes
  components/          # shared UI primitives
  features/            # domain modules (products, orders, inventory, ...)
  lib/                 # supabase, i18n, helpers
  server/
    services/          # business logic server side
    data-access/       # only place query Supabase
    types/
  store/               # global mobx stores
  types/               # shared DTO contracts
  constants/
  utils/
```

### 6.3 Pattern của một feature web
```text
features/<feature>/
  components/
  hooks/
  queries/
  services/
  stores/
  types/
  utils/
  constants.ts
  index.ts
```

## 7) Luồng dữ liệu kỹ thuật (Web)

### 7.1 Luồng request nghiệp vụ
```mermaid
sequenceDiagram
  participant UI as Component
  participant H as Hook
  participant Q as React Query
  participant C as Client Service
  participant API as app/api/*
  participant S as server/services/*
  participant DA as server/data-access/*
  participant DB as Supabase Postgres

  UI->>H: user action
  H->>Q: mutate/query
  Q->>C: call service
  C->>API: HTTP request
  API->>S: delegate
  S->>DA: business operation
  DA->>DB: SQL via Supabase client
  DB-->>DA: result
  DA-->>S: DTO/data
  S-->>API: response payload
  API-->>C: JSON
  C-->>Q: result
  Q-->>H: onSuccess/onError
  H->>UI: update store + rerender
```

### 7.2 Server ownership
- `apps/web/src/app/api/**`: routing/HTTP contract.
- `apps/web/src/server/services/**`: xử lý business rules.
- `apps/web/src/server/data-access/**`: query/update Supabase.

### 7.3 Domain modules chính (web)
- Auth: `/api/auth/*`, màn `/[locale]/auth`.
- Dashboard: `/api/dashboard/overview`.
- Products: `/api/products/*`, `/api/showroom/products/*`.
- Inventory: `/api/inventory/*`, `/inventory/scan`.
- Customers: `/api/customers/*`.
- Orders: `/api/orders/*`, availability, pickup/return/cancel/complete.
- Payments: `/api/payments/*` + export.
- Reports: revenue/utilization/incidents + export.
- Settings: general/users/branches/showrooms/showroom-pages/categories.
- Notifications: `/api/notifications/*`.
- Sales desk/POS: `/api/sales/*` và các route `/sales/*`.

## 8) Database, SQL Migration và dữ liệu nghiệp vụ

### 8.1 Nguyên tắc DB
- Schema chính ở Supabase Postgres.
- Branch isolation + role access thông qua RLS.
- Một số bảng log/audit được harden theo append-only.

### 8.2 SQL runbook
- Runbook chính: `apps/web/sql/README.md`.
- Migration được tổ chức theo thứ tự `000` -> `014`.
- Các mốc quan trọng:
  - `002`: showroom core schema.
  - `003`: seed bootstrap.
  - `004`: release hardening.
  - `006`: notifications.
  - `007`: sales shift.
  - `011`: pricing + stock + rent metrics.
  - `014`: cutover loại bỏ quan hệ variant.

### 8.3 Cập nhật kỹ thuật mới (Task 042)
- Runtime web đã cutover về product-level relation:
  - dùng `items.product_id`, `rental_order_items.product_id`.
  - loại phụ thuộc runtime vào `product_variants`, `variant_id`, `variant_name_snapshot`.
- Migration DB tương ứng:
  - `apps/web/sql/014_remove_variant_relations_cutover.sql`.
- Trạng thái:
  - code/runtime clean đã đạt.
  - để schema clean trên môi trường thật cần chạy migration `014`.

## 9) Auth, RBAC, onboarding và session

### 9.1 Auth
- Supabase Auth với các kênh: email/password + OAuth callback.
- API auth nằm ở `apps/web/src/app/api/auth/*`.

### 9.2 RBAC
- Vai trò nghiệp vụ phổ biến: `owner_admin`, `admin`, `manager`, `staff`, `customer`.
- Phân quyền đi theo branch scope + quyền thao tác theo domain (orders/payments/settings...).

### 9.3 Anonymous/guest và onboarding
- Hỗ trợ anonymous/local mode tùy môi trường cấu hình.
- `currency` là tín hiệu hoàn tất onboarding.
- Chuyển anonymous -> cloud account phải có đường xác nhận để tránh mất dữ liệu thầm lặng.

## 10) Offline-first, PWA, Realtime

### 10.1 PWA/offline (web)
- Có service worker + fallback `/offline`.
- Cache policy tập trung vào static assets và showroom public APIs.
- Dashboard nội bộ không phải toàn bộ đều cache offline ở mức SW.

### 10.2 Pending/offline guard
- Có cơ chế cảnh báo khi sign-out nếu phát hiện dữ liệu pending chưa sync.

### 10.3 Realtime
- Dùng Supabase Realtime cho các luồng cần đồng bộ trạng thái (đặc biệt notifications).
- Realtime update được merge về store để UI cập nhật sớm, query refetch dùng để reconcile.

## 11) Voice, media và trải nghiệm vận hành

### 11.1 Voice input (web)
- Thành phần chuẩn:
  - `components/voice/VoiceDictationField.tsx`
  - `components/voice/hooks/useVoiceDictationPrimitive.ts`
- Yêu cầu: feature mới không gọi Web Speech API trực tiếp, phải đi qua primitive chung.

### 11.2 Voice stack (mobile)
- Dùng `expo-speech-recognition` theo contract hiện tại.
- Cần đảm bảo đóng/cancel phiên nhận dạng sạch khi modal/flow bị đóng.

### 11.3 Product media
- Ảnh sản phẩm sử dụng storage bucket (mặc định `product-images`).
- Bucket có thể cấu hình bằng env `NEXT_PUBLIC_PRODUCT_IMAGE_BUCKET`.

## 12) Bảo mật kỹ thuật
- `SUPABASE_SERVICE_ROLE_KEY` chỉ dùng server-side.
- RLS là lớp bảo vệ dữ liệu chính theo user/branch.
- API route chỉ expose DTO cần thiết, không trả dữ liệu nhạy cảm ngoài scope.
- Các thao tác nhạy cảm (cập nhật payment status, quản trị settings, etc.) cần qua role checks ở service layer.

## 13) Biến môi trường quan trọng

### 13.1 Web (`apps/web/.env.local`)
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `NEXT_PUBLIC_SITE_URL`
- Tùy chọn:
  - `NEXT_PUBLIC_PRODUCT_IMAGE_BUCKET`
  - `NEXT_PUBLIC_PWA_DEV`

### 13.2 Mobile (theo Expo config/env)
- `EXPO_PUBLIC_SUPABASE_URL` (hoặc `SUPABASE_URL`)
- `EXPO_PUBLIC_SUPABASE_ANON_KEY` (hoặc `SUPABASE_ANON_KEY`)
- `EXPO_PUBLIC_SITE_URL` (nếu cần callback/site URL)
- `EXPO_PUBLIC_API_BASE_URL` (nếu gọi API gateway riêng)

## 14) Quy trình kỹ thuật khi phát triển

### 14.1 Web
```bash
cd apps/web
npm install
npm run lint:mvp
npm run typecheck:mvp
```

### 14.2 Mobile
```bash
cd apps/mobile
npm install
npm run lint
```

### 14.3 SQL
- Chạy theo thứ tự trong `apps/web/sql/README.md`.
- Migration destructive (ví dụ `014`) chỉ chạy khi runtime đã sẵn sàng và đã đánh giá impact dữ liệu.

## 15) Tài liệu liên quan
- Kiến trúc chuẩn: `.mcp.full.md`
- SQL runbook: `apps/web/sql/README.md`
- Release runbook: `docs/release/mvp_setup_release_runbook.md`
- Offline mode web: `docs/features/online-offline-mode.md`
- Voice input web: `docs/features/voice-input.md`
- Reservation semantics: `docs/orders_reservation_semantics.md`
- Payments convention: `docs/payments_ledger_convention.md`
- Danh sách task triển khai: `docs/tasks/000_task_index.md`

## 16) Ghi chú cho onboarding kỹ thuật
- Bắt đầu từ web app trước (`apps/web`) vì đây là mặt trận nghiệp vụ chính hiện tại.
- Đọc theo thứ tự khuyến nghị:
  1. Tài liệu này.
  2. `.mcp.full.md`.
  3. `apps/web/sql/README.md`.
  4. Các task domain tương ứng trong `docs/tasks/`.
- Khi triển khai tính năng mới:
  - bám chặt layer contract,
  - tránh tạo nguồn state thứ hai ngoài store,
  - không bypass service/data-access boundary.
