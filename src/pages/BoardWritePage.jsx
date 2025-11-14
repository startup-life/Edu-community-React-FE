import { useNavigate, useParams } from 'react-router-dom';
import Header from '../components/Header';
import HeaderBackButton from '../components/HeaderBackButton';
import HeaderButton from '../components/HeaderButton';
import Input from '../components/Input';
import Textarea from '../components/Textarea';
import { useEffect, useState } from 'react';
import Button from '../components/Button';
import { createPost, fileUpload, getBoardItem, updatePost } from '../api/board';
import { ROUTE_PATH } from '../routes/routePath';

// 제목/내용 글자 수 제한
const MAX_TITLE_LENGTH = 26;
const MAX_CONTENT_LENGTH = 1500;

/*
  게시글 작성/수정 페이지
  - 새 게시글 작성과 기존 게시글 수정이 한 컴포넌트에서 처리된다.
  - URL에 id 값이 있으면 수정 모드, 없으면 작성 모드이다.
*/
function BoardWritePage() {
  const params = useParams(); // URL의 /board-write/:id 안의 id 읽기
  const navigate = useNavigate();

  const id = params.id;
  const isEdit = id ? true : false; // id가 있으면 수정 모드

  // 사용자가 입력하는 내용들
  const [title, setTitle] = useState(''); // 제목
  const [content, setContent] = useState(''); // 본문 내용

  // 서버에 업로드될 이미지 경로
  const [image, setImage] = useState(null);

  // 수정 모드일 때 서버에서 받은 기존 이미지 경로
  const [serverImage, setServerImage] = useState(null);

  // 에러 메시지 상태값
  const [imageErrorText, setImageErrorText] = useState(null);
  const [titleErrorText, setTitleErrorText] = useState(null);
  const [contentErrorText, setContentErrorText] = useState(null);

  // 제출 버튼 비활성화 여부
  const [isBlocked, setIsBlocked] = useState(true);

  /*
    작성 또는 수정 요청을 보내는 함수
    - isEdit === true → updatePost 호출
    - isEdit === false → createPost 호출
  */
  const handleSubmit = async () => {
    let res;

    // 수정 모드일 때
    if (isEdit) {
      res = await updatePost(id, {
        postTitle: title,
        postContent: content,
        attachFilePath: image,
      });

      if (!res.ok) throw new Error(`게시글 수정에 실패했습니다.`);

      // 수정 완료 후 상세 페이지로 이동
      navigate(ROUTE_PATH.BOARD_VIEW.replace(':id', id));
    }
    // 작성 모드일 때
    else {
      res = await createPost({
        postTitle: title,
        postContent: content,
        attachFilePath: image,
      });

      if (!res.ok) throw new Error(`게시글 작성에 실패했습니다.`);

      // 새로 생성된 게시글 id 값 꺼내기
      const data = await res.json();

      // 작성 완료 후 상세 페이지로 이동
      navigate(ROUTE_PATH.BOARD_VIEW.replace(':id', data.data.insertId));
    }
  };

  /*
    수정 모드일 때 기존 게시글 정보 가져오기
    - 제목, 내용, 이미지 초기값 설정
  */
  useEffect(() => {
    if (!id) return; // id가 없으면 작성 모드 → 실행하지 않음

    getBoardItem(id)
      .then((res) => {
        if (!res.ok) throw new Error('게시글 정보를 불러오는데 실패했습니다.');
        return res.json();
      })
      .then((data) => {
        // 기존 게시글 내용을 입력 폼에 채운다.
        setTitle(data.data.post_title);
        setContent(data.data.post_content);
        setImage(data.data.filePath);
        setServerImage(data.data.filePath);
      });
  }, [id]);

  /*
    입력값 및 에러 상태를 검사해 버튼 활성화 여부 결정
    - 제목, 내용 둘 중 하나라도 비어있으면 버튼 비활성화
    - 에러가 있으면 비활성화
  */
  useEffect(() => {
    if (
      titleErrorText ||
      contentErrorText ||
      imageErrorText ||
      title.length === 0 ||
      content.length === 0
    ) {
      setIsBlocked(true);
    } else {
      setIsBlocked(false);
    }
  }, [titleErrorText, contentErrorText, imageErrorText, title, content]);

  /*
    파일 업로드를 처리하는 함수
    - 사용자가 파일을 선택하면 자동 호출된다.
    - FormData 객체에 파일을 담아 서버로 전송한다.
    - 서버에서 filePath를 응답하면 image 상태에 저장한다.
  */
  const handleProfileImageUpload = async (e) => {
    const file = e.target.files[0];

    if (!file) {
      setImageErrorText('*첨부 이미지를 선택해주세요.');
      return;
    }

    const formData = new FormData();
    formData.append('postFile', file);

    try {
      const response = await fileUpload(formData);

      if (!response.ok) throw new Error('서버 응답 오류');

      const responseData = await response.json();

      // 서버에서 받은 파일 경로 저장
      setImage(responseData.data.filePath);
      setImageErrorText(null);
    } catch (error) {
      console.error('업로드 중 오류 발생:', error);
      setImageErrorText('*첨부 이미지 업로드에 실패했습니다.');
    }
  };

  /*
    제목 입력 블러 이벤트
    - 값이 비어 있으면 에러 표시
    - 글자 수 초과하면 잘라내고 에러 표시
  */
  const handleTitleBlur = () => {
    const value = event.target.value;

    if (!value) {
      setTitleErrorText('*제목을 입력해주세요.');
    } else if (value.length > MAX_TITLE_LENGTH) {
      setTitleErrorText('*제목은 최대 26자까지 작성 가능합니다.');
      setTitle(value.substring(0, MAX_TITLE_LENGTH));
    } else {
      setTitle(value);
      setTitleErrorText(null);
    }
  };

  // 제목 입력 포커스 시 에러 제거
  const handleTitleFocus = () => {
    setTitleErrorText(null);
  };

  /*
    내용 입력 블러 이벤트
    - 비어 있으면 에러
    - 1500자 초과 시 잘라내기
  */
  const handleContentBlur = () => {
    const value = event.target.value;

    if (!value) {
      setContentErrorText('*내용을 입력해주세요.');
    } else if (value.length > MAX_CONTENT_LENGTH) {
      setContentErrorText('*내용은 최대 1500자까지 작성 가능합니다.');
      setContent(value.substring(0, MAX_CONTENT_LENGTH));
    } else {
      setContent(value);
      setContentErrorText(null);
    }
  };

  // 내용 입력 포커스 시 에러 제거
  const handleContentFocus = () => {
    setContentErrorText(null);
  };

  return (
    <>
      {/* 페이지 상단 헤더 */}
      <Header text="커뮤니티" leftButton={<HeaderBackButton />} rightButton={<HeaderButton />} />

      <section className="flex flex-col gap-10 px-4 py-10 items-center">
        {/* 페이지 제목: 작성 / 수정 */}
        <h1 className="text-2xl font-bold">{isEdit ? '게시글 수정' : '게시글 작성'}</h1>

        <article className="w-full flex flex-col gap-8">
          {/* 제목 입력 */}
          <Input
            label="제목*"
            placeholder="제목을 입력해 주세요 (최대 26자)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={handleTitleBlur}
            errorText={titleErrorText}
            onFocus={handleTitleFocus}
          />

          {/* 내용 입력 */}
          <Textarea
            textareaStyle="h-40 resize-none"
            label="내용*"
            placeholder="내용을 입력해 주세요."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onBlur={handleContentBlur}
            errorText={contentErrorText}
            onFocus={handleContentFocus}
          />

          {/* 첨부 파일 업로드 */}
          <Input
            label="첨부 이미지"
            type="file"
            inputStyle={'border-none'}
            onChange={handleProfileImageUpload}
            errorText={imageErrorText}
          />
        </article>

        {/* 기존 이미지가 있을 경우 표시 (수정 모드) */}
        {serverImage && (
          <article className="flex flex-col gap-1 w-full">
            <p className="text-sm text-gray-500">이미지</p>

            <div className="flex flex-row gap-4 items-center ">
              {/* 파일 이름만 표시 */}
              <p>{serverImage.split('/').pop()}</p>

              {/* 삭제 버튼 */}
              <button
                onClick={() => {
                  setImage(null);
                  setServerImage(null);
                }}
                className="text-sm text-red-400 cursor-pointer"
              >
                X
              </button>
            </div>
          </article>
        )}

        {/* 제출 버튼 */}
        <Button onClick={handleSubmit} disabled={isBlocked}>
          완료
        </Button>
      </section>
    </>
  );
}

export default BoardWritePage;
