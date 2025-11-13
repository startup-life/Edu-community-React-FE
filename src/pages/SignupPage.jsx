// react-router-dom에서 제공하는 페이지 이동용 훅을 가져옵니다.
// 이 훅을 사용하면 자바스크립트 코드에서 다른 페이지로 이동할 수 있습니다.
import { useNavigate } from 'react-router-dom';

// 리액트에서 상태(state)와 생명주기 훅(useEffect)을 가져옵니다.
import { useEffect, useState } from 'react';

// 화면 상단에 보여줄 공통 헤더 컴포넌트를 가져옵니다.
import Header from '../components/Header';

// 라우트(페이지 경로) 정보를 모아 둔 상수입니다.
// 예: ROUTE_PATH.LOGIN = '/login'
import { ROUTE_PATH } from '../routes/routePath';

// 공통 인풋 컴포넌트 (label, 에러 메시지 등을 알아서 렌더링해 줄 것으로 기대)
import Input from '../components/Input';

// 공통 버튼 컴포넌트
import Button from '../components/Button';

// 이메일, 닉네임, 비밀번호의 "형식"을 검사하는 유틸 함수들입니다.
// - validEmail: 문자열이 올바른 이메일인지 검사
// - validNickname: 닉네임에 허용되지 않는 문자가 있는지 검사
// - validPassword: 길이, 대소문자, 숫자, 특수문자 포함 여부 검사
import { validEmail, validNickname, validPassword } from '../utils/validation';

// 회원가입 관련 서버 API 요청 함수입니다.
// - checkEmail: 이메일 중복 여부 확인
// - checkNickname: 닉네임 중복 여부 확인
// - fileUpload: 프로필 이미지 파일 업로드
// - userSignup: 최종 회원가입 요청
import { checkEmail, checkNickname, fileUpload, userSignup } from '../api/signup';

// 비밀번호 입력시 허용할 최대 길이 상수입니다.
// 이렇게 상수로 빼두면 나중에 요구사항이 바뀌었을 때 이 값만 수정하면 됩니다.
const MAX_PASSWORD_LENGTH = 20;

// HTTP 응답 코드 상수입니다.
// 서버가 200을 내려주면 보통 "요청 성공"으로 간주합니다.
const HTTP_OK = 200;
// 서버가 201을 내려주면 "새로운 리소스가 생성됨" → 여기서는 회원가입 성공으로 사용합니다.
const HTTP_CREATED = 201;

