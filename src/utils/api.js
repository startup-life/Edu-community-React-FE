// 서버 주소와 쿠키 관련 유틸리티 함수 모음

import { ROUTE_PATH } from '../routes/routePath';

// 1. getServerUrl()
// 현재 접속 중인 호스트명(window.location.hostname)을 기준으로
// 로컬 환경(localhost)인지, 실제 서버 환경인지 구분하여 서버 URL을 반환한다.
export const getServerUrl = () => {
  const host = window.location.hostname; // 현재 브라우저 주소의 호스트명 추출
  // 개발 환경(localhost)이면 localhost:3000 사용
  // 그렇지 않으면 현재 호스트명에 포트번호 3000을 붙여 반환
  //   return host.includes('localhost') ? 'http://localhost:3000' : `http://${host}:3000`;
  // TODO : 임시용 서버 주소, 제거 되어야 함
  return 'https://edu-community.adapterz.kr';
};

// 2. setCookie()
// 새로운 쿠키를 설정한다.
// 매개변수:
// - cookie_name: 쿠키 이름
// - value: 쿠키 값
// - days: 쿠키 유지 기간(일 단위)
export const setCookie = (cookie_name, value, days) => {
  const exdate = new Date(); // 현재 시간 기준으로 Date 객체 생성
  exdate.setDate(exdate.getDate() + days); // 설정된 일수(days)만큼 만료일을 더함
  // 설정 일수만큼 현재시간에 만료값으로 지정

  // escape(): 쿠키 값에 특수문자가 포함될 경우 인코딩 처리
  // days가 null이면 만료일을 지정하지 않음(세션 쿠키로 동작)
  const cookie_value = escape(value) + (days == null ? '' : `; expires=${exdate.toUTCString()}`);
  // document.cookie에 직접 문자열로 쿠키를 저장한다.
  document.cookie = `${cookie_name}=${cookie_value}`;
};

// 3. getCookie()
// 쿠키 이름(cookie_name)에 해당하는 값을 가져온다.
// 쿠키는 "name=value; name2=value2" 형태로 저장되어 있으므로 ';'로 구분 후 탐색한다.
export const getCookie = (cookie_name) => {
  let x;
  let y;
  const val = document.cookie.split(';'); // 쿠키 문자열을 ';' 기준으로 나눠 배열로 변환

  // 전체 쿠키 목록 순회
  for (let i = 0; i < val.length; i++) {
    // 각 쿠키 문자열에서 '=' 기준으로 이름과 값을 분리
    x = val[i].substr(0, val[i].indexOf('='));
    y = val[i].substr(val[i].indexOf('=') + 1);
    // 이름 앞뒤 공백 제거
    x = x.replace(/^\s+|\s+$/g, '');
    // 찾고 있는 쿠키 이름과 일치할 경우 해당 값 반환
    if (x == cookie_name) {
      // unescape(): 쿠키 값 디코딩 후 반환
      return unescape(y);
    }
  }
  // 일치하는 쿠키가 없으면 undefined 반환
};

// 4. deleteCookie()
// 특정 쿠키를 삭제한다.
// days 값을 음수(-1)로 설정해 만료일을 과거로 지정함으로써 삭제 효과를 낸다.
export const deleteCookie = (cookie_name) => {
  setCookie(cookie_name, '', -1);
};

// 5. serverSessionCheck()
// 서버에 세션 검증 요청을 보내는 함수
// fetch를 이용해 서버의 `/users/auth/check` 엔드포인트에 GET 요청을 전송한다.
// 요청 헤더에 쿠키에서 가져온 session과 userId를 포함시켜 인증 검증을 수행한다.
export const serverSessionCheck = async () => {
  // 서버 주소를 getServerUrl()로 동적으로 결정한다.
  const res = await fetch(`${getServerUrl()}/users/auth/check`, {
    method: 'GET', // GET 메서드 사용
    headers: {
      session: getCookie('session'), // 쿠키에서 session ID를 가져와 헤더에 포함
      userId: getCookie('userId'), // 쿠키에서 userId를 가져와 헤더에 포함
    },
  });
  // fetch 결과(Response 객체)를 그대로 반환
  return res;
};

export const authCheck = async () => {
  const HTTP_OK = 200;
  const session = getCookie('session');
  if (session === undefined) {
    location.href = ROUTE_PATH.LOGIN;
  }

  // const data = await serverSessionCheck();
  const response = await serverSessionCheck();
  if (!response || response.status !== HTTP_OK) {
    deleteCookie('session');
    deleteCookie('userId');
    location.href = ROUTE_PATH.LOGIN;
  }
  return response;
};
