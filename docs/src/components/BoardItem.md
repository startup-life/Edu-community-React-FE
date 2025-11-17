# BoardItem.jsx (`src/components/BoardItem.jsx`)

## 이 파일은 무엇을 하나요?
- 한 문장 요약: 게시글 요약(타이틀/작성자/날짜 등)을 표시하는 항목 컴포넌트입니다.
- 왜 필요한가: 리스트 화면에서 재사용 가능한 카드/아이템으로 사용합니다.

## 공개 API
- Props:
  - `post_id: number`
  - `post_title: string`
  - `nickname: string`
  - `created_at: string | Date`
  - `like: number`
  - `comment_count: number`
  - `hits: number`
  - `profileImagePath: string | null`
- 구현 포인트:
  - 날짜는 `padTo2Digits`로 포맷
  - 프로필 이미지는 `getServerUrl()+profileImagePath` 또는 기본 이미지
  - 필수 데이터 누락 시 `null` 렌더링으로 보호

## 사용 예시
```jsx
<BoardItem {...post} />
```

## 변경 시 주의사항
- 키/타이틀/링크 대상이 변경되면 목록/상세 연결이 끊길 수 있습니다.

## 연관 파일
- `src/pages/HomePage.jsx`, `src/pages/BoardViewPage.jsx`


