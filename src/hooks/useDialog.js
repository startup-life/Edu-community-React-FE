import { useContext } from 'react';
import { DialogContext } from '../context/DialogContext.jsx';

// 안전한 useDialog 훅
// - 전역 다이얼로그(alert/confirm) API를 사용하기 위한 헬퍼
export default function useDialog() {
  const ctx = useContext(DialogContext);
  if (ctx == null) {
    throw new Error('useDialog는 반드시 <DialogProvider> 내부에서 사용해야 합니다.');
  }
  return ctx;
}


