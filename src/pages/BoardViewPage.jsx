import { useNavigate, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Header from '../components/Header';
import HeaderBackButton from '../components/HeaderBackButton';
import HeaderButton from '../components/HeaderButton';
import { deletePost, getComments, getPost, writeComment } from '../api/board';
import { authCheck, getServerUrl } from '../utils/api';
import { padTo2Digits } from '../utils/utils';
import Textarea from '../components/Textarea';
import Button from '../components/Button';
import CommentItem from '../components/CommentItem';
import { ROUTE_PATH } from '../routes/routePath';

// 기본 프로필 이미지
const DEFAULT_PROFILE_IMAGE = '/image/profile/default.jpg';

/*
  조회수, 댓글 수를 보여주는 작은 카드 UI
*/
function BoardCardView({ title, value }) {
  return (
    <div className="flex flex-col items-center justify-center min-w-24 px-6 py-2 rounded-md bg-gray-300 font-bold">
      <p>{value}</p>
      <p>{title}</p>
    </div>
  );
}

/*
  게시글 상세 페이지
  - 화면에 접속하면 URL의 :id 값을 읽고
  - 게시글 + 댓글 데이터를 서버에서 불러와 렌더링한다.
  - 본인 글이라면 '수정 / 삭제' 버튼이 표시된다.
*/
function BoardViewPage() {
  const { id } = useParams(); // /board/:id 에서 id 추출
  const navigate = useNavigate();

  // 게시글 데이터
  const [boardData, setBoardData] = useState(null);

  // 댓글 목록 데이터
  const [commentList, setCommentList] = useState([]);

  // 로그인한 사용자 정보
  const [userInfo, setUserInfo] = useState(null);

  // 댓글 입력 데이터
  const [comment, setComment] = useState('');

  /*
    게시글의 프로필 이미지 주소 결정
    - 이미지가 없으면 기본 이미지 사용
    - 존재하면 서버 주소 + 파일 경로를 조합하여 최종 URL 생성
  */
  const imgPath = !boardData?.profileImage
    ? DEFAULT_PROFILE_IMAGE
    : `${getServerUrl()}${boardData?.profileImage}`;

  // 날짜 포맷을 위한 Date 객체 생성
  const date = new Date(boardData?.created_at);

  /*
    useEffect()
    - 컴포넌트가 처음 보여질 때 실행된다.
    - 실행 순서:
      1) 로그인한 사용자 정보 가져오기 (authCheck)
      2) 게시글 조회
      3) 댓글 조회
    - 모든 fetch는 비동기로 처리되며, then 체인을 통해 순서 제어
  */
  useEffect(() => {
    // 1) 현재 로그인한 사용자 정보 가져오기
    authCheck()
      .then((res) => res.json())
      .then((data) => {
        const userInfo = data.data;
        setUserInfo(userInfo);
      });

    // 2) 게시글 정보 가져오기
    getPost(id)
      .then((res) => {
        if (!res.ok) throw new Error('게시글 정보를 불러오는데 실패했습니다.');
        return res.json();
      })
      .then((data) => {
        const postData = data.data;
        setBoardData(postData);
      })

      // 3) 댓글 정보 가져오기
      .then(() => getComments(id))
      .then((res) => {
        if (!res.ok) throw new Error('댓글 정보를 불러오는데 실패했습니다.');
        return res.json();
      })
      .then((data) => {
        const commentData = data.data;
        setCommentList(commentData);
      });
  }, [id]); // id가 바뀌면 새로운 게시글을 불러온다.

  const addComment = async () => {
    if (comment.trim() === '') {
      return;
    }

    const res = await writeComment(boardData?.post_id, comment);
    if (res.ok) {
      navigate(0); // 페이지 새로고침
    }
  };

  /*
    boardData가 아직 로딩되지 않았을 때는 화면을 렌더링하지 않는다.
    (null 상태일 때 접근하면 오류가 발생하므로 안전 처리)
  */
  if (boardData === null) {
    return null;
  }

  return (
    <>
      {/* 상단 헤더 */}
      {/* 왼쪽은 뒤로가기 버튼, 오른쪽은 사용자 메뉴 버튼 */}
      <Header text="커뮤니티" leftButton={<HeaderBackButton />} rightButton={<HeaderButton />} />

      <section className="flex flex-col">
        {/* 게시글 상단 정보 */}
        <article className="flex flex-col gap-2 px-4 py-8 border-b border-gray-200">
          {/* 제목 */}
          <h1 className="text-2xl font-bold">{boardData?.post_title}</h1>

          <div className="flex flex-row items-center gap-3">
            {/* 작성자 프로필 */}
            <img src={imgPath} alt="profile" className="w-8 h-8 rounded-full object-cover" />

            {/* 작성자 닉네임 */}
            <h2 className="font-bold">{boardData?.nickname}</h2>

            {/* 작성 시간 */}
            <p className="text-sm text-gray-500">
              {date.getFullYear()}-{padTo2Digits(date.getMonth() + 1)}-
              {padTo2Digits(date.getDate())} {padTo2Digits(date.getHours())}:
              {padTo2Digits(date.getMinutes())}:{padTo2Digits(date.getSeconds())}
            </p>

            {/*
              본인 글인지 확인하는 조건
              - 로그인한 userInfo.userId
              - 게시글의 작성자 boardData.user_id

              동일할 경우 본인 글 → 수정/삭제 버튼 노출
            */}
            {Number(userInfo?.userId ?? -1) === boardData?.user_id && (
              <div className="flex flex-row gap-1 items-center ml-auto">
                {/* 수정 버튼 (아직 이동 기능 없음) */}
                <Button
                  buttonStyle={
                    'w-fit! bg-white text-gray-600! border! border-gray-600! h-7 py-1! rounded-md!'
                  }
                >
                  수정
                </Button>

                {/* 삭제 버튼 */}
                <Button
                  onClick={() => {
                    const confirm = window.confirm('정말 삭제하시겠습니까?');
                    if (!confirm) return;

                    deletePost(boardData?.post_id).then((res) => {
                      if (res.ok) navigate(ROUTE_PATH.BOARD); // 삭제 후 게시판 리스트로 이동
                    });
                  }}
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

        {/* 게시글 본문 내용 */}
        <article className="flex flex-col gap-10 px-4 py-8 border-b border-gray-200">
          {/* 첨부 이미지가 있을 경우 렌더링 */}
          {boardData?.filePath && (
            <img
              src={`${getServerUrl()}${boardData?.filePath}`}
              alt="content"
              className="w-full h-auto"
            />
          )}

          {/* 본문 텍스트 */}
          <p className="text-gray-600">{boardData?.post_content}</p>

          {/* 조회수 / 댓글 수 카드 */}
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
            placeholder={'댓글을 남겨주세요!'}
            textareaStyle={'border-gray-200 resize-none h-24'}
          />
          <Button
            buttonStyle={'rounded-full! w-[150px]! ml-auto'}
            onClick={addComment}
            disabled={comment.trim() === ''}
          >
            댓글 등록
          </Button>
        </article>

        {/* 댓글 목록 */}
        <article className="flex flex-col gap-4 p-4">
          {commentList.map((comment) => (
            <CommentItem key={comment.comment_id} {...comment} loggedInUserId={userInfo?.userId} />
          ))}
        </article>
      </section>
    </>
  );
}

export default BoardViewPage;
