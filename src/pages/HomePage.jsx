import { useCallback, useEffect, useMemo, useState, useTransition } from 'react';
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
  // 정렬 기준 상태
  const [sortBy, setSortBy] = useState('latest');
  // 화면에 표시할 리스트(정렬/필터 후)
  const [viewList, setViewList] = useState([]);
  // 전환 상태 훅: 무거운 업데이트(정렬 등)를 비긴급으로 처리하여 입력 반응성 유지
  const [isPending, startTransition] = useTransition();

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

  // 정렬 로직
  // - latest: 생성일 내림차순
  // - likes : 좋아요 수 내림차순
  // - hits  : 조회수 내림차순
  const applySort = useCallback((list, key) => {
    const next = [...(list || [])];
    if (key === 'likes') {
      next.sort((a, b) => (b.like ?? 0) - (a.like ?? 0));
    } else if (key === 'hits') {
      next.sort((a, b) => (b.hits ?? 0) - (a.hits ?? 0));
    } else {
      // latest (기본): created_at 기준 최신순
      next.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    }
    return next;
  }, []);

  // 게시글 목록 또는 정렬 기준이 바뀔 때, 무거운 정렬 작업을 전환으로 처리
  useEffect(() => {
    startTransition(() => {
      setViewList(applySort(boardList, sortBy));
    });
  }, [boardList, sortBy, applySort, startTransition]);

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
    () => viewList.map((board) => <BoardItem key={board.post_id} {...board} />),
    [viewList]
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

          {/* 정렬 기준 선택 + 전환 상태 표시
              - 정렬 기준 변경은 즉시 반영 (긴급)
              - 실제 무거운 정렬은 전환(startTransition)으로 처리 → 입력 반응성 유지 */}
          <div className="flex items-center gap-2">
            <label className="text-sm">정렬</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-gray-300 rounded text-sm px-2 py-1"
            >
              <option value="latest">최신순</option>
              <option value="likes">좋아요순</option>
              <option value="hits">조회수순</option>
            </select>
            {isPending && <p className="text-xs text-gray-500">정렬 중…</p>}
          </div>
        </div>

        {/* 게시글 리스트 영역 */}
        <div className="flex-1 flex flex-col w-full overflow-y-auto gap-2 bg-gray-100">
          {boardItems}
        </div>
      </div>
    </>
  );
}
