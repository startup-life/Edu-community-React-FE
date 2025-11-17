# Textarea.jsx (`src/components/Textarea.jsx`)

## 이 파일은 무엇을 하나요?
- 한 문장 요약: 여러 줄 텍스트 입력 컴포넌트입니다.
- 왜 필요한가: 게시글/댓글 본문 등 장문 입력에 사용합니다.

## 공개 API
- Props:
  - `label?: string`, `labelStyle?: string`
  - `value: string`, `onChange: (e) => void`
  - `placeholder?: string`
  - `textareaStyle?: string`
  - `errorText?: string` (있으면 textarea 아래 빨간 텍스트 표시)
- 구현 포인트:
  - 고유 `id`를 생성해 label과 연결
  - Tailwind로 포커스/테두리/레이아웃 구성

## 사용 예시
```jsx
<Textarea name="content" value={values.content} onChange={onChange} rows={6} />
```

## 변경 시 주의사항
- 글자 수 제한/자동 높이 조절 정책을 문서화하세요.

## 연관 파일
- `src/hooks/useForm.js`


