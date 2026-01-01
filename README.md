# 30대 건강 빌드업 (Hit-Gym) 🤙

친구들과 함께하는 운동 출석 인증 및 경쟁/통계 관리 웹 애플리케이션입니다.
서로의 운동 현황을 확인하고, 연말 통계와 명예의 전당을 통해 동기를 부여합니다.

## ✨ 프로젝트 주요 기능

### 1. 📅 주간 출석 체크 (Weekly Check-in)
*   매일매일 운동 여부를 아이콘(🏋️/❌)으로 알기 쉽게 기록합니다.
*   자신의 기록만 수정할 수 있도록 기본적인 검증 로직이 포함되어 있습니다.
*   클릭 시 '도장 찍히는' 애니메이션 효과로 타격감을 제공합니다.

### 2. 🏆 연도별 결산 (Yearly Statistics)
*   **시상식 테마**: 연말 결산 페이지는 고급스러운 어두운 배경과 골드 인터페이스로 디자인되었습니다.
*   **명예의 전당**: 운동 횟수 상위 1, 2, 3등에게는 각각 금/은/동 메달 효과와 그라디언트 게이지 바가 적용됩니다.
*   **축하 효과**: 결산 페이지 진입 시 화려한 폭죽 애니메이션이 재생됩니다.

### 3. 📊 히스토리 (History Modal)
*   월별 상세 운동 횟수를 한눈에 볼 수 있습니다.
*   **내 기록 하이라이트**: 로그인한 사용자의 기록 카드는 '통통 튀는(Bounce)' 애니메이션으로 쉽게 찾을 수 있습니다.

### 4. 📱 반응형 디자인
*   모바일 환경에 최적화된 레이아웃을 제공하며, 데스크탑에서도 깔끔하게 조회 가능합니다.

---

## 🛠 기술 스택 (Tech Stack)

*   **Frontend**: React.js
*   **Styling**: CSS3 (Animations, Keyframes, Flexbox/Grid)
*   **Backend / Database**: Firebase Realtime Database
*   **Deployment**: Firebase Hosting

---

## 📦 설치 및 실행 방법 (Getting Started)

### 1. 레포지토리 클론
```bash
git clone https://github.com/your-username/hit-gym.git
cd hit-gym
```

### 2. 의존성 설치
```bash
npm install
```

### 3. 환경 변수 설정 (.env)
프로젝트 루트 경로에 `.env` 파일을 생성하고, Firebase 콘솔에서 발급받은 설정을 입력해주세요.
(`.gitignore`에 포함되어 있어 안전하게 키를 관리할 수 있습니다)

```env
REACT_APP_FIREBASE_API_KEY=your_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
REACT_APP_FIREBASE_DATABASE_URL=https://your_project_id-default-rtdb.firebaseio.com
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_project_id.firebasestorage.app
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id
```

### 4. 로컬 실행
```bash
npm start
```
브라우저에서 `http://localhost:3000`으로 접속하여 확인합니다.

---

## 🚀 배포 (Firebase Hosting)

이 프로젝트는 Firebase Hosting을 통해 쉽게 배포할 수 있습니다.

1.  **프로젝트 빌드**
    ```bash
    npm run build
    ```

2.  **Firebase 로그인 및 배포**
    ```bash
    npx firebase-tools login
    npx firebase-tools deploy
    ```

---

## 🔒 보안 규칙 (Security Rules)

`database.rules.json`을 통해 데이터 무결성을 보호하고 있습니다.
*   **루트 쓰기 방지**: 데이터베이스 전체 삭제 방지
*   **데이터 검증**: `records`에는 '0' 또는 '1'만, `total`에는 숫자만 저장 가능하도록 제한
*   **유저 목록 보호**: `users` 경로는 읽기 전용 (Read-only)

---

## 📝 라이선스
MIT License
# hit-gym
