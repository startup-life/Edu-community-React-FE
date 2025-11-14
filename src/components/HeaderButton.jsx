import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTE_PATH } from '../routes/routePath';
import { deleteCookie } from '../utils/api';

// 프로필 이미지가 없을 때 사용할 기본 이미지
const DEFAULT_PROFILE_IMAGE = '/image/profile/default.jpg';

/*
  HeaderButton 컴포넌트
  - 헤더 오른쪽에 있는 프로필 이미지를 클릭했을 때
    드롭다운 메뉴(회원정보 수정, 비밀번호 수정, 로그아웃)를 보여주는 역할을 한다.

  Props:
    imagePath: 사용자 프로필 이미지 경로 (없으면 기본 이미지 사용)
*/
function HeaderButton({ imagePath = DEFAULT_PROFILE_IMAGE }) {
  const navigate = useNavigate();

  // 드롭다운 열림/닫힘 상태
  const [isOpen, setIsOpen] = useState(false);

  // 드롭다운 영역을 감지하기 위한 ref
  // 사용 목적: "바깥을 클릭하면 자동으로 닫히게 하기 위해"
  const dropdownRef = useRef(null);

  // 프로필 버튼 클릭 시 드롭다운 열기/닫기
  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  // 로그아웃 처리
  // - 저장된 세션 쿠키 삭제
  // - 로그인 페이지로 이동
  const handleLogout = () => {
    deleteCookie('session');
    deleteCookie('userId');
    navigate(ROUTE_PATH.LOGIN);
  };

  /*
    외부 클릭 감지 기능
    - 드롭다운이 열려 있을 때만(document.addEventListener) 클릭 이벤트를 등록한다.
    - 사용자가 드롭다운 영역 바깥을 클릭하면 드롭다운을 닫아 준다.

    useEffect 동작 방식:
      1) isOpen이 true일 때 → 이벤트 등록
      2) isOpen이 false일 때 → 이벤트 제거
      3) 컴포넌트가 사라질 때도 이벤트 제거(cleanup)
  */
  useEffect(() => {
    const handleClickOutside = (event) => {
      // dropdownRef.current 안을 클릭한 것이 아니라면 → 드롭다운 닫기
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    // cleanup 함수: 이벤트를 제거하여 메모리 낭비 방지
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]); // isOpen 상태가 바뀔 때마다 실행됨

  return (
    // 드롭다운 전체를 감싸는 div
    // ref를 연결해 "외부 클릭 감지"에서 이 영역을 기준으로 검사한다.
    <div ref={dropdownRef} style={{ position: 'relative' }}>
      {/* 프로필 이미지 버튼 (클릭 시 드롭다운 토글) */}
      <button onClick={toggleDropdown} className="cursor-pointer">
        <img src={imagePath} alt="profile" />
      </button>

      {/* 드롭다운 메뉴 (isOpen이 true일 때만 렌더링) */}
      {isOpen && (
        <div className="absolute top-full right-0 mt-2 bg-white border border-gray-300 rounded-md shadow-md min-w-[100px] z-1000">
          <ul className="flex flex-col text-[12px]">
            {/* 회원정보 수정 페이지 이동 */}
            <button
              className="px-4 py-2 cursor-pointer hover:bg-gray-100 text-center"
              onClick={() => navigate(ROUTE_PATH.USER_INFO_EDIT)}
            >
              회원정보수정
            </button>

            {/* 비밀번호 수정 페이지 이동 */}
            <button
              className="px-4 py-2 cursor-pointer hover:bg-gray-100 text-center"
              onClick={() => navigate(ROUTE_PATH.USER_PASSWORD_EDIT)}
            >
              비밀번호수정
            </button>

            {/* 로그아웃 실행 */}
            <button
              className="px-4 py-2 cursor-pointer hover:bg-gray-100 text-center"
              onClick={handleLogout}
            >
              로그아웃
            </button>
          </ul>
        </div>
      )}
    </div>
  );
}

export default HeaderButton;
