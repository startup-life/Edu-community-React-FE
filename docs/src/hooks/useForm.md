# useForm (`src/hooks/useForm.js`)

## 이 훅은 무엇을 하나요?
- 한 문장 요약: 입력 폼 상태/검증/제출 헬퍼를 제공합니다.
- 왜 필요한가: 페이지/컴포넌트에서 일관된 폼 로직을 재사용합니다.

## 어떻게 동작하나요?
- 내부 상태로 `values/errors/touched/submitting`을 관리합니다.
- 파생 상태로 `isDirty(초기값 대비 변경)`, `isValid(에러 없음)`을 제공합니다.
- 동기/비동기 검증을 모두 지원하며, 비동기 검증 시 레이스 컨디션을 토큰으로 방지합니다.
- `handleChange/handleBlur/handleSubmit`과 `bind(name)`로 입력 요소에 쉽게 연결합니다.
- `src/utils/validation.js`의 검증 함수를 조합해 사용할 수 있습니다.

## 공개 API
- 옵션:
  - `initialValues`, `validators`, `asyncValidators`
  - `validateOnBlur = true`, `validateOnChange = false`, `onSubmit`
- 반환:
  - `values, errors, touched, submitting, isDirty, isValid`
  - `handleChange(name)`, `handleBlur(name)`, `handleSubmit(fn?)`
  - `bind(name)`, `setValue(name,v)`, `setValues(obj)`, `reset()`
  - `validateField(name)`, `validateForm()`, `clearError(name)`, `setFieldError(name,msg)`

## 사용 예시
```jsx
const form = useForm({
  initialValues: { email: '', password: '' },
  validators: {
    email: (v) => (validEmail(v) ? null : '이메일 형식이 올바르지 않습니다.'),
  },
  onSubmit: async (values) => { /* 로그인 요청 */ },
});
<input {...form.bind('email')} />
<button onClick={form.handleSubmit()}>로그인</button>
```

## 변경 시 주의사항
- 검증 스키마/정책 변경 시 훅 시그니처와 동기화하세요.

## 연관 파일
- `src/utils/validation.js`


