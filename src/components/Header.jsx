// React 라이브러리를 import한다.
// React 컴포넌트는 JSX를 반환하기 때문에 반드시 React가 필요하다.
import React from 'react';

/**
 * Header 컴포넌트
 *
 * props 설명:
 * - text: 헤더 중앙에 표시할 제목(문자열)
 * - leftButton: 헤더 왼쪽 영역에 표시할 요소(예: 뒤로가기 버튼, 아이콘 등)
 * - rightButton: 헤더 오른쪽 영역에 표시할 요소(예: 메뉴 버튼, 설정 아이콘 등)
 *
 * 구조:
 * ┌──────────────────────────────────────────────┐
 * │ [leftButton]    text(title)    [rightButton] │
 * └──────────────────────────────────────────────┘
 *
 * 스타일:
 * - Flexbox로 좌우 정렬 및 수직 중앙 정렬
 * - 아래쪽에 연한 회색(20% 투명도)의 구분선(border-bottom)
 * - 상하 여백(py-8), 좌우 여백(px-2)
 */
function Header({ text, leftButton, rightButton }) {
  return (
    // header 태그는 시맨틱 구조상 페이지 상단 영역을 의미한다.
    // flex: 가로 정렬
    // justify-between: 양쪽 끝 정렬 (왼쪽/오른쪽 요소 사이 최대 간격)
    // items-center: 세로 중앙 정렬
    // py-8: 위아래 패딩 2rem (기본 단위 0.25rem * 8)
    // px-2: 좌우 패딩 0.5rem
    // border-b: 하단 테두리 추가
    // border-black/20: 검정색의 투명도 20%로 표시
    <header className="flex justify-between items-center py-8 px-2 border-b border-black/20">
      {/* 왼쪽 버튼 영역 */}
      {/* w-10, h-10: 너비와 높이 2.5rem (40px) */}
      {/* 내부에 leftButton이 전달되면 해당 요소가 렌더링된다. */}
      <div className="w-10 h-10">{leftButton}</div>

      {/* 중앙 텍스트 영역 */}
      {/* text-3xl: 글자 크기 (약 1.875rem) */}
      {/* font-normal: 보통 굵기 */}
      {/* text-black: 검정색 텍스트 */}
      <h2 className="text-3xl font-normal text-black">{text}</h2>

      {/* 오른쪽 버튼 영역 */}
      {/* w-10, h-10 크기를 동일하게 맞춰 양쪽 균형을 유지한다. */}
      {/* 내부에 rightButton이 전달되면 해당 요소가 렌더링된다. */}
      <div className="w-10 h-10">{rightButton}</div>
    </header>
  );
}

// 다른 파일에서 import하여 사용할 수 있도록 export 한다.
export default React.memo(Header);
