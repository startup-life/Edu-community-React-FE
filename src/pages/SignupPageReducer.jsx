// 이 페이지는 회원가입 화면을 useReducer로 구현했다.
// - 입력 필드가 많고 검증/중복확인/업로드/제출 등 상태 전환 규칙이 다양하므로 리듀서가 적합하다.
// - 컴포넌트는 "무엇을 할지(액션)"만 전달하고, "어떻게 바꿀지"는 리듀서가 결정한다.
import { useReducer } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header.jsx';
import HeaderBackButton from '../components/HeaderBackButton.jsx';
import Input from '../components/Input.jsx';
import Button from '../components/Button.jsx';
import { ROUTE_PATH } from '../routes/routePath';
import { validEmail, validNickname, validPassword } from '../utils/validation';
import { checkEmail, checkNickname, fileUpload, userSignup } from '../api/signup';

const MAX_PASSWORD_LENGTH = 20;
const HTTP_CREATED = 201;

// 리듀서에서 관리할 초기 상태
// - values: 모든 입력값을 한 객체로 묶어 관리
// - errors: 각 필드별 에러 메시지
// - submitting / uploading: 비동기 진행 상태
const initialState = {
  values: {
    email: '',
    password: '',
    confirmPassword: '',
    nickname: '',
    profileImage: null,
  },
  errors: {
    email: null,
    password: null,
    confirmPassword: null,
    nickname: null,
    profileImage: null,
  },
  submitting: false,
  uploading: false,
};

// 회원가입 리듀서
// - CHANGE: 특정 필드 값 업데이트 + 해당 필드 에러 제거
// - BLUR_VALIDATE_FIELD: 포커스 아웃 시 필드별 규칙 검증
// - EMAIL_CHECK_(SUCCESS|FAIL): 이메일 중복 검사 결과 반영
// - NICKNAME_CHECK_(SUCCESS|FAIL): 닉네임 중복 검사 결과 반영
// - CLEAR_FIELD_ERROR: 특정 필드 에러만 제거
// - UPLOAD_(START|SUCCESS|FAIL): 파일 업로드 상태 및 결과
// - SUBMIT_(SUCCESS|FAIL): 제출 상태 및 결과
function reducer(state, action) {
  switch (action.type) {
    case 'CHANGE': {
      const { name, value } = action;
      return {
        ...state,
        values: { ...state.values, [name]: value },
        errors: { ...state.errors, [name]: null },
      };
    }
    case 'BLUR_VALIDATE_FIELD': {
      const { name } = action;
      const values = state.values;
      const errors = { ...state.errors };
      if (name === 'email') {
        const value = values.email.trim();
        if (value === '') errors.email = '*이메일을 입력해주세요.';
        else if (!validEmail(value))
          errors.email = '*올바른 이메일 주소 형식을 입력해주세요. (예: example@example.com)';
        else errors.email = null;
      }
      if (name === 'password') {
        const value = values.password.trim();
        if (value === '') errors.password = '*비밀번호를 입력해주세요.';
        else if (!validPassword(value))
          errors.password =
            '*비밀번호는 8자 이상, 20자 이하이며, 대문자, 소문자, 숫자, 특수문자를 각각 최소 1개 포함해야 합니다.';
        else if (value.length > MAX_PASSWORD_LENGTH)
          errors.password = '*비밀번호는 최대 20자까지 작성 가능합니다.';
        else errors.password = null;
      }
      if (name === 'confirmPassword') {
        const value = values.confirmPassword.trim();
        if (value === '') errors.confirmPassword = '*비밀번호 한번 더 입력해주세요.';
        else if (value !== values.password) errors.confirmPassword = '*비밀번호가 다릅니다.';
        else errors.confirmPassword = null;
      }
      if (name === 'nickname') {
        const value = values.nickname.trim();
        if (value === '') errors.nickname = '*닉네임을 입력해주세요.';
        else if (value.includes(' ')) errors.nickname = '*띄어쓰기를 없애주세요.';
        else if (value.length > 10) errors.nickname = '*닉네임은 최대 10자까지 작성 가능합니다.';
        else if (!validNickname(value))
          errors.nickname = '*닉네임에 특수 문자는 사용할 수 없습니다.';
        else errors.nickname = null;
      }
      return { ...state, errors };
    }
    case 'EMAIL_CHECK_SUCCESS':
      return { ...state, errors: { ...state.errors, email: null } };
    case 'EMAIL_CHECK_FAIL':
      return { ...state, errors: { ...state.errors, email: '*중복된 이메일 입니다.' } };
    case 'NICKNAME_CHECK_SUCCESS':
      return { ...state, errors: { ...state.errors, nickname: null } };
    case 'NICKNAME_CHECK_FAIL':
      return { ...state, errors: { ...state.errors, nickname: '*중복된 닉네임 입니다.' } };
    case 'CLEAR_FIELD_ERROR':
      return { ...state, errors: { ...state.errors, [action.name]: null } };
    case 'UPLOAD_START':
      return { ...state, uploading: true, errors: { ...state.errors, profileImage: null } };
    case 'UPLOAD_SUCCESS':
      return {
        ...state,
        uploading: false,
        values: { ...state.values, profileImage: action.filePath },
        errors: { ...state.errors, profileImage: null },
      };
    case 'UPLOAD_FAIL':
      return {
        ...state,
        uploading: false,
        errors: { ...state.errors, profileImage: action.error },
      };
    case 'SUBMIT':
      return { ...state, submitting: true };
    case 'SUBMIT_SUCCESS':
      return { ...state, submitting: false };
    case 'SUBMIT_FAIL':
      return { ...state, submitting: false };
    default:
      return state;
  }
}

