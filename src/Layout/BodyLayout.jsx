// React를 import한다.
// 함수형 컴포넌트로 레이아웃을 구성하기 위해 React가 필요하다.
import React from 'react';

// react-router-dom에서 Outlet 컴포넌트를 가져온다.
// Outlet은 중첩 라우팅(Nested Routes)에서
// 자식 컴포넌트들이 렌더링될 위치를 지정하는 역할을 한다.
import { Outlet } from 'react-router-dom';

/**
 * BodyLayout 컴포넌트
 *
 * 역할:
 * - 모든 페이지에 공통으로 적용되는 상위 레이아웃 구조를 제공한다.
 * - Router 설정에서 BodyLayout이 루트 레벨에 위치하며,
 *   그 내부에 Outlet으로 자식 페이지들이 동적으로 렌더링된다.
 *
 * 스타일 설명:
 * - flex flex-col: 세로 방향 레이아웃
 * - min-h-screen: 최소 높이를 화면 높이(100vh)로 설정
 * - h-screen: 높이를 전체 화면 크기로 고정
 * - w-full: 가로 너비 100%
 * - bg-white: 배경색 흰색
 * - max-w-md: 최대 너비를 md(768px)로 제한 (모바일 중심 UI)
 * - mx-auto: 가운데 정렬 (양쪽 margin 자동)
 */
function BodyLayout() {
  return (
    // main 태그는 페이지의 주요 콘텐츠를 감싸는 시맨틱 태그이다.
    // Tailwind CSS 클래스를 사용해 레이아웃 크기와 배경을 지정한다.
    <main className="flex flex-col min-h-screen h-screen w-full bg-white max-w-md mx-auto">
      {/* 
        Outlet: 자식 라우트가 렌더링되는 위치
        예를 들어, LoginPage 또는 HomePage가 이 위치에 표시된다.
      */}
      <Outlet />
    </main>
  );
}

// BodyLayout을 외부에서 import하여 사용할 수 있도록 export 한다.
export default BodyLayout;
