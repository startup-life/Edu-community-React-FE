import { useEffect, useRef, useState } from 'react';
import Header from '../components/Header.jsx';
import HeaderBackButton from '../components/HeaderBackButton.jsx';
import HeaderButton from '../components/HeaderButton.jsx';
import { authCheck, getServerUrl } from '../utils/api';
import Input from '../components/Input.jsx';
import Button from '../components/Button.jsx';
import { userDelete, userModify } from '../api/signup';
import { useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth.js'; // 전역 회원정보(Context) 접근 훅
import useDialog from '../hooks/useDialog.js'; // 전역 다이얼로그(alert/confirm) 훅

const DEFAULT_PROFILE_IMAGE = '/image/profile/default.jpg';

function UserModify() {
  const navigate = useNavigate();
  const auth = useAuth(); // 수정 성공 후 전역 사용자 정보 동기화에 사용
  const dialog = useDialog(); // 전역 다이얼로그 사용
  const [data, setData] = useState(null);
  const [email, setEmail] = useState('');
  const [nickname, setNickname] = useState('');
  const [profileImage, setProfileImage] = useState(null);
  const [isDisabled, setIsDisabled] = useState(true);
  const profileImageInputRef = useRef(null);

  useEffect(() => {
    authCheck()
      .then((res) => res.json())
      .then((data) => {
        setData(data.data);
        setEmail(data.data.email);
        setNickname(data.data.nickname);
        setProfileImage(data.data.profileImagePath);
      });
  }, []);

  const handleModify = async () => {
    if (!data) return;
    const response = await userModify(data.userId, {
      nickname,
      profileImagePath: profileImage,
    });
    if (response.ok) {
      await dialog.alert({ title: '알림', message: '회원정보가 수정되었습니다.' });
      // 컨텍스트의 사용자 정보 최신화
      // - 수정된 닉네임/프로필이 헤더 등 전역에서 즉시 반영되도록 갱신
      await auth.refreshUser();
      navigate(0);
    } else {
      await dialog.alert({ title: '알림', message: '회원정보 수정에 실패했습니다.' });
    }
  };

  const handleDelete = async () => {
    if (!data) return;
    const ok = await dialog.confirm({
      title: '탈퇴 확인',
      message: '정말 회원탈퇴하시겠습니까?',
      okText: '탈퇴',
      cancelText: '취소',
    });
    if (!ok) return;
    const response = await userDelete(data.userId);
    if (response.ok) {
      await dialog.alert({ title: '알림', message: '회원탈퇴가 완료되었습니다.' });
    } else {
      await dialog.alert({ title: '알림', message: '회원탈퇴에 실패했습니다.' });
    }
  };

  const handleProfileImgChange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('profileImage', file);

    // 파일 업로드를 위한 POST 요청 실행
    try {
      const response = await fetch(`${getServerUrl()}/users/upload/profile-image`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('서버 응답 오류');

      const result = await response.json(); // 응답을 JSON으로 변환
      setProfileImage(result.data.filePath);
    } catch (error) {
      console.error('업로드 중 오류 발생:', error);
    }
  };

  useEffect(() => {
    if (!data) return;
    if (nickname === data.nickname && profileImage === data.profileImagePath) {
      setIsDisabled(true);
    } else if (nickname === '') {
      setIsDisabled(true);
    } else {
      setIsDisabled(false);
    }
  }, [nickname, data, profileImage]);

  return (
    <>
      <Header
        text="커뮤니티"
        leftButton={<HeaderBackButton />}
        rightButton={<HeaderButton profileImagePath={data?.profileImagePath} />}
      />
      <section className="flex flex-col py-8 items-center gap-10 w-full px-4">
        <h2 className="text-2xl font-bold">회원정보 수정</h2>
        <article className="flex flex-col gap-6 w-full items-center">
          <div className="relative w-24 h-24 rounded-full">
            <img
              src={profileImage ? `${getServerUrl()}${profileImage}` : DEFAULT_PROFILE_IMAGE}
              alt="profile"
              className="w-full h-full object-cover rounded-full"
            />
            <div className="absolute w-full h-full bg-black/50 rounded-full top-0 left-0" />
            <button
              onClick={() => profileImageInputRef.current.click()}
              className="absolute left-1/2 bottom-1/2 transform -translate-x-1/2 translate-y-1/2  h-7 bg-black/50 border border-white rounded-full  w-[50px] cursor-pointer"
            >
              <p className="text-sm text-white text-center w-full">변경</p>
            </button>
            <input
              ref={profileImageInputRef}
              type="file"
              onChange={handleProfileImgChange}
              className="hidden"
            />
          </div>
          <div className="flex flex-col gap-1 w-full">
            <p className="text-sm font-bold text-black">이메일</p>
            <p>{email}</p>
          </div>
          <div className="w-full">
            <Input label="닉네임*" value={nickname} onChange={(e) => setNickname(e.target.value)} />
          </div>
        </article>
        <article className="flex flex-col w-full">
          <Button disabled={isDisabled} onClick={handleModify}>
            <p className="text-white font-normal">수정하기</p>
          </Button>
          <Button buttonStyle="bg-white" onClick={handleDelete}>
            <p className="text-black font-normal">회원탈퇴</p>
          </Button>
        </article>
      </section>
    </>
  );
}

export default UserModify;