export default function SignupPageReducer() {
  const navigate = useNavigate();
  // useReducer 훅으로 상태(state)와 dispatch(액션 발행기)를 가져온다.
  const [state, dispatch] = useReducer(reducer, initialState);

  // 버튼 비활성 조건을 파생값으로 계산
  const hasErrors = Object.values(state.errors).some((v) => !!v);
  const missingRequired =
    state.values.email.trim() === '' ||
    state.values.password.trim() === '' ||
    state.values.confirmPassword.trim() === '' ||
    state.values.nickname.trim() === '';
  const isDisabled = hasErrors || missingRequired || state.submitting;

  // 필드별 검증 및 서버 중복 확인(부수효과)
  // - BLUR 시 리듀서로 1차 검증
  // - 형식 통과 시 서버에 중복 확인 요청 후 결과를 액션으로 반영
  const handleEmailBlur = async () => {
    dispatch({ type: 'BLUR_VALIDATE_FIELD', name: 'email' });
    const value = state.values.email.trim();
    if (value === '' || !validEmail(value)) return;
    const response = await checkEmail(value);
    if (response.status === 200) dispatch({ type: 'EMAIL_CHECK_SUCCESS' });
    else dispatch({ type: 'EMAIL_CHECK_FAIL' });
  };

  const handlePasswordBlur = () => {
    dispatch({ type: 'BLUR_VALIDATE_FIELD', name: 'password' });
  };

  const handleConfirmPasswordBlur = () => {
    dispatch({ type: 'BLUR_VALIDATE_FIELD', name: 'confirmPassword' });
  };

  const handleNicknameBlur = async () => {
    dispatch({ type: 'BLUR_VALIDATE_FIELD', name: 'nickname' });
    const value = state.values.nickname.trim();
    if (value === '' || value.includes(' ') || value.length > 10 || !validNickname(value)) return;
    const response = await checkNickname(value);
    if (response.status === 200) dispatch({ type: 'NICKNAME_CHECK_SUCCESS' });
    else dispatch({ type: 'NICKNAME_CHECK_FAIL' });
  };

  // 파일 업로드(부수효과)
  // - 시작/성공/실패를 분리된 액션으로 전달하여 UI 상태를 명확하게 표현
  const handleProfileImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) {
      dispatch({ type: 'UPLOAD_FAIL', error: '*프로필사진을 선택해주세요.' });
      return;
    }
    const formData = new FormData();
    formData.append('profileImage', file);
    try {
      dispatch({ type: 'UPLOAD_START' });
      const response = await fileUpload(formData);
      if (!response.ok) throw new Error('서버 응답 오류');
      const responseData = await response.json();
      dispatch({ type: 'UPLOAD_SUCCESS', filePath: responseData.data.filePath });
    } catch {
      dispatch({ type: 'UPLOAD_FAIL', error: '*프로필사진 업로드에 실패했습니다.' });
    }
  };

  // 회원가입 제출(부수효과)
  // - 결과에 따라 SUBMIT_SUCCESS / SUBMIT_FAIL로 상태 전환
  const handleSignup = async () => {
    if (isDisabled) return;
    dispatch({ type: 'SUBMIT' });
    const response = await userSignup({
      email: state.values.email,
      password: state.values.password,
      nickname: state.values.nickname,
      profileImagePath: state.values.profileImage,
    });
    if (response.status === HTTP_CREATED) {
      dispatch({ type: 'SUBMIT_SUCCESS' });
      navigate(ROUTE_PATH.LOGIN);
    } else {
      dispatch({ type: 'SUBMIT_FAIL' });
      alert('회원가입에 실패 했습니다. 잠시 후 다시 시도해주세요.');
    }
  };

  return (
    <>
      <Header text="커뮤니티" leftButton={<HeaderBackButton targetPath={ROUTE_PATH.LOGIN} />} />
      <div className="min-w-72 max-w-sm mx-auto flex flex-col gap-16 py-4 w-full">
        <h1 className="text-3xl font-bold text-center">회원가입</h1>
        <section className="flex flex-col gap-18 px-2">
          <article className="flex flex-col gap-8">
            <Input
              label="이메일"
              type="email"
              placeholder="이메일을 입력하세요"
              value={state.values.email}
              onChange={(e) => dispatch({ type: 'CHANGE', name: 'email', value: e.target.value })}
              onBlur={handleEmailBlur}
              onFocus={() => dispatch({ type: 'CLEAR_FIELD_ERROR', name: 'email' })}
              errorText={state.errors.email}
            />
            <Input
              label="비밀번호"
              type="password"
              placeholder="비밀번호를 입력하세요"
              value={state.values.password}
              onChange={(e) =>
                dispatch({ type: 'CHANGE', name: 'password', value: e.target.value })
              }
              onBlur={handlePasswordBlur}
              onFocus={() => dispatch({ type: 'CLEAR_FIELD_ERROR', name: 'password' })}
              errorText={state.errors.password}
            />
            <Input
              label="비밀번호 확인"
              type="password"
              placeholder="비밀번호를 한번 더 입력하세요"
              value={state.values.confirmPassword}
              onChange={(e) =>
                dispatch({ type: 'CHANGE', name: 'confirmPassword', value: e.target.value })
              }
              onBlur={handleConfirmPasswordBlur}
              onFocus={() => dispatch({ type: 'CLEAR_FIELD_ERROR', name: 'confirmPassword' })}
              errorText={state.errors.confirmPassword}
            />
            <Input
              label="닉네임"
              type="text"
              placeholder="닉네임을 입력해 주세요"
              value={state.values.nickname}
              onChange={(e) =>
                dispatch({ type: 'CHANGE', name: 'nickname', value: e.target.value })
              }
              onBlur={handleNicknameBlur}
              onFocus={() => dispatch({ type: 'CLEAR_FIELD_ERROR', name: 'nickname' })}
              errorText={state.errors.nickname}
            />
            <Input
              label="프로필사진"
              type="file"
              inputStyle={'border-none'}
              placeholder=""
              onChange={handleProfileImageUpload}
              onBlur={() => {}}
              onFocus={() => {}}
              errorText={state.errors.profileImage}
            />
          </article>
          <article>
            <Button disabled={isDisabled} onClick={handleSignup}>
              <p>{state.submitting ? '가입 중...' : '회원가입'}</p>
            </Button>
            <Button buttonStyle="bg-white" onClick={() => navigate(ROUTE_PATH.LOGIN)}>
              <p className="text-black font-normal">로그인 하러가기</p>
            </Button>
          </article>
        </section>
      </div>
    </>
  );
}
