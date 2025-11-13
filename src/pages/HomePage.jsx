import { useEffect, useState } from 'react';
import Header from '../components/Header';
import { authCheck } from '../utils/api';
import { getPosts } from '../api/board';

const DEFAULT_PROFILE_IMAGE = '/image/profile/default.jpg';

export default function HomePage() {
  const [userInfo, setUserInfo] = useState(null);
  const [boardList, setBoardList] = useState([]);

  useEffect(() => {
    authCheck()
      .then((res) => res.json())
      .then((data) => {
        setUserInfo(data.data);
      })
      .then(() => getPosts(0, 1000))
      .then((res) => res.json())
      .then((data) => {
        setBoardList(data.data);
      });
  }, []);
  return (
    <>
      <Header
        text="Community"
        rightButton={
          <button>
            <img src={userInfo?.profileImagePath || DEFAULT_PROFILE_IMAGE} alt="profile" />
          </button>
        }
      />
    </>
  );
}
