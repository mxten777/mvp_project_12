# 🧾 AI 간편장부

자영업자를 위한 AI 기반 간편 회계장부 기록 및 보고서 자동 생성 앱입니다.

## ✨ 주요 기능

### 📝 수입/지출 기록
- 간편한 거래 내역 입력
- 카테고리별 분류
- 메모 기능

### 📊 월별 통계/시각화
- Chart.js를 활용한 데이터 시각화
- 월별 수익 분석
- 카테고리별 지출 비율

### 🤖 AI 보고서 자동 생성
- 월간 재무 상태 요약
- 수익성 분석 및 개선 제안
- 트렌드 분석

## 🛠️ 기술 스택

| 구성 | 사용 기술 |
|------|-----------|
| **Frontend** | React + Vite |
| **스타일링** | TailwindCSS |
| **데이터베이스** | Firebase Firestore |
| **인증** | Firebase Auth |
| **차트** | Chart.js + react-chartjs-2 |
| **라우팅** | React Router DOM |
| **아이콘** | Lucide React |
| **날짜 처리** | date-fns |
| **PWA** | Web App Manifest + Service Worker |

```bash
npm install
`src/firebase.js` 파일에서 Firebase 프로젝트 설정 정보를 입력하세요:

  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "your-app-id"
};
```

### 3. 개발 서버 실행
```bash
npm run dev
```

### 4. 빌드
```bash
npm run build
```

## 📱 PWA 기능

이 앱은 Progressive Web App(PWA)으로 설계되어 다음 기능을 지원합니다:
- 홈 화면에 설치 가능
- 오프라인 모드 지원 (향후 구현)
- 모바일 친화적 디자인
### VS Code 확장 프로그램
- ES7+ React/Redux/React-Native snippets
- Tailwind CSS IntelliSense
- Firebase

### 프로젝트 구조
```
src/
├── components/     # 재사용 가능한 컴포넌트
├── pages/         # 페이지 컴포넌트
├── hooks/         # 커스텀 훅
├── utils/         # 유틸리티 함수
├── services/      # Firebase 서비스
├── context/       # Context API

- [ ] Firebase 인증 시스템 구현
- [ ] 실제 데이터베이스 연동
- [ ] Chart.js 차트 구현
- [ ] AI 보고서 GPT API 연동
- [ ] 오프라인 모드 지원
- [ ] 데이터 내보내기 기능
- [ ] 푸시 알림 (FCM)

## 📄 라이센스

MIT License
