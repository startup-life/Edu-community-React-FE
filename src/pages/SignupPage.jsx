import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { ROUTE_PATH } from '../routes/routePath';

const SignupPage = () => {
  // useNavigate 훅을 사용해 페이지 이동 기능을 가져옵니다.
  // navigate('/경로') 형태로 호출하면 해당 경로로 이동합니다.
  const navigate = useNavigate();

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
    </>
  );
};

export default SignupPage;
