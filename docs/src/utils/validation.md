# utils/validation.js (`src/utils/validation.js`)

## 이 파일은 무엇을 하나요?
- 한 문장 요약: 이메일/비밀번호/닉네임 유효성 검사 함수들을 제공합니다.
- 왜 필요한가: 잘못된 입력을 조기에 차단하여 UX/보안을 향상합니다.

## 공개 API
- `validEmail(email: string): boolean`  
  - 형식: `name@domain.tld` (대소문자/숫자 시작, '-', '_', '.' 허용, 확장자 2~3자)
- `validPassword(password: string): boolean`  
  - 8~20자, 소문자/대문자/숫자/특수문자(@$!%*?&) 각각 1개 이상 포함
- `validNickname(nickname: string): boolean`  
  - 한글/영문/숫자, 2~10자, 공백/특수문자/이모지 금지

## 사용 예시
```js
import { validEmail, validPassword, validNickname } from '../utils/validation';
if (!validEmail(values.email)) setError('email', '이메일 형식이 올바르지 않습니다.');
```

## 변경 시 주의사항
- 에러 메시지/규칙 변경은 UX에 직접 영향합니다.

## 연관 파일
- `src/hooks/useForm.js`, `src/pages/*`


