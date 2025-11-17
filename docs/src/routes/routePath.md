# routePath.js (`src/routes/routePath.js`)

## 이 파일은 무엇을 하나요?
- 한 문장 요약: 모든 라우트 경로를 상수 객체로 중앙관리합니다.
- 왜 필요한가: 경로 문자열의 중복/오타/불일치를 방지합니다.

## 어떻게 동작하나요?
- `ROUTE_PATH` 객체에 각 경로를 정의하고 외부에서 import하여 사용합니다.
- 동적 파라미터(`:id`) 경로를 포함합니다.

## 공개 API
- 상수: `ROUTE_PATH`

## 사용 예시
```js
import { ROUTE_PATH } from './routePath';
// <Link to={ROUTE_PATH.LOGIN} />
```

## 변경 시 주의사항
- `routes/index.jsx`의 실제 라우터 설정과 반드시 동기화하세요.

## 연관 파일
- `src/routes/index.jsx`


