# Rsbuild 電子商務專案

一個基於 Rsbuild + React 建構的現代化電子商務應用程式，支援多語言（繁體中文、英文）與完整的購物流程。

## 專案特色

- 🚀 使用 **Rsbuild** 作為極速建置工具
- ⚛️ **React 19** + **TypeScript** 開發
- 🎨 **Material-UI** + **Tailwind CSS** + **Sass** 樣式解決方案
- 🌐 **i18next** 國際化支援（繁體中文、英文）
- 🛒 完整的購物車與結帳流程
- 📦 **Zustand** 輕量級狀態管理
- 🔄 **React Query** 數據獲取與快取
- 📝 **React Hook Form** + **Zod** 表單驗證
- 🧭 **React Router 7** 路由管理

## 技術棧

### 核心框架

- **React** 19.2.0
- **TypeScript** 5.9.3
- **Rsbuild** 1.6.0

### UI 框架與樣式

- **Material-UI** 7.3.5
- **Tailwind CSS** 4.1.17
- **Sass** 1.94.0

### 狀態管理與數據獲取

- **Zustand** 5.0.8 - 狀態管理
- **TanStack React Query** 5.90.8 - 伺服器狀態管理

### 表單處理

- **React Hook Form** 7.66.0
- **Zod** 4.1.12 - 表單驗證

### 路由與國際化

- **React Router** 7.9.5
- **i18next** 25.6.2 + **react-i18next** 16.3.1

### 開發工具

- **ESLint** - 程式碼檢查
- **Prettier** - 程式碼格式化
- **TypeScript** - 型別檢查

## 系統需求

- **Node.js** >= 22.21.1
- **pnpm** >= 10.21.0

## 安裝

安裝專案依賴：

```bash
pnpm install
```

## 開發

啟動開發伺服器，應用程式將在 [http://localhost:3000](http://localhost:3000) 運行：

```bash
pnpm dev
```

## 建置

建置生產版本：

```bash
pnpm build
```

預覽生產建置：

```bash
pnpm preview
```

## 程式碼品質

執行 ESLint 檢查：

```bash
pnpm lint
```

格式化程式碼：

```bash
pnpm format
```

## 專案結構

```
├── public/              # 靜態資源
│   └── locales/        # 國際化檔案
├── src/
│   ├── APIs/           # API 相關
│   ├── components/     # 共用元件
│   ├── page/           # 頁面元件
│   │   ├── Home/       # 首頁
│   │   ├── ProductDetail/  # 產品詳情
│   │   ├── CartPage/   # 購物車
│   │   ├── Checkout/   # 結帳
│   │   └── ...
│   ├── router/         # 路由設定
│   ├── store/          # Zustand 狀態管理
│   ├── i18n.ts         # 國際化設定
│   └── index.tsx       # 應用程式入口
├── rsbuild.config.ts   # Rsbuild 設定檔
└── package.json
```

## 功能頁面

- **首頁** (`/`) - 產品列表展示
- **產品詳情** (`/product/:id`) - 產品詳細資訊
- **編輯購物車商品** (`/product/:id/edit/:cartItemId`) - 修改購物車中的商品
- **購物車** (`/cart`) - 購物車管理
- **結帳** (`/checkout`) - 結帳流程
- **關於** (`/about`) - 關於頁面

## 相關資源

- [Rsbuild 官方文件](https://rsbuild.rs)
- [Rsbuild GitHub](https://github.com/web-infra-dev/rsbuild)
- [Rspack 官方文件](https://rspack.rs)
