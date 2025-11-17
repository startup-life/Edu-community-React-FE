// 이 페이지는 회원가입 화면을 Custom Hook(useForm)으로 구현한다.
// - 동기/비동기 검증을 훅에 위임하여 UI는 입력/표시에만 집중한다.
// - 각 입력 필드와 검증/제출 흐름이 한눈에 보이도록 구성했다.
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header.jsx';
import HeaderBackButton from '../components/HeaderBackButton.jsx';
import Input from '../components/Input.jsx';
import Button from '../components/Button.jsx';
import { ROUTE_PATH } from '../routes/routePath';
import { validEmail, validNickname, validPassword } from '../utils/validation';
import { checkEmail, checkNickname, fileUpload, userSignup } from '../api/signup';
import useForm from '../hooks/useForm.js';
import useDialog from '../hooks/useDialog.js'; // 전역 다이얼로그(alert/confirm) 훅

const MAX_PASSWORD_LENGTH = 20;
const HTTP_CREATED = 201;

export default function SignupPageReducer() {
  const navigate = useNavigate();
  // 파일 업로드 진행 상태(폼 제출과 별도)
  const [uploading, setUploading] = useState(false);
  const dialog = useDialog(); // 전역 다이얼로그 사용

  // 동기 검증자
  // - 각 필드에 대해 "바로 검사 가능한 규칙"을 정의한다.
  // - 값이 비어있거나 형식이 맞지 않는 경우 에러 메시지를 문자열로 반환,
  //   문제가 없으면 null을 반환한다.
  const validators = {
    email: (value) => {
      const v = (value ?? '').trim();
      if (v === '') return '*이메일을 입력해주세요.';
      if (!validEmail(v))
        return '*올바른 이메일 주소 형식을 입력해주세요. (예: example@example.com)';
      return null;
    },
    password: (value) => {
      const v = (value ?? '').trim();
      if (v === '') return '*비밀번호를 입력해주세요.';
      if (!validPassword(v))
        return '*비밀번호는 8자 이상, 20자 이하이며, 대문자, 소문자, 숫자, 특수문자를 각각 최소 1개 포함해야 합니다.';
      if (v.length > MAX_PASSWORD_LENGTH) return '*비밀번호는 최대 20자까지 작성 가능합니다.';
      return null;
    },
    confirmPassword: (value, values) => {
      const v = (value ?? '').trim();
      if (v === '') return '*비밀번호 한번 더 입력해주세요.';
      if (v !== (values.password ?? '')) return '*비밀번호가 다릅니다.';
      return null;
    },
    nickname: (value) => {
      const v = (value ?? '').trim();
      if (v === '') return '*닉네임을 입력해주세요.';
      if (v.includes(' ')) return '*띄어쓰기를 없애주세요.';
      if (v.length > 10) return '*닉네임은 최대 10자까지 작성 가능합니다.';
      if (!validNickname(v)) return '*닉네임에 특수 문자는 사용할 수 없습니다.';
      return null;
    },
  };

  // 비동기 검증자
  // - 서버에 중복 여부를 물어봐야 하는 검증처럼 "시간이 걸리는 검사"를 정의한다.
  // - 형식 검증을 통과하지 못하면 서버를 호출하지 않는다(트래픽 절약).
  const asyncValidators = {
    email: async (value) => {
      const v = (value ?? '').trim();
      if (v === '' || !validEmail(v)) return null; // 형식 통과 전엔 서버 호출 안 함
      const res = await checkEmail(v);
      return res.status === 200 ? null : '*중복된 이메일 입니다.';
    },
    nickname: async (value) => {
      const v = (value ?? '').trim();
      if (v === '' || v.includes(' ') || v.length > 10 || !validNickname(v)) return null;
      const res = await checkNickname(v);
      return res.status === 200 ? null : '*중복된 닉네임 입니다.';
    },
  };

  // 폼 훅
  // - initialValues: 초기 입력값
  // - validators / asyncValidators: 필드별 동기/비동기 검증 규칙
  // - validateOnBlur: 각 필드 blur 시 자동 검증
  // - validateOnChange: 입력이 바뀔 때마다 자동 검증(현재 false)
  // - onSubmit: 전체 검증 통과 후 실행되는 최종 제출 함수
  const form = useForm({
    initialValues: {
      email: '',
      password: '',
      confirmPassword: '',
      nickname: '',
      profileImage: null,
    },
    validators,
    asyncValidators,
    validateOnBlur: true,
    validateOnChange: false,
    onSubmit: async (values) => {
      const response = await userSignup({
        email: values.email,
        password: values.password,
        nickname: values.nickname,
        profileImagePath: values.profileImage,
      });
      if (response.status === HTTP_CREATED) {
        navigate(ROUTE_PATH.LOGIN);
      } else {
        await dialog.alert({
          title: '회원가입 실패',
          message: '회원가입에 실패 했습니다. 잠시 후 다시 시도해주세요.',
        });
      }
    },
  });

  // 버튼 비활성 조건을 파생값으로 계산
  // - 필수 입력이 비어있거나, 에러가 존재하거나, 제출/업로드 중이면 비활성화한다.
  const hasErrors = Object.values(form.errors).some((v) => !!v);
  const missingRequired =
    (form.values.email ?? '').trim() === '' ||
    (form.values.password ?? '').trim() === '' ||
    (form.values.confirmPassword ?? '').trim() === '' ||
    (form.values.nickname ?? '').trim() === '';
  const isDisabled = hasErrors || missingRequired || form.submitting || uploading;

  // 파일 업로드(부수효과)
  // - 성공 시 form.setValue로 경로 반영
  // - 실패 시 해당 필드 에러(form.setFieldError)로 사용자에게 알려준다.
  const handleProfileImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) {
      form.setFieldError('profileImage', '*프로필사진을 선택해주세요.');
      return;
    }
    const formData = new FormData();
    formData.append('profileImage', file);
    try {
      setUploading(true);
      const response = await fileUpload(formData);
      if (!response.ok) throw new Error('서버 응답 오류');
      const responseData = await response.json();
      form.setValue('profileImage', responseData.data.filePath);
      form.setFieldError('profileImage', null);
    } catch {
      form.setFieldError('profileImage', '*프로필사진 업로드에 실패했습니다.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <>
      <Header text="커뮤니티" leftButton={<HeaderBackButton targetPath={ROUTE_PATH.LOGIN} />} />
      <div className="min-w-72 max-w-sm mx-auto flex flex-col gap-16 py-4 w-full">
        <h1 className="text-3xl font-bold text-center">회원가입</h1>
        <section className="flex flex-col gap-18 px-2">
          <article className="flex flex-col gap-8">
            <Input
              label="이메일"
              type="email"
              placeholder="이메일을 입력하세요"
              {...form.bind('email')} // bind: value/onChange/onBlur/name을 한 번에 연결
              onFocus={() => form.clearError('email')}
              errorText={form.errors.email}
            />
            <Input
              label="비밀번호"
              type="password"
              placeholder="비밀번호를 입력하세요"
              {...form.bind('password')} // bind로 제어 컴포넌트 연결
              onFocus={() => form.clearError('password')}
              errorText={form.errors.password}
            />
            <Input
              label="비밀번호 확인"
              type="password"
              placeholder="비밀번호를 한번 더 입력하세요"
              {...form.bind('confirmPassword')} // bind로 제어 컴포넌트 연결
              onFocus={() => form.clearError('confirmPassword')}
              errorText={form.errors.confirmPassword}
            />
            <Input
              label="닉네임"
              type="text"
              placeholder="닉네임을 입력해 주세요"
              {...form.bind('nickname')} // bind로 제어 컴포넌트 연결
              onFocus={() => form.clearError('nickname')}
              errorText={form.errors.nickname}
            />
            <Input
              label="프로필사진"
              type="file"
              inputStyle={'border-none'}
              placeholder=""
              onChange={handleProfileImageUpload}
              onBlur={() => {}}
              onFocus={() => {}}
              errorText={form.errors.profileImage}
            />
          </article>
          <article>
            {/* handleSubmit(): 내부에서 전체 검증 → onSubmit 실행 흐름을 담당 */}
            <Button disabled={isDisabled} onClick={form.handleSubmit()}>
              <p>{form.submitting ? '가입 중...' : '회원가입'}</p>
            </Button>
            <Button buttonStyle="bg-white" onClick={() => navigate(ROUTE_PATH.LOGIN)}>
              <p className="text-black font-normal">로그인 하러가기</p>
            </Button>
          </article>
        </section>
      </div>
    </>
  );
}
