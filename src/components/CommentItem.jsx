import { getServerUrl } from '../utils/api';
import { padTo2Digits } from '../utils/utils';

// 프로필 이미지가 없을 때 보여줄 기본 이미지 경로
const DEFAULT_PROFILE_IMAGE = '/image/profile/default.jpg';

/*
  CommentItem 컴포넌트
  - 댓글 하나를 화면에 표시하는 작은 UI 컴포넌트
  - 댓글 내용, 작성자, 날짜, 프로필 이미지 등을 보여준다.

  Props 설명:
    comment_content: 댓글 내용
    comment_id: 댓글 고유 ID
    created_at: 댓글 작성 시간
    deleted_at: 삭제된 시간(삭제 처리용, 지금은 사용하지 않음)
    file_id: 첨부파일 ID(댓글에 파일이 있을 경우 사용, 지금은 사용하지 않음)
    nickname: 댓글 작성자 닉네임
    post_id: 댓글이 속한 게시글 ID
    profileImage: 작성자의 프로필 이미지 경로
    updated_at: 수정된 시간(지금은 사용하지 않음)
    user_id: 댓글 작성자 ID
*/
function CommentItem({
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
  /*
    날짜 포맷 변환 작업
    - created_at은 문자열이므로 Date 객체로 변환해야 한다.
    - padTo2Digits: 숫자를 항상 두 자리로 맞추는 유틸 함수
      예: 3 → "03", 12 → "12"
  */
  const date = new Date(created_at);

  // YYYY-MM-DD hh:mm:ss 형태로 만들기
  const formattedDate = `
    ${date.getFullYear()}-
    ${padTo2Digits(date.getMonth() + 1)}-
    ${padTo2Digits(date.getDate())}
    ${padTo2Digits(date.getHours())}:
    ${padTo2Digits(date.getMinutes())}:
    ${padTo2Digits(date.getSeconds())}
  `.replace(/\s+/g, ''); // 줄바꿈/공백 제거

  return (
    // 댓글 전체 영역
    <article className="flex flex-row gap-4 py-2">
      {/* 프로필 이미지 
          - profileImage가 존재하면 서버 주소 + 경로 조합
          - 없으면 기본 이미지 표시
      */}
      <img
        src={profileImage ? `${getServerUrl()}${profileImage}` : DEFAULT_PROFILE_IMAGE}
        alt="profile"
        className="w-8 h-8 rounded-full object-cover"
      />

      {/* 댓글 본문 영역 */}
      <div className="flex flex-col gap-2">
        {/* 작성자 + 날짜 */}
        <div className="flex flex-row gap-2 items-center">
          {/* 댓글 작성자 이름 */}
          <p className="font-bold">{nickname}</p>

          {/* 댓글 작성 시간 */}
          <p className="text-sm text-gray-500">{formattedDate}</p>
        </div>

        {/* 댓글 텍스트 내용 */}
        <p>{comment_content}</p>
      </div>
    </article>
  );
}

export default CommentItem;
