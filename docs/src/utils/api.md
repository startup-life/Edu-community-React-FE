# utils/api.js (`src/utils/api.js`)

## 이 파일은 무엇을 하나요?
- 한 문장 요약: 서버 기본 URL, 쿠키 읽기/쓰기, 세션 검증/리다이렉트 유틸을 제공합니다.
- 왜 필요한가: 인증 세션과 보호 라우팅의 공통 로직을 일관되게 처리합니다.

## 어떻게 동작하나요?
- 서버 URL 결정 → 쿠키 유틸로 세션 확인 → 서버에 세션 체크 → 실패 시 쿠키 삭제 및 로그인으로 리다이렉트

## 공개 API
- `getServerUrl(): string`  
  - 현재는 임시값 `https://edu-community.adapterz.kr`을 반환합니다.  
  - 주석된 로직: localhost이면 `http://localhost:3000`, 아니면 `http://{host}:3000`
- `setCookie(cookie_name, value, days): void`  
  - `escape(value)`를 사용하여 특수문자 인코딩 후 `document.cookie`에 저장
- `getCookie(cookie_name): string | undefined`  
  - `document.cookie`를 `;`로 분리해 `name=value`를 탐색하여 값 반환
- `deleteCookie(cookie_name): void`  
  - `setCookie(name, '', -1)`로 만료일을 과거로 설정해 삭제
- `serverSessionCheck(): Promise<Response>`  
  - `GET {getServerUrl()}/users/auth/check` 요청  
  - 요청 헤더에 `session`, `userId` 쿠키 값을 포함
- `authCheck(): Promise<Response | undefined>`  
  - 쿠키의 `session`이 없으면 `ROUTE_PATH.LOGIN`으로 즉시 이동  
  - 서버 체크 결과가 200이 아니면 `session`, `userId` 쿠키 삭제 후 로그인으로 이동  
  - 정상 시 `Response` 반환

## 사용 예시
```js
import { authCheck, getCookie, deleteCookie } from '../utils/api';

await authCheck(); // 보호 페이지 진입 전 호출
```

## 에러/엣지 케이스
- 서버 응답이 200이 아닌 경우 쿠키 삭제 후 로그인으로 리다이렉트됩니다.
- `escape/unescape`는 레거시 API이므로 추후 `encodeURIComponent` 대체를 검토하세요.

## 변경 시 주의사항
- 서버 주소 전략 변경 시 `getServerUrl`을 우선 수정하세요.
- 쿠키 키 이름 변경은 보호 라우팅과 로그인/로그아웃 전반에 영향합니다.

## 연관 파일
- `src/routes/index.jsx`(ProtectedRoute), `src/api/*`

## 연관 문서
- [라우팅 개요](../../routing.md)
- [라우터 구현 상세](../routes/index.md)


