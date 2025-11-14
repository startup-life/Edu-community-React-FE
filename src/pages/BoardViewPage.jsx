import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Header from '../components/Header';
import HeaderBackButton from '../components/HeaderBackButton';
import HeaderButton from '../components/HeaderButton';
import { getComments, getPost } from '../api/board';
import { getServerUrl } from '../utils/api';
import { padTo2Digits } from '../utils/utils';
import Textarea from '../components/Textarea';
import Button from '../components/Button';
import CommentItem from '../components/CommentItem';

// 기본 프로필 이미지 (작성자가 프로필 이미지를 등록하지 않은 경우 사용)
const DEFAULT_PROFILE_IMAGE = '/image/profile/default.jpg';

/*
  BoardCardView 컴포넌트
  - 조회수, 댓글 수 같은 숫자 정보를 카드 형태로 보여주는 역할.
  - 재사용할 수 있도록 작은 UI 컴포넌트로 분리했다.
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
  게시글 상세 페이지 컴포넌트
  - URL에서 게시글 id 값을 읽어온 뒤
  - 게시글 정보 + 댓글 목록을 불러와 화면에 출력하는 페이지이다.
*/
function BoardViewPage() {
  const { id } = useParams();
  /*
    useParams()
    - React Router가 제공하는 훅
    - URL 경로에 있는 :id 값을 읽어온다.
    예: /board/123 → id = "123"
  */

  // 게시글 데이터
  const [boardData, setBoardData] = useState(null);

  // 댓글 리스트 데이터
  const [commentList, setCommentList] = useState([]);

  /*
    게시글 작성자의 프로필 이미지 경로 생성
    - boardData가 아직 null이면 undefined → 기본 이미지 사용
    - boardData.profileImage가 없다면 기본 이미지 사용
    - 있다면 서버 주소 + 이미지 경로 조합
  */
  const imgPath = !boardData?.profileImage
    ? DEFAULT_PROFILE_IMAGE
    : `${getServerUrl()}${boardData?.profileImage}`;

  // 날짜 객체 생성 (boardData가 null이면 undefined → 렌더링이 아래에서 return되므로 문제없음)
  const date = new Date(boardData?.created_at);

  /*
    useEffect:
    - 컴포넌트가 처음 화면에 나타날 때 실행된다.
    - 작업 순서:
      1) 게시글 정보 가져오기(getPost)
      2) 댓글 목록 가져오기(getComments)
  */
  useEffect(() => {
    getPost(id)
      .then((res) => {
        if (res.ok) {
          return res.json(); // 서버에서 JSON 데이터 꺼내기
        } else {
          throw new Error('게시글 정보를 불러오는데 실패했습니다.');
        }
      })
      .then((data) => {
        const postData = data.data;
        console.log(postData);
        setBoardData(postData); // 게시글 데이터 상태 저장
      })
      .then(() => getComments(id)) // 게시글 가져온 뒤 댓글 요청
      .then((res) => {
        if (res.ok) {
          return res.json();
        } else {
          throw new Error('댓글 정보를 불러오는데 실패했습니다.');
        }
      })
      .then((data) => {
        const commentData = data.data;
        console.log(commentData);
        setCommentList(commentData); // 댓글 데이터 상태 저장
      });
  }, [id]);
  /* 
    dependency: [id]
    - 게시글 id가 변경될 때마다 useEffect가 다시 실행된다.
    - 예: /board/1 → /board/2 라우팅되면 새 데이터를 불러온다.
  */

  // 아직 게시글 데이터를 받아오지 못한 경우 아무것도 렌더링하지 않음
  if (boardData === null) {
    return null;
  }

  return (
    <>
      {/* 상단 헤더: 뒤로가기 버튼 + 프로필 드롭다운 버튼 */}
      <Header text="커뮤니티" leftButton={<HeaderBackButton />} rightButton={<HeaderButton />} />

      <section className="flex flex-col">
        {/* 게시글 상단 정보: 제목, 작성자, 프로필 이미지, 날짜 */}
        <article className="flex flex-col gap-2 px-4 py-8 border-b border-gray-200">
          <h1 className="text-2xl font-bold">{boardData?.post_title}</h1>

          <div className="flex flex-row items-center gap-3">
            {/* 작성자 프로필 이미지 */}
            <img src={imgPath} alt="profile" className="w-8 h-8 rounded-full object-cover" />

            {/* 작성자 닉네임 */}
            <h2 className="font-bold">{boardData?.nickname}</h2>

            {/* 작성 날짜 표시 */}
            <p className="text-sm text-gray-500">
              {date.getFullYear()}-{padTo2Digits(date.getMonth() + 1)}-
              {padTo2Digits(date.getDate())} {padTo2Digits(date.getHours())}:
              {padTo2Digits(date.getMinutes())}:{padTo2Digits(date.getSeconds())}
            </p>
          </div>
        </article>

        {/* 게시글 본문: 이미지 + 내용 + 조회수/댓글수 카드 */}
        <article className="flex flex-col gap-10 px-4 py-8 border-b border-gray-200">
          {/* 게시글 첨부 이미지가 있는 경우 렌더링 */}
          {boardData?.filePath && (
            <img
              src={`${getServerUrl()}${boardData?.filePath}`}
              alt="content"
              className="w-full h-auto"
            />
          )}

          {/* 게시글 텍스트 내용 */}
          <p className="text-gray-600">{boardData?.post_content}</p>

          {/* 조회수, 댓글 카드 */}
          <div className="flex flex-row justify-center items-center gap-4">
            <BoardCardView title="조회수" value={boardData?.hits} />
            <BoardCardView title="댓글" value={boardData?.comment_count} />
          </div>
        </article>

        {/* 댓글 입력 영역 */}
        <article className="flex flex-col gap-4 p-4">
          <Textarea
            placeholder={'댓글을 남겨주세요!'}
            textareaStyle={'border-gray-200 resize-none h-24'}
          />
          <Button buttonStyle={'rounded-full! w-[150px]! ml-auto'}>댓글 등록</Button>
        </article>

        {/* 댓글 목록 */}
        <article className="flex flex-col gap-4 p-4">
          {commentList.map((comment) => (
            <CommentItem key={comment.comment_id} {...comment} />
          ))}
        </article>
      </section>
    </>
  );
}

export default BoardViewPage;
