# index.css (`src/index.css`)

## 이 파일은 무엇을 하나요?
- 한 문장 요약: 전역 스타일을 정의하고 Tailwind CSS를 불러옵니다.
- 왜 필요한가: 공통 타이포그래피와 배경, 전체 레이아웃 기초를 제공합니다.

## 어떻게 동작하나요?
- 상단 `@import "tailwindcss";`로 Tailwind 유틸리티를 활성화합니다.
- html/body의 기본 폰트, 배경 이미지, 스크롤 동작을 지정합니다.

## 공개 API
- 없음(전역 CSS)

## 사용 예시
```css
/* Tailwind 유틸리티 클래스를 JSX에 적용하여 스타일 구성 */
```

## 변경 시 주의사항
- 배경 이미지 경로 변경 시 `public/` 자산 구조를 함께 확인하세요.
- `overflow-y: hidden;`은 스크롤 동작에 영향을 줍니다.

## 연관 파일
- `public/background/*`, Tailwind 설정(Vite 플러그인)


