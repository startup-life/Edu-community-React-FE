// React 라이브러리에서 useMemo 훅을 불러온다.
// useMemo는 특정 값이 바뀔 때만 계산을 다시 하도록 도와주는 메모이제이션 훅이다.
import React, { useMemo } from 'react';

// classnames 라이브러리(cn)는 여러 CSS 클래스를 조건부로 조합할 때 편하게 쓸 수 있게 해준다.
import cn from 'classnames';

// Input 컴포넌트 정의
// props를 구조 분해 할당으로 받아온다.
// label: 입력창 위에 표시할 라벨 텍스트
// type: input 태그의 타입 (text, password 등)
// placeholder: 입력창에 표시할 힌트 텍스트
// value: 현재 입력값
// onChange: 입력값이 변경될 때 실행할 함수
// labelStyle: 라벨에 추가로 적용할 클래스
// inputStyle: 입력창에 추가로 적용할 클래스
// onBlur: 입력창 포커스 해제 시 실행할 함수
// onFocus: 입력창 포커스 시 실행할 함수
// errorText: 입력값이 유효하지 않을 때 화면에 표시할 오류 메시지 문자열
//            (null이면 표시되지 않고, 문자열이면 빨간색 경고 텍스트로 렌더링된다)
function Input({
  label,
  type,
  placeholder,
  value,
  onChange,
  labelStyle,
  inputStyle,
  onBlur,
  onFocus,
  errorText,
}) {
  // useMemo를 사용해서 input 요소마다 고유한 id를 한 번만 생성한다.
  // Math.random()을 사용해 무작위 문자열을 만든 후, toString(36)으로 문자열로 변환하고
  // substring(2, 15)을 사용해 13자리 정도의 랜덤 문자열을 만든다.
  // 이렇게 하면 label과 input을 연결할 때 id 충돌을 방지할 수 있다.
  const id = useMemo(() => Math.random().toString(36).substring(2, 15), []);

  // JSX 반환
  return (
    // flex-col: 세로 방향 정렬
    // gap-2: 내부 요소 사이 간격 설정
    // relative: 에러 메시지를 input 바로 아래에 절대 위치시킬 때 필요
    <div className="flex flex-col gap-2 relative">
      {/* label이 존재할 경우에만 렌더링 */}
      {label && (
        // htmlFor 속성은 label 클릭 시 연결된 input으로 포커스가 이동하게 한다.
        // cn 함수를 사용해서 기본 스타일과 추가 스타일(labelStyle)을 합친다.
        <label htmlFor={id} className={cn('text-sm font-bold text-black', labelStyle)}>
          {label}
        </label>
      )}

      {/* 실제 입력창 */}
      <input
        id={id} // 위에서 생성한 고유한 id를 연결
        type={type} // 입력 타입 설정
        placeholder={placeholder} // placeholder 텍스트 설정
        value={type === 'file' ? undefined : value} // type=file일 때는 value를 넣지 않음
        onChange={onChange} // 입력값 변경 시 실행할 함수
        onBlur={onBlur} // 입력창 포커스 해제 시 실행할 함수
        onFocus={onFocus} // 입력창 포커스 시 실행할 함수
        className={cn(
          'w-full py-2 px-[10px] border border-black rounded-sm', // 기본 스타일
          'text-sm text-black', // 텍스트 스타일
          'focus:outline-none focus:border-blue-700', // 포커스 시 테두리 색 변경
          inputStyle // 외부에서 전달받는 추가 스타일 적용
        )}
      />

      {/* 에러 텍스트 표시 영역 */}
      {/* errorText가 null이 아니면 에러 메시지를 렌더링한다. */}
      {/* absolute + top-full + mt-0.5 를 사용해 input 바로 아래에 위치를 고정하고,
          text-red-500으로 빨간색으로 표시하여 사용자에게 오류를 명확히 보여준다. */}
      {errorText && (
        <p className="text-red-500 text-xs pl-2 absolute top-full mt-0.5 left-0">{errorText}</p>
      )}
    </div>
  );
}

// 다른 파일에서 이 컴포넌트를 불러서 사용할 수 있도록 export
export default Input;
