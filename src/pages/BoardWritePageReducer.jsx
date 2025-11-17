// 이 페이지는 게시글 작성/수정을 useReducer로 구현했다.
// - 작성/수정 모드를 한 컴포넌트에서 처리하며, 입력/검증/업로드/제출 상태 전환을 리듀서로 일원화한다.
// - 네트워크 호출은 컴포넌트에서 수행하고, 성공/실패만 액션으로 리듀서에 전달한다.
import { useEffect, useReducer } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Header from '../components/Header.jsx';
import HeaderBackButton from '../components/HeaderBackButton.jsx';
import HeaderButton from '../components/HeaderButton.jsx';
import Input from '../components/Input.jsx';
import Textarea from '../components/Textarea.jsx';
import Button from '../components/Button.jsx';
import { createPost, fileUpload, getBoardItem, updatePost } from '../api/board';
import { ROUTE_PATH } from '../routes/routePath';

const MAX_TITLE_LENGTH = 26;
const MAX_CONTENT_LENGTH = 1500;

// 리듀서에서 관리할 초기 상태
// - title, content, image: 입력값
// - serverImage: 수정 모드에서 서버에 존재하던 원본 이미지 경로
// - errors: 입력 검증 결과
// - uploading / submitting: 비동기 진행 상태
const initialState = {
  title: '',
  content: '',
  image: null,
  serverImage: null,
  errors: {
    title: null,
    content: null,
    image: null,
  },
  uploading: false,
  submitting: false,
};

// 게시글 작성/수정 리듀서
// - INIT_EDIT_DATA: 수정 모드 초기값 주입
// - CHANGE_FIELD: 특정 필드 값 업데이트 + 해당 필드 에러 제거
// - BLUR_VALIDATE: 포커스 아웃 시 필드별 규칙 검증 및 값 보정(최대 길이 자르기)
// - IMAGE_UPLOAD_(START|SUCCESS|FAIL): 파일 업로드 상태 및 결과
// - IMAGE_REMOVE: 첨부 이미지 제거
// - SUBMIT_(SUCCESS|FAIL): 제출 상태 및 결과
function reducer(state, action) {
  switch (action.type) {
    case 'INIT_EDIT_DATA': {
      const { title, content, filePath } = action.payload;
      return {
        ...state,
        title: title || '',
        content: content || '',
        image: filePath || null,
        serverImage: filePath || null,
      };
    }
    case 'CHANGE_FIELD': {
      const { name, value } = action;
      return { ...state, [name]: value, errors: { ...state.errors, [name]: null } };
    }
    case 'BLUR_VALIDATE': {
      const { name, value } = action;
      const errors = { ...state.errors };
      if (name === 'title') {
        if (!value) errors.title = '*제목을 입력해주세요.';
        else if (value.length > MAX_TITLE_LENGTH)
          errors.title = '*제목은 최대 26자까지 작성 가능합니다.';
        else errors.title = null;
        const nextValue =
          value.length > MAX_TITLE_LENGTH ? value.substring(0, MAX_TITLE_LENGTH) : value;
        return { ...state, title: nextValue, errors };
      }
      if (name === 'content') {
        if (!value) errors.content = '*내용을 입력해주세요.';
        else if (value.length > MAX_CONTENT_LENGTH)
          errors.content = '*내용은 최대 1500자까지 작성 가능합니다.';
        else errors.content = null;
        const nextValue =
          value.length > MAX_CONTENT_LENGTH ? value.substring(0, MAX_CONTENT_LENGTH) : value;
        return { ...state, content: nextValue, errors };
      }
      return state;
    }
    case 'IMAGE_UPLOAD_START':
      return { ...state, uploading: true, errors: { ...state.errors, image: null } };
    case 'IMAGE_UPLOAD_SUCCESS':
      return {
        ...state,
        uploading: false,
        image: action.filePath,
        errors: { ...state.errors, image: null },
      };
    case 'IMAGE_UPLOAD_FAIL':
      return { ...state, uploading: false, errors: { ...state.errors, image: action.error } };
    case 'IMAGE_REMOVE':
      return { ...state, image: null, serverImage: null };
    case 'SUBMIT':
      return { ...state, submitting: true };
    case 'SUBMIT_SUCCESS':
      return { ...state, submitting: false };
    case 'SUBMIT_FAIL':
      return { ...state, submitting: false };
    default:
      return state;
  }
}

