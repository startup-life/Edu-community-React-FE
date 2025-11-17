import React from 'react';

// ErrorFallback
// - 경계 내부에서 오류가 발생했을 때 사용자에게 보여줄 대체 UI
// - props:
//   - error: 발생한 Error 객체
//   - resetErrorBoundary: '다시 시도'를 위한 리셋 함수 (경계가 제공)
export default function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div role="alert" className="p-4 border border-gray-200 rounded bg-white">
      <h2 className="font-bold text-lg mb-2">문제가 발생했습니다.</h2>
      <p className="text-sm text-gray-600 whitespace-pre-wrap mb-3">
        {error?.message || '알 수 없는 오류가 발생했습니다.'}
      </p>
      <button
        onClick={resetErrorBoundary}
        className="px-3 py-1 rounded border border-gray-400 text-sm bg-white"
      >
        다시 시도
      </button>
    </div>
  );
}
