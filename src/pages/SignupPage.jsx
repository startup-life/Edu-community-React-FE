import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import Header from '../components/Header';
import { ROUTE_PATH } from '../routes/routePath';
import Input from '../components/Input';
import Button from '../components/Button';

const SignupPage = () => {
  // useNavigate 훅을 사용해 페이지 이동 기능을 가져옵니다.
  // navigate('/경로') 형태로 호출하면 해당 경로로 이동합니다.
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [nickname, setNickname] = useState('');
  const [profileImage, setProfileImage] = useState(null);

  const [isSignup, setIsSignup] = useState(true);

  return (
    <>
      {/* Header 컴포넌트: 상단 영역을 보여주는 공용 컴포넌트 */}
      {/* text: 헤더에 표시할 제목 */}
      {/* leftButton: 헤더 왼쪽에 표시되는 버튼 요소 */}
      <Header
        text="커뮤니티"
        leftButton={
          // 클릭하면 로그인 페이지로 이동하는 버튼
          <button onClick={() => navigate(ROUTE_PATH.LOGIN)} className="cursor-pointer">
            {/* 이미지 버튼: 뒤로가기 아이콘 */}
            <img src="/navigate_before.svg" alt="뒤로가기" className="w-full h-full" />
          </button>
        }
      />

      <div className="min-w-72 max-w-sm mx-auto flex flex-col gap-16 py-4 w-full">
        <h1 className="text-3xl font-bold text-center">회원가입</h1>
        <section className="flex flex-col gap-18 px-2">
          <article className="flex flex-col gap-8">
            <Input
              label="이메일"
              type="email"
              placeholder="이메일을 입력하세요"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => {}}
              onFocus={() => {}}
            />
            <Input
              label="비밀번호"
              type="password"
              placeholder="비밀번호를 입력하세요"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onBlur={() => {}}
              onFocus={() => {}}
            />
            <Input
              label="비밀번호 확인"
              type="password"
              placeholder="비밀번호를 한번 더 입력하세요"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              onBlur={() => {}}
              onFocus={() => {}}
            />
            <Input
              label="닉네임"
              type="text"
              placeholder="닉네임을 입력해 주세요"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              onBlur={() => {}}
              onFocus={() => {}}
            />
            <Input
              label="프로필사진"
              type="file"
              inputStyle={'border-none'}
              placeholder=""
              value={profileImage}
              onChange={(e) => setProfileImage(e.target.value)}
              onBlur={() => {}}
              onFocus={() => {}}
            />
          </article>
          {/* 버튼 영역 */}
          <article>
            {/* 로그인 버튼 */}
            {/* disabled가 true이면 버튼 클릭이 비활성화된다. */}
            <Button disabled={isSignup} onClick={() => {}}>
              <p>회원가입</p>
            </Button>

            {/* 회원가입 버튼 */}
            {/* buttonStyle 속성을 통해 버튼 배경색을 흰색으로 오버라이드한다. */}
            <Button buttonStyle="bg-white" onClick={() => navigate(ROUTE_PATH.LOGIN)}>
              <p className="text-black font-normal">로그인 하러가기</p>
            </Button>
          </article>
        </section>
      </div>
    </>
  );
};

export default SignupPage;