export default function BoardWritePageReducer() {
  const params = useParams();
  const navigate = useNavigate();
  const id = params.id;
  const isEdit = !!id;

  // useReducer 훅으로 상태(state)와 dispatch(액션 발행기)를 가져온다.
  const [state, dispatch] = useReducer(reducer, initialState);

  // 수정 모드일 경우 서버 데이터로 초기화(부수효과)
  useEffect(() => {
    if (!id) return;
    getBoardItem(id)
      .then((res) => {
        if (!res.ok) throw new Error('게시글 정보를 불러오는데 실패했습니다.');
        return res.json();
      })
      .then((data) => {
        dispatch({
          type: 'INIT_EDIT_DATA',
          payload: {
            title: data.data.post_title,
            content: data.data.post_content,
            filePath: data.data.filePath,
          },
        });
      })
      .catch(() => {});
  }, [id]);

  // 버튼 비활성 조건을 파생값으로 계산
  const isBlocked =
    !!state.errors.title ||
    !!state.errors.content ||
    !!state.errors.image ||
    state.title.length === 0 ||
    state.content.length === 0 ||
    state.submitting;

  // 파일 업로드(부수효과)
  const handleProfileImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) {
      dispatch({ type: 'IMAGE_UPLOAD_FAIL', error: '*첨부 이미지를 선택해주세요.' });
      return;
    }
    const formData = new FormData();
    formData.append('postFile', file);
    try {
      dispatch({ type: 'IMAGE_UPLOAD_START' });
      const response = await fileUpload(formData);
      if (!response.ok) throw new Error('서버 응답 오류');
      const responseData = await response.json();
      dispatch({ type: 'IMAGE_UPLOAD_SUCCESS', filePath: responseData.data.filePath });
    } catch {
      dispatch({ type: 'IMAGE_UPLOAD_FAIL', error: '*첨부 이미지 업로드에 실패했습니다.' });
    }
  };

  // 작성/수정 제출(부수효과)
  const handleSubmit = async () => {
    if (isBlocked) return;
    dispatch({ type: 'SUBMIT' });
    try {
      if (isEdit) {
        const res = await updatePost(id, {
          postTitle: state.title,
          postContent: state.content,
          attachFilePath: state.image,
        });
        if (!res.ok) throw new Error('게시글 수정 실패');
        dispatch({ type: 'SUBMIT_SUCCESS' });
        navigate(ROUTE_PATH.BOARD_VIEW.replace(':id', id));
      } else {
        const res = await createPost({
          postTitle: state.title,
          postContent: state.content,
          attachFilePath: state.image,
        });
        if (!res.ok) throw new Error('게시글 작성 실패');
        const data = await res.json();
        dispatch({ type: 'SUBMIT_SUCCESS' });
        navigate(ROUTE_PATH.BOARD_VIEW.replace(':id', data.data.insertId));
      }
    } catch {
      dispatch({ type: 'SUBMIT_FAIL' });
    }
  };

  return (
    <>
      <Header text="커뮤니티" leftButton={<HeaderBackButton />} rightButton={<HeaderButton />} />
      <section className="flex flex-col gap-10 px-4 py-10 items-center">
        <h1 className="text-2xl font-bold">{isEdit ? '게시글 수정' : '게시글 작성'}</h1>
        <article className="w-full flex flex-col gap-8">
          <Input
            label="제목*"
            placeholder="제목을 입력해 주세요 (최대 26자)"
            value={state.title}
            onChange={(e) =>
              dispatch({ type: 'CHANGE_FIELD', name: 'title', value: e.target.value })
            }
            onBlur={(e) =>
              dispatch({ type: 'BLUR_VALIDATE', name: 'title', value: e.target.value })
            }
            errorText={state.errors.title}
            onFocus={() => {}}
          />
          <Textarea
            textareaStyle="h-40 resize-none"
            label="내용*"
            placeholder="내용을 입력해 주세요."
            value={state.content}
            onChange={(e) =>
              dispatch({ type: 'CHANGE_FIELD', name: 'content', value: e.target.value })
            }
            onBlur={(e) =>
              dispatch({ type: 'BLUR_VALIDATE', name: 'content', value: e.target.value })
            }
            errorText={state.errors.content}
            onFocus={() => {}}
          />
          <Input
            label="첨부 이미지"
            type="file"
            inputStyle={'border-none'}
            onChange={handleProfileImageUpload}
            errorText={state.errors.image}
          />
        </article>

        {state.serverImage && (
          <article className="flex flex-col gap-1 w-full">
            <p className="text-sm text-gray-500">이미지</p>
            <div className="flex flex-row gap-4 items-center ">
              <p>{state.serverImage.split('/').pop()}</p>
              <button
                onClick={() => dispatch({ type: 'IMAGE_REMOVE' })}
                className="text-sm text-red-400 cursor-pointer"
              >
                X
              </button>
            </div>
          </article>
        )}

        <Button onClick={handleSubmit} disabled={isBlocked}>
          {state.submitting ? '완료 중...' : '완료'}
        </Button>
      </section>
    </>
  );
}
