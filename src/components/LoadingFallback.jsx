import React from 'react';

// LoadingFallback
// - Suspense 로딩 중에 사용자에게 보여줄 임시 UI
// - props:
//   - text: 로딩 안내 문구 (선택)
export default function LoadingFallback({ text = '불러오는 중…' }) {
  return <div className="p-4 text-sm text-gray-600">{text}</div>;
}
