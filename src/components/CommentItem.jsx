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
  - 댓글 작성자, 댓글 내용, 작성 날짜, 프로필 이미지, 삭제 버튼 등을 표시한다.

  props 설명:
    writerId        : 현재 로그인한 사용자 ID (본인 댓글인지 체크용)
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
  const [isEditing, setIsEditing] = useState(false);
  const [editedComment, setEditedComment] = useState(comment_content);
  /*
    created_at 문자열을 Date 객체로 변환
    - "2024-01-02 04:22:10" 같은 문자열을 날짜 객체로 변환한다.
  */
  const date = new Date(created_at);

  /*
    화면에 표시할 날짜 형태로 포맷팅
    YYYY-MM-DD hh:mm:ss
  */
  const formattedDate = `
    ${date.getFullYear()}-
    ${padTo2Digits(date.getMonth() + 1)}-
    ${padTo2Digits(date.getDate())}
    ${padTo2Digits(date.getHours())}:
    ${padTo2Digits(date.getMinutes())}:
    ${padTo2Digits(date.getSeconds())}
  `.replace(/\s+/g, ''); // 공백 제거

  const saveComment = async () => {
    const res = await updateComment(post_id, comment_id, { commentContent: editedComment });
    if (res.ok) {
      setIsEditing(false);
      navigate(0); // 새로고침하여 댓글 목록 갱신
    }
  };

  return (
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
          {/* 작성자 닉네임 */}
          <p className="font-bold">{nickname}</p>

          {/* 작성 시간 */}
          <p className="text-sm text-gray-500">{formattedDate}</p>

          {/*
            본인이 작성한 댓글인지 확인
            - writerId: 현재 로그인한 사용자 ID
            - user_id : 댓글 작성자 ID

            동일하면 수정/삭제 버튼을 보여준다.
          */}
          {Number(loggedInUserId ?? -1) === user_id && (
            <div className="flex flex-row gap-1 items-center ml-auto">
              {/* 수정 버튼 (아직 기능 없음) */}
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

        {/* 실제 댓글 내용 */}
        {isEditing ? (
          <div className="flex flex-col gap-2">
            <Textarea value={editedComment} onChange={(e) => setEditedComment(e.target.value)} />
            <div className="flex flex-row gap-2">
              <Button onClick={saveComment}>저장</Button>
              <Button onClick={() => setIsEditing(false)}>취소</Button>
            </div>
          </div>
        ) : (
          <p>{comment_content}</p>
        )}
      </div>
    </article>
  );
}

export default CommentItem;
