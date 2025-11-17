import React from 'react';

// ErrorBoundary (클래스 컴포넌트 기반)
// - 하위 트리에서 발생하는 렌더 오류를 잡아, 앱 전체가 멈추지 않도록 보호한다.
// - fallback: 대체 UI (컴포넌트 또는 렌더 함수)
// - onReset: '다시 시도' 등 리셋 시 실행할 콜백
// - resetKeys: 이 값들이 변경되면 내부 에러 상태를 초기화한다.
export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  // 하위에서 에러가 발생하면 에러 상태로 전환
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  // 에러 로깅에 사용 (여기서는 콘솔 출력)
  componentDidCatch(error, info) {
    // 운영 환경에서는 Sentry/Datadog/자체 API로 전송 가능
    // console.error('[ErrorBoundary]', error, info?.componentStack);
  }

  componentDidUpdate(prevProps) {
    const { resetKeys = [] } = this.props;
    // resetKeys 중 하나라도 바뀌면 에러 상태 초기화
    const changed =
      resetKeys.length &&
      resetKeys.some((key, i) => !Object.is(key, (prevProps.resetKeys || [])[i]));
    if (changed && this.state.hasError) {
      this.setState({ hasError: false, error: null });
    }
  }

  // 경계를 리셋(재시도)하는 함수
  resetErrorBoundary = () => {
    this.setState({ hasError: false, error: null });
    if (typeof this.props.onReset === 'function') {
      try {
        this.props.onReset();
      } catch {
        // onReset에서의 오류는 무시
      }
    }
  };

  render() {
    const { hasError, error } = this.state;
    const { children, fallback } = this.props;

    if (hasError) {
      // fallback을 렌더 함수로 제공한 경우
      if (typeof fallback === 'function') {
        return fallback({ error, resetErrorBoundary: this.resetErrorBoundary });
      }
      // 컴포넌트 요소가 전달된 경우
      if (React.isValidElement(fallback)) {
        return fallback;
      }
      // fallback이 없으면 기본 메시지
      return <div>문제가 발생했습니다.</div>;
    }
    return children;
  }
}
