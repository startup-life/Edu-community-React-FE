import { useEffect, useState } from 'react';
import Header from '../components/Header';
import HeaderBackButton from '../components/HeaderBackButton';
import HeaderButton from '../components/HeaderButton';
import { authCheck } from '../utils/api';
import Input from '../components/Input';
import Button from '../components/Button';
import { validPassword } from '../utils/validation';
import { changePassword } from '../api/signup';
import { useNavigate } from 'react-router-dom';

/*
  PasswordModify 페이지
  - 로그인한 사용자가 자신의 비밀번호를 변경할 수 있는 페이지이다.
  - 비밀번호 형식 검증, 비밀번호 일치 여부 검증을 수행하고
    모든 조건이 충족되었을 때만 '수정하기' 버튼이 활성화된다.
*/
function PasswordModify() {
  const navigate = useNavigate();

  // 사용자 정보(특히 userId)를 저장하기 위한 상태
  const [data, setData] = useState(null);

  // 입력된 비밀번호
  const [password, setPassword] = useState('');
  // 비밀번호 확인 입력값
  const [confirmPassword, setConfirmPassword] = useState('');

  // 각 입력창에 대한 오류 메시지
  const [passwordErrorText, setPasswordErrorText] = useState(null);
  const [confirmPasswordErrorText, setConfirmPasswordErrorText] = useState(null);

  // '수정하기' 버튼 활성/비활성 여부
  const [isDisabled, setIsDisabled] = useState(true);

  /*
    페이지 로드 시(컴포넌트 첫 렌더링) 실행되는 useEffect
    - 현재 로그인된 사용자 정보를 가져온다(authCheck)
    - userId를 얻어야 비밀번호 변경 API 호출이 가능하기 때문이다.
  */
  useEffect(() => {
    authCheck()
      .then((res) => res.json())
      .then((data) => {
        setData(data.data); // 로그인한 사용자 정보 저장
      });
  }, []);

  /*
    비밀번호 입력창 포커스가 빠져나갔을 때 실행되는 함수 (유효성 검사)
    - 길이 조건
    - 영어 대소문자, 숫자, 특수문자 포함 여부
  */
  const handlePasswordBlur = () => {
    const value = password.trim();

    if (value === '' || value == null) {
      setPasswordErrorText('*비밀번호를 입력해주세요.');
    } else if (!validPassword(value)) {
      // validPassword: 8~20자, 대문자/소문자/숫자/특수문자 각각 1개 포함 검증 함수
      setPasswordErrorText(
        '*비밀번호는 8자 이상, 20자 이하이며, 대문자, 소문자, 숫자, 특수문자를 각각 최소 1개 포함해야 합니다.'
      );
    } else {
      setPasswordErrorText(null);
    }
  };

  /*
    비밀번호 확인 입력창 포커스 해제 시 실행
    - 비밀번호와 동일한지 비교
  */
  const handleConfirmPasswordBlur = () => {
    const value = confirmPassword.trim();

    if (value === '' || value == null) {
      setConfirmPasswordErrorText('*비밀번호를 입력해주세요.');
    } else if (value !== password) {
      setConfirmPasswordErrorText('*비밀번호가 다릅니다.');
    } else {
      setConfirmPasswordErrorText(null);
    }
  };

  /*
    비밀번호/비밀번호 확인 입력값 또는 오류 메시지가 바뀔 때마다 실행
    - 두 입력값이 모두 조건을 만족할 때만 버튼 활성화
  */
  useEffect(() => {
    if (
      passwordErrorText || // 비밀번호 오류 있음
      confirmPasswordErrorText || // 비밀번호 확인 오류 있음
      password === '' || // 비밀번호 미입력
      confirmPassword === '' // 비밀번호 확인 미입력
    ) {
      setIsDisabled(true); // 버튼 비활성화
    } else {
      setIsDisabled(false); // 버튼 활성화
    }
  }, [password, confirmPassword, passwordErrorText, confirmPasswordErrorText]);

  /*
    '수정하기' 버튼 클릭 시 실행되는 함수
    1) changePassword API 호출
    2) 성공 응답이면 alert 출력 후 이전 페이지로 이동
  */
  const handleModify = async () => {
    const response = await changePassword(data.userId, password);

    if (response.ok) {
      alert('비밀번호가 수정되었습니다.');
      navigate(-1); // 이전 페이지로 이동
    } else {
      alert('비밀번호 수정에 실패했습니다.');
    }
  };

  return (
    <>
      {/* 상단 헤더 */}
      <Header
        text="커뮤니티"
        leftButton={<HeaderBackButton />}
        rightButton={<HeaderButton imagePath={data?.profileImagePath} />}
      />

      {/* 페이지 본문 */}
      <section className="flex flex-col py-8 items-center gap-10 w-full px-4">
        <h2 className="text-2xl font-bold">비밀번호 수정</h2>

        {/* 입력창 영역 */}
        <article className="flex flex-col gap-12 w-full">
          {/* 비밀번호 입력 */}
          <Input
            label="비밀번호"
            placeholder="비밀번호를 입력하세요"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onBlur={handlePasswordBlur}
            errorText={passwordErrorText}
          />

          {/* 비밀번호 확인 */}
          <Input
            label="비밀번호 확인"
            placeholder="비밀번호를 한번 더 입력하세요"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            onBlur={handleConfirmPasswordBlur}
            errorText={confirmPasswordErrorText}
          />
        </article>

        {/* 버튼 영역 */}
        <article className="flex flex-col gap-6 w-full">
          <Button onClick={handleModify} disabled={isDisabled}>
            수정하기
          </Button>
        </article>
      </section>
    </>
  );
}

export default PasswordModify;
