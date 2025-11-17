# Button.jsx (`src/components/Button.jsx`)

## 이 파일은 무엇을 하나요?
- 한 문장 요약: 일관된 스타일의 버튼 컴포넌트입니다.
- 왜 필요한가: 공통 버튼 UI/상태(활성/비활성/로딩)를 재사용합니다.

## 공개 API
- Props:
  - `children: ReactNode` 버튼 내용
  - `onClick?: (e) => void`
  - `disabled?: boolean` 비활성 시 배경색 `#aca0eb`로 변경
  - `buttonStyle?: string` Tailwind 유틸리티를 덮어쓰는 추가 클래스
- 구현 포인트:
  - `classnames(cn)`으로 기본/조건부/외부 클래스를 병합

## 사용 예시
```jsx
<Button type="submit">저장</Button>
```

## 변경 시 주의사항
- 접근성(aria-*)과 포커스 스타일을 유지하세요.

## 연관 파일
- 전역


