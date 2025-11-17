// 전역 회원정보(Context) 관리를 위한 파일
// - AuthContext: 컴포넌트 트리 어디서든 현재 로그인 사용자 정보를 읽을 수 있도록 제공
// - AuthProvider: 앱 루트에서 감싸 사용자 정보를 "방송" (Provider)
// - 내부 구현은 useReducer로 상태 전환 규칙을 명확히 관리한다.
import { createContext, useCallback, useEffect, useMemo, useReducer } from 'react';
import { authCheck, deleteCookie } from '../utils/api';

// Context 생성 (초기값은 null)
// - Provider로 감싸지 않은 곳에서 접근하면 안전 훅에서 오류를 발생시킨다.
export const AuthContext = createContext(null);

function reducer(state, action) {
  switch (action.type) {
    case 'LOADING':
      return { ...state, loading: true, error: null };
    case 'SET_USER':
      return { ...state, loading: false, error: null, user: action.payload };
    case 'ERROR':
      return { ...state, loading: false, error: action.error };
    case 'LOGOUT':
      return { ...state, loading: false, error: null, user: null };
    default:
      return state;
  }
}

export function AuthProvider({ children }) {
  // 상태 구조
  // - user: 로그인 사용자 정보 (null이면 비로그인 상태)
  // - loading: 사용자 정보를 불러오는 중
  // - error: 사용자 정보 로딩 중 오류 메시지
  const [state, dispatch] = useReducer(reducer, { user: null, loading: false, error: null });

  // 서버에서 현재 사용자 정보를 가져와 상태에 반영
  // - authCheck(): 세션 쿠키를 기반으로 사용자 정보를 반환하는 API
  // - 성공 시 SET_USER, 실패 시 ERROR로 상태 반영
  const refreshUser = useCallback(async () => {
    dispatch({ type: 'LOADING' });
    try {
      const res = await authCheck(); // 성공 시 Response
      const data = await res.json();
      dispatch({ type: 'SET_USER', payload: data.data });
    } catch {
      dispatch({ type: 'ERROR', error: '세션 확인 중 오류가 발생했습니다.' });
    }
  }, []);

  // 앱 시작 시 1회 사용자 정보 로드
  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  // 로그아웃 처리: 쿠키 삭제 후 상태 초기화
  // - 쿠키를 지워 세션을 무효화하고, user를 null로 변경
  const logout = useCallback(() => {
    deleteCookie('session');
    deleteCookie('userId');
    dispatch({ type: 'LOGOUT' });
  }, []);

  // 외부에서 사용자 상태를 직접 주입해야 할 때 사용 (예: 소셜 로그인 콜백)
  const setUser = useCallback((user) => {
    dispatch({ type: 'SET_USER', payload: user });
  }, []);

  // 컨텍스트로 외부에 제공할 값
  // - isAuthenticated: 로그인 여부(true/false)
  // - refreshUser: 강제 동기화 함수(로그인 성공 후/정보 수정 후 호출)
  // - logout: 로그아웃 처리
  // - setUser: 필요 시 직접 사용자 객체를 주입
  const value = useMemo(
    () => ({
      user: state.user,
      isAuthenticated: !!state.user,
      loading: state.loading,
      error: state.error,
      refreshUser,
      logout,
      setUser,
    }),
    [state.user, state.loading, state.error, refreshUser, logout, setUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
