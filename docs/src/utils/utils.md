# utils/utils.js (`src/utils/utils.js`)

## 이 파일은 무엇을 하나요?
- 한 문장 요약: 숫자를 2자리 문자열로 패딩하는 유틸을 제공합니다.
- 왜 필요한가: 날짜/시간(월/일/시/분 등) 포맷에서 자릿수를 맞춥니다.

## 공개 API
- `padTo2Digits(number: number): string`  
  - 예: `7 → "07"`, `12 → "12"`

## 사용 예시
```js
import { padTo2Digits } from '../utils/utils';
const mm = padTo2Digits(new Date().getMonth() + 1);
```

## 변경 시 주의사항
- 순수 함수 유지, 부수효과 금지 원칙을 지키세요.

## 연관 파일
- 전역


