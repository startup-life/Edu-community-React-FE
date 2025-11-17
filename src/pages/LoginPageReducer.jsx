// 이 페이지는 로그인 화면을 useReducer로 구현했다.
// - 상태(state)와 상태 전환 규칙을 한 곳(리듀서)에서 관리한다.
// - 부수효과(네트워크 호출)는 컴포넌트에서 처리하고, 결과만 액션으로 리듀서에 전달한다.
import { useReducer } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header.jsx';
import Input from '../components/Input.jsx';
import Button from '../components/Button.jsx';
import { validEmail } from '../utils/validation';
import { userLogin } from '../api/login';
import { setCookie } from '../utils/api';
import { ROUTE_PATH } from '../routes/routePath';
import useAuth from '../hooks/useAuth.js'; // 전역 회원정보(Context) 접근 훅

// 리듀서에서 관리할 초기 상태
// - email, password: 입력값
// - errorText: 화면에 표시할 오류 메시지
// - loading: 로그인 요청 중 버튼 비활성/로딩 문구 표시에 사용
const initialState = {
  email: '',
  password: '',
  errorText: null,
  loading: false,
};

// 로그인 리듀서
// - CHANGE: 입력값 변경(의도 전달) → 특정 필드만 갱신
// - VALIDATE_EMAIL: 이메일 형식 검증
// - CLEAR_ERROR: 에러 문구 제거
// - SUBMIT: 제출 시작(로딩 on)
// - SUCCESS: 제출 성공(로딩 off)
// - FAIL: 제출 실패(로딩 off + 에러 설정)
function loginReducer(state, action) {
  switch (action.type) {
    case 'CHANGE': {
      const { name, value } = action;
      return { ...state, [name]: value, errorText: null };
    }
    case 'VALIDATE_EMAIL': {
      const value = state.email.trim();
      if (value === '') {
        return { ...state, errorText: '이메일을 입력하세요.' };
      }
      if (!validEmail(value)) {
        return {
          ...state,
          errorText: '*올바른 이메일 주소 형식을 입력해주세요. (예: example@example.com)',
        };
      }
      return { ...state, errorText: null };
    }
    case 'CLEAR_ERROR':
      return { ...state, errorText: null };
    case 'SUBMIT':
      return { ...state, loading: true, errorText: null };
    case 'SUCCESS':
      return { ...state, loading: false };
    case 'FAIL':
      return { ...state, loading: false, errorText: action.error };
    default:
      return state;
  }
}

// 버튼 활성/비활성 여부를 "파생 값"으로 계산
// - 기존 useEffect로 분산되던 로직을 한 함수로 모아 예측 가능하게 만든다.
function isLoginDisabled(state) {
  if (state.errorText) return true;
  const email = state.email.trim();
  const password = state.password.trim();
  if (email === '' || password === '') return true;
  if (password.length <= 8) return true;
  if (!validEmail(email)) return true;
  return false;
}

export default function LoginPageReducer() {
  const navigate = useNavigate();
  const auth = useAuth(); // 로그인 성공 후 전역 사용자 정보 동기화에 사용
  // useReducer 훅으로 상태(state)와 dispatch(액션 발행기)를 가져온다.
  const [state, dispatch] = useReducer(loginReducer, initialState);

  const disabled = isLoginDisabled(state) || state.loading;

  // 로그인 처리(부수효과)
  // - 네트워크 호출은 리듀서 바깥에서 수행
  // - 성공/실패 결과만 액션으로 리듀서에 전달
  const handleLogin = async () => {
    if (disabled) return;
    dispatch({ type: 'SUBMIT' });
    try {
      const result = await userLogin(state.email, state.password);
      const data = await result.json();
      if (!result.ok) {
        dispatch({ type: 'FAIL', error: '*입력하신 계정 정보가 정확하지 않았습니다.' });
        return;
      }
      dispatch({ type: 'SUCCESS' });
      setCookie('session', data.data.sessionId, 14);
      setCookie('userId', data.data.userId, 14);
      // 쿠키 저장 후 전역 사용자 정보 새로고침
      // - 로그인 직후 헤더/페이지에서 최신 정보를 사용할 수 있도록 보장
      await auth.refreshUser();
      navigate(ROUTE_PATH.HOME);
    } catch {
      dispatch({
        type: 'FAIL',
        error: '로그인 중 문제가 발생했습니다. 잠시 후 다시 시도해주세요.',
      });
    }
  };

  return (
    <>
      <Header text="커뮤니티" />
      <div className="min-w-72 max-w-sm mx-auto flex flex-col gap-16 py-4 w-full">
        <h1 className="text-3xl font-bold text-center">로그인</h1>
        <section className="flex flex-col gap-18 px-2">
          <div className="flex flex-col gap-2">
            <article className="flex flex-col gap-8">
              <Input
                label="이메일"
                type="email"
                placeholder="이메일을 입력하세요"
                value={state.email}
                onChange={(e) => dispatch({ type: 'CHANGE', name: 'email', value: e.target.value })}
                onBlur={() => dispatch({ type: 'VALIDATE_EMAIL' })}
                onFocus={() => dispatch({ type: 'CLEAR_ERROR' })}
              />
              <Input
                label="비밀번호"
                type="password"
                placeholder="비밀번호를 입력하세요"
                value={state.password}
                onChange={(e) =>
                  dispatch({ type: 'CHANGE', name: 'password', value: e.target.value })
                }
                onFocus={() => dispatch({ type: 'CLEAR_ERROR' })}
              />
            </article>
            {state.errorText && <p className="text-red-500 text-xs pl-2">{state.errorText}</p>}
          </div>
          <article>
            <Button disabled={disabled} onClick={handleLogin}>
              <p>{state.loading ? '로그인 중...' : '로그인'}</p>
            </Button>
            <Button buttonStyle="bg-white" onClick={() => navigate(ROUTE_PATH.SIGNUP)}>
              <p className="text-black font-normal">회원가입</p>
            </Button>
          </article>
        </section>
      </div>
    </>
  );
}
