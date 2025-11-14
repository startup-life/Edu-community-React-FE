import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTE_PATH } from '../routes/routePath';
import { deleteCookie, getServerUrl } from '../utils/api';

// 프로필 이미지가 없을 때 기본으로 보여줄 이미지
const DEFAULT_PROFILE_IMAGE = '/image/profile/default.jpg';

/*
  HeaderButton 컴포넌트
  - 헤더 오른쪽에 있는 프로필 이미지 버튼
  - 클릭하면 드롭다운 메뉴를 열고,
    메뉴에는 '회원정보수정 / 비밀번호수정 / 로그아웃' 기능이 포함돼 있다.

  Props:
    imagePath: 사용자 프로필 이미지 경로 (없을 경우 기본 이미지 사용)
*/
function HeaderButton({ imagePath }) {
  const navigate = useNavigate();

  // 드롭다운의 열림/닫힘 상태 관리
  const [isOpen, setIsOpen] = useState(false);

  // 컴포넌트 영역을 참조하기 위한 ref
  // - 바깥 클릭 감지를 위해 사용된다.
  const dropdownRef = useRef(null);

  /*
    드롭다운 열기/닫기 함수
    - 프로필 이미지를 클릭하면 호출된다.
    - isOpen 값이 true → false / false → true 로 토글된다.
  */
  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  /*
    로그아웃 처리
    - 로그인에 사용된 쿠키 삭제
    - 로그인 페이지로 이동
  */
  const handleLogout = () => {
    deleteCookie('session');
    deleteCookie('userId');
    navigate(ROUTE_PATH.LOGIN);
  };

  /*
    외부 클릭 감지 기능
    - 드롭다운이 열려 있을 때만 클릭 이벤트를 등록한다.
    - 사용자가 드롭다운 영역(dropdownRef) 외부를 클릭하면 드롭다운을 닫는다.

    처리 방식:
      1) isOpen === true → document에 클릭 이벤트 리스너 등록
      2) isOpen === false → 이벤트 등록하지 않음
      3) cleanup(return)에서 이벤트를 항상 제거해 메모리 누수 방지
  */
  useEffect(() => {
    const handleClickOutside = (event) => {
      // dropdownRef.current 내부를 클릭한 경우가 아니라면 드롭다운 닫기
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    // 드롭다운이 열렸을 때만 외부 클릭 감지 이벤트를 등록
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    // cleanup: 컴포넌트가 사라지거나 isOpen이 false가 될 때 이벤트 제거
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]); // isOpen이 변경될 때마다 실행됨

  return (
    // 드롭다운 전체를 감싸는 컨테이너
    // ref를 활용해 "여기가 드롭다운 영역이다"라고 표시하는 역할
    <div ref={dropdownRef} style={{ position: 'relative' }}>
      {/* 프로필 이미지 버튼 */}
      {/* 클릭 시 드롭다운 토글 */}
      <button onClick={toggleDropdown} className="cursor-pointer rounded-full overflow-hidden">
        <img
          src={imagePath ? `${getServerUrl()}${imagePath}` : DEFAULT_PROFILE_IMAGE}
          alt="profile"
        />
      </button>

      {/* isOpen이 true일 때만 드롭다운 메뉴가 나타난다 */}
      {isOpen && (
        <div className="absolute top-full right-0 mt-2 bg-white border border-gray-300 rounded-md shadow-md min-w-[100px] z-1000">
          <ul className="flex flex-col text-[12px]">
            {/* 회원정보 수정 */}
            <button
              className="px-4 py-2 cursor-pointer hover:bg-gray-100 text-center"
              onClick={() => navigate(ROUTE_PATH.USER_INFO_EDIT)}
            >
              회원정보수정
            </button>

            {/* 비밀번호 수정 */}
            <button
              className="px-4 py-2 cursor-pointer hover:bg-gray-100 text-center"
              onClick={() => navigate(ROUTE_PATH.USER_PASSWORD_EDIT)}
            >
              비밀번호수정
            </button>

            {/* 로그아웃 */}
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
