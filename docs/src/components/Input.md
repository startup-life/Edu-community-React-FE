# Input.jsx (`src/components/Input.jsx`)

## 이 파일은 무엇을 하나요?
- 한 문장 요약: 일관된 스타일의 입력 필드 컴포넌트입니다.
- 왜 필요한가: 폼에서 공통 UX/검증 표시를 재사용합니다.

## 공개 API
- Props:
  - `label?: string`, `labelStyle?: string`
  - `type?: string` (file/text/password/email …)
  - `placeholder?: string`
  - `value?: string` (type='file'일 때는 value 미지정)
  - `onChange?: (e) => void`
  - `onBlur?: (e) => void`, `onFocus?: (e) => void`
  - `inputStyle?: string`
  - `errorText?: string` (있으면 input 아래 빨간 텍스트 표시)
- 구현 포인트:
  - 각 인스턴스에 고유 `id`를 생성해 label과 연결
  - `type="file"`일 때는 `value`를 주지 않음

## 사용 예시
```jsx
<Input name="title" value={values.title} onChange={onChange} />
```

## 변경 시 주의사항
- 에러 메시지/상태 표시 규칙을 유지하세요.

## 연관 파일
- `src/hooks/useForm.js`