// 리액트 함수형 컴포넌트 정의
// 이 컴포넌트는 "회원가입 페이지" 전체 화면을 담당합니다.
const SignupPage = () => {
  // useNavigate 훅을 사용하면 자바스크립트 코드 안에서 페이지 이동이 가능합니다.
  // 예: navigate('/login') → 로그인 페이지로 이동.
  const navigate = useNavigate();

  // 1) 실제 입력값을 저장하는 상태들입니다.
  // 이메일 입력값
  const [email, setEmail] = useState('');
  // 비밀번호 입력값
  const [password, setPassword] = useState('');
  // 비밀번호 확인 입력값 (비밀번호와 같은지 다시 체크하기 위함)
  const [confirmPassword, setConfirmPassword] = useState('');
  // 닉네임 입력값
  const [nickname, setNickname] = useState('');
  // 서버에 업로드된 프로필 이미지 경로를 저장할 상태
  const [profileImage, setProfileImage] = useState(null);

  // 2) 각 입력 필드별 에러 메시지를 저장하는 상태입니다.
  // 에러가 없으면 null, 문제가 있으면 문자열(에러 문구)을 넣습니다.
  const [emailErrorText, setEmailErrorText] = useState(null);
  const [passwordErrorText, setPasswordErrorText] = useState(null);
  const [confirmPasswordErrorText, setConfirmPasswordErrorText] = useState(null);
  const [nicknameErrorText, setNicknameErrorText] = useState(null);
  const [profileImageErrorText, setProfileImageErrorText] = useState(null);

  // 회원가입 버튼 비활성화 여부를 저장하는 상태입니다.
  // true  → 버튼 비활성화(클릭 불가능)
  // false → 버튼 활성화(클릭 가능)
  const [isSignup, setIsSignup] = useState(true);

  /* ─────────────────────────────────────────────────
   * 이메일 입력 칸에서 포커스를 잃었을 때(blur) 실행되는 함수
   * 1. 빈값인지 체크
   * 2. 이메일 형식이 맞는지 체크
   * 3. 서버에 중복 확인 요청
   * ───────────────────────────────────────────────── */
  const handleEmailBlur = async () => {
    // .trim()은 문자열 양쪽 공백을 제거합니다.
    // 사용자가 실수로 앞뒤에 스페이스를 넣어도 정상 입력으로 처리하기 위함입니다.
    const value = email.trim();

    // 1) 아무것도 입력하지 않았을 경우
    if (value == '' || value == null) {
      setEmailErrorText('*이메일을 입력해주세요.');
    }
    // 2) 이메일 형식이 잘못된 경우 (예: @가 없거나, .이 없는 등)
    else if (!validEmail(value)) {
      setEmailErrorText('*올바른 이메일 주소 형식을 입력해주세요. (예: example@example.com)');
    }
    // 3) 형식이 올바를 때만 서버에 중복 확인 요청을 보냅니다.
    else {
      // checkEmail은 서버에 "이 이메일이 사용 가능한지" 물어보는 API 함수라고 가정
      // await를 사용했기 때문에 이 줄에서 서버 응답을 기다립니다.
      const response = await checkEmail(value);

      // 서버가 200 OK를 내려줬다면 이 이메일은 사용 가능하다고 판단합니다.
      if (response.status === HTTP_OK) {
        setEmailErrorText(null);
      } else {
        // 그 외 상태코드는 여기서는 "중복된 이메일"로 처리합니다.
        setEmailErrorText('*중복된 이메일 입니다.');
      }
    }
  };

  // 이메일 입력 칸에 포커스가 들어갔을 때 실행되는 함수
  // 사용자가 다시 입력을 시작하면, 이전에 표시된 에러 메시지는 지워주는 것이 UX에 좋습니다.
  const handleEmailFocus = () => {
    setEmailErrorText(null);
  };

  /* ─────────────────────────────────────────────────
   * 비밀번호 입력 칸에서 포커스를 잃었을 때 실행되는 함수
   * 1. 빈값인지
   * 2. 형식에 맞는지 (길이, 대소문자, 숫자, 특수문자 포함 여부)
   * 3. 최대 길이를 넘지 않았는지
   * 을 검사합니다.
   * ───────────────────────────────────────────────── */
  const handlePasswordBlur = () => {
    const value = password.trim();

    // 1) 비어 있는지 검사
    if (value == '' || value == null) {
      setPasswordErrorText('*비밀번호를 입력해주세요.');
    }
    // 2) 비밀번호 형식 검사 (validPassword 함수 내부에서 세부 규칙을 체크)
    else if (!validPassword(value)) {
      setPasswordErrorText(
        '*비밀번호는 8자 이상, 20자 이하이며, 대문자, 소문자, 숫자, 특수문자를 각각 최소 1개 포함해야 합니다.'
      );
    }
    // 3) 길이 제한 검사 (MAX_PASSWORD_LENGTH 보다 길면 에러)
    else if (MAX_PASSWORD_LENGTH < value.length) {
      setPasswordErrorText('*비밀번호는 최대 20자까지 작성 가능합니다.');
    }
    // 모든 조건을 통과하면 에러 메시지는 제거합니다.
    else {
      setPasswordErrorText(null);
    }
  };

  // 비밀번호 입력 칸에 포커스가 들어오면 에러 메시지를 제거합니다.
  const handlePasswordFocus = () => {
    setPasswordErrorText(null);
  };

  /* ─────────────────────────────────────────────────
   * 비밀번호 확인 입력 칸에서 포커스를 잃었을 때 실행되는 함수
   * 1. 빈값인지
   * 2. 기존 비밀번호와 동일한지
   * 를 검사합니다.
   * ───────────────────────────────────────────────── */
  const handleConfirmPasswordBlur = () => {
    const value = confirmPassword.trim();

    if (value == '' || value == null) {
      setConfirmPasswordErrorText('*비밀번호 한번 더 입력해주세요.');
    }
    // 사용자가 입력한 비밀번호 확인 값이 실제 비밀번호와 다른 경우
    else if (value !== password) {
      setConfirmPasswordErrorText('*비밀번호가 다릅니다.');
    } else {
      setConfirmPasswordErrorText(null);
    }
  };

  // 비밀번호 확인 입력 칸에 포커스가 들어오면 에러 메시지를 제거합니다.
  const handleConfirmPasswordFocus = () => {
    setConfirmPasswordErrorText(null);
  };

  /* ─────────────────────────────────────────────────
   * 닉네임 입력 칸에서 포커스를 잃었을 때 실행되는 함수
   * 1. 빈값인지
   * 2. 공백(띄어쓰기)이 있는지
   * 3. 길이가 너무 긴지
   * 4. 특수문자를 포함하지 않는지
   * 5. 서버에 닉네임 중복 여부 확인
   * ───────────────────────────────────────────────── */
  const handleNicknameBlur = async () => {
    const value = nickname.trim();

    if (value == '' || value == null) {
      setNicknameErrorText('*닉네임을 입력해주세요.');
    }
    // 닉네임에 공백이 포함되어 있는지 검사
    else if (value.includes(' ')) {
      setNicknameErrorText('*띄어쓰기를 없애주세요.');
    }
    // 길이 제한: 최대 10자
    else if (value.length > 10) {
      setNicknameErrorText('*닉네임은 최대 10자까지 작성 가능합니다.');
    }
    // 특수문자 사용 제한 (validNickname 함수 내부에서 체크)
    else if (!validNickname(value)) {
      setNicknameErrorText('*닉네임에 특수 문자는 사용할 수 없습니다.');
    }
    // 기본 형식을 모두 통과한 경우에만 서버에 중복 확인 요청
    else {
      const response = await checkNickname(value);

      if (response.status === HTTP_OK) {
        setNicknameErrorText(null);
      } else {
        setNicknameErrorText('*중복된 닉네임 입니다.');
      }
    }
  };

  // 닉네임 입력 칸에 포커스가 들어오면 에러 메시지를 제거합니다.
  const handleNicknameFocus = () => {
    setNicknameErrorText(null);
  };

  /* ─────────────────────────────────────────────────
   * 프로필 이미지 파일을 선택했을 때 실행되는 함수
   * 1. 파일이 선택되었는지 확인
   * 2. FormData를 사용해서 서버에 업로드
   * 3. 응답으로 받은 파일 경로를 상태에 저장
   * ───────────────────────────────────────────────── */
  const handleProfileImageUpload = async (e) => {
    // e.target.files는 사용자가 업로드한 파일 목록입니다.
    // [0]을 사용해서 첫 번째 파일만 가져옵니다.
    const file = e.target.files[0];

    // 파일이 선택되지 않은 경우
    if (!file) {
      setProfileImageErrorText('*프로필사진을 선택해주세요.');
      return;
    }

    // FormData는 파일 업로드 시 자주 사용하는 브라우저 내장 객체입니다.
    // key-value 형태로 데이터를 담을 수 있고, 파일도 함께 전송할 수 있습니다.
    const formData = new FormData();
    // 'profileImage'라는 이름으로 파일을 추가합니다.
    // 이 이름은 서버 측에서 해당 필드를 읽을 때 사용하는 이름입니다.
    formData.append('profileImage', file);

    try {
      // fileUpload 함수는 서버의 파일 업로드 API를 호출한다고 가정합니다.
      const response = await fileUpload(formData);

      // fetch 계열 응답의 ok 속성은 200~299 사이일 때 true입니다.
      if (!response.ok) throw new Error('서버 응답 오류');

      // 서버에서 JSON 형태의 응답을 돌려준다고 가정합니다.
      const responseData = await response.json();

      // 응답 데이터 안의 filePath(예: 이미지 URL 등)를 상태에 저장합니다.
      // 이렇게 하면 나중에 회원가입 API 호출 시 profileImagePath로 같이 보낼 수 있습니다.
      setProfileImage(responseData.data.filePath);
      setProfileImageErrorText(null);
    } catch (error) {
      console.error('업로드 중 오류 발생:', error);
      setProfileImageErrorText('*프로필사진 업로드에 실패했습니다.');
    }
  };

  /* ─────────────────────────────────────────────────
   * "회원가입" 버튼 클릭 시 호출되는 함수
   * 1. 입력값들을 모아서 서버에 회원가입 API 요청
   * 2. 성공 시 로그인 페이지로 이동
   * 3. 실패 시 사용자에게 안내 메시지 표시
   * ───────────────────────────────────────────────── */
  const handleSignup = async () => {
    // userSignup은 서버에 POST /signup 같은 요청을 보낸다고 가정합니다.
    const response = await userSignup({
      email,
      password,
      nickname,
      // 파일 업로드 후 받은 이미지 경로를 함께 전달합니다.
      profileImagePath: profileImage,
    });

    // 서버에서 201 Created를 응답하면 회원가입 성공으로 처리합니다.
    if (response.status === HTTP_CREATED) {
      // 회원가입이 성공하면 로그인 페이지로 이동시킵니다.
      navigate(ROUTE_PATH.LOGIN);
    } else {
      // 실패한 경우, 현재는 간단히 alert로만 처리합니다.
      // 실제 서비스에서는 UX를 위해 화면 내 에러 문구로 표시하는 방식이 더 좋습니다.
      alert('회원가입에 실패 했습니다. 잠시 후 다시 시도해주세요.');
    }
  };

  /* ─────────────────────────────────────────────────
   * useEffect:
   * - 특정 상태값들이 변경될 때마다 "회원가입 버튼을 활성화할 수 있는지" 검사합니다.
   *
   * 의도:
   * - 잘못된 값이 있거나 필수 입력값이 비어 있으면 버튼을 disabled(true)로 설정
   * - 모든 검증을 통과하고 값도 채워져 있으면 disabled(false)로 설정
   * ───────────────────────────────────────────────── */
  useEffect(() => {
    // 아래 조건 중 하나라도 만족하면 "회원가입 버튼을 비활성화"합니다.
    // 1) 하나라도 에러 메시지가 존재하는 경우
    // 2) 이메일, 비밀번호, 비밀번호 확인, 닉네임 중 하나라도 비어 있는 경우
    if (
      emailErrorText ||
      passwordErrorText ||
      confirmPasswordErrorText ||
      nicknameErrorText ||
      profileImageErrorText ||
      email.trim() === '' ||
      password.trim() === '' ||
      confirmPassword.trim() === '' ||
      nickname.trim() === ''
    ) {
      // true → 버튼 비활성화
      setIsSignup(true);
    } else {
      // 모든 조건을 통과했으므로 버튼 활성화
      setIsSignup(false);
    }
    // 의존성 배열:
    // 여기 적힌 값들 중 하나라도 바뀌면 이 useEffect 내부가 다시 실행됩니다.
  }, [
    emailErrorText,
    passwordErrorText,
    confirmPasswordErrorText,
    nicknameErrorText,
    profileImageErrorText,
    email,
    password,
    confirmPassword,
    nickname,
    profileImage,
  ]);

  // 실제 화면에 렌더링할 JSX를 반환합니다.
  return (
    <>
      {/* 상단 공통 헤더 영역 */}
      <Header
        // 헤더 가운데에 보여줄 텍스트
        text="커뮤니티"
        // 헤더 왼쪽에 보여줄 버튼 요소
        leftButton={
          // 버튼을 클릭하면 로그인 페이지로 이동
          <button onClick={() => navigate(ROUTE_PATH.LOGIN)} className="cursor-pointer">
            {/* 이미지 태그로 뒤로가기 아이콘을 보여줍니다.
               - src: 이미지 파일 경로
               - alt: 시각장애인용 스크린 리더를 위한 대체 텍스트
               - w-full, h-full: 부모 요소 크기에 맞게 이미지 크기 설정 (Tailwind 클래스) */}
            <img src="/navigate_before.svg" alt="뒤로가기" className="w-full h-full" />
          </button>
        }
      />

      {/* 메인 콘텐츠 영역: 가운데 정렬된 카드 형태 레이아웃 */}
      <div className="min-w-72 max-w-sm mx-auto flex flex-col gap-16 py-4 w-full">
        {/* 페이지 제목 */}
        <h1 className="text-3xl font-bold text-center">회원가입</h1>

        {/* 입력 폼 전체를 감싸는 영역 */}
        <section className="flex flex-col gap-18 px-2">
          {/* 개별 입력 필드들을 세로로 나열하는 영역 */}
          <article className="flex flex-col gap-8">
            {/* 이메일 입력 필드 */}
            <Input
              label="이메일" // 인풋 위에 표시될 라벨 텍스트
              type="email" // HTML 인풋 타입 (모바일에서 이메일 전용 키보드가 나타날 수 있음)
              placeholder="이메일을 입력하세요" // 아무것도 입력하지 않았을 때 회색 힌트 텍스트
              value={email} // 현재 상태값을 인풋에 연결 (controlled component)
              onChange={(e) => setEmail(e.target.value)} // 사용자가 입력할 때마다 상태 업데이트
              onBlur={handleEmailBlur} // 인풋에서 포커스를 잃었을 때(blur) 호출
              onFocus={handleEmailFocus} // 인풋을 클릭해 포커스가 들어올 때 호출
              errorText={emailErrorText} // 에러 메시지를 자식 컴포넌트에 전달 (Input이 화면에 표시해줄 것으로 기대)
            />

            {/* 비밀번호 입력 필드 */}
            <Input
              label="비밀번호"
              type="password" // 비밀번호 타입은 입력한 값이 화면에 표시되지 않습니다.
              placeholder="비밀번호를 입력하세요"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onBlur={handlePasswordBlur}
              onFocus={handlePasswordFocus}
              errorText={passwordErrorText}
            />

            {/* 비밀번호 확인 입력 필드 */}
            <Input
              label="비밀번호 확인"
              type="password"
              placeholder="비밀번호를 한번 더 입력하세요"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              onBlur={handleConfirmPasswordBlur}
              onFocus={handleConfirmPasswordFocus}
              errorText={confirmPasswordErrorText}
            />

            {/* 닉네임 입력 필드 */}
            <Input
              label="닉네임"
              type="text"
              placeholder="닉네임을 입력해 주세요"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              onBlur={handleNicknameBlur}
              onFocus={handleNicknameFocus}
              errorText={nicknameErrorText}
            />

            {/* 프로필 사진 업로드 인풋
                type="file"로 파일 선택 창을 띄우는 역할을 합니다. */}
            <Input
              label="프로필사진"
              type="file"
              // 프로필 사진 인풋은 보더를 숨기고 싶어서 스타일을 덮어쓰는 용도로 사용했다고 추정합니다.
              inputStyle={'border-none'}
              placeholder=""
              onChange={handleProfileImageUpload}
              // 파일 인풋에 대한 blur/focus 처리는 별도로 하지 않아 빈 함수 전달
              onBlur={() => {}}
              onFocus={() => {}}
            />
          </article>

          {/* 버튼들이 모여 있는 영역 */}
          <article>
            {/* 회원가입 버튼
                - disabled={isSignup} 이므로
                  isSignup === true  → 비활성화 (클릭 불가)
                  isSignup === false → 활성화 (클릭 가능) */}
            <Button disabled={isSignup} onClick={handleSignup}>
              <p>회원가입</p>
            </Button>

            {/* 아래 버튼은 "이미 계정이 있는 사람"이 로그인 페이지로 이동할 수 있게 하는 보조 버튼입니다. */}
            <Button buttonStyle="bg-white" onClick={() => navigate(ROUTE_PATH.LOGIN)}>
              <p className="text-black font-normal">로그인 하러가기</p>
            </Button>
          </article>
        </section>
      </div>
    </>
  );
};

// 이 컴포넌트를 다른 파일에서 import 할 수 있도록 기본 내보내기(default export) 합니다.
export default SignupPage;
