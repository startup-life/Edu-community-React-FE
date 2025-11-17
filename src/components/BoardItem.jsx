import React, { useMemo } from 'react';
import { padTo2Digits } from '../utils/utils';
import { getServerUrl } from '../utils/api';
import { Link, useNavigate } from 'react-router-dom';

// 게시글 하나를 화면에 보여주는 컴포넌트
// - props 형태로 데이터를 받는다.
// - post_title: 게시글 제목
// - nickname: 작성자 닉네임
// - created_at: 생성된 날짜/시간
// - like: 좋아요 수
// - comment_count: 댓글 수
// - hits: 조회수
// - profileImagePath: 작성자 프로필 이미지 경로
function BoardItem({
  post_id,
  post_title,
  nickname,
  created_at,
  like,
  comment_count,
  hits,
  profileImagePath,
}) {
  // created_at 값이 바뀔 때만 날짜 문자열을 다시 만든다.
  const formattedDate = useMemo(() => {
    const dateObj = new Date(created_at);
    return `
        ${dateObj.getFullYear()}-
        ${padTo2Digits(dateObj.getMonth() + 1)}-
        ${padTo2Digits(dateObj.getDate())} 
        ${padTo2Digits(dateObj.getHours())}:
        ${padTo2Digits(dateObj.getMinutes())}:
        ${padTo2Digits(dateObj.getSeconds())}
    `.replace(/\s+/g, '');
  }, [created_at]);

  /*
    프로필 이미지 처리
    profileImagePath가 null이면 기본 프로필 이미지로 대체한다.
    null이 아니라면 서버 주소(getServerUrl)와 조합하여 실제 이미지 주소를 만든다.
  */
  const DEFAULT_PROFILE_IMAGE = '/image/profile/default.jpg';
  const imgPath = useMemo(
    () =>
      profileImagePath === null ? DEFAULT_PROFILE_IMAGE : `${getServerUrl()}${profileImagePath}`,
    [profileImagePath]
  );

  /* 
    필수 데이터가 하나라도 없으면 컴포넌트를 보여주지 않는다.
    (null 또는 undefined인 경우 렌더링하면 화면이 깨질 수 있기 때문)
  */
  if (
    nickname === null ||
    created_at === null ||
    hits === null ||
    comment_count === null ||
    like === null
  ) {
    return null;
  }

  return (
    <Link to={`/board/${post_id}`}>
      <div className="w-full p-4 border-b border-gray-200 bg-white hover:bg-gray-50 cursor-pointer">
        {/* 게시글 제목 */}
        <h2 className="text-lg font-semibold text-gray-800 mb-3">{post_title}</h2>

        {/* 좋아요 / 댓글 / 조회수 / 날짜가 표시되는 영역 */}
        <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
          {/* 좋아요 표시 */}
          <h3 className="flex items-center gap-1">
            좋아요 <b className="font-semibold text-gray-800">{like}</b>
          </h3>

          {/* 댓글 수 표시 */}
          <h3 className="flex items-center gap-1">
            댓글 <b className="font-semibold text-gray-800">{comment_count}</b>
          </h3>

          {/* 조회수 표시 */}
          <h3 className="flex items-center gap-1">
            조회수 <b className="font-semibold text-gray-800">{hits}</b>
          </h3>

          {/* 날짜는 오른쪽 끝으로 배치 (ml-auto 사용) */}
          <p className="ml-auto text-gray-500">{formattedDate}</p>
        </div>

        {/* 작성자 정보 (프로필 이미지 + 닉네임) */}
        <div className="flex items-center gap-2">
          {/* 프로필 이미지 */}
          <picture className="w-8 h-8 rounded-full overflow-hidden">
            <img src={imgPath} alt="profile" className="w-full h-full object-cover" />
          </picture>

          {/* 작성자 닉네임 */}
          <h2 className="text-sm font-medium text-gray-700">{nickname}</h2>
        </div>
      </div>
    </Link>
  );
}

export default React.memo(BoardItem);
