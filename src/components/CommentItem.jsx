import { useNavigate } from 'react-router-dom';
import { deleteComment, updateComment } from '../api/board';
import { getServerUrl } from '../utils/api';
import { padTo2Digits } from '../utils/utils';
import Button from './Button';
import { useState } from 'react';
import Textarea from './Textarea';

// 프로필 이미지가 없을 때 보여줄 기본 이미지 경로
const DEFAULT_PROFILE_IMAGE = '/image/profile/default.jpg';

/*
  CommentItem 컴포넌트
  - 댓글 하나의 UI를 표현하는 컴포넌트.
  - 댓글 작성자, 댓글 내용, 작성 날짜, 프로필 이미지, 수정/삭제 버튼 등을 표시한다.
  - 자신의 댓글일 경우에만 "수정 / 삭제" 버튼이 보이도록 처리되어 있다.

  props 설명:
    loggedInUserId  : 현재 로그인한 사용자 ID (본인 댓글인지 체크용)
    comment_content : 댓글 내용
    comment_id      : 댓글 고유 ID
    created_at      : 댓글 생성 시각
    deleted_at      : 댓글 삭제 시각 (지금은 사용하지 않음)
    file_id         : 댓글 첨부파일 ID (지금은 사용하지 않음)
    nickname        : 댓글 작성자의 닉네임
    post_id         : 댓글이 속한 게시글 ID
    profileImage    : 댓글 작성자의 프로필 이미지 경로
    updated_at      : 댓글 수정 시각 (지금은 사용하지 않음)
    user_id         : 댓글 작성자 ID (본인 댓글 여부 판단에 사용)
*/
function CommentItem({
  loggedInUserId,
  comment_content,
  comment_id,
  created_at,
  deleted_at,
  file_id,
  nickname,
  post_id,
  profileImage,
  updated_at,
  user_id,
}) {
  const navigate = useNavigate();

  // 수정 모드 여부 상태
  // false: 일반 보기 모드 / true: 수정 중 모드
  const [isEditing, setIsEditing] = useState(false);

  // 수정 중인 댓글 내용 상태
  // 초기값은 기존 댓글 내용(comment_content)
  const [editedComment, setEditedComment] = useState(comment_content);

  /*
    created_at 문자열을 Date 객체로 변환
    - 예: "2024-01-02 04:22:10" 같은 문자열을 날짜 객체로 변환한다.
  */
  const date = new Date(created_at);

  /*
    화면에 표시할 날짜 형태로 포맷팅
    YYYY-MM-DD hh:mm:ss 형식으로 만든다.
    padTo2Digits: 숫자를 항상 두 자리로 맞추는 유틸 함수
      예: 3 → "03", 12 → "12"
  */
  const formattedDate = `
    ${date.getFullYear()}-
    ${padTo2Digits(date.getMonth() + 1)}-
    ${padTo2Digits(date.getDate())}
    ${padTo2Digits(date.getHours())}:
    ${padTo2Digits(date.getMinutes())}:
    ${padTo2Digits(date.getSeconds())}
  `.replace(/\s+/g, ''); // 공백 제거

  /*
    saveComment 함수
    - 수정 모드에서 "저장" 버튼을 눌렀을 때 실행된다.
    - updateComment API를 호출해서 서버에 수정된 내용 전달
    - 성공(res.ok) 시 수정 모드를 종료하고 새로고침해서 최신 데이터를 반영한다.
  */
  const saveComment = async () => {
    const res = await updateComment(post_id, comment_id, {
      commentContent: editedComment,
    });

    if (res.ok) {
      setIsEditing(false); // 수정 모드 종료
      navigate(0); // 페이지 새로고침하여 댓글 목록 갱신
    }
  };

  return (
    // 댓글 전체 영역
    <article className="flex flex-row gap-4 py-2">
      {/* 
        프로필 이미지 표시
        - profileImage가 있으면 서버 주소 + 파일 경로 조합
        - 없으면 기본 이미지 사용
      */}
      <img
        src={profileImage ? `${getServerUrl()}${profileImage}` : DEFAULT_PROFILE_IMAGE}
        alt="profile"
        className="w-8 h-8 rounded-full object-cover"
      />

      {/* 댓글 본문 + 작성자 정보 */}
      <div className="flex flex-col gap-2 w-full">
        <div className="flex flex-row gap-2 items-center">
          {/* 댓글 작성자 닉네임 */}
          <p className="font-bold">{nickname}</p>

          {/* 댓글 작성 시간 */}
          <p className="text-sm text-gray-500">{formattedDate}</p>

          {/*
            본인이 작성한 댓글인지 확인
            - loggedInUserId: 현재 로그인한 사용자 ID
            - user_id       : 댓글 작성자 ID

            Number(loggedInUserId ?? -1)
            - loggedInUserId가 null/undefined일 수 있으므로, 없을 경우 -1로 처리
            - 그 뒤 Number()로 감싸서 숫자로 비교
          */}
          {Number(loggedInUserId ?? -1) === user_id && (
            <div className="flex flex-row gap-1 items-center ml-auto">
              {/* 
                수정 버튼
                - 클릭 시 isEditing을 true로 변경하여
                  아래에서 댓글 내용을 Textarea로 보여주고 수정할 수 있게 한다.
              */}
              <Button
                buttonStyle={
                  'w-fit! bg-white text-gray-600! border! border-gray-600! h-7 py-1! rounded-md!'
                }
                onClick={() => setIsEditing(true)}
              >
                수정
              </Button>

              {/* 
                삭제 버튼
                동작 과정:
                1) window.confirm으로 사용자에게 삭제 여부 확인
                2) 서버에 deleteComment(post_id, comment_id) 요청
                3) res.ok라면 navigate(0)으로 페이지 새로고침 (UI 업데이트)
              */}
              <Button
                onClick={() => {
                  const confirmDelete = window.confirm('정말 삭제하시겠습니까?');
                  if (!confirmDelete) return;

                  deleteComment(post_id, comment_id).then((res) => {
                    if (res.ok) {
                      navigate(0); // 새로고침하여 댓글 목록 갱신
                    }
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

        {/* 
          댓글 본문 영역
          - isEditing이 true이면 수정 모드 UI(Textarea + 버튼들)를 보여주고
          - false이면 기존 댓글 내용을 단순 텍스트로 보여준다.
        */}
        {isEditing ? (
          <div className="flex flex-col gap-2">
            {/* 댓글 내용을 수정할 수 있는 Textarea */}
            <Textarea value={editedComment} onChange={(e) => setEditedComment(e.target.value)} />

            {/* 수정 중일 때의 "저장 / 취소" 버튼 그룹 */}
            <div className="flex flex-row gap-2">
              <Button onClick={saveComment}>저장</Button>
              <Button onClick={() => setIsEditing(false)}>취소</Button>
            </div>
          </div>
        ) : (
          // 일반 보기 모드: 텍스트만 표시
          <p>{comment_content}</p>
        )}
      </div>
    </article>
  );
}

export default CommentItem;
