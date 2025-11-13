// React 기본 라이브러리를 불러온다.
// 이 컴포넌트는 함수형 컴포넌트로 작성한다.
import React from 'react';

// classnames 라이브러리(cn)를 불러온다.
// 여러 개의 클래스 문자열을 조건에 따라 합칠 때 편리하게 사용한다.
import cn from 'classnames';

/**
 * Button 컴포넌트
 *
 * props
 * - children: 버튼 내부에 표시할 내용(텍스트 또는 요소)
 * - onClick: 버튼 클릭 시 실행할 콜백 함수
 * - disabled: 버튼 비활성화 여부(boolean). true면 클릭 불가 및 스타일 변경
 * - buttonStyle: 외부에서 추가로 전달할 커스텀 클래스 문자열(또는 classnames에서 허용하는 형태)
 *
 * 특징
 * - Tailwind CSS 유틸리티 클래스를 사용해 레이아웃과 색상을 지정한다.
 * - disabled 상태에 따라 배경색을 조건부로 변경한다.
 * - classnames(cn)로 기본 클래스와 조건부 클래스, 외부 전달 클래스(buttonStyle)를 합쳐 적용한다.
 */
function Button({ children, onClick, disabled, buttonStyle }) {
  return (
    <button
      // 클릭 이벤트 핸들러. disabled가 true면 브라우저가 클릭을 막는다.
      onClick={onClick}
      // 접근성 및 브라우저 기본 동작 측면에서 비활성화 처리
      disabled={disabled}
      // className은 Tailwind 유틸리티 클래스로 구성
      // cn()을 사용해 고정 클래스 + 조건부 클래스 + 외부 전달 클래스(buttonStyle)를 합친다.
      className={cn(
        // 레이아웃: 가로 가득, 내부 여백
        'w-full py-2 px-2',
        // Tailwind에서 완전한 테두리 제거 'border-0'.
        'border border-0 rounded-sm',
        // 타이포그래피: 작은 글자, 굵은 글씨, 흰색
        'text-sm text-white font-bold',
        // 포인터: 비활성화 시 기본 커서로 바뀌는 것이 자연스럽지만
        // 여기서는 항상 'cursor-pointer'로 지정. 필요 시 조건부로 변경 가능
        'cursor-pointer',
        // 상태에 따른 배경색: disabled면 연보라색, 아니면 보라색
        // Hex는 대소문자 무관. 일관성을 위해 대문자를 사용해도 된다.
        disabled ? 'bg-[#aca0eb]' : 'bg-[#7F6AEE]',
        // 외부에서 추가 전달한 클래스. 가장 마지막에 둬서 덮어쓰기 우선순위를 올린다.
        buttonStyle
      )}
    >
      {/* 버튼 내부 콘텐츠. 보통 문자열이지만 아이콘 등 다른 요소도 가능 */}
      {children}
    </button>
  );
}

// 다른 파일에서 import해서 사용할 수 있도록 내보낸다.
export default Button;
