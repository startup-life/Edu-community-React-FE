import { useCallback, useEffect, useMemo, useState } from 'react';
import Header from '../components/Header.jsx';
import { getPosts } from '../api/board';
import Button from '../components/Button.jsx';
import { useNavigate } from 'react-router-dom';
import BoardItem from '../components/BoardItem.jsx';
import HeaderButton from '../components/HeaderButton.jsx';
import { ROUTE_PATH } from '../routes/routePath';
import useAuth from '../hooks/useAuth.js'; // 전역 회원정보(Context) 접근 훅

// 프로필 이미지가 없는 사용자에게 보여줄 기본 이미지 경로
const DEFAULT_PROFILE_IMAGE = '/image/profile/default.jpg';

export default function HomePage() {
  // 페이지 이동을 위한 훅
  const navigate = useNavigate();
  const { user } = useAuth(); // Context에서 현재 로그인 사용자 정보 조회

  // 게시글 목록 데이터를 저장할 상태
  const [boardList, setBoardList] = useState([]);

  /* 
    게시글 목록 가져오기
    - 첫 번째 페이지부터 최대 1000개의 게시물 데이터를 가져와 상태에 저장한다.
  */
  useEffect(() => {
    getPosts(0, 1000)
      .then((res) => res.json())
      .then((data) => {
        // 게시글 목록을 상태에 저장
        setBoardList(data.data);
      });
  }, []); // [] 빈 배열 → 화면이 처음 렌더링될 때 한 번만 실행됨

  // 작성 페이지 이동 핸들러를 참조 안정화
  const handleGoWrite = useCallback(() => {
    navigate(ROUTE_PATH.BOARD_WRITE);
  }, [navigate]);

  // 헤더 우측 버튼은 이미지 경로가 바뀔 때만 다시 계산
  const headerRight = useMemo(
    () => <HeaderButton imagePath={user?.profileImagePath || DEFAULT_PROFILE_IMAGE} />,
    [user?.profileImagePath]
  );

  // 게시글 리스트 요소는 목록이 바뀔 때만 다시 계산
  const boardItems = useMemo(
    () => boardList.map((board) => <BoardItem key={board.post_id} {...board} />),
    [boardList]
  );

  return (
    <>
      {/* 상단 헤더 영역 */}
      <Header text="Community" rightButton={headerRight} />

      {/* 화면 전체 레이아웃 */}
      <div className="flex flex-col h-[calc(100vh-64px)] px-2 pb-20">
        {/* 상단 인사말 + 게시글 작성 버튼 */}
        <div className="flex flex-col gap-8 items-center justify-center pt-20 pb-4">
          <h2 className="text-2xl font-normal text-[#454854] text-center">
            안녕하세요,
            <br />
            커뮤니티 <b>게시판</b> 입니다.
          </h2>

          {/* 게시글 작성 페이지 이동 버튼 */}
          <Button
            buttonStyle="px-8 py-2 w-fit! rounded-full! text-normal ml-auto"
            onClick={handleGoWrite}
          >
            게시글 작성
          </Button>
        </div>

        {/* 게시글 리스트 영역 */}
        <div className="flex-1 flex flex-col w-full overflow-y-auto gap-2 bg-gray-100">
          {boardItems}
        </div>
      </div>
    </>
  );
}
