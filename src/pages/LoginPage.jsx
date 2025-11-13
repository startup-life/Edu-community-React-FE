// Button, Header, Input 컴포넌트를 각각 import한다.
// 상대 경로('../components/...')로 가져오므로 같은 프로젝트 내의 컴포넌트들을 불러온다.
import Button from '../components/Button';
import Header from '../components/Header';
import Input from '../components/Input';

// React의 useState, useEffect 훅을 import한다.
// useState는 상태를 관리하고, useEffect는 상태나 값이 변경될 때 부수 효과를 처리한다.
import { useEffect, useState } from 'react';

// 이메일과 비밀번호 유효성 검사를 위한 유틸리티 함수를 import한다.
import { validEmail } from '../utils/validation';
import { userLogin } from '../api/login';
import { setCookie } from '../utils/api';
import { useNavigate } from 'react-router-dom';
import { ROUTE_PATH } from '../routes/routePath';

// LoginPage 컴포넌트를 정의한다.
function LoginPage() {
  // 라우터 이동을 위한 함수를 import한다.
  const navigate = useNavigate();

  // email 상태와 setEmail 함수를 정의한다.
  // 사용자가 입력창에 이메일을 입력할 때마다 상태가 업데이트된다.
  const [email, setEmail] = useState('');

  // password 상태와 setPassword 함수를 정의한다.
  // 비밀번호 입력값을 관리한다.
  const [password, setPassword] = useState('');

  // 로그인 버튼의 활성화 여부를 제어하는 상태.
  // true이면 로그인 버튼이 비활성화(disabled) 된다.
  const [isLogin, setIsLogin] = useState(true);

  // 입력 오류 메시지를 표시하기 위한 상태.
  // 올바르지 않은 이메일일 때 에러 문구를 보여준다.
  const [errorText, setErrorText] = useState(null);

  // 이메일 입력창에서 포커스가 빠져나갈 때(onBlur) 실행되는 핸들러 함수
  // 입력값이 비어있거나 형식이 잘못된 경우 에러 메시지를 설정한다.
  // 이메일이 올바른 형식일 경우 에러 메시지를 제거한다.
  const handleEmailBlur = () => {
    if (email.trim() === '') {
      // 공백이거나 아무것도 입력되지 않았을 때
      setErrorText('이메일을 입력하세요.');
    } else if (!validEmail(email)) {
      // 이메일 형식이 올바르지 않을 때
      setErrorText('*올바른 이메일 주소 형식을 입력해주세요. (예: example@example.com)');
    } else {
      // 올바른 이메일일 경우 오류 초기화
      setErrorText(null);
    }
  };

  // useEffect 훅을 이용해 상태 변화에 따라 로그인 버튼 활성화 여부를 제어한다.
  // 의존성 배열 [email, password, errorText]가 변경될 때마다 실행된다.
  useEffect(() => {
    // 에러가 존재하면 로그인 버튼은 비활성화 상태로 유지한다.
    if (errorText) {
      setIsLogin(true);
      return;
    }
    // 이메일, 비밀번호가 공백이면 로그인 버튼을 비활성화한다.
    if (email.trim() === '' || password.trim() === '') {
      setIsLogin(true);
      return;
    }
    // 비밀번호 최대 길이 8자 미만이면 로그인 버튼을 비활성화한다.
    if (password.length <= 8) {
      setIsLogin(true);
      return;
    }

    // 이메일이 유효할 떄 로그인 버튼 활성화
    if (validEmail(email)) {
      setIsLogin(false);
      return;
    }
  }, [email, password, errorText]);

  // 로그인 버튼 클릭 시 실행되는 비동기 함수
  // 서버로 로그인 요청을 보내고, 응답에 따라 쿠키를 설정하거나 오류 메시지를 표시한다.
  const handleLogin = async () => {
    // userLogin(email, password): 서버에 로그인 요청을 보내는 함수
    // email과 password를 전달하여 인증을 시도한다.
    const result = await userLogin(email, password);
    // 서버에서 반환한 JSON 데이터를 파싱한다.
    // 응답 데이터에는 세션 ID(sessionId)와 사용자 ID(userId)가 포함되어 있다고 가정한다.
    const data = await result.json();

    // 로그인 요청이 실패(result.ok === false)한 경우
    // 사용자에게 오류 메시지를 표시하고 함수 실행을 중단한다.
    if (!result.ok) {
      setErrorText('*입력하신 계정 정보가 정확하지 않았습니다.');
      return;
    }

    // 로그인 성공 시
    // 기존 오류 메시지를 초기화한다.
    setErrorText(null);

    // 로그인 성공 후 인증 관련 정보를 쿠키에 저장한다.
    // session: 세션 토큰(로그인 상태 유지용)
    // userId: 사용자 식별용
    // 14: 쿠키 만료일(14일 동안 유지)
    setCookie('session', data.data.sessionId, 14);
    setCookie('userId', data.data.userId, 14);

    // 로그인 성공 후 메인 페이지로 이동
    navigate(ROUTE_PATH.HOME);
  };
  const handleFocus = () => {
    setErrorText(null);
  };

  // JSX 반환 (렌더링 영역)
  return (
    <>
      {/* Header 컴포넌트를 상단에 추가 */}
      {/* text="커뮤니티"를 전달하여 헤더 중앙에 '커뮤니티'라는 문구가 표시된다. */}
      {/* Header 컴포넌트 내부는 좌우 버튼 영역(leftButton, rightButton)과 중앙 텍스트로 구성되어 있다. */}
      {/* 이 페이지에서는 버튼을 따로 전달하지 않았기 때문에 좌우 영역은 비어 있고, 가운데 텍스트만 렌더링된다. */}
      <Header text="커뮤니티" />
      {/* 
        전체 레이아웃 컨테이너
        - min-w-72: 최소 너비 18rem
        - max-w-sm: 최대 너비 24rem
        - mx-auto: 가운데 정렬
        - flex-col: 세로 방향으로 요소 배치
        - gap-16: 내부 요소 간 간격 4rem
        - py-4: 위아래 패딩 1rem
      */}
      <div className="min-w-72 max-w-sm mx-auto flex flex-col gap-16 py-4 w-full">
        {/* 제목 영역 */}
        <h1 className="text-3xl font-bold text-center">로그인</h1>

        {/* 입력 영역 전체를 감싸는 section */}
        <section className="flex flex-col gap-18 px-2">
          <div className="flex flex-col gap-2">
            {/* 이메일과 비밀번호 입력 영역 */}
            <article className="flex flex-col gap-8">
              {/* 이메일 입력 필드 */}
              {/* onBlur={handleEmailBlur} 
                  → 사용자가 입력창에서 포커스를 잃을 때 실행된다.
                  → 입력된 이메일 형식을 검사해 올바르지 않으면 오류 메시지를 표시한다. */}
              <Input
                label="이메일" // 라벨 텍스트
                type="email" // HTML input 타입(email)
                placeholder="이메일을 입력하세요" // 안내 문구
                value={email} // 현재 상태값
                onChange={(e) => setEmail(e.target.value)} // 입력 시 상태 업데이트
                onBlur={handleEmailBlur} // 포커스가 빠질 때 유효성 검사 실행
                onFocus={handleFocus} // 포커스 시 오류 메시지 초기화
              />

              {/* 비밀번호 입력 필드 */}
              <Input
                label="비밀번호"
                type="password"
                placeholder="비밀번호를 입력하세요"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={handleFocus} // 포커스 시 오류 메시지 초기화
              />
            </article>

            {/* 에러 메시지 표시 영역 */}
            {errorText && <p className="text-red-500 text-xs pl-2">{errorText}</p>}
          </div>

          {/* 버튼 영역 */}
          <article>
            {/* 로그인 버튼 */}
            {/* disabled가 true이면 버튼 클릭이 비활성화된다. */}
            <Button disabled={isLogin} onClick={handleLogin}>
              <p>로그인</p>
            </Button>

            {/* 회원가입 버튼 */}
            {/* buttonStyle 속성을 통해 버튼 배경색을 흰색으로 오버라이드한다. */}
            <Button buttonStyle="bg-white" onClick={() => navigate(ROUTE_PATH.SIGNUP)}>
              <p className="text-black font-normal">회원가입</p>
            </Button>
          </article>
        </section>
      </div>
    </>
  );
}

// LoginPage 컴포넌트를 외부에서 import해 사용할 수 있도록 export한다.
export default LoginPage;
