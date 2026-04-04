# Hero English - Project Overview

## Project Description
Hero English là ứng dụng web giáo dục dành cho trẻ em, giúp học nhận biết số và phát âm bằng nhiều ngôn ngữ. Ứng dụng hiện tại triển khai module "Numbers Quiz" - trò chơi trắc nghiệm nghe số và chọn đáp án đúng.

## Technology Stack
- **Framework:** React 19.2.0
- **Routing:** React Router DOM 7.12.0
- **Build Tool:** Vite 7.2.4
- **Styling:** Tailwind CSS 4.1.18 + SCSS
- **Animations:** Framer Motion 12.25.0
- **Speech:** Web Speech Synthesis API
- **Linting:** ESLint 9.39.1

## Project Structure
```
src/
├── main.jsx                    # Entry point với LanguageProvider
├── App.jsx                     # Root component với RouterProvider
├── index.css                   # Tailwind + custom theme + animations
├── contexts/
│   └── LanguageContext.jsx     # Multi-language support
├── pages/
│   └── NumbersQuiz.jsx         # Main game page (572 lines)
├── router/
│   └── index.jsx               # Router configuration
├── utils/
│   ├── numberQuizUtils.js      # Number-to-words (EN, VI, RU, ZH)
│   ├── speechUtils.js          # Voice selection logic
│   └── translations.js         # UI translations (4 languages)
└── assets/
    ├── icons/                  # SVG icon components
    └── images/                 # Local images (Animals, Objects, Colors)
```

## Core Game Logic (NumbersQuiz.jsx)

### Game Mechanics
- **Mục tiêu:** Nghe phát âm số và chọn số đúng (1-100) từ 4 lựa chọn
- **Energy System:** Bắt đầu 100%, mất 20% khi trả lời sai. Game kết thúc khi energy = 0
- **Timer:** Đếm ngược 60 giây. Game kết thúc khi hết thời gian
- **Scoring:** +10 điểm mỗi câu đúng. High score lưu trong localStorage
- **Feedback:** Overlay hiển thị đúng/sai với delay 500ms (đúng) hoặc 1000ms (sai)

### Game States
1. **Not Started** - Welcome overlay với nút "Start Game"
2. **Playing** - Quiz đang hoạt động, tự động phát âm
3. **Paused** - Settings overlay (ngôn ngữ, tốc độ, âm lượng)
4. **Game Over** - Màn hình kết quả với score và high score

### Key Features
- Tự động phát âm số khi xuất hiện câu hỏi
- Nút loa lớn để phát lại phát âm
- Nhân vật hoạt hình với speech bubble (khuyến khích/feedback)
- Responsive design (mobile đến desktop)
- Gamified UI với energy bar, score, timer, high score

## Language Support
Hỗ trợ 4 ngôn ngữ: English (en), Vietnamese (vi), Russian (ru), Chinese (zh)

### Utilities
- **numberQuizUtils.js:** Chuyển số thành chữ cho 4 ngôn ngữ
- **speechUtils.js:** Chọn voice tốt nhất từ browser (ưu tiên Google > Microsoft)
- **translations.js:** 27 keys dịch UI cho 4 ngôn ngữ

## Design System
- **Colors:** Primary (#f2cc0d), Background Light (#f8f8f5), Background Dark (#221f10)
- **Fonts:** Outfit (headings), Quicksand (body)
- **Style:** Game-style với rounded corners lớn, shadow offset, press-down effect
- **Animations:** bounce-slow, custom cubic-bezier

## Planned Features (Not Yet Implemented)
- **Animals Quiz** - 18 images trong `assets/images/Con vật/`
- **Objects Quiz** - 19 images trong `assets/images/Đồ vật/`
- **Colors Quiz** - 9 images trong `assets/images/Màu sắc/`
- **Home Screen** - IconHome.jsx đã tồn tại nhưng chưa dùng
- **Screenshot/Sharing** - modern-screenshot package đã cài nhưng chưa dùng
- **Lunar Calendar** - lunar-javascript package đã cài nhưng chưa dùng

## Development Commands
```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

## Key Files to Understand
- `src/pages/NumbersQuiz.jsx` - Main game logic (572 lines)
- `src/utils/numberQuizUtils.js` - Number conversion utilities
- `src/utils/speechUtils.js` - Speech synthesis voice selection
- `src/contexts/LanguageContext.jsx` - Language management
- `src/utils/translations.js` - UI translations
