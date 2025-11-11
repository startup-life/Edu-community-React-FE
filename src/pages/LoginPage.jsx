// Button과 Input 컴포넌트를 각각 import한다.
// 상대 경로('../components/...')로 가져오므로 같은 프로젝트 내부에 있는 파일이다.
import Button from '../components/Button';
import Input from '../components/Input';

// React에서 useState 훅을 import한다.
// useState는 컴포넌트 안에서 상태(state)를 관리하기 위해 사용한다.
import { useState } from 'react';

// LoginPage 컴포넌트를 정의한다.
function LoginPage() {
  // email 상태와 setEmail 함수를 정의한다.
  // 초기값은 빈 문자열이며, 사용자가 입력창에 이메일을 입력하면 값이 업데이트된다.
  const [email, setEmail] = useState('');

  // password 상태와 setPassword 함수를 정의한다.
  // 비밀번호 입력값을 관리한다.
  const [password, setPassword] = useState('');

  // 로그인 버튼의 활성/비활성 여부를 제어하는 상태.
  // isLogin이 true면 버튼이 비활성화(disabled) 된다.
  const [isLogin, setIsLogin] = useState(true);

  // JSX 반환 (렌더링 영역)
  return (
    // 전체 레이아웃 컨테이너
    // min-w-72: 최소 너비 18rem, max-w-sm: 최대 너비 24rem
    // mx-auto: 가운데 정렬, flex-col: 세로 정렬, gap-16: 요소 간 간격 4rem
    <div className="min-w-72 max-w-sm mx-auto flex flex-col gap-16">
      {/* 제목 영역 */}
      <h1 className="text-3xl font-bold text-center">로그인</h1>

      {/* 입력 영역 전체를 감싸는 section */}
      <section className="flex flex-col gap-18 px-2">
        {/* 이메일과 비밀번호 입력 영역 */}
        <article className="flex flex-col gap-8">
          {/* 이메일 입력 필드 */}
          <Input
            label="이메일" // 라벨 표시
            type="email" // 이메일 입력 전용
            placeholder="이메일을 입력하세요" // 안내 문구
            value={email} // 현재 상태값
            onChange={(e) => setEmail(e.target.value)} // 입력 시 상태 업데이트
          />

          {/* 비밀번호 입력 필드 */}
          <Input
            label="비밀번호"
            type="password"
            placeholder="비밀번호를 입력하세요"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </article>

        {/* 버튼 영역 */}
        <article>
          {/* 로그인 버튼 */}
          {/* disabled가 true이면 클릭할 수 없음 */}
          <Button disabled={isLogin}>
            <p>로그인</p>
          </Button>

          {/* 회원가입 버튼 */}
          {/* buttonStyle props를 이용해 배경색을 흰색으로 변경 */}
          <Button buttonStyle="bg-white">
            <p className="text-black font-normal">회원가입</p>
          </Button>
        </article>
      </section>
    </div>
  );
}

// LoginPage 컴포넌트를 다른 파일에서 사용할 수 있도록 export한다.
export default LoginPage;
