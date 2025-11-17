import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext.jsx';

// 안전한 useAuth 훅
// - 컨텍스트 값을 간편하게 가져올 수 있는 헬퍼
// - Provider(<AuthProvider>) 밖에서 호출되면 에러를 발생시켜 문제를 빠르게 찾을 수 있도록 한다.
export default function useAuth() {
  const ctx = useContext(AuthContext);
  if (ctx == null) {
    throw new Error('useAuth는 반드시 <AuthProvider> 내부에서 사용해야 합니다.');
  }
  return ctx;
}
