import { useMemo } from 'react';
import cn from 'classnames';

/*
  Textarea 컴포넌트
  - 여러 줄의 텍스트를 입력할 수 있는 입력창이다.
  - label, placeholder, 오류 메시지 등 다양한 UI 속성을 쉽게 적용할 수 있도록 구성된 재사용용 컴포넌트.

  Props 설명:
    label         : 텍스트에어리어 위에 표시할 라벨 텍스트
    value         : 현재 입력된 텍스트 값
    onChange      : 사용자가 입력할 때 실행되는 함수 (value 상태를 업데이트하는 역할)
    labelStyle    : 라벨에 추가적으로 적용할 클래스명
    textareaStyle : textarea에 적용할 추가 스타일 클래스
    errorText     : 오류 메시지(값이 있으면 빨간 텍스트 표시)
    placeholder   : 아무것도 입력되지 않았을 때 표시되는 안내 텍스트
*/
function Textarea({ label, value, onChange, labelStyle, textareaStyle, errorText, placeholder }) {
  /*
    useMemo를 사용하여 textarea 요소에 연결할 고유한 id를 생성한다.
    - Math.random().toString(36).substring(2, 15)를 사용하여 유니크한 문자열 생성
    - 이 id는 label의 htmlFor와 연결되어 접근성(스크린리더)을 높인다.
    - useMemo를 쓰는 이유: 컴포넌트가 리렌더링될 때마다 id가 새로 생성되는 것을 방지하기 위해
  */
  const id = useMemo(() => Math.random().toString(36).substring(2, 15), []);

  return (
    // relative: errorText를 textarea 바로 아래에 절대 위치시키기 위해 필요
    <div className="flex flex-col gap-2 relative">
      {/* label이 있을 때만 렌더링 (옵션) */}
      {label && (
        <label
          htmlFor={id} // label 클릭 시 textarea에 포커스가 가도록 연결
          className={cn('text-sm font-bold text-black', labelStyle)}
        >
          {label}
        </label>
      )}

      {/* 텍스트 입력 영역 */}
      <textarea
        id={id} // 고유 id
        className={cn(
          // 기본 스타일
          'w-full py-2 px-[10px] border border-black rounded-sm',
          'text-sm text-black',

          // focus 시 파란색 테두리
          'focus:outline-none focus:border-blue-700',

          // 추가 커스텀 스타일 적용
          textareaStyle
        )}
        value={value} // 입력된 값
        onChange={onChange} // 입력 시 실행되는 함수
        placeholder={placeholder} // 안내 텍스트
      />

      {/* errorText가 있을 경우 빨간색 오류 메시지 출력 */}
      {errorText && (
        <p className="text-red-500 text-xs pl-2 absolute top-full mt-0.5 left-0">{errorText}</p>
      )}
    </div>
  );
}

export default Textarea;
