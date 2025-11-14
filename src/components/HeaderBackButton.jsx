import { useNavigate } from 'react-router-dom';

/*
  HeaderBackButton 컴포넌트
  - 헤더 왼쪽에 들어가는 "뒤로가기 버튼"이다.
  - 상황에 따라 두 가지 방식으로 동작한다:

    1) targetPath가 전달된 경우 → 특정 경로로 이동
       예: <HeaderBackButton targetPath="/login" />

    2) targetPath가 없는 경우 → 브라우저의 '뒤로가기' 기능 실행
       navigate(-1)은 브라우저의 history를 한 단계 뒤로 이동시키는 기능이다.
*/
function HeaderBackButton({ targetPath }) {
  const navigate = useNavigate(); // 페이지 이동을 위한 훅

  return (
    <button
      onClick={() => {
        /*
          버튼 클릭 시 실행되는 함수

          targetPath가 있으면 특정 페이지로 이동하고,
          없으면 이전 페이지로 돌아간다.
          
          replace: true 옵션은 브라우저 히스토리를 덮어써서
          "뒤로가기" 눌렀을 때 방금 페이지로 다시 돌아오지 않게 하는 용도이다.
        */
        if (targetPath) {
          navigate(targetPath, { replace: true });
        } else {
          navigate(-1); // 브라우저 뒤로가기
        }
      }}
      className="cursor-pointer"
    >
      {/* 
        뒤로가기 아이콘 이미지를 보여주는 부분.
        
        - src: 이미지 경로
        - alt: 이미지 설명 (스크린 리더 사용자 접근성 도움)
        - w-full / h-full: 부모 요소 크기에 맞춰 이미지가 꽉 차도록 함 (Tailwind CSS 클래스)
      */}
      <img src="/navigate_before.svg" alt="뒤로가기" className="w-full h-full" />
    </button>
  );
}

export default HeaderBackButton;
