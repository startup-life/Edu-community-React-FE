import { useNavigate, useParams } from 'react-router-dom';
import { useCallback, useEffect, useMemo, useState, memo } from 'react';
import Header from '../components/Header.jsx';
import HeaderBackButton from '../components/HeaderBackButton.jsx';
import HeaderButton from '../components/HeaderButton.jsx';
import { deletePost, getComments, getPost, writeComment } from '../api/board';
import { authCheck, getServerUrl } from '../utils/api';
import { padTo2Digits } from '../utils/utils';
import Textarea from '../components/Textarea.jsx';
import Button from '../components/Button.jsx';
import CommentItem from '../components/CommentItem.jsx';
import { ROUTE_PATH } from '../routes/routePath';

// 프로필 이미지가 없으면 사용되는 기본 이미지
const DEFAULT_PROFILE_IMAGE = '/image/profile/default.jpg';

// 조회수 / 댓글수 등을 보여주는 작은 정보 카드 컴포넌트
const BoardCardView = memo(function BoardCardView({ title, value }) {
  return (
    <div className="flex flex-col items-center justify-center min-w-24 px-6 py-2 rounded-md bg-gray-300 font-bold">
      <p>{value}</p>
      <p>{title}</p>
    </div>
  );
});

/*
  BoardViewPage
  - 게시글 상세 페이지
  - URL의 :id 값을 사용해 게시글 정보와 댓글 목록을 가져온다.
  - 로그인한 사용자와 비교하여 수정/삭제 버튼 표시 여부도 결정한다.
  - 댓글 작성 기능도 포함한다.
*/
function BoardViewPage() {
  const { id } = useParams(); // /board/:id 에서 id 값 추출
  const navigate = useNavigate();

  // 게시글 정보 상태
  const [boardData, setBoardData] = useState(null);

  // 댓글 목록 상태
  const [commentList, setCommentList] = useState([]);

  // 로그인한 사용자 정보
  const [userInfo, setUserInfo] = useState(null);

  // 댓글 입력값 상태 (Textarea)
  const [comment, setComment] = useState('');

  // 작성자 이미지 경로 메모이제이션
  const imgPath = useMemo(() => {
    if (!boardData?.profileImage) return DEFAULT_PROFILE_IMAGE;
    return `${getServerUrl()}${boardData?.profileImage}`;
  }, [boardData?.profileImage]);

  // 작성일 포맷 문자열 메모이제이션
  const formattedCreated = useMemo(() => {
    if (!boardData?.created_at) return '';
    const date = new Date(boardData.created_at);
    return `${date.getFullYear()}-${padTo2Digits(date.getMonth() + 1)}-${padTo2Digits(
      date.getDate()
    )} ${padTo2Digits(date.getHours())}:${padTo2Digits(date.getMinutes())}:${padTo2Digits(
      date.getSeconds()
    )}`;
  }, [boardData?.created_at]);

  // 수정/삭제 핸들러 참조 안정화
  const handleEdit = useCallback(() => {
    navigate(ROUTE_PATH.BOARD_EDIT.replace(':id', id));
  }, [navigate, id]);

  const handleDelete = useCallback(() => {
    const confirmDelete = window.confirm('정말 삭제하시겠습니까?');
    if (!confirmDelete) return;
    deletePost(boardData?.post_id).then((res) => {
      if (res.ok) navigate(ROUTE_PATH.HOME, { replace: true });
    });
  }, [boardData?.post_id, navigate]);

  // 댓글 아이템 배열 메모이제이션
  const commentItems = useMemo(
    () =>
      commentList.map((comment) => (
        <CommentItem key={comment.comment_id} {...comment} loggedInUserId={userInfo?.userId} />
      )),
    [commentList, userInfo?.userId]
  );

  /*
    useEffect → 페이지 로딩 시 API 호출
    1) 로그인 유저 정보(authCheck)
    2) 게시글 정보(getPost)
    3) 댓글 목록(getComments)
    - id가 바뀌면 다시 실행됨
  */
  useEffect(() => {
    // 1) 로그인한 사용자 정보 불러오기
    authCheck()
      .then((res) => res.json())
      .then((data) => {
        setUserInfo(data.data);
      });

    // 2) 특정 게시글 정보 불러오기
    getPost(id)
      .then((res) => {
        if (!res.ok) throw new Error('게시글 정보를 불러오는데 실패했습니다.');
        return res.json();
      })
      .then((data) => {
        setBoardData(data.data);
      })

      // 3) 게시글 댓글 목록 불러오기
      .then(() => getComments(id))
      .then((res) => {
        if (!res.ok) throw new Error('댓글 정보를 불러오는데 실패했습니다.');
        return res.json();
      })
      .then((data) => {
        setCommentList(data.data);
      });
  }, [id]);

  /*
    댓글 작성 함수
    - 빈 문자열이면 등록 불가
    - writeComment(post_id, comment)를 호출하여 서버에 등록 요청
    - 성공하면 navigate(0)으로 페이지 새로고침 → 최신 댓글 목록 반영
  */
  const addComment = useCallback(async () => {
    if (comment.trim() === '') return;
    const res = await writeComment(boardData?.post_id, comment);
    if (res.ok) navigate(0);
  }, [boardData?.post_id, comment, navigate]);

  /*
    boardData가 null이면 아직 API 호출 중 → 화면 렌더링하지 않음
    (보호 코드: null 상태에서 boardData.x 접근 시 에러 발생)
  */
  if (boardData === null) {
    return null;
  }

  return (
    <div className="overflow-y-auto h-full">
      {/* 상단 고정 헤더 */}
      <Header text="커뮤니티" leftButton={<HeaderBackButton />} rightButton={<HeaderButton />} />

      <section className="flex flex-col">
        {/* 게시글 상단 영역 (작성자, 날짜, 수정/삭제 버튼) */}
        <article className="flex flex-col gap-2 px-4 py-8 border-b border-gray-200">
          <h1 className="text-2xl font-bold">{boardData?.post_title}</h1>

          <div className="flex flex-row items-center gap-3">
            {/* 작성자 프로필 이미지 */}
            <img src={imgPath} alt="profile" className="w-8 h-8 rounded-full object-cover" />

            {/* 작성자 */}
            <h2 className="font-bold">{boardData?.nickname}</h2>

            {/* 작성 시간 표시 */}
            <p className="text-sm text-gray-500">{formattedCreated}</p>

            {/*
              본인 글인지 체크하여 수정/삭제 버튼 표시 여부 결정
              - userInfo.userId : 로그인한 사용자 ID
              - boardData.user_id : 게시글 작성자 ID
              동일하면 본인 글이므로 수정/삭제 버튼 노출
            */}
            {Number(userInfo?.userId ?? -1) === boardData?.user_id && (
              <div className="flex flex-row gap-1 items-center ml-auto">
                {/* 수정 버튼 (기능은 나중에 추가 가능) */}
                <Button
                  onClick={handleEdit}
                  buttonStyle={
                    'w-fit! bg-white text-gray-600! border! border-gray-600! h-7 py-1! rounded-md!'
                  }
                >
                  수정
                </Button>

                {/* 삭제 버튼 */}
                <Button
                  onClick={handleDelete}
                  buttonStyle={
                    'w-fit! bg-white text-gray-600! border! border-gray-600! h-7 py-1! rounded-md!'
                  }
                >
                  삭제
                </Button>
              </div>
            )}
          </div>
        </article>

        {/* 게시글 본문 + 첨부 이미지 */}
        <article className="flex flex-col gap-10 px-4 py-8 border-b border-gray-200">
          {/* 게시글 첨부 이미지 */}
          {boardData?.filePath && (
            <img
              src={`${getServerUrl()}${boardData?.filePath}`}
              alt="content"
              className="w-full h-auto"
            />
          )}

          {/* 본문 텍스트 */}
          <p className="text-gray-600">{boardData?.post_content}</p>

          {/* 조회수/댓글수 카드 */}
          <div className="flex flex-row justify-center items-center gap-4">
            <BoardCardView title="조회수" value={boardData?.hits} />
            <BoardCardView title="댓글" value={boardData?.comment_count} />
          </div>
        </article>

        {/* 댓글 입력 영역 */}
        <article className="flex flex-col gap-4 p-4">
          <Textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="댓글을 남겨주세요!"
            textareaStyle="border-gray-200 resize-none h-24"
          />

          {/* 댓글 등록 버튼 */}
          <Button
            buttonStyle="rounded-full! w-[150px]! ml-auto"
            onClick={addComment}
            disabled={comment.trim() === ''} // 빈값이면 비활성화
          >
            댓글 등록
          </Button>
        </article>

        {/* 댓글 목록 영역 */}
        <article className="flex flex-col gap-4 p-4">{commentItems}</article>
      </section>
    </div>
  );
}

export default BoardViewPage;
