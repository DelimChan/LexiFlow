# LexiFlow 项目重命名更改清单

> 原项目：LexiFlow → 新项目：LexiFlow
> 所有相关文本、图标、配置都需要替换

---

## 🔧 配置文件
- [ ] `package.json` - 替换 `name: "LexiFlow"` 为 `"name": "lexiflow"`
- [ ] `public/manifest.json` - 替换 `short_name` 和 `name` 从 "LexiFlow" 为 "LexiFlow"
- [ ] `src-tauri/tauri.conf.json` - 替换:
  - `productName: "LexiFlow"` → `"LexiFlow"`
  - `identifier: "com.litongjava.qwerty.learner"` → 新的标识符（如 `com.delim.lexiflow`）
  - `title: "LexiFlow"` → `"LexiFlow"`
- [ ] `index.html` - 替换所有标题、meta标签中的 "LexiFlow" 为 "LexiFlow"，包括：
  - 页面标题
  - `og:title` / `twitter:title`
  - `apple-mobile-web-app-title`
  - 原官网链接 `https://lexiflow.ccwu.cc/`
- [ ] `playwright.config.ts` - 检查并替换项目名称引用
- [ ] `docker-compose.yaml` - 检查并替换
- [ ] `Dockerfile` - 检查并替换

---

## 📝 文档文件
- [ ] `README.md` - 替换所有 "LexiFlow"、"LexiFlow" 为 "LexiFlow"，包括项目介绍、链接等
- [ ] `docs/README_EN.md` - 同上
- [ ] `docs/README_JP.md` - 同上
- [ ] `docs/CONTRIBUTING.md` - 同上
- [ ] `docs/toBuildDict.md` - 检查并替换相关引用

---

## 💻 代码文件
- [ ] `src/index.tsx` - 检查并替换项目名称引用
- [ ] `src/resources/soundResource.ts` - 检查并替换
- [ ] `src/resources/dictionary.ts` - 检查并替换
- [ ] `src/utils/wordListFetcher.ts` - 检查并替换
- [ ] `src/utils/mixpanel.ts` - 检查并替换项目名称标识
- [ ] `src/utils/db/data-export.ts` - 检查并替换导出文件名中的项目名称
- [ ] `src/components/Footer/index.tsx` - 替换页脚中的项目名称
- [ ] `src/components/DonateCard/index.tsx` - 检查并替换
- [ ] `src/components/StarCard/index.tsx` - 检查并替换GitHub仓库链接和项目名称
- [ ] `src/components/EnhancedPromotionModal/index.tsx` - 检查并替换
- [ ] `src/components/Header/index.tsx` - 替换头部Logo旁边的项目名称
- [ ] `src/pages/Typing/index.tsx` - 检查并替换
- [ ] `src/pages/Typing/components/ShareButton/SharePicDialog.tsx` - 检查分享图片中的项目名称
- [ ] `src/pages/Typing/components/ResultScreen/index.tsx` - 检查并替换
- [ ] `src/pages/Typing/components/Setting/DataSetting.tsx` - 检查并替换
- [ ] `src/pages/Gallery-N/DictRequest.tsx` - 检查并替换
- [ ] `src/pages/Mobile/index.tsx` - 检查并替换

---

## 🎨 图标与资源（共21个文件）
### Web 图标
- [ ] `public/favicon.ico`
- [ ] `public/favicon-16x16.png`
- [ ] `public/favicon-32x32.png`
- [ ] `public/android-chrome-192x192.png`
- [ ] `public/android-chrome-512x512.png`
- [ ] `public/apple-touch-icon.png`
- [ ] `public/og-image.png` - 社交分享预览图

### Tauri 桌面应用图标
- [ ] `src-tauri/icons/128x128.png`
- [ ] `src-tauri/icons/128x128@2x.png`
- [ ] `src-tauri/icons/32x32.png`
- [ ] `src-tauri/icons/Square107x107Logo.png`
- [ ] `src-tauri/icons/Square142x142Logo.png`
- [ ] `src-tauri/icons/Square150x150Logo.png`
- [ ] `src-tauri/icons/Square284x284Logo.png`
- [ ] `src-tauri/icons/Square30x30Logo.png`
- [ ] `src-tauri/icons/Square310x310Logo.png`
- [ ] `src-tauri/icons/Square44x44Logo.png`
- [ ] `src-tauri/icons/Square71x71Logo.png`
- [ ] `src-tauri/icons/Square89x89Logo.png`
- [ ] `src-tauri/icons/StoreLogo.png`
- [ ] `src-tauri/icons/icon.icns` (macOS)
- [ ] `src-tauri/icons/icon.ico` (Windows)
- [ ] `src-tauri/icons/icon.png`

---

## 🧪 测试文件
- [ ] `tests/e2e/main.spec.ts` - 替换测试中的项目名称引用
- [ ] 检查其他 `tests/e2e/*.spec.ts` 文件

---

## 🔗 其他收尾
- [ ] 全局搜索确认：`grep -rni "qwerty" . --include="*" | grep -v node_modules | grep -v .git` 确保无遗漏
- [ ] 更新GitHub仓库链接（如果有）
- [ ] 更新LICENSE文件中的版权信息（如果需要）
- [ ] 配置新的域名（如果有）
